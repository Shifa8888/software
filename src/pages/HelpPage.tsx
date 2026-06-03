import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronDown,
  HelpCircle,
  BookOpen,
  MessageSquare,
  Sparkles,
  ArrowRight,
  Mail,
} from "lucide-react";

const categories = [
  {
    icon: BookOpen,
    title: "Getting started",
    color: "from-brand-500 to-aurora-violet",
    articles: [
      "Install Aura on your Mac",
      "Install Aura on Windows",
      "Set up your first conversation",
      "Connect your calendar and email",
      "Invite your team",
    ],
  },
  {
    icon: Sparkles,
    title: "Features & tips",
    color: "from-aurora-pink to-aurora-amber",
    articles: [
      "Master voice mode",
      "Build your first automation",
      "Use weekly insights",
      "Customize your focus schedule",
      "Keyboard shortcuts cheat sheet",
    ],
  },
  {
    icon: HelpCircle,
    title: "Troubleshooting",
    color: "from-aurora-cyan to-brand-500",
    articles: [
      "Why isn't voice mode working?",
      "Sync issues between devices",
      "Recover deleted conversations",
      "Fix notification problems",
      "Reset your password",
    ],
  },
  {
    icon: MessageSquare,
    title: "Account & billing",
    color: "from-aurora-lime to-aurora-cyan",
    articles: [
      "Update your subscription",
      "Cancel anytime",
      "Refund policy",
      "Switch plans",
      "Manage team seats",
    ],
  },
];

const faqs = [
  {
    q: "Is Aura really free?",
    a: "Yes — our Free plan is free forever, with no credit card required. You get 100 tasks per month, basic AI conversations, and access to both mobile and desktop apps. Upgrade to Pro when you need more.",
  },
  {
    q: "How does Aura protect my privacy?",
    a: "Your data is end-to-end encrypted. We never train our models on your conversations. You can delete your data at any time, and we undergo regular third-party security audits. Our full privacy promise is in our Trust Center.",
  },
  {
    q: "Which platforms do you support?",
    a: "Aura runs natively on macOS (Apple Silicon + Intel), Windows 10/11, iOS 15+, and Android 10+. We also have a fully-featured web app for when you're on a different machine.",
  },
  {
    q: "Can I use Aura offline?",
    a: "Yes. Core features like viewing your schedule, tasks, and notes work completely offline. Voice mode and AI conversations require a connection, but we cache everything so you're never stuck waiting.",
  },
  {
    q: "Do you offer team or enterprise plans?",
    a: "Absolutely. Our Team plan starts at $24/user/month and includes shared workspaces, admin controls, and SSO. Enterprise customers get custom data residency, dedicated support, and custom AI training.",
  },
  {
    q: "How long does it take to set up?",
    a: "Most people are up and running in under 2 minutes. Install, sign in, and start a conversation — Aura learns as you go. We also have a 5-minute quick start guide if you want the full tour.",
  },
];

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [query, setQuery] = useState("");

  return (
    <div className="pt-28 sm:pt-32">
      {/* Hero */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 left-1/4 h-96 w-96 rounded-full bg-aurora-cyan/15 blur-3xl" />
          <div className="absolute top-40 right-1/4 h-96 w-96 rounded-full bg-aurora-violet/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-lime mb-6">
              <HelpCircle className="h-3.5 w-3.5" />
              Help Center
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              How can we <span className="gradient-text">help you?</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Search our guides, browse FAQs, or reach out to our friendly team.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for answers..."
                className="w-full rounded-2xl border border-white/10 bg-white/[0.04] pl-14 pr-4 py-4 text-base text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-transparent"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
              <span>Popular:</span>
              {["Install", "Voice mode", "Pricing", "Privacy", "Team setup"].map((t) => (
                <button
                  key={t}
                  onClick={() => setQuery(t)}
                  className="rounded-full glass-light px-2.5 py-1 hover:bg-white/10 transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Browse by topic
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 hover:border-white/20 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${cat.color}`}
                  >
                    <cat.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {cat.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {cat.articles.map((a) => (
                    <li key={a}>
                      <a
                        href="#"
                        className="group/link flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
                      >
                        <span>{a}</span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover/link:opacity-100 group-hover/link:translate-x-0" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 dot-bg opacity-20" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-pink mb-3">
              <HelpCircle className="h-3.5 w-3.5" />
              FAQs
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Frequently asked
            </h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((f, i) => (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01]"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-medium text-white">{f.q}</span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full glass-light"
                  >
                    <ChevronDown className="h-4 w-4 text-slate-300" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-5 text-sm text-slate-300 leading-relaxed">
                        {f.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Still need help? */}
      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-aurora-pink/10 to-aurora-violet/5 p-8 sm:p-12 text-center"
          >
            <div className="pointer-events-none absolute -top-20 left-1/4 h-60 w-60 rounded-full bg-aurora-pink/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 right-1/4 h-60 w-60 rounded-full bg-aurora-violet/20 blur-3xl" />

            <div className="relative">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-pink to-aurora-violet mx-auto">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                Still need help?
              </h2>
              <p className="mt-3 text-slate-300 max-w-md mx-auto">
                Our team is real humans, replying fast. Drop us a line and we'll get back
                to you within 24 hours.
              </p>
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                href="mailto:support@aura.app"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-xl shadow-white/10"
              >
                <Mail className="h-4 w-4" />
                Email support
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
