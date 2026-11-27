import { motion, useReducedMotion } from "framer-motion";
import { Check, MessageCircle, Tag } from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

const formatPrice = (price) => {
  if (typeof price === "number") {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  }
  return price || "Hubungi Kami";
};

export default function PricingSection({
  plans = [],
  whatsappNumber,
  theme = "dark",
}) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  return (
    <section
      id="pricing"
      className={`flex min-h-[540px] scroll-mt-20 items-center border-b bg-transparent py-20 sm:py-24 lg:min-h-[600px] lg:py-28 ${
        isLight ? "border-slate-200/80" : "border-white/10"
      }`}
    >
      <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 text-center">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${
              isLight
                ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800"
                : "border-emerald-400/35 bg-emerald-400/15 text-emerald-200"
            }`}
          >
            <Tag
              className={`h-3.5 w-3.5 ${
                isLight ? "text-emerald-600" : "text-emerald-300"
              }`}
            />
            <span>Paket & Tarif</span>
          </div>
          <h2
            className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            Harga Sewa Transparan & Fleksibel
          </h2>
          <p
            className={`mx-auto max-w-2xl text-sm sm:text-base ${
              isLight ? "text-slate-600" : "text-slate-200/85"
            }`}
          >
            Sesuaikan pilihan paket dengan kebutuhan main santai, latihan rutin,
            atau kebutuhan tim di Purwokerto.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const isHighlighted = Boolean(plan.featured || plan.popular);
            const waText = `Halo Admin JerseyKu, saya ingin menanyakan paket *${plan.name}* untuk sewa jersey di Purwokerto.`;
            const waHref = whatsappNumber
              ? buildWhatsAppUrl(whatsappNumber, waText)
              : "#location";

            const features = plan.features || plan.benefits || [];

            return (
              <motion.div
                key={plan.id ?? plan.name ?? index}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                className={`flex flex-col justify-between rounded-2xl border p-6 backdrop-blur-xs sm:p-7 ${
                  isHighlighted
                    ? isLight
                      ? "border-emerald-600/50 bg-white shadow-lg shadow-emerald-600/10"
                      : "border-emerald-300/60 bg-slate-900/85 shadow-lg shadow-emerald-500/10"
                    : isLight
                    ? "border-slate-200 bg-white/90 shadow-xs"
                    : "border-white/15 bg-slate-900/70"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`text-lg font-bold sm:text-xl ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    {isHighlighted && (
                      <span
                        className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                          isLight
                            ? "bg-emerald-600/15 text-emerald-800"
                            : "bg-emerald-400/20 text-emerald-300"
                        }`}
                      >
                        Favorit Tim
                      </span>
                    )}
                  </div>

                  {plan.description && (
                    <p
                      className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                        isLight ? "text-slate-600" : "text-slate-300"
                      }`}
                    >
                      {plan.description}
                    </p>
                  )}

                  <div
                    className={`mt-5 flex items-baseline gap-1.5 border-y py-4 ${
                      isLight ? "border-slate-200" : "border-white/10"
                    }`}
                  >
                    <span
                      className={`text-2xl font-extrabold sm:text-3xl ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
                    >
                      {formatPrice(plan.price)}
                    </span>
                    {plan.unit && (
                      <span
                        className={`text-xs font-medium sm:text-sm ${
                          isLight ? "text-slate-500" : "text-slate-300"
                        }`}
                      >
                        {plan.unit}
                      </span>
                    )}
                  </div>

                  <ul
                    className={`mt-5 space-y-2.5 text-xs sm:text-sm ${
                      isLight ? "text-slate-700" : "text-slate-100"
                    }`}
                  >
                    {features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isLight ? "text-emerald-600" : "text-emerald-300"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.a
                  href={waHref}
                  target={whatsappNumber ? "_blank" : undefined}
                  rel={whatsappNumber ? "noreferrer" : undefined}
                  whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                    isHighlighted
                      ? isLight
                        ? "bg-emerald-600 text-white hover:bg-emerald-700"
                        : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                      : isLight
                      ? "border border-slate-200 bg-slate-100 text-slate-900 hover:border-emerald-600/40 hover:bg-slate-200"
                      : "border border-white/20 bg-white/10 text-white hover:border-emerald-300/50 hover:bg-white/15"
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Pilih Paket Ini</span>
                </motion.a>
              </motion.div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}