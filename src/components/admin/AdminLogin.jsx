import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import { DEMO_ADMIN_ACCOUNT } from "../../data/adminDemo";

export default function AdminLogin({
  brandName = "JerseyKu Purwokerto",
  onLoginSuccess,
  onClose,
  theme = "dark",
}) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  const handleAutoFill = () => {
    setIdentifier(DEMO_ADMIN_ACCOUNT.email);
    setPassword(DEMO_ADMIN_ACCOUNT.password);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedId = identifier.trim().toLowerCase();

    if (!trimmedId || !password) {
      setError("Masukkan email/username dan password terlebih dahulu.");
      return;
    }

    const isValidUser =
      trimmedId === DEMO_ADMIN_ACCOUNT.email.toLowerCase() ||
      trimmedId === DEMO_ADMIN_ACCOUNT.username.toLowerCase();
    const isValidPass = password === DEMO_ADMIN_ACCOUNT.password;

    if (!isValidUser || !isValidPass) {
      setError("Email/username atau password salah. Gunakan akun demo di bawah.");
      return;
    }

    setError("");
    onLoginSuccess?.({
      email: DEMO_ADMIN_ACCOUNT.email,
      name: DEMO_ADMIN_ACCOUNT.name,
      role: DEMO_ADMIN_ACCOUNT.role,
      loggedInAt: new Date().toISOString(),
    });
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
          {error && (
            <div
              role="alert"
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                isLight
                  ? "border-rose-200 bg-rose-50 text-rose-700"
                  : "border-rose-400/30 bg-rose-500/10 text-rose-200"
              }`}
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="admin-identifier"
              className={`block text-xs font-semibold ${
                isLight ? "text-slate-700" : "text-slate-200"
              }`}
            >
              Email atau Username
            </label>
            <div className="relative">
              <User
                className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
                  isLight ? "text-slate-400" : "text-slate-400"
                }`}
              />
              <input
                id="admin-identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="admin@jerseyku.id"
                className={`w-full rounded-xl border py-2.5 pl-10 pr-3.5 text-sm outline-none transition ${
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
                className={`w-full rounded-xl border py-2.5 pl-10 pr-10 text-sm outline-none transition ${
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
            whileHover={prefersReduced ? undefined : { scale: 1.01 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
              isLight
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
            }`}
          >
            <LogIn className="h-4 w-4" />
            <span>Masuk ke Dashboard</span>
          </motion.button>
        </form>

        {/* Contoh Akun Login Demo */}
        <div
          className={`mt-6 rounded-xl border p-4 ${
            isLight
              ? "border-emerald-200 bg-emerald-50/70"
              : "border-emerald-400/25 bg-emerald-400/10"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <KeyRound
                className={`h-3.5 w-3.5 ${
                  isLight ? "text-emerald-700" : "text-emerald-300"
                }`}
              />
              <span className={isLight ? "text-emerald-900" : "text-emerald-200"}>
                Contoh Akun Login (Demo)
              </span>
            </div>

            <button
              type="button"
              onClick={handleAutoFill}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                isLight
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>Isi Otomatis</span>
            </button>
          </div>

          <div
            className={`mt-2.5 space-y-1 text-xs ${
              isLight ? "text-slate-700" : "text-slate-200"
            }`}
          >
            <p>
              Email / Username:{" "}
              <code
                className={`rounded px-1.5 py-0.5 font-mono font-semibold ${
                  isLight ? "bg-white text-emerald-800" : "bg-slate-950/70 text-emerald-300"
                }`}
              >
                {DEMO_ADMIN_ACCOUNT.email}
              </code>{" "}
              atau{" "}
              <code
                className={`rounded px-1.5 py-0.5 font-mono font-semibold ${
                  isLight ? "bg-white text-emerald-800" : "bg-slate-950/70 text-emerald-300"
                }`}
              >
                {DEMO_ADMIN_ACCOUNT.username}
              </code>
            </p>
            <p>
              Password:{" "}
              <code
                className={`rounded px-1.5 py-0.5 font-mono font-semibold ${
                  isLight ? "bg-white text-emerald-800" : "bg-slate-950/70 text-emerald-300"
                }`}
              >
                {DEMO_ADMIN_ACCOUNT.password}
              </code>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
