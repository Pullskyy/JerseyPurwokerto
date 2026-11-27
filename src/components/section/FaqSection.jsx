import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import ScrollReveal from "../ui/ScrollReveal";

export default function FaqSection({ faqs = [], theme = "dark" }) {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const isLight = theme === "light";

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      id="faq"
      className="flex min-h-[540px] scroll-mt-20 items-center bg-transparent py-20 sm:py-24 lg:min-h-[600px] lg:py-28"
    >
      <ScrollReveal className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 text-center">
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${
              isLight
                ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800"
                : "border-emerald-400/35 bg-emerald-400/15 text-emerald-200"
            }`}
          >
            <HelpCircle
              className={`h-3.5 w-3.5 ${
                isLight ? "text-emerald-600" : "text-emerald-300"
              }`}
            />
            <span>Pertanyaan Umum</span>
          </div>
          <h2
            className={`text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            FAQ Sewa Jersey
          </h2>
          <p
            className={`mx-auto max-w-2xl text-sm sm:text-base ${
              isLight ? "text-slate-600" : "text-slate-200/85"
            }`}
          >
            Informasi singkat seputar booking, perawatan jersey, dan ketersediaan
            stok.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border backdrop-blur-xs ${
                  isLight
                    ? "border-slate-200 bg-white/95 shadow-xs"
                    : "border-white/15 bg-slate-900/70"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition ${
                    isLight ? "hover:bg-slate-50" : "hover:bg-white/5"
                  }`}
                >
                  <span
                    className={`text-sm font-semibold sm:text-base ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                    }
                    className={`shrink-0 ${
                      isLight ? "text-emerald-600" : "text-emerald-300"
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.span>
                </button>

                {isOpen && (
                  <div
                    className={`border-t px-5 py-4 text-sm leading-relaxed ${
                      isLight
                        ? "border-slate-200 text-slate-600"
                        : "border-white/10 text-slate-200/90"
                    }`}
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}