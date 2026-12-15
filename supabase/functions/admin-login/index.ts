import { createClient } from "npm:@supabase/supabase-js@2";

const USERNAME_REGEX = /^[a-z0-9_.-]{3,32}$/;
const MAX_PASSWORD_LENGTH = 128;

function parseAllowedOrigins(): string[] {
  const raw = Deno.env.get("ALLOWED_ORIGIN") || "";
  return raw
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function getCorsHeadersForOrigin(
  origin: string | null
): Record<string, string> | null {
  const allowedOrigins = parseAllowedOrigins();
  if (!origin || allowedOrigins.length === 0) {
    return null;
  }

  if (!allowedOrigins.includes(origin)) {
    return null;
  }

  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsHeaders: Record<string, string> = {}
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function getClientIp(req: Request): string | null {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp && cfIp.length <= 45) return cfIp;

  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp && realIp.length <= 45) return realIp;

  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const parts = forwardedFor
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    const leftmost = parts[0];
    if (leftmost && leftmost.length <= 45) return leftmost;
  }

  return null;
}

Deno.serve(async (req: Request) => {
  const requestOrigin = req.headers.get("origin");
  const corsHeaders = getCorsHeadersForOrigin(requestOrigin);

  // Tolak jika origin tidak ada di ALLOWED_ORIGIN (tanpa fallback)
  if (!corsHeaders) {
    return jsonResponse({ error: "Origin tidak diizinkan." }, 403);
  }

  if (req.method === "OPTIONS") {
    return new Response("ok", { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405, corsHeaders);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const supabasePublicKey =
    Deno.env.get("ADMIN_SUPABASE_PUBLISHABLE_KEY") ??
    Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ??
    Deno.env.get("SUPABASE_ANON_KEY");
  const supabaseSecretKey =
    Deno.env.get("ADMIN_SUPABASE_SECRET_KEY") ??
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !supabasePublicKey || !supabaseSecretKey) {
    return jsonResponse(
      { error: "Konfigurasi server autentikasi belum lengkap." },
      500,
      corsHeaders
    );
  }

  let payload: { username?: unknown; password?: unknown };
  try {
    payload = await req.json();
  } catch {
    return jsonResponse(
      { error: "Format request tidak valid." },
      400,
      corsHeaders
    );
  }

  const rawUsername =
    typeof payload.username === "string"
      ? payload.username.trim().toLowerCase()
      : "";
  const password = typeof payload.password === "string" ? payload.password : "";

  if (!USERNAME_REGEX.test(rawUsername)) {
    return jsonResponse(
      {
        error:
          "Format username tidak valid (3–32 karakter: huruf kecil, angka, titik, garis bawah, atau hubung).",
      },
      400,
      corsHeaders
    );
  }

  if (!password || password.length > MAX_PASSWORD_LENGTH) {
    return jsonResponse(
      { error: "Password tidak valid." },
      400,
      corsHeaders
    );
  }

  const supabaseAdmin = createClient(supabaseUrl, supabaseSecretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const supabasePublic = createClient(supabaseUrl, supabasePublicKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const clientIp = getClientIp(req);
  const rateLimitKeys = clientIp
    ? [`ip:${clientIp}`, `user:${rawUsername}`]
    : [`user:${rawUsername}`];

  // 1. Cek & catat percobaan secara atomik (row-locked)
  const { data: limitRows, error: limitError } = await supabaseAdmin.rpc(
    "consume_login_attempt",
    {
      p_keys: rateLimitKeys,
      p_max_attempts: 5,
      p_window_minutes: 15,
      p_lock_minutes: 15,
    }
  );

  if (limitError) {
    console.error("consume_login_attempt failed:", limitError.code ?? "UNKNOWN");
    return jsonResponse(
      { error: "Layanan autentikasi sedang sibuk. Coba lagi nanti." },
      500,
      corsHeaders
    );
  }

  const limitStatus = Array.isArray(limitRows) ? limitRows[0] : limitRows;
  if (limitStatus?.is_blocked) {
    const minutes = Math.max(
      1,
      Math.ceil((limitStatus.retry_after_seconds || 60) / 60)
    );
    return jsonResponse(
      {
        error: `Terlalu banyak percobaan login gagal. Coba lagi dalam ${minutes} menit.`,
      },
      429,
      corsHeaders
    );
  }

  // 2. Lookup identitas internal berdasarkan username
  const { data: adminRecord, error: lookupError } = await supabaseAdmin
    .from("admin_users")
    .select("user_id, username, email, role, is_active")
    .eq("username", rawUsername)
    .maybeSingle();

  if (lookupError || !adminRecord || !adminRecord.is_active || !adminRecord.email) {
    console.error("ADMIN_LOGIN_DEBUG", {
      hasAdminRecord: Boolean(adminRecord),
      isActive: adminRecord?.is_active ?? null,
      lookupError: lookupError?.message ?? null,
      authError: null,
      authCode: null,
    });
    return jsonResponse(
      { error: "Username atau password salah." },
      401,
      corsHeaders
    );
  }

  // 3. Verifikasi password menggunakan Supabase Auth
  const { data: authData, error: authError } =
    await supabasePublic.auth.signInWithPassword({
      email: adminRecord.email,
      password,
    });

  if (authError || !authData?.user || !authData?.session) {
    console.error("ADMIN_LOGIN_DEBUG", {
      hasAdminRecord: Boolean(adminRecord),
      isActive: adminRecord?.is_active ?? null,
      lookupError: lookupError?.message ?? null,
      authError: authError?.message ?? null,
      authCode: authError?.code ?? null,
    });
    return jsonResponse(
      { error: "Username atau password salah." },
      401,
      corsHeaders
    );
  }

  // 4. Pastikan UID hasil Supabase Auth cocok dengan admin_users.user_id
  if (authData.user.id !== adminRecord.user_id) {
    return jsonResponse({ error: "Akses ditolak." }, 403, corsHeaders);
  }

  // 5. Reset rate limit dan tangani error secara eksplisit
  const { error: resetError } = await supabaseAdmin.rpc(
    "reset_login_rate_limit",
    { p_keys: rateLimitKeys }
  );

  if (resetError) {
    console.error("reset_login_rate_limit failed:", resetError.code ?? "UNKNOWN");
  }

  return jsonResponse(
    {
      access_token: authData.session.access_token,
      refresh_token: authData.session.refresh_token,
      user: {
        id: adminRecord.user_id,
        username: adminRecord.username,
        role: adminRecord.role,
      },
    },
    200,
    corsHeaders
  );
});
