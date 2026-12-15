import { motion, useReducedMotion } from "framer-motion";
import { Check, Info, MessageCircle, Sparkles, Tag } from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

const formatRupiah = (amount) => {
  if (typeof amount === "number" && !Number.isNaN(amount)) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return amount || "Hubungi Kami";
};

export default function PricingSection({ plans = [], whatsappNumber }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="pricing"
      className="relative flex min-h-[540px] scroll-mt-20 items-center overflow-hidden border-b border-emerald-950/10 bg-gradient-to-b from-[#F8FBFA] via-[#F2F9F6] to-[#EAF5F0] py-20 text-[#102A27] sm:py-24 lg:py-28"
    >
      {/* Aksen gradasi emerald lembut */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-10 h-80 w-80 rounded-full bg-[#087F5B]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-10 h-80 w-80 rounded-full bg-emerald-300/20 blur-3xl"
      />

      <ScrollReveal className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mx-auto max-w-2xl space-y-3.5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#087F5B]/20 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#087F5B] shadow-xs">
            <Tag className="h-3.5 w-3.5 text-[#087F5B]" />
            <span>Paket &amp; Tarif Sewa</span>
          </div>

          <h2 className="text-3xl font-black tracking-tight text-[#102A27] sm:text-4xl lg:text-[2.6rem]">
            Harga Sewa Transparan &amp; Fleksibel
          </h2>

          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Sesuaikan pilihan paket dengan kebutuhan main santai, latihan rutin,
            atau kebutuhan tim di Purwokerto.
          </p>
        </div>

        {/* 3 Kartu Paket Harga */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const isFeatured = Boolean(plan.featured || plan.popular);
            const isWeekend = !isFeatured && plan.id === "paket-weekend";
            const orderNumber = String(index + 1).padStart(2, "0");

            const cardQty = Number(plan.minQty) || 1;
            const cardPrice = Number(plan.price) || 0;
            const cardTotal = cardQty * cardPrice;

            const waText = [
              `Halo Admin JerseyKu Purwokerto, saya ingin booking *${plan.name}*:`,
              `• Harga: ${formatRupiah(cardPrice)} ${plan.unit || "/ jersey"}`,
              `• Jumlah: ${cardQty} jersey`,
              `• Total Harga: ${formatRupiah(cardTotal)}`,
            ].join("\n");
            const waHref = whatsappNumber
              ? buildWhatsAppUrl(whatsappNumber, waText)
              : "#location";
            const features = plan.features || plan.benefits || [];

            const cardSurfaceClass = isFeatured
              ? "border-2 border-[#087F5B] bg-[#102A27] text-white shadow-[0_24px_54px_-16px_rgba(16,42,39,0.42)] ring-4 ring-[#087F5B]/15 hover:shadow-[0_30px_64px_-16px_rgba(8,127,91,0.38)]"
              : isWeekend
              ? "border border-[#087F5B]/25 bg-gradient-to-b from-[#EDF7F3] via-white to-white text-[#102A27] shadow-[0_14px_38px_-14px_rgba(16,42,39,0.12)] hover:border-[#087F5B]/55 hover:shadow-[0_24px_48px_-14px_rgba(8,127,91,0.2)]"
              : "border border-slate-200/90 bg-white text-[#102A27] shadow-[0_14px_38px_-14px_rgba(16,42,39,0.1)] hover:border-[#087F5B]/45 hover:shadow-[0_24px_48px_-14px_rgba(16,42,39,0.16)]";

            return (
              <motion.article
                key={plan.id ?? plan.name ?? index}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: prefersReduced ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={
                  prefersReduced
                    ? undefined
                    : {
                        y: -6,
                        transition: { type: "spring", stiffness: 360, damping: 24 },
                      }
                }
                className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] p-7 transition-all duration-300 sm:p-8 ${cardSurfaceClass}`}
              >
                {/* Aksen garis tipis sporty di atas kartu */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 ${
                    isFeatured
                      ? "bg-[#087F5B]"
                      : isWeekend
                      ? "bg-gradient-to-r from-[#087F5B]/60 via-teal-500/60 to-[#102A27]/60"
                      : "bg-slate-200/80"
                  }`}
                />

                <div className="flex flex-1 flex-col">
                  {/* Nomor Urut & Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] font-bold tracking-widest ${
                        isFeatured
                          ? "border border-[#087F5B]/60 bg-[#087F5B]/20 text-emerald-200"
                          : isWeekend
                          ? "border border-[#087F5B]/25 bg-white text-[#087F5B]"
                          : "border border-slate-200 bg-slate-50 text-slate-500"
                      }`}
                    >
                      {orderNumber}
                    </span>

                    {isFeatured ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#087F5B] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm shadow-[#087F5B]/35">
                        <Sparkles className="h-3 w-3" />
                        <span>{plan.badge || "BEST VALUE"}</span>
                      </span>
                    ) : isWeekend ? (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-[#087F5B]/25 bg-[#087F5B]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#087F5B]">
                        Akhir Pekan
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Reguler
                      </span>
                    )}
                  </div>

                  {/* Nama Paket & Deskripsi */}
                  <div className="mt-5">
                    <h3
                      className={`text-xl font-extrabold tracking-tight ${
                        isFeatured ? "text-white" : "text-[#102A27]"
                      }`}
                    >
                      {plan.name}
                    </h3>

                    {plan.description && (
                      <p
                        className={`mt-2 min-h-[2.75rem] text-xs leading-relaxed sm:text-sm ${
                          isFeatured ? "text-emerald-100/80" : "text-slate-600"
                        }`}
                      >
                        {plan.description}
                      </p>
                    )}
                  </div>

                  {/* Blok Harga */}
                  <div className="mt-6 min-h-[5.5rem]">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-4xl font-black tracking-tight tabular-nums sm:text-[2.65rem] ${
                          isFeatured ? "text-white" : "text-[#102A27]"
                        }`}
                      >
                        {formatRupiah(plan.price)}
                      </span>
                      {plan.unit && (
                        <span
                          className={`text-sm font-semibold ${
                            isFeatured ? "text-emerald-200/85" : "text-slate-500"
                          }`}
                        >
                          {plan.unit}
                        </span>
                      )}
                    </div>

                    {plan.minNote && (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#087F5B]/50 bg-[#087F5B]/25 px-3 py-1 text-xs font-bold text-emerald-100">
                        <Info className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                        <span>{plan.minNote}</span>
                      </div>
                    )}
                  </div>

                  {/* Garis Pemisah Harga & Fasilitas */}
                  <div
                    className={`my-6 h-px w-full ${
                      isFeatured
                        ? "bg-white/15"
                        : isWeekend
                        ? "bg-[#087F5B]/15"
                        : "bg-slate-200/80"
                    }`}
                  />

                  {/* Daftar Fasilitas (ikon seragam) */}
                  <ul
                    className={`flex-1 space-y-3.5 text-xs sm:text-sm ${
                      isFeatured ? "text-emerald-50/90" : "text-slate-700"
                    }`}
                  >
                    {features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isFeatured
                              ? "bg-[#087F5B] text-white"
                              : "bg-[#087F5B]/12 text-[#087F5B]"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        </span>
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tombol CTA Full Width */}
                <div className="mt-8">
                  <motion.a
                    href={waHref}
                    target={whatsappNumber ? "_blank" : undefined}
                    rel={whatsappNumber ? "noreferrer" : undefined}
                    whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 380, damping: 24 }}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition-all duration-200 ${
                      isFeatured
                        ? "bg-[#087F5B] text-white shadow-lg shadow-[#087F5B]/30 hover:bg-[#099268] hover:shadow-xl hover:shadow-[#087F5B]/40"
                        : isWeekend
                        ? "bg-[#102A27] text-white shadow-md shadow-[#102A27]/15 hover:bg-[#087F5B] hover:shadow-lg hover:shadow-[#087F5B]/25"
                        : "border border-[#087F5B]/30 bg-[#F4FAF7] text-[#087F5B] hover:border-[#087F5B] hover:bg-[#087F5B] hover:text-white hover:shadow-md hover:shadow-[#087F5B]/20"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{plan.ctaLabel || "Pilih Paket Ini"}</span>
                  </motion.a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}
