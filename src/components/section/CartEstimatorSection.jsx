import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckSquare,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Square,
  Trash2,
} from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";
import { buildWhatsAppUrl } from "../../utils/whatsapp";
import { resolveJerseyPricePerDay } from "../../data/jerseys";

const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

export default function CartEstimatorSection({
  jerseys = [],
  cartItems = [],
  onAddToCart,
  onUpdateCartItem,
  onRemoveCartItem,
  onToggleSelectAll,
  whatsappNumber,
  theme = "dark",
}) {
  const [quickJerseyId, setQuickJerseyId] = useState("");
  const [quickSize, setQuickSize] = useState("L");
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  const selectedItems = cartItems.filter((item) => item.selected);
  const allSelected =
    cartItems.length > 0 && cartItems.every((item) => item.selected);

  const totalPcs = selectedItems.reduce(
    (sum, item) => sum + Math.max(1, Number(item.qty) || 1),
    0
  );
  const totalEstimate = selectedItems.reduce((sum, item) => {
    const qty = Math.max(1, Number(item.qty) || 1);
    const days = Math.max(1, Number(item.days) || 1);
    return sum + resolveJerseyPricePerDay(item) * qty * days;
  }, 0);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!jerseys.length) return;
    const chosen =
      jerseys.find((j) => String(j.id ?? j.name) === quickJerseyId) ||
      jerseys[0];
    if (!chosen) return;
    onAddToCart?.(chosen, quickSize);
  };

  const buildCheckoutMessage = () => {
    if (selectedItems.length === 0) {
      return "Halo Admin JerseyKu, saya ingin menyewa jersey olahraga di Purwokerto.";
    }
    const lines = selectedItems.map((item, idx) => {
      const unitPrice = resolveJerseyPricePerDay(item);
      const qty = Math.max(1, Number(item.qty) || 1);
      const days = Math.max(1, Number(item.days) || 1);
      const subtotal = unitPrice * qty * days;
      return `${idx + 1}. *${item.name}* (Size ${item.size}) — ${qty} set x ${days} hari (@ ${formatRupiah(
        unitPrice
      )}/set/hari) = ${formatRupiah(subtotal)}`;
    });
    return [
      "Halo Admin JerseyKu, saya mau cek ketersediaan & booking sewa jersey berikut:",
      "",
      ...lines,
      "",
      `*Perkiraan Total: ${formatRupiah(totalEstimate)}* (${totalPcs} set)`,
      "Mohon info ketersediaannya ya min!",
    ].join("\n");
  };

  const checkoutWaHref = whatsappNumber
    ? buildWhatsAppUrl(whatsappNumber, buildCheckoutMessage())
    : "#location";

  return (
    <section
      id="cart"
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
              <ShoppingBag
                className={`h-3.5 w-3.5 ${
                  isLight ? "text-emerald-600" : "text-emerald-300"
                }`}
              />
              <span>Keranjang Estimasi Sewa</span>
            </div>
            <h2
              className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
                isLight ? "text-slate-900" : "text-white"
              }`}
            >
              Hitung Perkiraan Biaya Sewa Jersey
            </h2>
            <p
              className={`max-w-2xl text-sm sm:text-base ${
                isLight ? "text-slate-600" : "text-slate-200/85"
              }`}
            >
              Pilih jersey, atur ukuran, jumlah pcs, dan durasi hari sewa untuk
              melihat estimasi total sebelum checkout ke WhatsApp.
            </p>
          </div>

          {/* Form Tambah Cepat Jersey ke Keranjang */}
          {jerseys.length > 0 && (
            <form
              onSubmit={handleQuickAdd}
              className={`flex flex-wrap items-center gap-2 rounded-2xl border p-2.5 backdrop-blur-xs ${
                isLight
                  ? "border-slate-200 bg-white/90 shadow-xs"
                  : "border-white/15 bg-slate-900/75"
              }`}
            >
              <select
                aria-label="Pilih Jersey"
                value={quickJerseyId || String(jerseys[0]?.id ?? jerseys[0]?.name ?? "")}
                onChange={(e) => setQuickJerseyId(e.target.value)}
                className={`rounded-xl border px-3 py-2 text-xs font-semibold outline-none sm:text-sm ${
                  isLight
                    ? "border-slate-200 bg-slate-50 text-slate-800"
                    : "border-white/10 bg-slate-950/80 text-slate-100"
                }`}
              >
                {jerseys.map((j) => {
                  const val = String(j.id ?? j.name);
                  return (
                    <option key={val} value={val}>
                      {j.name} ({formatRupiah(resolveJerseyPricePerDay(j))}/set/hr)
                    </option>
                  );
                })}
              </select>

              <select
                aria-label="Pilih Ukuran"
                value={quickSize}
                onChange={(e) => setQuickSize(e.target.value)}
                className={`rounded-xl border px-2.5 py-2 text-xs font-semibold outline-none sm:text-sm ${
                  isLight
                    ? "border-slate-200 bg-slate-50 text-slate-800"
                    : "border-white/10 bg-slate-950/80 text-slate-100"
                }`}
              >
                {["S", "M", "L", "XL", "XXL"].map((sz) => (
                  <option key={sz} value={sz}>
                    Size {sz}
                  </option>
                ))}
              </select>

              <button
                type="submit"
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                  isLight
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                }`}
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah</span>
              </button>
            </form>
          )}
        </div>

        {/* Layout Keranjang: Daftar Item (Kiri) + Ringkasan Checkout (Kanan) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri: Daftar Item di Keranjang */}
          <div className="space-y-3 lg:col-span-8">
            {/* Bar Pilih Semua ala Shopee */}
            <div
              className={`flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xs ${
                isLight
                  ? "border-slate-200 bg-white/90"
                  : "border-white/15 bg-slate-900/75"
              }`}
            >
              <button
                type="button"
                onClick={() => onToggleSelectAll?.(!allSelected)}
                className="inline-flex items-center gap-2.5 text-xs font-bold sm:text-sm"
              >
                {allSelected ? (
                  <CheckSquare
                    className={`h-4 w-4 ${
                      isLight ? "text-emerald-600" : "text-emerald-400"
                    }`}
                  />
                ) : (
                  <Square
                    className={`h-4 w-4 ${
                      isLight ? "text-slate-400" : "text-slate-400"
                    }`}
                  />
                )}
                <span className={isLight ? "text-slate-800" : "text-white"}>
                  Pilih Semua ({cartItems.length} item)
                </span>
              </button>

              <span
                className={`text-xs font-medium ${
                  isLight ? "text-slate-500" : "text-slate-300"
                }`}
              >
                Centang item yang ingin dihitung
              </span>
            </div>

            {cartItems.length === 0 ? (
              <div
                className={`rounded-2xl border p-10 text-center backdrop-blur-xs ${
                  isLight
                    ? "border-slate-200 bg-white/90"
                    : "border-white/15 bg-slate-900/70"
                }`}
              >
                <p
                  className={`text-sm font-bold sm:text-base ${
                    isLight ? "text-slate-800" : "text-white"
                  }`}
                >
                  Keranjang estimasi masih kosong
                </p>
                <p
                  className={`mt-1 text-xs sm:text-sm ${
                    isLight ? "text-slate-600" : "text-slate-300"
                  }`}
                >
                  Klik tombol &ldquo;+ Keranjang&rdquo; di Katalog atau gunakan pilihan
                  cepat di atas.
                </p>
              </div>
            ) : (
              cartItems.map((item) => {
                const unitPrice = resolveJerseyPricePerDay(item);
                const qty = Math.max(1, Number(item.qty) || 1);
                const days = Math.max(1, Number(item.days) || 1);
                const subtotal = unitPrice * qty * days;
                const sizes =
                  Array.isArray(item.sizes) && item.sizes.length > 0
                    ? item.sizes
                    : ["S", "M", "L", "XL", "XXL"];

                return (
                  <div
                    key={item.cartKey}
                    className={`rounded-2xl border p-4 backdrop-blur-xs transition sm:p-5 ${
                      item.selected
                        ? isLight
                          ? "border-emerald-500/50 bg-white/95 shadow-xs"
                          : "border-emerald-400/40 bg-slate-900/80"
                        : isLight
                        ? "border-slate-200/80 bg-white/70 opacity-75"
                        : "border-white/10 bg-slate-900/50 opacity-75"
                    }`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      {/* Checkbox + Gambar + Info */}
                      <div className="flex items-start gap-3.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCartItem?.(item.cartKey, {
                              selected: !item.selected,
                            })
                          }
                          aria-label={`Pilih ${item.name}`}
                          className="mt-1 shrink-0"
                        >
                          {item.selected ? (
                            <CheckSquare
                              className={`h-5 w-5 ${
                                isLight ? "text-emerald-600" : "text-emerald-400"
                              }`}
                            />
                          ) : (
                            <Square className="h-5 w-5 text-slate-400" />
                          )}
                        </button>

                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-20 sm:w-20"
                          />
                        )}

                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3
                              className={`text-sm font-bold sm:text-base ${
                                isLight ? "text-slate-900" : "text-white"
                              }`}
                            >
                              {item.name}
                            </h3>
                            {item.category && (
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  isLight
                                    ? "bg-emerald-500/15 text-emerald-800"
                                    : "bg-emerald-400/15 text-emerald-300"
                                }`}
                              >
                                {item.category}
                              </span>
                            )}
                          </div>

                          <p
                            className={`text-xs font-semibold ${
                              isLight ? "text-emerald-700" : "text-emerald-300"
                            }`}
                          >
                            {formatRupiah(unitPrice)} / set / hari
                          </p>

                          {/* Pilihan Size */}
                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
                            <label
                              className={`text-xs ${
                                isLight ? "text-slate-500" : "text-slate-400"
                              }`}
                            >
                              Ukuran:
                            </label>
                            <select
                              value={item.size}
                              onChange={(e) =>
                                onUpdateCartItem?.(item.cartKey, {
                                  size: e.target.value,
                                })
                              }
                              className={`rounded-lg border px-2 py-1 text-xs font-bold outline-none ${
                                isLight
                                  ? "border-slate-200 bg-slate-100 text-slate-800"
                                  : "border-white/15 bg-slate-950/70 text-slate-100"
                              }`}
                            >
                              {sizes.map((sz) => (
                                <option key={sz} value={sz}>
                                  {sz}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Stepper Qty & Durasi Hari + Subtotal */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                        <div className="flex flex-wrap items-center gap-3">
                          {/* Stepper Jumlah Pcs */}
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`text-[11px] font-semibold ${
                                isLight ? "text-slate-500" : "text-slate-400"
                              }`}
                            >
                              Set:
                            </span>
                            <div
                              className={`inline-flex items-center rounded-lg border ${
                                isLight
                                  ? "border-slate-200 bg-slate-50"
                                  : "border-white/15 bg-slate-950/70"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCartItem?.(item.cartKey, {
                                    qty: Math.max(1, item.qty - 1),
                                  })
                                }
                                aria-label="Kurangi jumlah"
                                className="p-1.5 text-slate-400 transition hover:text-emerald-400"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span
                                className={`min-w-[1.75rem] text-center text-xs font-bold ${
                                  isLight ? "text-slate-900" : "text-white"
                                }`}
                              >
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCartItem?.(item.cartKey, {
                                    qty: item.qty + 1,
                                  })
                                }
                                aria-label="Tambah jumlah"
                                className="p-1.5 text-slate-400 transition hover:text-emerald-400"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>

                          {/* Stepper Durasi Hari */}
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`text-[11px] font-semibold ${
                                isLight ? "text-slate-500" : "text-slate-400"
                              }`}
                            >
                              Hari:
                            </span>
                            <div
                              className={`inline-flex items-center rounded-lg border ${
                                isLight
                                  ? "border-slate-200 bg-slate-50"
                                  : "border-white/15 bg-slate-950/70"
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCartItem?.(item.cartKey, {
                                    days: Math.max(1, item.days - 1),
                                  })
                                }
                                aria-label="Kurangi hari"
                                className="p-1.5 text-slate-400 transition hover:text-emerald-400"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span
                                className={`min-w-[1.75rem] text-center text-xs font-bold ${
                                  isLight ? "text-slate-900" : "text-white"
                                }`}
                              >
                                {item.days}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCartItem?.(item.cartKey, {
                                    days: item.days + 1,
                                  })
                                }
                                aria-label="Tambah hari"
                                className="p-1.5 text-slate-400 transition hover:text-emerald-400"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveCartItem?.(item.cartKey)}
                            aria-label={`Hapus ${item.name}`}
                            className="rounded-lg p-1.5 text-rose-400 transition hover:bg-rose-500/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p
                            className={`text-[11px] ${
                              isLight ? "text-slate-500" : "text-slate-400"
                            }`}
                          >
                            Subtotal ({qty} set × {days} hr)
                          </p>
                          <p
                            className={`text-sm font-extrabold sm:text-base ${
                              isLight ? "text-emerald-700" : "text-emerald-300"
                            }`}
                          >
                            {formatRupiah(subtotal)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Kolom Kanan: Ringkasan Estimasi Biaya */}
          <div className="lg:col-span-4">
            <div
              className={`rounded-2xl border p-6 backdrop-blur-xs ${
                isLight
                  ? "border-slate-200 bg-white/95 shadow-sm"
                  : "border-white/15 bg-slate-900/80"
              }`}
            >
              <h3
                className={`text-base font-extrabold sm:text-lg ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                Ringkasan Estimasi Sewa
              </h3>

              <div
                className={`mt-4 space-y-2.5 border-y py-4 text-xs sm:text-sm ${
                  isLight ? "border-slate-200" : "border-white/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={isLight ? "text-slate-600" : "text-slate-300"}>
                    Item Dipilih
                  </span>
                  <span
                    className={`font-bold ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {selectedItems.length} model ({totalPcs} set)
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className={isLight ? "text-slate-600" : "text-slate-300"}>
                    Cuci & Setrika
                  </span>
                  <span
                    className={`font-semibold ${
                      isLight ? "text-emerald-700" : "text-emerald-300"
                    }`}
                  >
                    Termasuk (Gratis)
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span
                  className={`text-sm font-semibold ${
                    isLight ? "text-slate-700" : "text-slate-200"
                  }`}
                >
                  Perkiraan Total
                </span>
                <span
                  className={`text-2xl font-extrabold ${
                    isLight ? "text-emerald-700" : "text-emerald-300"
                  }`}
                >
                  {formatRupiah(totalEstimate)}
                </span>
              </div>

              <p
                className={`mt-2 text-[11px] leading-relaxed ${
                  isLight ? "text-slate-500" : "text-slate-400"
                }`}
              >
                *Estimasi harga sebelum promo paket tim. Konfirmasi stok dan
                jadwal pengambilan langsung dengan admin via WhatsApp.
              </p>

              <motion.a
                href={checkoutWaHref}
                target={whatsappNumber ? "_blank" : undefined}
                rel={whatsappNumber ? "noreferrer" : undefined}
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
                  isLight
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  Checkout Estimasi ({selectedItems.length}) via WA
                </span>
              </motion.a>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}