import { motion, useReducedMotion } from "framer-motion";
import { Plus, Shirt, Sparkles } from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { resolveJerseyPricePerDay } from "../../data/jerseys";

const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

export default function CatalogSection({
  categories = ["Semua"],
  selectedCategory = "Semua",
  onSelectCategory,
  jerseys = [],
  onSelectJersey,
  onAddToCart,
  whatsappNumber,
  theme = "dark",
}) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  return (
    <section
      id="catalog"
      className={`flex min-h-[540px] scroll-mt-20 items-center border-b bg-transparent py-20 sm:py-24 lg:min-h-[600px] lg:py-28 ${
        isLight ? "border-slate-200/80" : "border-white/10"
      }`}
    >
      <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${
                isLight
                  ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800"
                  : "border-emerald-400/35 bg-emerald-400/15 text-emerald-200"
              }`}
            >
              <Shirt
                className={`h-3.5 w-3.5 ${
                  isLight ? "text-emerald-600" : "text-emerald-300"
                }`}
              />
              <span>Katalog Koleksi</span>
            </div>
            <h2
              className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
                isLight ? "text-slate-900" : "text-white"
              }`}
            >
              Pilihan Jersey Siap Pakai
            </h2>
            <p
              className={`max-w-xl text-sm sm:text-base ${
                isLight ? "text-slate-600" : "text-slate-200/85"
              }`}
            >
              Masukkan ke keranjang estimasi untuk hitung biaya sewa, atau
              langsung chat admin via WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory?.(category)}
                  whileHover={prefersReduced ? undefined : { scale: 1.04 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    isSelected
                      ? isLight
                        ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/25"
                        : "bg-emerald-400 text-slate-950 shadow-sm shadow-emerald-400/30"
                      : isLight
                      ? "border border-slate-200 bg-white/90 text-slate-700 hover:border-emerald-600/40 hover:text-slate-950"
                      : "border border-white/15 bg-slate-900/70 text-slate-200 hover:border-emerald-300/40 hover:text-white"
                  }`}
                >
                  {category}
                </motion.button>
              );
            })}
          </div>
        </div>

        {jerseys.length === 0 ? (
          <div
            className={`mt-10 rounded-2xl border p-10 text-center backdrop-blur-xs ${
              isLight
                ? "border-slate-200 bg-white/90"
                : "border-white/15 bg-slate-900/70"
            }`}
          >
            <p
              className={`text-sm font-semibold sm:text-base ${
                isLight ? "text-slate-700" : "text-slate-200"
              }`}
            >
              Belum ada koleksi jersey untuk kategori ini.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {jerseys.map((item) => {
              const pricePerDay = resolveJerseyPricePerDay(item);
              const waMessage = `Halo Admin JerseyKu, saya ingin menyewa jersey *${item.name}* (${item.category}) di Purwokerto.`;
              const waLink = whatsappNumber
                ? buildWhatsAppUrl(whatsappNumber, waMessage)
                : "#pricing";

              return (
                <motion.article
                  key={item.id ?? item.name}
                  whileHover={prefersReduced ? undefined : { y: -5 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border backdrop-blur-xs transition-colors ${
                    isLight
                      ? "border-slate-200 bg-white/95 shadow-xs hover:border-emerald-500/50"
                      : "border-white/15 bg-slate-900/70 hover:border-emerald-300/45"
                  }`}
                >
                  <div>
                    <div
                      className={`relative aspect-[4/3] w-full overflow-hidden ${
                        isLight ? "bg-slate-100" : "bg-slate-950/70"
                      }`}
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                          Foto Jersey
                        </div>
                      )}
                      {item.category && (
                        <span
                          className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-xs ${
                            isLight
                              ? "border-emerald-600/25 bg-white/90 text-emerald-800"
                              : "border-emerald-300/30 bg-slate-950/75 text-emerald-200"
                          }`}
                        >
                          <Sparkles
                            className={`h-3 w-3 ${
                              isLight ? "text-emerald-600" : "text-emerald-300"
                            }`}
                          />
                          {item.category}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className={`text-base font-bold sm:text-lg ${
                            isLight ? "text-slate-900" : "text-white"
                          }`}
                        >
                          {item.name}
                        </h3>
                        <span
                          className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
                            isLight
                              ? "bg-emerald-500/15 text-emerald-800"
                              : "bg-emerald-400/15 text-emerald-300"
                          }`}
                        >
                          {formatRupiah(pricePerDay)}/set/hari
                        </span>
                      </div>

                      {item.description && (
                        <p
                          className={`line-clamp-2 text-xs leading-relaxed sm:text-sm ${
                            isLight ? "text-slate-600" : "text-slate-300"
                          }`}
                        >
                          {item.description}
                        </p>
                      )}

                      {Array.isArray(item.sizes) && item.sizes.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {item.sizes.map((size) => (
                            <span
                              key={size}
                              className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                                isLight
                                  ? "border-slate-200 bg-slate-100 text-slate-700"
                                  : "border-white/10 bg-slate-950/60 text-slate-200"
                              }`}
                            >
                              {size}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    className={`space-y-2 border-t px-5 py-4 ${
                      isLight ? "border-slate-200/80" : "border-white/10"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onAddToCart?.(item)}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                        isLight
                          ? "border-emerald-600/35 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                          : "border-emerald-400/35 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/20"
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Tambah ke Keranjang Estimasi</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectJersey?.(item)}
                        className={`flex-1 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          isLight
                            ? "border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200"
                            : "border-white/15 bg-white/5 text-white hover:bg-white/10"
                        }`}
                      >
                        Detail
                      </button>

                      <motion.a
                        href={waLink}
                        target={whatsappNumber ? "_blank" : undefined}
                        rel={whatsappNumber ? "noreferrer" : undefined}
                        whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                        className={`flex-1 rounded-xl px-3 py-2 text-center text-xs font-bold transition ${
                          isLight
                            ? "bg-emerald-600 text-white hover:bg-emerald-700"
                            : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                        }`}
                      >
                        Sewa WA
                      </motion.a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </ScrollReveal>
    </section>
  );
}