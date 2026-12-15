import { isSupabaseConfigured, supabase } from "./supabaseClient";

const USERNAME_REGEX = /^[a-z0-9_.-]{3,32}$/;

async function extractFunctionErrorMessage(error) {
  if (!error) return null;
  try {
    if (error.context && typeof error.context.json === "function") {
      const body = await error.context.json();
      if (body && typeof body.error === "string" && body.error.trim()) {
        return body.error;
      }
    }
  } catch {
    // Abaikan jika body bukan JSON
  }
  return error.message || null;
}

async function checkIsAdminUser(user) {
  if (!supabase || !user?.id) {
    return { isAdmin: false, adminRecord: null, error: null };
  }

  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id, username, role, is_active, created_at")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    return { isAdmin: false, adminRecord: null, error };
  }

  return {
    isAdmin: Boolean(data && data.is_active),
    adminRecord: data,
    error: null,
  };
}

export async function verifyAdminSession() {
  if (!isSupabaseConfigured || !supabase) {
    return {
      user: null,
      error:
        "Konfigurasi Supabase belum lengkap. Pastikan VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY sudah diisi.",
    };
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { user: null, error: null };
  }

  const { isAdmin, adminRecord, error: adminError } =
    await checkIsAdminUser(user);

  if (adminError) {
    await supabase.auth.signOut();
    return {
      user: null,
      error:
        "Gagal memverifikasi otorisasi admin di database. Pastikan migrasi admin_users dan RLS sudah dijalankan.",
    };
  }

  if (!isAdmin) {
    await supabase.auth.signOut();
    return {
      user: null,
      error:
        "Akses ditolak. Akun ini tidak aktif atau tidak terdaftar sebagai administrator.",
    };
  }

  return {
    user: {
      id: user.id,
      username: adminRecord.username,
      role: adminRecord.role || "admin",
    },
    error: null,
  };
}

export async function signInAdmin(username, password) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      user: null,
      error:
        "Konfigurasi Supabase belum lengkap. Pastikan VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY sudah diisi.",
    };
  }

  const normalizedUsername = String(username || "").trim().toLowerCase();

  if (!USERNAME_REGEX.test(normalizedUsername)) {
    return {
      user: null,
      error:
        "Format username tidak valid (3–32 karakter: huruf kecil, angka, titik, garis bawah, atau hubung).",
    };
  }

  if (!password) {
    return {
      user: null,
      error: "Masukkan password administrator terlebih dahulu.",
    };
  }

  const { data, error } = await supabase.functions.invoke("admin-login", {
    body: {
      username: normalizedUsername,
      password,
    },
  });

  if (error) {
    const detailedMessage = await extractFunctionErrorMessage(error);
    return {
      user: null,
      error: detailedMessage || "Gagal menghubungi layanan login administrator.",
    };
  }

  if (!data?.access_token || !data?.refresh_token) {
    return {
      user: null,
      error: data?.error || "Respons autentikasi tidak valid.",
    };
  }

  const { data: sessionData, error: sessionError } =
    await supabase.auth.setSession({
      access_token: data.access_token,
      refresh_token: data.refresh_token,
    });

  if (sessionError || !sessionData?.user) {
    return {
      user: null,
      error: "Gagal menyimpan sesi autentikasi administrator.",
    };
  }

  const { isAdmin, adminRecord, error: adminError } = await checkIsAdminUser(
    sessionData.user
  );

  if (adminError || !isAdmin) {
    await supabase.auth.signOut();
    return {
      user: null,
      error:
        "Akses ditolak. Akun ini tidak aktif atau tidak terdaftar sebagai administrator.",
    };
  }

  return {
    user: {
      id: sessionData.user.id,
      username: adminRecord.username,
      role: adminRecord.role || "admin",
    },
    error: null,
  };
}

export async function signOutAdmin() {
  if (!supabase) return;
  await supabase.auth.signOut();
}
