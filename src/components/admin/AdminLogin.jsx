import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  ShieldCheck,
  User,
} from "lucide-react";
import { signInAdmin } from "../../lib/adminAuth";

export default function AdminLogin({
  brandName = "JerseyKu Purwokerto",
  onLoginSuccess,
  onClose,
  initialError = "",
  theme = "dark",
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";
  const displayError = error || initialError;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedUsername = username.trim().toLowerCase();

    if (!trimmedUsername || !password) {
      setError("Masukkan username dan password administrator terlebih dahulu.");
      return;
    }

    if (!/^[a-z0-9_.-]{3,32}$/.test(trimmedUsername)) {
      setError(
        "Format username tidak valid (3–32 karakter: huruf kecil, angka, titik, garis bawah, atau hubung)."
      );
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const { user, error: authError } = await signInAdmin(
        trimmedUsername,
        password
      );

      if (authError || !user) {
        setError(authError || "Gagal login ke Panel Admin.");
        return;
      }

      onLoginSuccess?.(user);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className={`relative flex min-h-screen items-center justify-center px-4 py-12 transition-colors ${
        isLight ? "bg-slate-50 text-slate-900" : "bg-[#08131B] text-slate-50"
      }`}
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-24 -top-24 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-24 -right-24 h-96 w-96 rounded-full bg-sky-500/20 blur-[120px]"
      />

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={`relative z-10 w-full max-w-md rounded-2xl border p-6 shadow-2xl backdrop-blur-md sm:p-8 ${
          isLight
            ? "border-slate-200 bg-white/95"
            : "border-white/15 bg-slate-900/85"
        }`}
      >
        <div className="mb-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              isLight
                ? "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Website</span>
          </button>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
              isLight
                ? "border-emerald-600/25 bg-emerald-50 text-emerald-800"
                : "border-emerald-400/30 bg-emerald-400/15 text-emerald-200"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Admin Area</span>
          </span>
        </div>

        <div className="space-y-1.5">
          <h1
            className={`text-2xl font-extrabold tracking-tight ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            Login Panel Admin
          </h1>
          <p
            className={`text-xs sm:text-sm ${
              isLight ? "text-slate-600" : "text-slate-300"
            }`}
          >
            Masuk untuk mengelola katalog jersey dan pesanan sewa{" "}
            <span className="font-semibold text-emerald-400">{brandName}</span>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {displayError && (
            <div
              role="alert"
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                isLight
                  ? "border-rose-200 bg-rose-50 text-rose-700"
                  : "border-rose-400/30 bg-rose-500/10 text-rose-200"
              }`}
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{displayError}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="admin-username"
              className={`block text-xs font-semibold ${
                isLight ? "text-slate-700" : "text-slate-200"
              }`}
            >
              Username Administrator
            </label>
            <div className="relative">
              <User
                className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                  isLight ? "text-slate-400" : "text-slate-400"
                }`}
              />
              <input
                id="admin-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin_jerseyku"
                disabled={isSubmitting}
                className={`w-full rounded-xl border py-2.5 pl-10 pr-3.5 text-sm outline-none transition disabled:opacity-60 ${
                  isLight
                    ? "border-slate-200 bg-slate-50 text-slate-900 focus:border-emerald-500 focus:bg-white"
                    : "border-white/15 bg-slate-950/70 text-white placeholder:text-slate-500 focus:border-emerald-400"
                }`}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className={`block text-xs font-semibold ${
                isLight ? "text-slate-700" : "text-slate-200"
              }`}
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                  isLight ? "text-slate-400" : "text-slate-400"
                }`}
              />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                disabled={isSubmitting}
                className={`w-full rounded-xl border py-2.5 pl-10 pr-10 text-sm outline-none transition disabled:opacity-60 ${
                  isLight
                    ? "border-slate-200 bg-slate-50 text-slate-900 focus:border-emerald-500 focus:bg-white"
                    : "border-white/15 bg-slate-950/70 text-white placeholder:text-slate-500 focus:border-emerald-400"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                className={`absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 transition ${
                  isLight
                    ? "text-slate-500 hover:text-slate-800"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={prefersReduced || isSubmitting ? undefined : { scale: 1.01 }}
            whileTap={prefersReduced || isSubmitting ? undefined : { scale: 0.98 }}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${
              isLight
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
            }`}
          >
            <LogIn className="h-4 w-4" />
            <span>
              {isSubmitting ? "Memverifikasi..." : "Masuk ke Dashboard"}
            </span>
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
