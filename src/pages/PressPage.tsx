import { motion } from "framer-motion";
import { Newspaper, Mail, Download, Sparkles, ArrowRight, Quote } from "lucide-react";
import PageHero from "../components/PageHero";

const pressArticles = [
  {
    source: "TechCrunch",
    title: "Aura raises $40M Series A to make AI assistants actually useful",
    date: "Jan 15, 2026",
    color: "from-aurora-lime to-aurora-cyan",
  },
  {
    source: "The Verge",
    title: "Review: Aura is the first AI assistant that doesn't feel like a chatbot",
    date: "Dec 8, 2025",
    color: "from-aurora-pink to-aurora-amber",
  },
  {
    source: "Wired",
    title: "How Aura is rethinking privacy in the age of personal AI",
    date: "Nov 22, 2025",
    color: "from-brand-500 to-aurora-violet",
  },
  {
    source: "Forbes",
    title: "The 30 under 30 building the future of work",
    date: "Oct 14, 2025",
    color: "from-aurora-cyan to-brand-500",
  },
  {
    source: "Fast Company",
    title: "Aura's voice mode is the first one that actually feels like a person",
    date: "Sep 3, 2025",
    color: "from-aurora-amber to-aurora-pink",
  },
  {
    source: "Bloomberg",
    title: "Personal AI assistants are finally getting personal",
    date: "Aug 18, 2025",
    color: "from-aurora-violet to-aurora-pink",
  },
];

const brand = {
  colors: ["#5b6bf1", "#8b5cf6", "#ec4899"],
  fonts: ["Space Grotesk", "Inter"],
};

export default function PressPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <PageHero
        badge="Press"
        badgeIcon={<Newspaper className="h-3.5 w-3.5" />}
        title={
          <>
            Aura in the <span className="gradient-text">news</span>
          </>
        }
        subtitle="Stories, interviews, and features about Aura. For media inquiries, reach out to press@aura.app."
      />

      {/* Stats */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-4">
            {[
              { v: "240+", l: "Articles written" },
              { v: "47", l: "Countries covered" },
              { v: "12M", l: "Impressions" },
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

      {/* Articles */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl sm:text-3xl font-bold text-white mb-8"
          >
            Recent coverage
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pressArticles.map((a, i) => (
              <motion.a
                key={a.title}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 hover:border-white/20 transition-all"
              >
                <div
                  className={`inline-block rounded-full bg-gradient-to-r ${a.color} px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-900`}
                >
                  {a.source}
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-white group-hover:text-aurora-cyan transition-colors leading-snug">
                  {a.title}
                </h3>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{a.date}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Quotes */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl sm:text-3xl font-bold text-white mb-8"
          >
            What they're saying
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                quote:
                  "Aura is the rare AI tool that actually respects your time. It's become the first thing I open every morning.",
                source: "TechCrunch",
              },
              {
                quote:
                  "The voice mode is genuinely surprising. It feels like talking to a thoughtful colleague, not a chatbot.",
                source: "The Verge",
              },
            ].map((q, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6"
              >
                <Quote className="absolute top-4 right-4 h-7 w-7 text-white/5" />
                <p className="text-slate-200 leading-relaxed">"{q.quote}"</p>
                <div className="mt-4 text-xs uppercase tracking-wider text-slate-500">
                  — {q.source}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand kit + Contact */}
      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-brand-500/10 to-aurora-violet/5 p-6"
            >
              <Sparkles className="h-6 w-6 text-aurora-amber" />
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                Brand kit
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Logos, colors, and fonts for media use.
              </p>
              <div className="mt-4 flex gap-2">
                {brand.colors.map((c) => (
                  <div
                    key={c}
                    className="h-10 w-10 rounded-lg border border-white/20"
                    style={{ background: c }}
                    title={c}
                  />
                ))}
              </div>
              <div className="mt-3 text-xs text-slate-400">
                Fonts: {brand.fonts.join(", ")}
              </div>
              <a
                href="#"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900"
              >
                <Download className="h-4 w-4" />
                Download kit (4.2 MB)
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-aurora-pink/10 to-aurora-amber/5 p-6"
            >
              <Mail className="h-6 w-6 text-aurora-pink" />
              <h3 className="mt-3 font-display text-xl font-semibold text-white">
                Press contact
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                For interviews, quotes, and embargoed stories.
              </p>
              <div className="mt-4 space-y-2 text-sm">
                <div>
                  <span className="text-slate-500">Email: </span>
                  <a
                    href="mailto:press@aura.app"
                    className="text-aurora-cyan hover:underline"
                  >
                    press@aura.app
                  </a>
                </div>
                <div>
                  <span className="text-slate-500">Response time: </span>
                  <span className="text-slate-200">within 12 hours</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
