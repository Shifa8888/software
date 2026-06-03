import { motion } from "framer-motion";
import {
  Brain,
  Mic,
  Calendar,
  Mail,
  Zap,
  Lock,
  Globe,
  Sparkles,
  Layers,
  Bell,
  Workflow,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Contextual AI",
    description:
      "Aura learns your habits, priorities, and tone — to answer like a thoughtful colleague, not a robot.",
    color: "from-brand-500 to-aurora-violet",
    span: "md:col-span-2",
  },
  {
    icon: Mic,
    title: "Voice-first",
    description: "Just talk. Aura understands nuance, accents, and interruptions.",
    color: "from-aurora-pink to-aurora-amber",
    span: "",
  },
  {
    icon: Calendar,
    title: "Smart scheduling",
    description: "Time-zone aware, conflict-free, and respectful of your focus blocks.",
    color: "from-aurora-cyan to-brand-500",
    span: "",
  },
  {
    icon: Mail,
    title: "Inbox autopilot",
    description: "Triage, draft, and follow up — without losing the human touch.",
    color: "from-aurora-violet to-aurora-pink",
    span: "",
  },
  {
    icon: Workflow,
    title: "Automate anything",
    description:
      "Build multi-step workflows with a single prompt. No code, no drag-and-drop maze.",
    color: "from-aurora-lime to-aurora-cyan",
    span: "md:col-span-2",
  },
  {
    icon: Layers,
    title: "100+ integrations",
    description: "Notion, Slack, GitHub, Linear, Google Workspace, and many more — all native.",
    color: "from-aurora-amber to-aurora-pink",
    span: "",
  },
  {
    icon: Bell,
    title: "Proactive nudges",
    description: "Gentle reminders before deadlines, not after.",
    color: "from-brand-500 to-aurora-cyan",
    span: "",
  },
  {
    icon: Lock,
    title: "Private by design",
    description: "End-to-end encryption. Your data never trains anyone — including us.",
    color: "from-aurora-violet to-brand-500",
    span: "",
  },
  {
    icon: BarChart3,
    title: "Weekly insights",
    description: "See where your hours really went — and where the next ones should.",
    color: "from-aurora-pink to-aurora-violet",
    span: "",
  },
  {
    icon: Globe,
    title: "Works offline",
    description: "Core features available even on a flaky plane Wi-Fi.",
    color: "from-aurora-cyan to-aurora-lime",
    span: "",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 dot-bg opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-brand-300 mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Everything you need
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            A full assistant,{" "}
            <span className="gradient-text">not a chat box</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Built for people who want to think less about logistics and more about the
            work that matters.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.08 }}
              whileHover={{ y: -4 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 hover:border-white/20 transition-colors ${f.span}`}
            >
              {/* Hover glow */}
              <div
                className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${f.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
              />

              <div className="relative">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${f.color} shadow-lg`}
                >
                  <f.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-5 font-display text-lg sm:text-xl font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {f.description}
                </p>

                {f.span.includes("col-span-2") && (
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {["Always learning", "Privacy-first", "Cross-device", "Real-time"].map(
                      (t) => (
                        <div
                          key={t}
                          className="flex items-center gap-1.5 text-xs text-slate-300"
                        >
                          <Zap className="h-3 w-3 text-aurora-lime" />
                          {t}
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
