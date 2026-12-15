BEGIN;

-- 1. Tambah kolom username (nullable dulu) dan is_active
ALTER TABLE public.admin_users
  ADD COLUMN IF NOT EXISTS username text,
  ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true;

-- 2. Backfill aman & unik untuk seluruh baris lama
LOCK TABLE public.admin_users IN SHARE ROW EXCLUSIVE MODE;

UPDATE public.admin_users
SET username = lower(btrim(username))
WHERE username IS NOT NULL AND btrim(username) <> '';

DO $$
DECLARE
  rec record;
  base_name text;
  uuid_short text;
  candidate text;
  suffix integer;
BEGIN
  FOR rec IN
    SELECT user_id, email
    FROM public.admin_users
    WHERE username IS NULL OR btrim(username) = ''
    ORDER BY created_at NULLS LAST, user_id
  LOOP
    base_name := lower(
      regexp_replace(split_part(coalesce(rec.email, 'admin'), '@', 1), '[^a-z0-9_.-]', '', 'g')
    );
    IF length(base_name) < 3 THEN
      base_name := 'admin';
    END IF;

    uuid_short := left(replace(rec.user_id::text, '-', ''), 8);
    candidate := left(base_name, 32);
    suffix := 0;

    WHILE EXISTS (SELECT 1 FROM public.admin_users WHERE username = candidate) LOOP
      suffix := suffix + 1;
      IF suffix = 1 THEN
        candidate := left(base_name, 23) || '_' || uuid_short;
      ELSE
        candidate := left(base_name, 18) || '_' || left(uuid_short, 6) || '_' || suffix::text;
      END IF;
    END LOOP;

    UPDATE public.admin_users
    SET username = candidate
    WHERE user_id = rec.user_id;
  END LOOP;
END $$;

-- 3. Verifikasi data sebelum menerapkan NOT NULL & constraint
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.admin_users WHERE username IS NULL OR btrim(username) = ''
  ) THEN
    RAISE EXCEPTION 'Migrasi dibatalkan: masih ada baris admin_users dengan username NULL/kosong.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.admin_users GROUP BY username HAVING count(*) > 1
  ) THEN
    RAISE EXCEPTION 'Migrasi dibatalkan: ditemukan duplikasi username pada admin_users.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM public.admin_users WHERE username !~ '^[a-z0-9_.-]{3,32}$' OR username <> lower(username)
  ) THEN
    RAISE EXCEPTION 'Migrasi dibatalkan: ada username yang tidak memenuhi format lowercase 3-32 karakter.';
  END IF;
END $$;

ALTER TABLE public.admin_users
  ALTER COLUMN username SET NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'admin_users_username_unique') THEN
    ALTER TABLE public.admin_users
      ADD CONSTRAINT admin_users_username_unique UNIQUE (username);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'admin_users_username_lowercase') THEN
    ALTER TABLE public.admin_users
      ADD CONSTRAINT admin_users_username_lowercase CHECK (username = lower(username));
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'admin_users_username_format') THEN
    ALTER TABLE public.admin_users
      ADD CONSTRAINT admin_users_username_format CHECK (username ~ '^[a-z0-9_.-]{3,32}$');
  END IF;
END $$;

-- 4. Cabut seluruh hak akses tabel lama, lalu berikan SELECT kolom non-email saja ke authenticated
REVOKE ALL ON TABLE public.admin_users FROM PUBLIC, anon, authenticated;
GRANT SELECT (user_id, username, role, is_active, created_at)
  ON TABLE public.admin_users TO authenticated;

-- 5. Hapus seluruh policy RLS lama pada admin_users, lalu buat policy tunggal yang ketat
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'admin_users'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.admin_users', pol.policyname);
  END LOOP;
END $$;

CREATE POLICY "Admin can read own active record"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id AND is_active = true);

-- 6. Tabel rate limiting (terkunci penuh dari anon/authenticated)
CREATE TABLE IF NOT EXISTS public.login_attempts (
  attempt_key text PRIMARY KEY,
  failed_count integer NOT NULL DEFAULT 0,
  first_failed_at timestamptz NOT NULL DEFAULT now(),
  locked_until timestamptz
);

REVOKE ALL ON TABLE public.login_attempts FROM PUBLIC, anon, authenticated;
ALTER TABLE public.login_attempts ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'login_attempts'
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.login_attempts', pol.policyname);
  END LOOP;
END $$;

-- 7. RPC Atomik (Row-Locked): Cek kunci & catat percobaan dalam satu operasi aman paralel
CREATE OR REPLACE FUNCTION public.consume_login_attempt(
  p_keys text[],
  p_max_attempts integer DEFAULT 5,
  p_window_minutes integer DEFAULT 15,
  p_lock_minutes integer DEFAULT 15
)
RETURNS TABLE (is_blocked boolean, retry_after_seconds integer)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_key text;
  v_now timestamptz := now();
  v_row public.login_attempts%ROWTYPE;
  v_next_count integer;
  v_next_first timestamptz;
  v_next_lock timestamptz;
  v_blocked boolean := false;
  v_max_retry integer := 0;
BEGIN
  -- Langkah 1: Pastikan semua key ada & kunci seluruh baris secara deterministik (anti-deadlock)
  FOR v_key IN
    SELECT DISTINCT k FROM unnest(p_keys) AS t(k) ORDER BY k
  LOOP
    INSERT INTO public.login_attempts (attempt_key, failed_count, first_failed_at, locked_until)
    VALUES (v_key, 0, v_now, NULL)
    ON CONFLICT (attempt_key) DO NOTHING;

    SELECT *
    INTO v_row
    FROM public.login_attempts
    WHERE attempt_key = v_key
    FOR UPDATE;

    -- Jika salah satu key sudah terkunci, tandai terblokir tanpa mengubah counter
    IF v_row.locked_until IS NOT NULL AND v_row.locked_until > v_now THEN
      v_blocked := true;
      v_max_retry := greatest(
        v_max_retry,
        ceil(extract(epoch FROM (v_row.locked_until - v_now)))::integer
      );
    END IF;
  END LOOP;

  -- Jika sudah terkunci oleh percobaan sebelumnya, langsung hentikan & tolak
  IF v_blocked THEN
    RETURN QUERY SELECT true, greatest(1, v_max_retry);
    RETURN;
  END IF;

  -- Langkah 2: Belum terkunci -> catat percobaan ini secara atomik pada semua key
  FOR v_key IN
    SELECT DISTINCT k FROM unnest(p_keys) AS t(k) ORDER BY k
  LOOP
    SELECT *
    INTO v_row
    FROM public.login_attempts
    WHERE attempt_key = v_key;

    IF v_row.first_failed_at < v_now - make_interval(mins => p_window_minutes)
       OR (v_row.locked_until IS NOT NULL AND v_row.locked_until <= v_now) THEN
      v_next_count := 1;
      v_next_first := v_now;
    ELSE
      v_next_count := v_row.failed_count + 1;
      v_next_first := v_row.first_failed_at;
    END IF;

    IF v_next_count >= p_max_attempts THEN
      v_next_lock := v_now + make_interval(mins => p_lock_minutes);
    ELSE
      v_next_lock := NULL;
    END IF;

    UPDATE public.login_attempts
    SET
      failed_count = v_next_count,
      first_failed_at = v_next_first,
      locked_until = v_next_lock
    WHERE attempt_key = v_key;
  END LOOP;

  RETURN QUERY SELECT false, 0;
END;
$$;

-- 8. RPC Atomik: Reset hitungan saat login berhasil
CREATE OR REPLACE FUNCTION public.reset_login_rate_limit(p_keys text[])
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  DELETE FROM public.login_attempts
  WHERE attempt_key = ANY(p_keys);
END;
$$;

REVOKE ALL ON FUNCTION public.consume_login_attempt(text[], integer, integer, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.reset_login_rate_limit(text[]) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.consume_login_attempt(text[], integer, integer, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.reset_login_rate_limit(text[]) TO service_role;

COMMIT;
