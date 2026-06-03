import { motion } from "framer-motion";
import { Sparkles, History, Tag, ArrowRight } from "lucide-react";
import PageHero from "../components/PageHero";

const releases = [
  {
    version: "3.0.0",
    date: "March 18, 2026",
    badge: "Latest",
    badgeColor: "from-aurora-lime to-aurora-cyan",
    title: "Voice-first redesign & Aura Intelligence 2",
    description:
      "Our biggest release ever. Native voice mode, proactive suggestions, redesigned interface, and a new AI model that understands you 3x better.",
    changes: [
      { type: "new", text: "Voice mode with natural conversation flow" },
      { type: "new", text: "Aura Intelligence 2 — 3x better context understanding" },
      { type: "new", text: "Weekly Insights reports" },
      { type: "improved", text: "50% faster response time" },
      { type: "improved", text: "New dark theme with 6 accent colors" },
      { type: "fixed", text: "Calendar sync edge cases on iOS 17" },
    ],
  },
  {
    version: "2.8.0",
    date: "February 12, 2026",
    badge: "Stable",
    badgeColor: "from-brand-500 to-aurora-violet",
    title: "Smart automations & workflows",
    description:
      "Build multi-step workflows with a single prompt. New automation templates for common tasks.",
    changes: [
      { type: "new", text: "Automation builder with templates" },
      { type: "new", text: "50+ new integration triggers" },
      { type: "new", text: "Scheduled actions" },
      { type: "improved", text: "Notification grouping" },
    ],
  },
  {
    version: "2.7.2",
    date: "January 28, 2026",
    badge: "Patch",
    badgeColor: "from-slate-400 to-slate-500",
    title: "Stability & performance",
    description: "Bug fixes and performance improvements across all platforms.",
    changes: [
      { type: "fixed", text: "Memory leak on long-running sessions" },
      { type: "fixed", text: "Crashes when syncing large contacts lists" },
      { type: "improved", text: "Faster cold start on mobile" },
    ],
  },
  {
    version: "2.7.0",
    date: "January 10, 2026",
    badge: "Feature",
    badgeColor: "from-aurora-cyan to-brand-500",
    title: "Team workspaces",
    description:
      "Shared workspaces for teams up to 10 people. Centralized billing and admin controls.",
    changes: [
      { type: "new", text: "Shared team workspaces" },
      { type: "new", text: "Admin console" },
      { type: "new", text: "Centralized billing" },
      { type: "new", text: "SSO with Google & Microsoft" },
    ],
  },
  {
    version: "2.6.0",
    date: "December 15, 2025",
    badge: "Feature",
    badgeColor: "from-aurora-pink to-aurora-amber",
    title: "Holiday updates & gift mode",
    description: "Seasonal features and a new way to share Aura with friends and family.",
    changes: [
      { type: "new", text: "Gift Aura to friends and family" },
      { type: "new", text: "Holiday-themed conversation starters" },
      { type: "improved", text: "Onboarding for new users" },
    ],
  },
];

const typeStyles: Record<string, { bg: string; text: string; label: string }> = {
  new: { bg: "bg-aurora-lime/20", text: "text-aurora-lime", label: "NEW" },
  improved: { bg: "bg-aurora-cyan/20", text: "text-aurora-cyan", label: "IMPROVED" },
  fixed: { bg: "bg-aurora-pink/20", text: "text-aurora-pink", label: "FIXED" },
};

export default function ChangelogPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <PageHero
        badge="Changelog"
        badgeIcon={<History className="h-3.5 w-3.5" />}
        title={
          <>
            What's <span className="gradient-text">new in Aura</span>
          </>
        }
        subtitle="Every update, every fix, every shiny new feature. We ship fast and tell you about it."
      />

      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {releases.map((r, i) => (
              <motion.div
                key={r.version}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 sm:p-8"
              >
                {r.badge === "Latest" && (
                  <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-r from-aurora-lime/20 to-aurora-cyan/20 opacity-50 blur-xl" />
                )}

                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <div
                      className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${r.badgeColor} px-3 py-1 text-xs font-bold text-slate-900`}
                    >
                      <Tag className="h-3 w-3" />
                      v{r.version}
                    </div>
                    <div
                      className={`inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium ${
                        r.badge === "Latest" ? "text-aurora-lime" : "text-slate-400"
                      }`}
                    >
                      {r.badge}
                    </div>
                    <span className="text-xs text-slate-500">{r.date}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {r.title}
                  </h2>
                  <p className="mt-2 text-slate-300 leading-relaxed">{r.description}</p>

                  <div className="mt-5 space-y-2">
                    {r.changes.map((c, j) => {
                      const s = typeStyles[c.type];
                      return (
                        <div key={j} className="flex items-start gap-3 text-sm">
                          <span
                            className={`shrink-0 inline-block rounded-full ${s.bg} ${s.text} px-2 py-0.5 text-[10px] font-bold tracking-wider mt-0.5`}
                          >
                            {s.label}
                          </span>
                          <span className="text-slate-300">{c.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="#"
              className="group inline-flex items-center gap-2 rounded-full glass-light px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10"
            >
              <Sparkles className="h-4 w-4 text-aurora-amber" />
              Subscribe to release notes
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
