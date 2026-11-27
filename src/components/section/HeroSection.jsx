import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export default function HeroSection({ business, theme = "dark" }) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  if (!business) return null;

  const waHref = buildWhatsAppUrl(
    business.whatsappNumber,
    "Halo Admin JerseyKu, saya ingin menyewa jersey olahraga di Purwokerto."
  );

  const stats = [
    { label: "Perawatan", value: "Cuci & Setrika" },
    { label: "Pilihan Sewa", value: "Satuan & Tim" },
    { label: "Layanan", value: "Purwokerto" },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReduced ? 0 : 0.09,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  // Mask 2 arah (kiri-ke-kanan + atas-ke-bawah) agar tepi bawah foto hero melebur halus tanpa garis potong
  const heroImageMask = {
    WebkitMaskImage:
      "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0.5) 48%, rgba(0,0,0,0.92) 78%, rgba(0,0,0,1) 96%), linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)",
    WebkitMaskComposite: "source-in",
    maskImage:
      "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0.5) 48%, rgba(0,0,0,0.92) 78%, rgba(0,0,0,1) 96%), linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 66%, rgba(0,0,0,0) 100%)",
    maskComposite: "intersect",
  };

  return (
    <section
      id="home"
      className={`relative overflow-hidden border-b bg-transparent py-14 sm:py-20 lg:py-24 ${
        isLight ? "border-slate-200/80" : "border-white/10"
      }`}
    >
      {business.heroImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={business.heroImage}
            alt={business.heroImageAlt || "Foto lapangan dan bola"}
            style={heroImageMask}
            className={`h-full w-full object-cover object-[72%_center] lg:object-right ${
              isLight
                ? "opacity-30 sm:opacity-45 lg:opacity-60"
                : "opacity-55 sm:opacity-75 lg:opacity-90"
            }`}
          />
          {/* Gradien sisi kiri ke kanan agar teks tetap kontras */}
          <div
            className={`absolute inset-0 ${
              isLight
                ? "bg-gradient-to-r from-[#F0F7F4] via-[#F0F7F4]/80 via-[40%] to-transparent"
                : "bg-gradient-to-r from-[#0B1D26] via-[#0B1D26]/75 via-[40%] to-transparent"
            }`}
          />
          {/* Gradien bawah yang mulus menyatu ke warna dasar section berikutnya */}
          <div
            className={`absolute inset-x-0 bottom-0 h-32 ${
              isLight
                ? "bg-gradient-to-t from-[#F0F7F4] via-[#F0F7F4]/70 to-transparent"
                : "bg-gradient-to-t from-[#0B1D26] via-[#0B1D26]/75 to-transparent"
            }`}
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl space-y-5 sm:max-w-2xl sm:space-y-6 lg:max-w-[38rem]"
        >
          <motion.div
            variants={itemVariants}
            className={`inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold backdrop-blur-xs ${
              isLight
                ? "border-emerald-600/30 bg-white/80 text-emerald-800"
                : "border-emerald-300/35 bg-slate-950/60 text-emerald-200"
            }`}
          >
            <Sparkles
              className={`h-3.5 w-3.5 shrink-0 ${
                isLight ? "text-emerald-600" : "text-emerald-300"
              }`}
            />
            <span>{business.brandName}</span>
            <span
              className={`hidden sm:inline ${
                isLight ? "text-emerald-600/50" : "text-emerald-300/50"
              }`}
            >
              •
            </span>
            <span
              className={`hidden sm:inline ${
                isLight ? "text-slate-600" : "text-slate-200"
              }`}
            >
              Purwokerto
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className={`text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.35rem] ${
              isLight ? "text-slate-900" : "text-white drop-shadow-xs"
            }`}
          >
            {business.tagline}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className={`max-w-xl text-sm leading-relaxed sm:text-base md:text-lg ${
              isLight ? "text-slate-700" : "text-slate-100/95"
            }`}
          >
            {business.description}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <motion.a
              href="#catalog"
              whileHover={prefersReduced ? undefined : { scale: 1.045 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-lg transition-colors ${
                isLight
                  ? "bg-emerald-600 text-white shadow-emerald-600/20 hover:bg-emerald-700"
                  : "bg-emerald-400 text-slate-950 shadow-emerald-500/25 hover:bg-emerald-300"
              }`}
            >
              <span>Jelajahi Katalog</span>
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              whileHover={prefersReduced ? undefined : { scale: 1.035 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold backdrop-blur-xs transition-colors ${
                isLight
                  ? "border-slate-300 bg-white/85 text-slate-800 hover:border-emerald-600/50 hover:bg-white"
                  : "border-white/25 bg-slate-950/65 text-white hover:border-emerald-300/60 hover:bg-slate-900/80"
              }`}
            >
              <MessageCircle
                className={`h-4 w-4 ${
                  isLight ? "text-emerald-600" : "text-emerald-300"
                }`}
              />
              <span>Chat WhatsApp</span>
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className={`grid grid-cols-1 gap-2.5 border-t pt-5 sm:grid-cols-3 sm:gap-3 ${
              isLight ? "border-slate-300/70" : "border-white/15"
            }`}
          >
            {stats.map((item) => (
              <motion.div
                key={item.label}
                whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className={`rounded-xl border px-3.5 py-3 backdrop-blur-xs ${
                  isLight
                    ? "border-slate-200/90 bg-white/85 shadow-xs"
                    : "border-white/15 bg-slate-950/65"
                }`}
              >
                <div
                  className={`flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider ${
                    isLight ? "text-emerald-700" : "text-emerald-200/85"
                  }`}
                >
                  <ShieldCheck
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isLight ? "text-emerald-600" : "text-emerald-300"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                <p
                  className={`mt-1 text-sm font-bold ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  {item.value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}