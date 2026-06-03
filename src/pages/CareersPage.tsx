import { motion } from "framer-motion";
import { Briefcase, MapPin, Heart, Globe, Coffee, Sparkles, ArrowRight, Users } from "lucide-react";
import PageHero from "../components/PageHero";

const perks = [
  { icon: Heart, title: "Health & wellness", desc: "Full medical, dental, vision + mental health support" },
  { icon: Globe, title: "Work from anywhere", desc: "Remote-first with optional offices in SF, Berlin, Tokyo" },
  { icon: Coffee, title: "Unlimited PTO", desc: "Take the time you need. We mean it." },
  { icon: Users, title: "Equity for all", desc: "Every team member owns a piece of what we build" },
  { icon: Sparkles, title: "Learning budget", desc: "$2,500/year for books, courses, conferences" },
  { icon: Briefcase, title: "Top-tier gear", desc: "MacBook Pro, 4K display, and the tools you need" },
];

const openings = [
  { title: "Senior AI Engineer", team: "AI Research", loc: "Remote / SF", type: "Full-time" },
  { title: "Staff Product Designer", team: "Design", loc: "Remote / Berlin", type: "Full-time" },
  { title: "Frontend Engineer (Mobile)", team: "Engineering", loc: "Remote", type: "Full-time" },
  { title: "Developer Advocate", team: "Marketing", loc: "Remote / NYC", type: "Full-time" },
  { title: "Customer Success Manager", team: "Customer", loc: "Remote / London", type: "Full-time" },
  { title: "Site Reliability Engineer", team: "Engineering", loc: "Remote / Tokyo", type: "Full-time" },
  { title: "Content Marketing Lead", team: "Marketing", loc: "Remote", type: "Full-time" },
  { title: "Security Engineer", team: "Security", loc: "Remote / SF", type: "Full-time" },
];

export default function CareersPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <PageHero
        badge="We're hiring"
        badgeIcon={<Briefcase className="h-3.5 w-3.5" />}
        title={
          <>
            Help us build the{" "}
            <span className="gradient-text">future of work</span>
          </>
        }
        subtitle="A small, talented team obsessed with making people's time and attention more respected."
      />

      {/* Stats */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { v: "48", l: "Team members" },
              { v: "12", l: "Countries" },
              { v: "3", l: "Offices" },
              { v: "8", l: "Open roles" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 text-center"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold gradient-text-static">
                  {s.v}
                </div>
                <div className="mt-1 text-xs text-slate-400">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Why you'll love it here
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {perks.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 hover:border-white/20 transition-all"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-violet">
                  <p.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-3 font-semibold text-white">{p.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Open roles
              </h2>
              <p className="mt-1 text-slate-400">
                {openings.length} open positions across all teams.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["All", "Engineering", "Design", "AI", "Marketing"].map((f) => (
                <button
                  key={f}
                  className="rounded-full glass-light px-3 py-1 text-xs font-medium text-slate-300 hover:bg-white/10"
                >
                  {f}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="space-y-3">
            {openings.map((job, i) => (
              <motion.a
                key={job.title}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.04 }}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 hover:border-white/20 transition-all"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-aurora-violet/20 border border-white/10">
                  <Briefcase className="h-5 w-5 text-brand-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-white group-hover:text-aurora-cyan transition-colors truncate">
                    {job.title}
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="rounded-full bg-white/5 px-2 py-0.5">
                      {job.team}
                    </span>
                    <span className="hidden sm:inline text-slate-600">·</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {job.loc}
                    </span>
                    <span className="hidden sm:inline text-slate-600">·</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-br from-aurora-pink/10 to-aurora-violet/5 p-6 text-center"
          >
            <h3 className="font-display text-lg font-semibold text-white">
              Don't see your role?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              We're always looking for exceptional people. Send us your story.
            </p>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900"
            >
              Send general application
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
