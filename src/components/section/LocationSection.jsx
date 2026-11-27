import { motion, useReducedMotion } from "framer-motion";
import { Clock, ExternalLink, MapPin, Truck } from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";

export default function LocationSection({ business, theme = "dark" }) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  if (!business) return null;

  const scheduleList = business.scheduleDetails || [
    { label: "Jam Layanan", value: business.hours },
  ];
  const deliverySpots = business.deliverySpots || [];

  return (
    <section
      id="location"
      className={`flex min-h-[540px] scroll-mt-20 items-center border-b bg-transparent py-20 sm:py-24 lg:min-h-[600px] lg:py-28 ${
        isLight ? "border-slate-200/80" : "border-white/10"
      }`}
    >
      <ScrollReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
                isLight
                  ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800"
                  : "border-emerald-400/35 bg-emerald-400/15 text-emerald-200"
              }`}
            >
              <MapPin
                className={`h-3.5 w-3.5 ${
                  isLight ? "text-emerald-600" : "text-emerald-300"
                }`}
              />
              <span>Titik Basecamp & Pengantaran</span>
            </div>
            <h2
              className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
                isLight ? "text-slate-900" : "text-white"
              }`}
            >
              Basecamp {business.brandName}
            </h2>
          </div>

          <p
            className={`max-w-md text-xs leading-relaxed sm:text-sm ${
              isLight ? "text-slate-600" : "text-slate-200/85"
            }`}
          >
            Mudah dijangkau dari area olahraga utama, lapangan futsal/mini
            soccer, dan kawasan kampus di Purwokerto.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <div
              className={`rounded-2xl border p-5 backdrop-blur-xs ${
                isLight
                  ? "border-slate-200 bg-white/95 shadow-xs"
                  : "border-white/15 bg-slate-900/70"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isLight
                      ? "bg-emerald-500/15 text-emerald-700"
                      : "bg-emerald-400/15 text-emerald-300"
                  }`}
                >
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="space-y-1.5">
                  <h3
                    className={`text-sm font-bold sm:text-base ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    Alamat Basecamp
                  </h3>
                  <p
                    className={`text-xs leading-relaxed sm:text-sm ${
                      isLight ? "text-slate-700" : "text-slate-200"
                    }`}
                  >
                    {business.address}
                  </p>
                  {business.landmarkNote && (
                    <p
                      className={`text-xs font-medium ${
                        isLight ? "text-emerald-700" : "text-emerald-300"
                      }`}
                    >
                      {business.landmarkNote}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div
              className={`rounded-2xl border p-5 backdrop-blur-xs ${
                isLight
                  ? "border-slate-200 bg-white/95 shadow-xs"
                  : "border-white/15 bg-slate-900/70"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isLight
                      ? "bg-sky-500/15 text-sky-700"
                      : "bg-sky-400/15 text-sky-300"
                  }`}
                >
                  <Clock className="h-4 w-4" />
                </div>
                <div className="w-full space-y-2">
                  <h3
                    className={`text-sm font-bold sm:text-base ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    Jam Operasional
                  </h3>
                  <div className="space-y-1.5 text-xs sm:text-sm">
                    {scheduleList.map((row) => (
                      <div
                        key={row.label}
                        className={`flex items-center justify-between gap-3 border-b pb-1.5 last:border-b-0 last:pb-0 ${
                          isLight ? "border-slate-200" : "border-white/10"
                        }`}
                      >
                        <span
                          className={
                            isLight ? "text-slate-600" : "text-slate-300"
                          }
                        >
                          {row.label}
                        </span>
                        <span
                          className={`font-semibold ${
                            isLight ? "text-emerald-700" : "text-emerald-200"
                          }`}
                        >
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {deliverySpots.length > 0 && (
              <div
                className={`rounded-2xl border p-5 backdrop-blur-xs ${
                  isLight
                    ? "border-slate-200 bg-white/95 shadow-xs"
                    : "border-white/15 bg-slate-900/70"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isLight
                        ? "bg-emerald-500/15 text-emerald-700"
                        : "bg-emerald-400/15 text-emerald-300"
                    }`}
                  >
                    <Truck className="h-4 w-4" />
                  </div>
                  <div className="space-y-2.5">
                    <div>
                      <h3
                        className={`text-sm font-bold sm:text-base ${
                          isLight ? "text-slate-900" : "text-white"
                        }`}
                      >
                        COD & Antar ke Lapangan
                      </h3>
                      <p
                        className={`mt-0.5 text-xs ${
                          isLight ? "text-slate-600" : "text-slate-300"
                        }`}
                      >
                        Bisa ambil langsung atau antar ke titik sekitar:
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {deliverySpots.map((spot) => (
                        <span
                          key={spot}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
                            isLight
                              ? "border-emerald-600/25 bg-emerald-50 text-emerald-800"
                              : "border-emerald-300/25 bg-emerald-400/10 text-emerald-100"
                          }`}
                        >
                          {spot}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {business.mapUrl && (
              <motion.a
                href={business.mapUrl}
                target="_blank"
                rel="noreferrer"
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold shadow-lg transition-colors ${
                  isLight
                    ? "bg-emerald-600 text-white shadow-emerald-600/20 hover:bg-emerald-700"
                    : "bg-emerald-400 text-slate-950 shadow-emerald-500/20 hover:bg-emerald-300"
                }`}
              >
                <span>Buka Petunjuk Arah di Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </motion.a>
            )}
          </div>

          <div className="lg:col-span-7">
            <div
              className={`overflow-hidden rounded-2xl border p-2 shadow-xl backdrop-blur-xs ${
                isLight
                  ? "border-slate-200 bg-white/95"
                  : "border-white/15 bg-slate-900/70"
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl sm:aspect-[16/11] lg:aspect-[16/10]">
                {business.mapEmbedUrl ? (
                  <iframe
                    title={`Peta ${business.brandName}`}
                    src={business.mapEmbedUrl}
                    loading="lazy"
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full items-center justify-center p-6 text-center text-sm ${
                      isLight
                        ? "bg-slate-100 text-slate-600"
                        : "bg-slate-950/70 text-slate-300"
                    }`}
                  >
                    Peta lokasi tersedia melalui tombol Google Maps.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}