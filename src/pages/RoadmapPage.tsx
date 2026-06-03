import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Sparkles,
  Rocket,
  Mic,
  Languages,
  Boxes,
  Shield,
  Users,
  Workflow,
  Brain,
  Calendar,
} from "lucide-react";
import PageHero from "../components/PageHero";

const columns = [
  {
    status: "Done",
    color: "from-aurora-lime to-aurora-cyan",
    dotColor: "bg-aurora-lime",
    items: [
      { icon: Mic, title: "Voice mode v2", desc: "Faster, more natural conversations" },
      { icon: Users, title: "Team workspaces", desc: "Up to 10 people per workspace" },
      { icon: Workflow, title: "Smart automations", desc: "Build workflows with a prompt" },
    ],
  },
  {
    status: "In progress",
    color: "from-aurora-amber to-aurora-pink",
    dotColor: "bg-aurora-amber",
    items: [
      { icon: Brain, title: "Aura Intelligence 2.5", desc: "Even better context & memory" },
      { icon: Calendar, title: "Smart calendar 2.0", desc: "Time-zone aware, conflict-free" },
      { icon: Boxes, title: "Plugin system", desc: "Community-built extensions" },
    ],
  },
  {
    status: "Planned",
    color: "from-brand-500 to-aurora-violet",
    dotColor: "bg-brand-400",
    items: [
      { icon: Languages, title: "14 new languages", desc: "Spanish, French, German, more" },
      { icon: Shield, title: "On-device AI", desc: "Your data never leaves your device" },
      { icon: Rocket, title: "Aura for Teams Pro", desc: "Built for orgs of 100+" },
    ],
  },
];

const votedFeatures = [
  { title: "Slack integration deep-dive", votes: 4218, status: "Building it" },
  { title: "Custom AI personalities", votes: 3105, status: "In review" },
  { title: "Mobile widgets", votes: 2890, status: "Planned" },
  { title: "Apple Watch app", votes: 2456, status: "Considering" },
  { title: "Read-later for research", votes: 1823, status: "Planned" },
];

export default function RoadmapPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <PageHero
        badge="Roadmap"
        badgeIcon={<Rocket className="h-3.5 w-3.5" />}
        title={
          <>
            Where Aura is <span className="gradient-text">heading next</span>
          </>
        }
        subtitle="A live look at what we're building, what's next, and what you've asked for. Vote on features you'd love to see."
      />

      {/* Kanban */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {columns.map((col, i) => (
              <motion.div
                key={col.status}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-white/[0.01] p-5"
              >
                <div className="flex items-center gap-2 mb-5 pb-4 border-b border-white/10">
                  <div className={`h-2 w-2 rounded-full ${col.dotColor}`} />
                  <h3 className="font-display text-lg font-semibold text-white">
                    {col.status}
                  </h3>
                  <span className="ml-auto text-xs text-slate-500">
                    {col.items.length} items
                  </span>
                </div>

                <div className="space-y-3">
                  {col.items.map((it, j) => (
                    <motion.div
                      key={it.title}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: j * 0.05 }}
                      whileHover={{ y: -2 }}
                      className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-4 hover:border-white/20 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${col.color}`}
                        >
                          <it.icon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">
                            {it.title}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-400">
                            {it.desc}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top voted features */}
      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-pink mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              Community
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Top voted features
            </h2>
            <p className="mt-2 text-slate-400">
              You asked, we're listening. Vote on what you'd love to see next.
            </p>
          </motion.div>

          <div className="space-y-3">
            {votedFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-4 hover:border-white/20 transition-all"
              >
                <button className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl glass-light group-hover:bg-gradient-to-br group-hover:from-brand-500/20 group-hover:to-aurora-violet/20 transition-colors">
                  <span className="text-base font-bold text-white">{f.votes.toLocaleString()}</span>
                  <span className="text-[8px] uppercase text-slate-500">votes</span>
                </button>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{f.title}</div>
                </div>
                <div
                  className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                    f.status === "Building it"
                      ? "bg-aurora-lime/20 text-aurora-lime"
                      : f.status === "In review"
                      ? "bg-aurora-amber/20 text-aurora-amber"
                      : f.status === "Planned"
                      ? "bg-aurora-cyan/20 text-aurora-cyan"
                      : "bg-slate-500/20 text-slate-300"
                  }`}
                >
                  {f.status === "Building it" ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : (
                    <Clock className="h-3 w-3" />
                  )}
                  {f.status}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
