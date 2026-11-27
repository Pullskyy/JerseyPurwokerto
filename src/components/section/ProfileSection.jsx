import { motion, useReducedMotion } from "framer-motion";
import { Award, CheckCircle2, Sparkles } from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";

export default function ProfileSection({ business, theme = "dark" }) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  if (!business) return null;

  const highlights = business.highlights || [];

  return (
    <section
      id="profile"
      className={`flex min-h-[540px] scroll-mt-20 items-center border-b bg-transparent py-20 sm:py-24 lg:min-h-[600px] lg:py-28 ${
        isLight ? "border-slate-200/80" : "border-white/10"
      }`}
    >
      <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="space-y-5 lg:col-span-6">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${
                isLight
                  ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800"
                  : "border-emerald-400/35 bg-emerald-400/15 text-emerald-200"
              }`}
            >
              <Sparkles
                className={`h-3.5 w-3.5 ${
                  isLight ? "text-emerald-600" : "text-emerald-300"
                }`}
              />
              <span>Profil & Standar Layanan</span>
            </div>

            <h2
              className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
                isLight ? "text-slate-900" : "text-white"
              }`}
            >
              Kenapa Tim di Purwokerto Pilih {business.brandName}?
            </h2>

            <p
              className={`text-sm leading-relaxed sm:text-base lg:text-lg ${
                isLight ? "text-slate-700" : "text-slate-200/90"
              }`}
            >
              {business.description}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div
                className={`rounded-2xl border p-4 backdrop-blur-xs ${
                  isLight
                    ? "border-slate-200 bg-white/90 shadow-xs"
                    : "border-white/15 bg-slate-900/70"
                }`}
              >
                <p
                  className={`text-xs font-medium ${
                    isLight ? "text-emerald-700" : "text-emerald-300"
                  }`}
                >
                  Kualitas Kain
                </p>
                <p
                  className={`mt-1 text-base font-bold sm:text-lg ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  Drifit Adem & Rapi
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    isLight ? "text-slate-600" : "text-slate-300"
                  }`}
                >
                  Nyaman dipakai mabar maupun turnamen.
                </p>
              </div>

              <div
                className={`rounded-2xl border p-4 backdrop-blur-xs ${
                  isLight
                    ? "border-slate-200 bg-white/90 shadow-xs"
                    : "border-white/15 bg-slate-900/70"
                }`}
              >
                <p
                  className={`text-xs font-medium ${
                    isLight ? "text-sky-700" : "text-sky-300"
                  }`}
                >
                  Kebersihan Terjaga
                </p>
                <p
                  className={`mt-1 text-base font-bold sm:text-lg ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  Siap Pakai & Wangi
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    isLight ? "text-slate-600" : "text-slate-300"
                  }`}
                >
                  Dicucikan dan disetrika tiap selesai sewa.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              className={`rounded-2xl border p-6 backdrop-blur-xs sm:p-7 ${
                isLight
                  ? "border-slate-200 bg-white/95 shadow-xs"
                  : "border-white/15 bg-slate-900/70"
              }`}
            >
              <div
                className={`mb-5 flex items-center gap-2.5 border-b pb-4 ${
                  isLight ? "border-slate-200" : "border-white/10"
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    isLight
                      ? "bg-emerald-500/15 text-emerald-700"
                      : "bg-emerald-400/15 text-emerald-300"
                  }`}
                >
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <h3
                    className={`text-base font-bold sm:text-lg ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    Keunggulan Layanan Kami
                  </h3>
                  <p
                    className={`text-xs ${
                      isLight ? "text-slate-500" : "text-slate-300"
                    }`}
                  >
                    Dirancang praktis untuk kebutuhan tim & individu
                  </p>
                </div>
              </div>

              <ul
                className={`space-y-3.5 text-sm sm:text-base ${
                  isLight ? "text-slate-800" : "text-slate-100"
                }`}
              >
                {highlights.map((item, index) => (
                  <motion.li
                    key={index}
                    whileHover={prefersReduced ? undefined : { x: 4 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                      isLight
                        ? "border-slate-200/80 bg-slate-50/90"
                        : "border-white/10 bg-slate-950/50"
                    }`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isLight ? "text-emerald-600" : "text-emerald-300"
                      }`}
                    />
                    <span className="leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}