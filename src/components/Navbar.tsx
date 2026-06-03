import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X, Sparkles, Download } from "lucide-react";
import type { Page } from "../App";

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

type AnchorItem = { label: string; anchor: string };
type PageItem = { label: string; page: Page };

const homeAnchors: AnchorItem[] = [
  { label: "Features", anchor: "features" },
  { label: "Showcase", anchor: "showcase" },
  { label: "Pricing", anchor: "pricing" },
];

const pageLinks: PageItem[] = [
  { label: "About", page: "about" },
  { label: "Blog", page: "blog" },
  { label: "Help", page: "help" },
  { label: "Contact", page: "contact" },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (page: Page) => {
    onNavigate(page);
    setOpen(false);
    // Scroll to top is handled by App.tsx via useEffect
  };

  const handleAnchor = (anchor: string) => {
    if (currentPage !== "home") {
      onNavigate("home");
      // Wait for page to render, then scroll
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      const el = document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  const handleGetStarted = () => {
    handleAnchor("download");
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-500`}
      >
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-500 ${
            scrolled ? "glass shadow-2xl shadow-black/20" : "bg-transparent"
          }`}
        >
          {/* Logo */}
          <motion.button
            onClick={() => handleNav("home")}
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-2.5"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-500 to-aurora-violet blur-md opacity-60" />
              <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 via-aurora-violet to-aurora-pink">
                <Sparkles className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Aura
            </span>
          </motion.button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Home anchor links (always work, switch to home if needed) */}
            {homeAnchors.map((a) => (
              <button
                key={a.label}
                onClick={() => handleAnchor(a.anchor)}
                className="px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {a.label}
              </button>
            ))}

            {/* Page links */}
            {pageLinks.map((p) => (
              <button
                key={p.label}
                onClick={() => handleNav(p.page)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  currentPage === p.page
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {p.label}
                {currentPage === p.page && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute -mt-3 ml-1 inline-block h-1 w-1 rounded-full bg-aurora-cyan"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => alert("Sign in flow — demo only. In production this would open the login modal.")}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Sign in
            </button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleGetStarted}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/30"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-aurora-violet to-aurora-pink transition-transform duration-500 group-hover:translate-x-0" />
              <span className="relative flex items-center gap-2">
                <Download className="h-4 w-4" />
                Get Aura
              </span>
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl glass-light text-white"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="m"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -10, height: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="lg:hidden mt-2 overflow-hidden"
            >
              <div className="glass rounded-2xl p-4 space-y-1">
                {/* Home anchor links */}
                <div className="px-4 pt-1 pb-2 text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Sections
                </div>
                {homeAnchors.map((a, i) => (
                  <motion.button
                    key={a.label}
                    onClick={() => handleAnchor(a.anchor)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="block w-full text-left rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-white"
                  >
                    {a.label}
                  </motion.button>
                ))}

                <div className="px-4 pt-3 pb-2 text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                  Pages
                </div>
                {pageLinks.map((p, i) => (
                  <motion.button
                    key={p.label}
                    onClick={() => handleNav(p.page)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (homeAnchors.length + i) * 0.04 }}
                    className={`flex w-full items-center justify-between text-left rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-white/5 ${
                      currentPage === p.page
                        ? "bg-white/5 text-white"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    {p.label}
                    {currentPage === p.page && (
                      <span className="h-1.5 w-1.5 rounded-full bg-aurora-cyan" />
                    )}
                  </motion.button>
                ))}

                <motion.button
                  onClick={handleGetStarted}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-aurora-violet px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Get Aura Free
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
