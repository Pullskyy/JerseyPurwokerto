import { motion, useReducedMotion } from "framer-motion";
import { MapPin, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { buildWhatsAppUrl } from "../../utils/whatsapp";

export default function Footer({ business, theme = "dark", onOpenAdmin }) {
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  if (!business) return null;

  const waHref = buildWhatsAppUrl(
    business.whatsappNumber,
    "Halo Admin JerseyKu, saya ingin menyewa jersey olahraga di Purwokerto."
  );

  const navLinks = [
    { label: "Beranda", href: "#home" },
    { label: "Profil", href: "#profile" },
    { label: "Katalog", href: "#catalog" },
    { label: "Keranjang", href: "#cart" },
    { label: "Harga", href: "#pricing" },
    { label: "Lokasi", href: "#location" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <footer
      id="contact"
      className={`scroll-mt-20 border-t py-14 backdrop-blur-xs sm:py-16 ${
        isLight
          ? "border-slate-200 bg-white/85 text-slate-700"
          : "border-white/10 bg-slate-950/60 text-slate-200"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          <div className="space-y-4 md:col-span-5">
            <a
              href="#home"
              className={`inline-block text-lg font-extrabold tracking-tight transition sm:text-xl ${
                isLight
                  ? "text-slate-900 hover:text-emerald-600"
                  : "text-white hover:text-emerald-300"
              }`}
            >
              {business.brandName || "JerseyKu Purwokerto"}
            </a>
            <p
              className={`text-xs leading-relaxed sm:text-sm ${
                isLight ? "text-slate-600" : "text-slate-300"
              }`}
            >
              {business.description}
            </p>
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                isLight
                  ? "border-emerald-600/25 bg-emerald-50 text-emerald-800"
                  : "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
              }`}
            >
              <ShieldCheck
                className={`h-3.5 w-3.5 ${
                  isLight ? "text-emerald-600" : "text-emerald-300"
                }`}
              />
              <span>Bersih, Wangi & Siap Pakai</span>
            </div>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3
              className={`text-xs font-bold uppercase tracking-wider ${
                isLight ? "text-emerald-700" : "text-emerald-300"
              }`}
            >
              Navigasi
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`transition ${
                      isLight
                        ? "text-slate-600 hover:text-emerald-700"
                        : "text-slate-300 hover:text-emerald-300"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5 md:col-span-4">
            <h3
              className={`text-xs font-bold uppercase tracking-wider ${
                isLight ? "text-emerald-700" : "text-emerald-300"
              }`}
            >
              Kontak & Basecamp
            </h3>

            {business.address && (
              <div
                className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                  isLight ? "text-slate-600" : "text-slate-300"
                }`}
              >
                <MapPin
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isLight ? "text-emerald-600" : "text-emerald-300"
                  }`}
                />
                <span>{business.address}</span>
              </div>
            )}

            {business.hours && (
              <div
                className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                  isLight ? "text-slate-600" : "text-slate-300"
                }`}
              >
                <Clock
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isLight ? "text-sky-600" : "text-sky-300"
                  }`}
                />
                <span>{business.hours}</span>
              </div>
            )}

            <div className="pt-1">
              <motion.a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                transition={{ type: "spring", stiffness: 380, damping: 24 }}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition sm:w-auto sm:text-sm ${
                  isLight
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-emerald-400 text-slate-950 hover:bg-emerald-300"
                }`}
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat Admin via WhatsApp</span>
              </motion.a>
            </div>
          </div>
        </div>

        <div
          className={`mt-10 flex flex-col items-center justify-between gap-3 border-t pt-6 text-center text-xs sm:flex-row sm:text-left ${
            isLight
              ? "border-slate-200 text-slate-500"
              : "border-white/10 text-slate-400"
          }`}
        >
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {business.brandName || "JerseyKu Purwokerto"}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>Sewa Jersey Olahraga • Purwokerto</span>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className={`font-semibold underline-offset-4 transition hover:underline ${
                  isLight
                    ? "text-emerald-700 hover:text-emerald-800"
                    : "text-emerald-300 hover:text-emerald-200"
                }`}
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}