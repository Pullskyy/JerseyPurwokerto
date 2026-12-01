import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, MessageCircle, Moon, Shield, ShoppingBag, Sun, X } from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

const NAV_ITEMS = [
  { id: "home", label: "Beranda", href: "#home" },
  { id: "profile", label: "Profil", href: "#profile" },
  { id: "catalog", label: "Katalog", href: "#catalog" },
  { id: "cart", label: "Keranjang", href: "#cart" },
  { id: "pricing", label: "Harga", href: "#pricing" },
  { id: "location", label: "Lokasi", href: "#location" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

export default function Navbar({
  brandName = "JerseyKu Purwokerto",
  whatsappNumber,
  activeSection = "home",
  onSelectSection,
  theme = "dark",
  onToggleTheme,
  cartCount = 0,
  onOpenAdmin,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  const waHref = whatsappNumber
    ? buildWhatsAppUrl(
        whatsappNumber,
        "Halo Admin JerseyKu, saya ingin menyewa jersey olahraga di Purwokerto."
      )
    : "#location";

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onSelectSection?.(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
        isLight
          ? "border-slate-200/80 bg-white/80 text-slate-900"
          : "border-white/10 bg-slate-950/75 text-white"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className={`text-base font-extrabold tracking-tight transition sm:text-lg ${
            isLight
              ? "text-slate-900 hover:text-emerald-600"
              : "text-white hover:text-emerald-300"
          }`}
        >
          {brandName}
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi Utama"
          onMouseLeave={() => setHoveredId(null)}
          className={`hidden items-center gap-1 rounded-full border p-1 lg:flex ${
            isLight
              ? "border-slate-200 bg-slate-100/85"
              : "border-white/10 bg-white/5"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const isHovered = hoveredId === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={() => setHoveredId(item.id)}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors xl:text-sm ${
                  isActive
                    ? isLight
                      ? "text-white"
                      : "text-slate-950"
                    : isHovered
                    ? isLight
                      ? "text-emerald-700"
                      : "text-emerald-200"
                    : isLight
                    ? "text-slate-600 hover:text-slate-900"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {isHovered && !isActive && (
                  <motion.span
                    layoutId="navbar-hover-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 450, damping: 34 }
                    }
                    className={`pointer-events-none absolute inset-0 rounded-full ${
                      isLight ? "bg-slate-200/70" : "bg-white/10"
                    }`}
                  />
                )}

                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                            mass: 0.75,
                          }
                    }
                    className={`pointer-events-none absolute inset-0 rounded-full shadow-sm ${
                      isLight
                        ? "bg-emerald-600 shadow-emerald-600/25"
                        : "bg-emerald-400 shadow-emerald-400/35"
                    }`}
                  />
                )}

                <span className="relative z-10">{item.label}</span>
                {item.id === "cart" && cartCount > 0 && (
                  <span
                    className={`relative z-10 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                      isActive
                        ? isLight
                          ? "bg-white text-emerald-700"
                          : "bg-slate-950 text-emerald-300"
                        : isLight
                        ? "bg-emerald-600 text-white"
                        : "bg-emerald-400 text-slate-950"
                    }`}
                  >
                    {cartCount}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions: Cart Shortcut, Theme Toggle, Booking WA, Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Tombol Shortcut Keranjang */}
          <a
            href="#cart"
            onClick={() => handleNavClick("cart")}
            aria-label="Lihat keranjang estimasi sewa"
            className={`relative inline-flex h-9 w-9 items-center justify-center rounded-xl border transition ${
              isLight
                ? "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                : "border-white/15 bg-white/5 text-slate-100 hover:bg-white/10"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span
                className={`absolute -right-1.5 -top-1.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                  isLight
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-400 text-slate-950"
                }`}
              >
                {cartCount}
              </span>
            )}
          </a>

          {/* Toggle Mode Gelap / Terang */}
          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileHover={prefersReduced ? undefined : { scale: 1.06 }}
            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
            aria-label={isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang"}
            title={isLight ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang"}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition ${
              isLight
                ? "border-slate-200 bg-slate-100 text-amber-600 hover:bg-slate-200"
                : "border-white/15 bg-white/5 text-amber-300 hover:bg-white/10"
            }`}
          >
            {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </motion.button>

          {/* Tombol Admin Panel */}
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Buka Panel Admin"
              title="Panel Admin"
              className={`hidden h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition sm:inline-flex ${
                isLight
                  ? "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                  : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              <Shield className="h-3.5 w-3.5 text-emerald-500" />
              <span>Admin</span>
            </button>
          )}

          {/* Booking WA */}
          <motion.a
            href={waHref}
            target={whatsappNumber ? "_blank" : undefined}
            rel={whatsappNumber ? "noreferrer" : undefined}
            whileHover={prefersReduced ? undefined : { scale: 1.04 }}
            whileTap={prefersReduced ? undefined : { scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 24 }}
            className={`hidden items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors sm:inline-flex xl:text-sm ${
              isLight
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Booking WA</span>
          </motion.a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex items-center justify-center rounded-xl border p-2 transition lg:hidden ${
              isLight
                ? "border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200"
                : "border-white/15 bg-white/5 text-slate-100 hover:bg-white/10"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div
          className={`border-t px-4 py-3 backdrop-blur-md lg:hidden ${
            isLight
              ? "border-slate-200 bg-white/95"
              : "border-white/10 bg-slate-950/95"
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? isLight
                        ? "bg-emerald-600 text-white"
                        : "bg-emerald-400 text-slate-950"
                      : isLight
                      ? "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === "cart" && cartCount > 0 && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${
                        isActive
                          ? isLight
                            ? "bg-white text-emerald-700"
                            : "bg-slate-950 text-emerald-300"
                          : isLight
                          ? "bg-emerald-600 text-white"
                          : "bg-emerald-400 text-slate-950"
                      }`}
                    >
                      {cartCount}
                    </span>
                  )}
                </a>
              );
            })}
            {onOpenAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAdmin();
                }}
                className={`mt-1 inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                  isLight
                    ? "border-slate-200 bg-slate-100 text-slate-800 hover:bg-slate-200"
                    : "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                }`}
              >
                <Shield className="h-4 w-4 text-emerald-500" />
                <span>Panel Admin</span>
              </button>
            )}

            <a
              href={waHref}
              target={whatsappNumber ? "_blank" : undefined}
              rel={whatsappNumber ? "noreferrer" : undefined}
              onClick={() => setMobileOpen(false)}
              className={`mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                isLight
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>Booking via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}