import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  LogOut,
  Moon,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Shirt,
  Store,
  Sun,
  Trash2,
  X,
} from "lucide-react";
import {
  INITIAL_DEMO_ORDERS,
  ORDER_STATUS_OPTIONS,
} from "../../data/adminDemo";
import {
  STANDARD_JERSEY_PRICE_PER_DAY,
  resolveJerseyPricePerDay,
} from "../../data/jerseys";

const ALL_SIZES = ["S", "M", "L", "XL", "XXL"];

const formatRupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount || 0);

const STATUS_BADGE_MAP = {
  "Menunggu Konfirmasi":
    "border-amber-400/35 bg-amber-400/15 text-amber-300 light:bg-amber-50 light:text-amber-800",
  "Sedang Disewa":
    "border-sky-400/35 bg-sky-400/15 text-sky-300",
  Selesai:
    "border-emerald-400/35 bg-emerald-400/15 text-emerald-300",
  Dibatalkan:
    "border-rose-400/35 bg-rose-400/15 text-rose-300",
};

const EMPTY_FORM = {
  name: "",
  category: "Football",
  pricePerDay: STANDARD_JERSEY_PRICE_PER_DAY,
  sizes: ["M", "L", "XL"],
  image: "",
  description: "",
};

export default function AdminPanel({
  adminUser,
  business,
  jerseys = [],
  categories = ["Football", "Training", "Retro"],
  onAddJersey,
  onUpdateJersey,
  onDeleteJersey,
  onResetJerseys,
  onClose,
  onLogout,
  theme = "dark",
  onToggleTheme,
}) {
  const [activeTab, setActiveTab] = useState("catalog");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingJersey, setEditingJersey] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [orders, setOrders] = useState(INITIAL_DEMO_ORDERS);
  const [toast, setToast] = useState("");

  const isLight = theme === "light";

  const availableCategories = useMemo(
    () => categories.filter((c) => c !== "All" && c !== "Semua"),
    [categories]
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const filteredJerseys = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return jerseys;
    return jerseys.filter(
      (item) =>
        item.name?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q)
    );
  }, [jerseys, searchQuery]);

  const stats = useMemo(() => {
    const totalJerseys = jerseys.length;
    const avgPrice =
      totalJerseys > 0
        ? Math.round(
            jerseys.reduce(
              (sum, j) => sum + resolveJerseyPricePerDay(j),
              0
            ) / totalJerseys
          )
        : STANDARD_JERSEY_PRICE_PER_DAY;
    const activeOrders = orders.filter(
      (o) =>
        o.status === "Menunggu Konfirmasi" || o.status === "Sedang Disewa"
    ).length;
    const totalRevenue = orders
      .filter((o) => o.status !== "Dibatalkan")
      .reduce((sum, o) => sum + (Number(o.totalEstimate) || 0), 0);

    return { totalJerseys, avgPrice, activeOrders, totalRevenue };
  }, [jerseys, orders]);

  const openCreateForm = () => {
    setEditingJersey(null);
    setFormData({
      ...EMPTY_FORM,
      category: availableCategories[0] || "Football",
    });
    setIsFormOpen(true);
  };

  const openEditForm = (jersey) => {
    setEditingJersey(jersey);
    setFormData({
      name: jersey.name || "",
      category: jersey.category || availableCategories[0] || "Football",
      pricePerDay: resolveJerseyPricePerDay(jersey),
      sizes: Array.isArray(jersey.sizes) ? jersey.sizes : ["M", "L", "XL"],
      image: jersey.image || "",
      description: jersey.description || "",
    });
    setIsFormOpen(true);
  };

  const handleToggleSize = (size) => {
    setFormData((prev) => {
      const exists = prev.sizes.includes(size);
      const nextSizes = exists
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size];
      return { ...prev, sizes: nextSizes };
    });
  };

  const handleSaveJersey = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const payload = {
      name: formData.name.trim(),
      category: formData.category,
      pricePerDay: STANDARD_JERSEY_PRICE_PER_DAY,
      sizes: formData.sizes.length > 0 ? formData.sizes : ["L"],
      image:
        formData.image.trim() ||
        "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80",
      description: formData.description.trim(),
    };

    if (editingJersey) {
      onUpdateJersey?.(editingJersey.id, payload);
      showToast(`Jersey "${payload.name}" berhasil diperbarui.`);
    } else {
      onAddJersey?.(payload);
      showToast(`Jersey "${payload.name}" berhasil ditambahkan ke katalog.`);
    }
    setIsFormOpen(false);
    setEditingJersey(null);
  };

  const handleDelete = (jersey) => {
    onDeleteJersey?.(jersey.id);
    showToast(`Jersey "${jersey.name}" dihapus dari katalog.`);
  };

  const handleOrderStatusChange = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    showToast(`Status pesanan ${orderId} diubah menjadi "${nextStatus}".`);
  };

  return (
    <div
      className={`min-h-screen transition-colors ${
        isLight ? "bg-slate-50 text-slate-900" : "bg-[#08131B] text-slate-50"
      }`}
    >
      {/* Top Bar */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          isLight
            ? "border-slate-200 bg-white/90"
            : "border-white/10 bg-slate-950/85"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                isLight
                  ? "border-emerald-600/25 bg-emerald-50 text-emerald-700"
                  : "border-emerald-400/30 bg-emerald-400/15 text-emerald-300"
              }`}
            >
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight sm:text-base">
                Admin Panel — {business?.brandName || "JerseyKu Purwokerto"}
              </h1>
              <p
                className={`text-[11px] sm:text-xs ${
                  isLight ? "text-slate-500" : "text-slate-400"
                }`}
              >
                Login sebagai{" "}
                <span className="font-semibold text-emerald-500">
                  {adminUser?.email || "admin@jerseyku.id"}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang"}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                isLight
                  ? "border-slate-200 bg-slate-100 text-amber-600 hover:bg-slate-200"
                  : "border-white/15 bg-white/5 text-amber-300 hover:bg-white/10"
              }`}
            >
              {isLight ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                isLight
                  ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                  : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lihat Website</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                isLight
                  ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                  : "border-rose-400/30 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25"
              }`}
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {/* Toast notification */}
        {toast && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold sm:text-sm ${
              isLight
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-emerald-400/30 bg-emerald-400/15 text-emerald-200"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Stats Overview */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Total Koleksi Jersey",
              value: `${stats.totalJerseys} Model`,
              sub: "Tampil di katalog utama",
            },
            {
              label: "Tarif Sewa / Set / Hari",
              value: formatRupiah(stats.avgPrice),
              sub: "Berlaku sama semua varian",
            },
            {
              label: "Pesanan Aktif (Demo)",
              value: `${stats.activeOrders} Pesanan`,
              sub: "Menunggu & sedang disewa",
            },
            {
              label: "Estimasi Omzet (Demo)",
              value: formatRupiah(stats.totalRevenue),
              sub: "Akumulasi pesanan valid",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border p-5 ${
                isLight
                  ? "border-slate-200 bg-white shadow-xs"
                  : "border-white/10 bg-slate-900/70"
              }`}
            >
              <p
                className={`text-xs font-semibold ${
                  isLight ? "text-slate-500" : "text-slate-400"
                }`}
              >
                {stat.label}
              </p>
              <p className="mt-1.5 text-xl font-extrabold tracking-tight sm:text-2xl">
                {stat.value}
              </p>
              <p
                className={`mt-1 text-[11px] ${
                  isLight ? "text-slate-500" : "text-slate-400"
                }`}
              >
                {stat.sub}
              </p>
            </div>
          ))}
        </section>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "catalog", label: "Kelola Katalog", icon: Shirt },
            { id: "orders", label: "Pesanan Sewa (Demo)", icon: ClipboardList },
            { id: "business", label: "Info Bisnis", icon: Store },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? isLight
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-emerald-400 text-slate-950 shadow-sm"
                    : isLight
                    ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    : "border border-white/10 bg-slate-900/70 text-slate-200 hover:bg-white/10"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: CATALOG CRUD */}
        {activeTab === "catalog" && (
          <section className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama atau kategori jersey..."
                  className={`w-full rounded-xl border py-2.5 pl-10 pr-3.5 text-xs outline-none transition sm:text-sm ${
                    isLight
                      ? "border-slate-200 bg-white text-slate-900 focus:border-emerald-500"
                      : "border-white/15 bg-slate-900/70 text-white placeholder:text-slate-500 focus:border-emerald-400"
                  }`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetJerseys?.();
                    showToast("Data katalog dikembalikan ke default.");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                    isLight
                      ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                      : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Default</span>
                </button>

                <button
                  type="button"
                  onClick={openCreateForm}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    isLight
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                  }`}
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah Jersey</span>
                </button>
              </div>
            </div>

            <div
              className={`overflow-hidden rounded-2xl border ${
                isLight
                  ? "border-slate-200 bg-white"
                  : "border-white/10 bg-slate-900/70"
              }`}
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead
                    className={`border-b text-[11px] uppercase tracking-wider ${
                      isLight
                        ? "border-slate-200 bg-slate-50 text-slate-500"
                        : "border-white/10 bg-slate-950/60 text-slate-400"
                    }`}
                  >
                    <tr>
                      <th className="px-4 py-3.5">Jersey</th>
                      <th className="px-4 py-3.5">Kategori</th>
                      <th className="px-4 py-3.5">Harga / Set / Hari</th>
                      <th className="px-4 py-3.5">Ukuran</th>
                      <th className="px-4 py-3.5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody
                    className={`divide-y ${
                      isLight ? "divide-slate-200" : "divide-white/10"
                    }`}
                  >
                    {filteredJerseys.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-8 text-center text-slate-400"
                        >
                          Tidak ada jersey yang cocok dengan pencarian.
                        </td>
                      </tr>
                    ) : (
                      filteredJerseys.map((item) => (
                        <tr
                          key={item.id ?? item.name}
                          className={
                            isLight
                              ? "hover:bg-slate-50/80"
                              : "hover:bg-white/[0.03]"
                          }
                        >
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="h-11 w-14 shrink-0 rounded-lg object-cover"
                              />
                              <div>
                                <p className="font-bold">{item.name}</p>
                                <p
                                  className={`line-clamp-1 max-w-xs text-[11px] ${
                                    isLight ? "text-slate-500" : "text-slate-400"
                                  }`}
                                >
                                  {item.description}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                                isLight
                                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                  : "border-emerald-400/30 bg-emerald-400/15 text-emerald-200"
                              }`}
                            >
                              {item.category}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-bold">
                            {formatRupiah(resolveJerseyPricePerDay(item))}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex flex-wrap gap-1">
                              {(item.sizes || []).map((sz) => (
                                <span
                                  key={sz}
                                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                    isLight
                                      ? "bg-slate-100 text-slate-700"
                                      : "bg-white/10 text-slate-200"
                                  }`}
                                >
                                  {sz}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditForm(item)}
                                aria-label={`Edit ${item.name}`}
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                                  isLight
                                    ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                                    : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                                }`}
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(item)}
                                aria-label={`Hapus ${item.name}`}
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                                  isLight
                                    ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
                                    : "border-rose-400/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                                }`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: DEMO ORDERS */}
        {activeTab === "orders" && (
          <section className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 ${
                    isLight
                      ? "border-slate-200 bg-white shadow-xs"
                      : "border-white/10 bg-slate-900/70"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-emerald-500">
                        {order.id}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                          isLight
                            ? "border-slate-200 bg-slate-100 text-slate-800"
                            : STATUS_BADGE_MAP[order.status] ||
                              "border-white/15 bg-white/10 text-slate-200"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base font-bold">
                        {order.customerName}
                      </h3>
                      <p
                        className={`text-xs ${
                          isLight ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        {order.phone} • {order.date}
                      </p>
                    </div>

                    <div
                      className={`rounded-xl border p-3 text-xs ${
                        isLight
                          ? "border-slate-200 bg-slate-50"
                          : "border-white/10 bg-slate-950/60"
                      }`}
                    >
                      <p className="font-semibold">{order.jerseyName}</p>
                      <p
                        className={`mt-1 ${
                          isLight ? "text-slate-600" : "text-slate-300"
                        }`}
                      >
                        Size {order.size} • {order.qty} pcs × {order.days} hari
                      </p>
                      <p className="mt-1 text-emerald-500 font-extrabold">
                        Total: {formatRupiah(order.totalEstimate)}
                      </p>
                      <p
                        className={`mt-1 text-[11px] ${
                          isLight ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
                        Lokasi: {order.pickupSpot}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10">
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Ubah Status
                    </label>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleOrderStatusChange(order.id, e.target.value)
                      }
                      className={`w-full rounded-xl border px-3 py-2 text-xs font-semibold outline-none ${
                        isLight
                          ? "border-slate-200 bg-white text-slate-800"
                          : "border-white/15 bg-slate-950 text-slate-100"
                      }`}
                    >
                      {ORDER_STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TAB 3: BUSINESS INFO */}
        {activeTab === "business" && business && (
          <section
            className={`rounded-2xl border p-6 ${
              isLight
                ? "border-slate-200 bg-white"
                : "border-white/10 bg-slate-900/70"
            }`}
          >
            <h2 className="text-lg font-extrabold">Informasi Toko Aktif</h2>
            <p
              className={`mt-1 text-xs sm:text-sm ${
                isLight ? "text-slate-600" : "text-slate-400"
              }`}
            >
              Data ini bersumber dari{" "}
              <code className="font-mono text-emerald-500">
                src/data/business.js
              </code>
              .
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { label: "Nama Brand", value: business.brandName },
                { label: "Nomor WhatsApp", value: business.whatsappNumber },
                { label: "Jam Operasional", value: business.hours },
                { label: "Alamat", value: business.address },
              ].map((row) => (
                <div
                  key={row.label}
                  className={`rounded-xl border p-4 ${
                    isLight
                      ? "border-slate-200 bg-slate-50"
                      : "border-white/10 bg-slate-950/60"
                  }`}
                >
                  <dt
                    className={`text-xs font-semibold ${
                      isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </main>

      {/* Modal Form Tambah / Edit Jersey */}
      {isFormOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingJersey ? "Edit Jersey" : "Tambah Jersey"}
          onClick={() => setIsFormOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border p-6 shadow-2xl ${
              isLight
                ? "border-slate-200 bg-white text-slate-900"
                : "border-white/15 bg-slate-900 text-slate-50"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-extrabold">
                {editingJersey ? "Edit Jersey" : "Tambah Jersey Baru"}
              </h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Tutup form"
                className={`rounded-full p-1.5 transition ${
                  isLight ? "hover:bg-slate-100" : "hover:bg-white/10"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveJersey} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Nama Jersey
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, name: e.target.value }))
                  }
                  placeholder="Contoh: Jersey Futsal Pro Purwokerto"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                    isLight
                      ? "border-slate-200 bg-slate-50 focus:border-emerald-500"
                      : "border-white/15 bg-slate-950 text-white focus:border-emerald-400"
                  }`}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Kategori
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, category: e.target.value }))
                    }
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                      isLight
                        ? "border-slate-200 bg-slate-50"
                        : "border-white/15 bg-slate-950 text-white"
                    }`}
                  >
                    {availableCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold">
                    Harga Sewa / Set / Hari (Rp)
                  </label>
                  <input
                    type="number"
                    readOnly
                    value={STANDARD_JERSEY_PRICE_PER_DAY}
                    aria-readonly="true"
                    className={`w-full cursor-not-allowed rounded-xl border px-3.5 py-2.5 text-sm font-semibold outline-none ${
                      isLight
                        ? "border-slate-200 bg-slate-100 text-slate-700"
                        : "border-white/15 bg-slate-950/70 text-slate-300"
                    }`}
                  />
                  <p
                    className={`mt-1 text-[11px] ${
                      isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    Tarif tetap Rp10.000/set/hari untuk semua varian jersey.
                  </p>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold">
                  Ukuran Tersedia
                </label>
                <div className="flex flex-wrap gap-2">
                  {ALL_SIZES.map((sz) => {
                    const checked = formData.sizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => handleToggleSize(sz)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                          checked
                            ? isLight
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : "border-emerald-400 bg-emerald-400 text-slate-950"
                            : isLight
                            ? "border-slate-200 bg-slate-100 text-slate-700"
                            : "border-white/15 bg-slate-950 text-slate-300"
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  URL Gambar (Opsional)
                </label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, image: e.target.value }))
                  }
                  placeholder="https://images.unsplash.com/..."
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                    isLight
                      ? "border-slate-200 bg-slate-50"
                      : "border-white/15 bg-slate-950 text-white"
                  }`}
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold">
                  Deskripsi Singkat
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, description: e.target.value }))
                  }
                  placeholder="Keterangan bahan, motif, atau detail jersey..."
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none ${
                    isLight
                      ? "border-slate-200 bg-slate-50"
                      : "border-white/15 bg-slate-950 text-white"
                  }`}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className={`rounded-xl border px-4 py-2.5 text-xs font-bold transition ${
                    isLight
                      ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                      : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                  }`}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className={`rounded-xl px-5 py-2.5 text-xs font-bold transition ${
                    isLight
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                  }`}
                >
                  {editingJersey ? "Simpan Perubahan" : "Tambahkan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
