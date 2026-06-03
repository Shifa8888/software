import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import HelpPage from "./pages/HelpPage";
import ChangelogPage from "./pages/ChangelogPage";
import RoadmapPage from "./pages/RoadmapPage";
import CareersPage from "./pages/CareersPage";
import PressPage from "./pages/PressPage";
import CommunityPage from "./pages/CommunityPage";
import GuidesPage from "./pages/GuidesPage";
import ApiPage from "./pages/ApiPage";
import StatusPage from "./pages/StatusPage";
import PrivacyPage from "./pages/PrivacyPage";
import TermsPage from "./pages/TermsPage";
import SecurityPage from "./pages/SecurityPage";
import CookiesPage from "./pages/CookiesPage";
import DpaPage from "./pages/DpaPage";

export type Page =
  | "home"
  | "about"
  | "blog"
  | "contact"
  | "help"
  | "changelog"
  | "roadmap"
  | "careers"
  | "press"
  | "community"
  | "guides"
  | "api"
  | "status"
  | "privacy"
  | "terms"
  | "security"
  | "cookies"
  | "dpa";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const handleNavigate = (p: Page) => {
    setPage(p);
  };

  // Scroll to top whenever page changes
  useEffect(() => {
    // Disable smooth scroll temporarily so it happens instantly
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    // Restore smooth scroll for in-page anchors
    requestAnimationFrame(() => {
      html.style.scrollBehavior = prev || "";
    });
  }, [page]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050511] text-white selection:bg-brand-500/40">
      {/* Global ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-brand-600/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[500px] w-[500px] rounded-full bg-aurora-violet/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-aurora-pink/5 blur-3xl" />
      </div>

      <div className="relative z-10">
        <Navbar currentPage={page} onNavigate={handleNavigate} />
        <AnimatePresence mode="wait">
          <motion.main
            key={page}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {page === "home" && <HomePage onNavigate={handleNavigate} />}
            {page === "about" && <AboutPage />}
            {page === "blog" && <BlogPage />}
            {page === "contact" && <ContactPage />}
            {page === "help" && <HelpPage />}
            {page === "changelog" && <ChangelogPage />}
            {page === "roadmap" && <RoadmapPage />}
            {page === "careers" && <CareersPage />}
            {page === "press" && <PressPage />}
            {page === "community" && <CommunityPage />}
            {page === "guides" && <GuidesPage />}
            {page === "api" && <ApiPage />}
            {page === "status" && <StatusPage />}
            {page === "privacy" && <PrivacyPage />}
            {page === "terms" && <TermsPage />}
            {page === "security" && <SecurityPage />}
            {page === "cookies" && <CookiesPage />}
            {page === "dpa" && <DpaPage />}
          </motion.main>
        </AnimatePresence>
        <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}
