import { motion } from "framer-motion";
import {
  Sparkles,
  Heart,
  Globe,
  Users,
  Target,
  Lightbulb,
  Shield,
  Zap,
  Code2,
  Briefcase,
  GraduationCap,
  Building2,
} from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Human first",
    description: "We build technology that respects attention, time, and dignity.",
  },
  {
    icon: Lightbulb,
    title: "Curious forever",
    description: "We learn from our users every day and ship the answers fast.",
  },
  {
    icon: Shield,
    title: "Trust by default",
    description: "Encryption, transparency, and zero dark patterns — full stop.",
  },
  {
    icon: Zap,
    title: "Speed matters",
    description: "Every interaction should feel instant. We optimize for that.",
  },
];

const team = [
  { name: "Elena Vasquez", role: "Co-founder & CEO", initial: "E", color: "from-aurora-pink to-aurora-amber" },
  { name: "Hiro Tanaka", role: "Co-founder & CTO", initial: "H", color: "from-brand-500 to-aurora-violet" },
  { name: "Aria Singh", role: "Head of Design", initial: "A", color: "from-aurora-cyan to-brand-500" },
  { name: "Marcus Chen", role: "Head of Engineering", initial: "M", color: "from-aurora-lime to-aurora-cyan" },
  { name: "Sofia Park", role: "Head of AI Research", initial: "S", color: "from-aurora-violet to-aurora-pink" },
  { name: "Liam O'Brien", role: "Head of Growth", initial: "L", color: "from-aurora-amber to-aurora-pink" },
];

const timeline = [
  { year: "2022", title: "Founded in San Francisco", description: "Two ex-Apple engineers, one big idea." },
  { year: "2023", title: "Seed round: $12M", description: "Backed by Sequoia, Index, and a few angels who believed." },
  { year: "2024", title: "Aura 1.0 launches", description: "100K users in 90 days. The start of something." },
  { year: "2025", title: "Series A: $40M", description: "We expanded to Berlin and Tokyo." },
  { year: "2026", title: "2.4M+ people trust Aura", description: "Available on every device, in 14 languages." },
];

const useCases = [
  { icon: Briefcase, label: "Founders & Execs", color: "from-aurora-pink to-aurora-amber" },
  { icon: Code2, label: "Developers", color: "from-brand-500 to-aurora-violet" },
  { icon: GraduationCap, label: "Students", color: "from-aurora-cyan to-brand-500" },
  { icon: Building2, label: "Enterprise teams", color: "from-aurora-lime to-aurora-cyan" },
];

export default function AboutPage() {
  return (
    <div className="pt-28 sm:pt-32">
      {/* Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 left-1/4 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="absolute top-40 right-1/4 h-96 w-96 rounded-full bg-aurora-pink/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-pink mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              Our story
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              We're building a future where{" "}
              <span className="gradient-text">software thinks with you</span>, not for you.
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed">
              Aura started in 2022 with a simple question: what if your tools actually
              understood how you work? Today, 2.4 million people use Aura to spend less
              time on logistics and more time on what matters.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/10 to-aurora-violet/5 p-8 sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-violet">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-white">
                Our mission
              </h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                To give every person on the planet an intelligent, private, and
                deeply-personal assistant — one that frees them to do the work only
                they can do.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-aurora-pink/10 to-aurora-amber/5 p-8 sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-aurora-pink to-aurora-amber">
                <Globe className="h-6 w-6 text-white" />
              </div>
              <h2 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-white">
                Our vision
              </h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                A world where the average person gets back a full day every week — to
                create, rest, connect, and live — because their assistant handles the
                rest.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 dot-bg opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-lime mb-4">
              <Heart className="h-3.5 w-3.5" />
              What we believe
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Our values
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 hover:border-white/20 transition-all"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-violet">
                  <v.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-cyan mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              Milestones
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Our journey
            </h2>
          </motion.div>

          <div className="mt-16 relative">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-500/40 to-transparent" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex items-center gap-6 mb-12 ${
                  i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                <div className="flex-1 ml-12 sm:ml-0">
                  <div
                    className={`rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 ${
                      i % 2 === 0 ? "sm:text-right" : "sm:text-left"
                    }`}
                  >
                    <div className="font-display text-2xl font-bold gradient-text">
                      {item.year}
                    </div>
                    <div className="mt-1 font-semibold text-white">{item.title}</div>
                    <div className="mt-1 text-sm text-slate-400">
                      {item.description}
                    </div>
                  </div>
                </div>

                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 flex">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-brand-500/40 blur-md animate-pulse" />
                    <div className="relative h-4 w-4 rounded-full bg-gradient-to-br from-brand-400 to-aurora-violet border-2 border-slate-950" />
                  </div>
                </div>

                <div className="hidden sm:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 sm:py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-aurora-violet/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-amber mb-4">
              <Users className="h-3.5 w-3.5" />
              The people
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Meet the team
            </h2>
            <p className="mt-4 text-slate-300">
              48 humans across 3 timezones, united by one mission.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] flex items-center justify-center">
                  <div className={`absolute inset-0 bg-gradient-to-br ${m.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                  <div
                    className={`relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-gradient-to-br ${m.color} text-3xl sm:text-4xl font-bold text-white`}
                  >
                    {m.initial}
                  </div>
                </div>
                <div className="mt-3 text-center">
                  <div className="text-sm font-semibold text-white">{m.name}</div>
                  <div className="text-xs text-slate-400">{m.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              Built for{" "}
              <span className="gradient-text">every kind of work</span>
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {useCases.map((u, i) => (
              <motion.div
                key={u.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 hover:border-white/20 transition-all"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${u.color}`}
                >
                  <u.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {u.label}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
