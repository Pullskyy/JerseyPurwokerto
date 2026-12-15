import { useEffect, useMemo, useRef, useState } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";
import CatalogSection from "./components/section/CatalogSection";
import CartEstimatorSection from "./components/section/CartEstimatorSection";
import PricingSection from "./components/section/PricingSection";
import LocationSection from "./components/section/LocationSection";
import FaqSection from "./components/section/FaqSection";
import JerseyDetailModal from "./components/ui/JerseyDetailModal";
import AdminLogin from "./components/admin/AdminLogin";
import AdminPanel from "./components/admin/AdminPanel";
import { isSupabaseConfigured, supabase } from "./lib/supabaseClient";
import { signOutAdmin, verifyAdminSession } from "./lib/adminAuth";
import { businessInfo } from "./data/business";
import { jerseyCategories, jerseys as initialJerseys } from "./data/jerseys";
import { pricingPlans } from "./data/pricing";
import { faqs } from "./data/faq";

const SECTION_THEMES_DARK = {
  home: {
    base: "#0B1D26",
    glowA: "rgba(16, 185, 129, 0.24)",
    glowB: "rgba(56, 189, 248, 0.20)",
  },
  profile: {
    base: "#0B2620",
    glowA: "rgba(20, 184, 166, 0.26)",
    glowB: "rgba(52, 211, 153, 0.18)",
  },
  catalog: {
    base: "#0E1C36",
    glowA: "rgba(59, 130, 246, 0.25)",
    glowB: "rgba(16, 185, 129, 0.18)",
  },
  cart: {
    base: "#0C242D",
    glowA: "rgba(16, 185, 129, 0.26)",
    glowB: "rgba(14, 165, 233, 0.20)",
  },
  pricing: {
    base: "#1B1738",
    glowA: "rgba(139, 92, 246, 0.25)",
    glowB: "rgba(45, 212, 191, 0.18)",
  },
  location: {
    base: "#0A2530",
    glowA: "rgba(6, 182, 212, 0.26)",
    glowB: "rgba(16, 185, 129, 0.20)",
  },
  faq: {
    base: "#0C1929",
    glowA: "rgba(16, 185, 129, 0.22)",
    glowB: "rgba(99, 102, 241, 0.18)",
  },
};

const SECTION_THEMES_LIGHT = {
  home: {
    base: "#F0F7F4",
    glowA: "rgba(16, 185, 129, 0.18)",
    glowB: "rgba(56, 189, 248, 0.16)",
  },
  profile: {
    base: "#ECFDF5",
    glowA: "rgba(20, 184, 166, 0.18)",
    glowB: "rgba(52, 211, 153, 0.14)",
  },
  catalog: {
    base: "#EFF6FF",
    glowA: "rgba(59, 130, 246, 0.16)",
    glowB: "rgba(16, 185, 129, 0.14)",
  },
  cart: {
    base: "#ECFEFF",
    glowA: "rgba(16, 185, 129, 0.18)",
    glowB: "rgba(14, 165, 233, 0.15)",
  },
  pricing: {
    base: "#F5F3FF",
    glowA: "rgba(139, 92, 246, 0.16)",
    glowB: "rgba(45, 212, 191, 0.14)",
  },
  location: {
    base: "#F0F9FF",
    glowA: "rgba(6, 182, 212, 0.16)",
    glowB: "rgba(16, 185, 129, 0.14)",
  },
  faq: {
    base: "#F8FAFC",
    glowA: "rgba(16, 185, 129, 0.15)",
    glowB: "rgba(99, 102, 241, 0.12)",
  },
};

const NAV_SECTION_IDS = [
  "home",
  "profile",
  "catalog",
  "cart",
  "pricing",
  "location",
  "faq",
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState(
    jerseyCategories[0] || "All"
  );
  const [selectedJersey, setSelectedJersey] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const [isAdminOpen, setIsAdminOpen] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.location.hash === "#admin";
  });
  const [adminUser, setAdminUser] = useState(null);
  const [isCheckingAdminAuth, setIsCheckingAdminAuth] = useState(
    isSupabaseConfigured
  );
  const [adminAuthError, setAdminAuthError] = useState("");
  const [jerseys, setJerseys] = useState(() => {
    if (typeof window === "undefined") return initialJerseys;
    try {
      const saved = window.localStorage.getItem("jerseyku-jerseys");
      return saved ? JSON.parse(saved) : initialJerseys;
    } catch {
      return initialJerseys;
    }
  });
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("jerseyku-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });

  // Inisialisasi keranjang estimasi dengan item pertama dari katalog agar langsung interaktif
  const [cartItems, setCartItems] = useState(() => {
    const first = jerseys[0];
    if (!first) return [];
    const defaultSize =
      Array.isArray(first.sizes) && first.sizes.includes("L")
        ? "L"
        : first.sizes?.[0] || "L";
    return [
      {
        cartKey: `${first.id ?? first.name}-${defaultSize}`,
        id: first.id ?? first.name,
        name: first.name,
        category: first.category,
        image: first.image,
        pricePerDay: Number(first.pricePerDay) || 15000,
        sizes: first.sizes || ["S", "M", "L", "XL", "XXL"],
        size: defaultSize,
        qty: 1,
        days: 1,
        selected: true,
      },
    ];
  });

  const [scrollStops, setScrollStops] = useState([
    0, 0.16, 0.33, 0.5, 0.67, 0.84, 1,
  ]);

  const isManualScrollingRef = useRef(false);
  const scrollLockTimeoutRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const isLight = theme === "light";
  const themePalette = isLight ? SECTION_THEMES_LIGHT : SECTION_THEMES_DARK;

  useEffect(() => {
    window.localStorage.setItem("jerseyku-theme", theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("jerseyku-jerseys", JSON.stringify(jerseys));
  }, [jerseys]);

  useEffect(() => {
    let isMounted = true;

    const syncAdminSession = async () => {
      if (!isSupabaseConfigured || !supabase) {
        if (isMounted) setIsCheckingAdminAuth(false);
        return;
      }

      const { user, error } = await verifyAdminSession();
      if (!isMounted) return;

      setAdminUser(user);
      if (error) setAdminAuthError(error);
      setIsCheckingAdminAuth(false);
    };

    syncAdminSession();

    if (!isSupabaseConfigured || !supabase) {
      return () => {
        isMounted = false;
      };
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        if (isMounted) setAdminUser(null);
      } else if (event === "SIGNED_IN" || event === "TOKEN_REFRESHED") {
        syncAdminSession();
      }
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === "#admin") {
        setIsAdminOpen(true);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const handleOpenAdmin = () => {
    setIsAdminOpen(true);
  };

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === "#admin") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const handleAdminLogin = (user) => {
    setAdminAuthError("");
    setAdminUser(user);
  };

  const handleAdminLogout = async () => {
    await signOutAdmin();
    setAdminUser(null);
    setAdminAuthError("");
  };

  const handleAddJersey = (newJersey) => {
    setJerseys((prev) => [
      { ...newJersey, id: Date.now() },
      ...prev,
    ]);
  };

  const handleUpdateJersey = (id, updates) => {
    setJerseys((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  };

  const handleDeleteJersey = (id) => {
    setJerseys((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetJerseys = () => {
    setJerseys(initialJerseys);
    window.localStorage.removeItem("jerseyku-jerseys");
  };

  const handleAddToCart = (jersey, preferredSize) => {
    if (!jersey) return;
    const size =
      preferredSize ||
      (Array.isArray(jersey.sizes) && jersey.sizes.includes("L")
        ? "L"
        : jersey.sizes?.[0] || "L");
    const cartKey = `${jersey.id ?? jersey.name}-${size}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, qty: item.qty + 1, selected: true }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: jersey.id ?? jersey.name,
          name: jersey.name,
          category: jersey.category,
          image: jersey.image,
          pricePerDay: Number(jersey.pricePerDay) || 15000,
          sizes: jersey.sizes || ["S", "M", "L", "XL", "XXL"],
          size,
          qty: 1,
          days: 1,
          selected: true,
        },
      ];
    });
  };

  const handleUpdateCartItem = (cartKey, updates) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartKey === cartKey ? { ...item, ...updates } : item
      )
    );
  };

  const handleRemoveCartItem = (cartKey) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleToggleSelectAll = (selected) => {
    setCartItems((prev) => prev.map((item) => ({ ...item, selected })));
  };

  const { scrollYProgress } = useScroll();

  const baseColors = NAV_SECTION_IDS.map((id) => themePalette[id].base);
  const glowAColors = NAV_SECTION_IDS.map((id) => themePalette[id].glowA);
  const glowBColors = NAV_SECTION_IDS.map((id) => themePalette[id].glowB);

  const interpolatedBaseBg = useTransform(scrollYProgress, scrollStops, baseColors);
  const interpolatedGlowA = useTransform(scrollYProgress, scrollStops, glowAColors);
  const interpolatedGlowB = useTransform(scrollYProgress, scrollStops, glowBColors);

  const filteredJerseys = useMemo(() => {
    if (selectedCategory === "All" || selectedCategory === "Semua") {
      return jerseys;
    }
    return jerseys.filter((item) => item.category === selectedCategory);
  }, [jerseys, selectedCategory]);

  const handleSelectSection = (id) => {
    setActiveSection(id);
    isManualScrollingRef.current = true;

    if (scrollLockTimeoutRef.current) {
      clearTimeout(scrollLockTimeoutRef.current);
    }
    scrollLockTimeoutRef.current = setTimeout(() => {
      isManualScrollingRef.current = false;
    }, 750);
  };

  useEffect(() => {
    const computeStops = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;

      const rawStops = NAV_SECTION_IDS.map((id, index) => {
        if (index === 0) return 0;
        if (index === NAV_SECTION_IDS.length - 1) return 1;

        const el = document.getElementById(id);
        if (!el) return index / (NAV_SECTION_IDS.length - 1);

        const targetScroll = Math.max(0, el.offsetTop - window.innerHeight * 0.22);
        return Math.min(1, targetScroll / maxScroll);
      });

      const monotonicStops = rawStops.reduce((acc, val, idx) => {
        if (idx === 0) return [0];
        const prev = acc[idx - 1];
        const nextVal = Math.min(1, Math.max(val, prev + 0.01));
        return [...acc, nextVal];
      }, []);

      monotonicStops[monotonicStops.length - 1] = 1;
      setScrollStops(monotonicStops);
    };

    const syncActiveByPosition = () => {
      if (isManualScrollingRef.current) return;

      const scrollPosition = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollPosition + viewportHeight >= docHeight - 48) {
        setActiveSection(NAV_SECTION_IDS[NAV_SECTION_IDS.length - 1]);
        return;
      }

      const triggerLine = scrollPosition + Math.min(220, viewportHeight * 0.28);
      let currentId = NAV_SECTION_IDS[0];

      for (const id of NAV_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= triggerLine) {
          currentId = id;
        }
      }

      setActiveSection(currentId);
    };

    const handleResizeOrLayout = () => {
      computeStops();
      syncActiveByPosition();
    };

    const resizeObserver = new ResizeObserver(() => {
      computeStops();
    });
    resizeObserver.observe(document.body);

    window.addEventListener("scroll", syncActiveByPosition, { passive: true });
    window.addEventListener("resize", handleResizeOrLayout, { passive: true });

    computeStops();
    syncActiveByPosition();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", syncActiveByPosition);
      window.removeEventListener("resize", handleResizeOrLayout);
      if (scrollLockTimeoutRef.current) {
        clearTimeout(scrollLockTimeoutRef.current);
      }
    };
  }, [filteredJerseys.length, cartItems.length]);

  const fallbackTheme = themePalette[activeSection] || themePalette.home;

  if (isAdminOpen) {
    return (
      <MotionConfig reducedMotion="user">
        {isCheckingAdminAuth ? (
          <div
            className={`flex min-h-screen items-center justify-center px-4 ${
              isLight
                ? "bg-slate-50 text-slate-900"
                : "bg-[#08131B] text-slate-50"
            }`}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/25 bg-slate-900/70 px-5 py-3.5 text-sm font-semibold text-slate-200">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-400 border-t-transparent" />
              <span>Memverifikasi sesi admin...</span>
            </div>
          </div>
        ) : adminUser ? (
          <AdminPanel
            adminUser={adminUser}
            business={businessInfo}
            jerseys={jerseys}
            categories={jerseyCategories}
            onAddJersey={handleAddJersey}
            onUpdateJersey={handleUpdateJersey}
            onDeleteJersey={handleDeleteJersey}
            onResetJerseys={handleResetJerseys}
            onClose={handleCloseAdmin}
            onLogout={handleAdminLogout}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        ) : (
          <AdminLogin
            brandName={businessInfo.brandName}
            onLoginSuccess={handleAdminLogin}
            onClose={handleCloseAdmin}
            initialError={adminAuthError}
            theme={theme}
          />
        )}
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-screen overflow-x-clip antialiased transition-colors duration-300 ${
          isLight
            ? "text-slate-900 selection:bg-emerald-500/20 selection:text-emerald-900"
            : "text-slate-50 selection:bg-emerald-400/30 selection:text-emerald-200"
        }`}
      >
        <motion.div
          aria-hidden="true"
          style={{
            backgroundColor: prefersReduced
              ? fallbackTheme.base
              : interpolatedBaseBg,
          }}
          className="pointer-events-none fixed inset-0 -z-20"
        />

        <motion.div
          aria-hidden="true"
          style={{
            backgroundColor: prefersReduced
              ? fallbackTheme.glowA
              : interpolatedGlowA,
          }}
          className="pointer-events-none fixed -left-32 -top-32 -z-10 h-[34rem] w-[34rem] rounded-full blur-[130px]"
        />

        <motion.div
          aria-hidden="true"
          style={{
            backgroundColor: prefersReduced
              ? fallbackTheme.glowB
              : interpolatedGlowB,
          }}
          className="pointer-events-none fixed -bottom-36 -right-32 -z-10 h-[36rem] w-[36rem] rounded-full blur-[140px]"
        />

        <Navbar
          brandName={businessInfo.brandName}
          whatsappNumber={businessInfo.whatsappNumber}
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          cartCount={cartItems.length}
          onOpenAdmin={handleOpenAdmin}
        />

        <main>
          <HeroSection business={businessInfo} theme={theme} />
          <ProfileSection business={businessInfo} theme={theme} />
          <CatalogSection
            categories={jerseyCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            jerseys={filteredJerseys}
            onSelectJersey={setSelectedJersey}
            onAddToCart={handleAddToCart}
            whatsappNumber={businessInfo.whatsappNumber}
            theme={theme}
          />
          <CartEstimatorSection
            jerseys={jerseys}
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onUpdateCartItem={handleUpdateCartItem}
            onRemoveCartItem={handleRemoveCartItem}
            onToggleSelectAll={handleToggleSelectAll}
            whatsappNumber={businessInfo.whatsappNumber}
            theme={theme}
          />
          <PricingSection
            plans={pricingPlans}
            whatsappNumber={businessInfo.whatsappNumber}
            theme={theme}
          />
          <LocationSection business={businessInfo} theme={theme} />
          <FaqSection faqs={faqs} theme={theme} />
        </main>

        <Footer
          business={businessInfo}
          theme={theme}
          onOpenAdmin={handleOpenAdmin}
        />

        <JerseyDetailModal
          jersey={selectedJersey}
          onClose={() => setSelectedJersey(null)}
          onAddToCart={handleAddToCart}
          whatsappNumber={businessInfo.whatsappNumber}
          theme={theme}
        />
      </div>
    </MotionConfig>
  );
}