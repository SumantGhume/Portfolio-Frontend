import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Sun, Moon, Menu, X, Lock, LayoutDashboard, Code2 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { useAuth } from "../../context/AuthContext";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Navbar({ brandName = "Sumant.dev" }) {
  const { isDark, toggleTheme } = useTheme();
  const { isAuthenticated } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(item.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          scrolled ? "glass-nav py-3" : "py-4"
        }`}
      >
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] origin-left scroll-progress z-50"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 via-amber-500 to-teal-500 dark:from-sky-400 dark:to-indigo-500 flex items-center justify-center shadow-md shadow-orange-500/25 dark:shadow-sky-500/25">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-stone-900 dark:text-slate-100">
              {brandName}
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 p-1 rounded-full theme-card">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                  active === item.id
                    ? "text-white"
                    : "text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white"
                }`}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 dark:from-sky-500 dark:to-indigo-500 shadow-sm"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ rotate: 18, scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={isDark ? "Switch to Light Theme" : "Switch to Moonlight Dark Theme"}
              className="p-2.5 rounded-xl theme-card text-orange-600 dark:text-sky-300 transition"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>

            <Link
              to={isAuthenticated ? "/admin" : "/login"}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide theme-card text-stone-700 dark:text-slate-200 hover:text-teal-700 dark:hover:text-sky-300 transition"
            >
              {isAuthenticated ? (
                <>
                  <LayoutDashboard className="w-3.5 h-3.5 text-teal-600 dark:text-sky-400" />
                  Dashboard
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-orange-500 dark:text-sky-400" />
                  Admin
                </>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden p-2.5 rounded-xl theme-card text-stone-800 dark:text-slate-100"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-[68px] inset-x-4 z-40 md:hidden rounded-2xl theme-card p-3.5 shadow-2xl space-y-1"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  active === item.id
                    ? "bg-teal-50 dark:bg-sky-500/15 text-teal-700 dark:text-sky-300"
                    : "text-stone-700 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800/60"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 border-t border-stone-200 dark:border-slate-700">
              <Link
                to={isAuthenticated ? "/admin" : "/login"}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl btn-primary text-sm font-semibold"
              >
                {isAuthenticated ? (
                  <>
                    <LayoutDashboard className="w-4 h-4" />
                    Open Dashboard
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Admin Login
                  </>
                )}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
