import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Plus, Sparkles, X } from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { resolveJerseyPricePerDay } from "../../data/jerseys";

const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

export default function JerseyDetailModal({
  jersey,
  onClose,
  onAddToCart,
  whatsappNumber,
  theme = "dark",
}) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  useEffect(() => {
    if (!jersey) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [jersey, onClose]);

  if (!jersey) return null;

  const pricePerDay = resolveJerseyPricePerDay(jersey);
  const waText = `Halo Admin JerseyKu, saya ingin menyewa jersey *${jersey.name}* (${
    jersey.category || "Katalog"
  }) di Purwokerto.`;
  const waHref = whatsappNumber
    ? buildWhatsAppUrl(whatsappNumber, waText)
    : "#location";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={jersey.name || "Detail Jersey"}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border shadow-2xl ${
          isLight
            ? "border-slate-200 bg-white text-slate-900"
            : "border-white/15 bg-slate-900 text-slate-50"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail jersey"
          className={`absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border transition ${
            isLight
              ? "border-slate-200 bg-white/90 text-slate-700 hover:bg-slate-100"
              : "border-white/15 bg-slate-950/75 text-slate-200 hover:bg-slate-800 hover:text-white"
          }`}
        >
          <X className="h-4 w-4" />
        </button>

        <div
          className={`relative aspect-[16/10] w-full overflow-hidden ${
            isLight ? "bg-slate-100" : "bg-slate-950"
          }`}
        >
          {jersey.image ? (
            <img
              src={jersey.image}
              alt={jersey.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
              Foto Jersey
            </div>
          )}
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {jersey.category && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  isLight
                    ? "border-emerald-600/25 bg-emerald-50 text-emerald-800"
                    : "border-emerald-300/35 bg-emerald-400/15 text-emerald-200"
                }`}
              >
                <Sparkles
                  className={`h-3.5 w-3.5 ${
                    isLight ? "text-emerald-600" : "text-emerald-300"
                  }`}
                />
                {jersey.category}
              </span>
            )}
            <span
              className={`text-base font-extrabold sm:text-lg ${
                isLight ? "text-emerald-700" : "text-emerald-300"
              }`}
            >
              {formatRupiah(pricePerDay)}/set/hari
            </span>
          </div>

          <h3
            className={`text-xl font-extrabold sm:text-2xl ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            {jersey.name}
          </h3>

          {jersey.description && (
            <p
              className={`text-sm leading-relaxed ${
                isLight ? "text-slate-600" : "text-slate-200/90"
              }`}
            >
              {jersey.description}
            </p>
          )}

          {Array.isArray(jersey.sizes) && jersey.sizes.length > 0 && (
            <div className="space-y-2 pt-1">
              <p
                className={`text-xs font-semibold uppercase tracking-wider ${
                  isLight ? "text-slate-500" : "text-slate-400"
                }`}
              >
                Ukuran Tersedia
              </p>
              <div className="flex flex-wrap gap-2">
                {jersey.sizes.map((size) => (
                  <span
                    key={size}
                    className={`rounded-lg border px-3 py-1 text-xs font-bold ${
                      isLight
                        ? "border-slate-200 bg-slate-100 text-slate-800"
                        : "border-white/15 bg-slate-950/70 text-slate-100"
                    }`}
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div
            className={`flex flex-col gap-2.5 border-t pt-4 sm:flex-row ${
              isLight ? "border-slate-200" : "border-white/10"
            }`}
          >
            <button
              type="button"
              onClick={() => {
                onAddToCart?.(jersey);
                onClose?.();
              }}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-4 py-3 text-sm font-bold transition ${
                isLight
                  ? "border-emerald-600/35 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                  : "border-emerald-400/35 bg-emerald-400/15 text-emerald-200 hover:bg-emerald-400/25"
              }`}
            >
              <Plus className="h-4 w-4" />
              <span>+ Keranjang</span>
            </button>

            <motion.a
              href={waHref}
              target={whatsappNumber ? "_blank" : undefined}
              rel={whatsappNumber ? "noreferrer" : undefined}
              whileHover={prefersReduced ? undefined : { scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition ${
                isLight
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>Booking WA</span>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}