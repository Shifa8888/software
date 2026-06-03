import { motion } from "framer-motion";
import { BookOpen, ArrowRight, Sparkles, Clock, Search } from "lucide-react";
import { useState } from "react";
import PageHero from "../components/PageHero";

const categories = ["All", "Getting started", "Productivity", "Voice mode", "Teams", "Power user"];

const guides = [
  { title: "Your first 10 minutes with Aura", cat: "Getting started", time: "5 min", grad: "from-brand-500 to-aurora-violet" },
  { title: "The complete voice mode guide", cat: "Voice mode", time: "12 min", grad: "from-aurora-pink to-aurora-amber" },
  { title: "Build your first automation (no code)", cat: "Power user", time: "8 min", grad: "from-aurora-lime to-aurora-cyan" },
  { title: "Mastering focus blocks", cat: "Productivity", time: "6 min", grad: "from-aurora-cyan to-brand-500" },
  { title: "Set up your team workspace", cat: "Teams", time: "10 min", grad: "from-aurora-violet to-aurora-pink" },
  { title: "Custom keyboard shortcuts", cat: "Power user", time: "4 min", grad: "from-aurora-amber to-aurora-pink" },
  { title: "Connect Aura to 100+ tools", cat: "Getting started", time: "9 min", grad: "from-brand-500 to-aurora-violet" },
  { title: "Voice shortcuts cheat sheet", cat: "Voice mode", time: "3 min", grad: "from-aurora-pink to-aurora-amber" },
  { title: "Weekly insights: read them like a pro", cat: "Productivity", time: "5 min", grad: "from-aurora-lime to-aurora-cyan" },
  { title: "Onboard a new team member", cat: "Teams", time: "7 min", grad: "from-aurora-cyan to-aurora-violet" },
  { title: "Advanced conversation patterns", cat: "Power user", time: "15 min", grad: "from-aurora-violet to-aurora-pink" },
  { title: "Plan your week in 60 seconds", cat: "Productivity", time: "4 min", grad: "from-aurora-amber to-aurora-pink" },
];

export default function GuidesPage() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = guides.filter((g) => {
    const matchCat = active === "All" || g.cat === active;
    const matchQ = !query || g.title.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="pt-28 sm:pt-32">
      <PageHero
        badge="Guides"
        badgeIcon={<BookOpen className="h-3.5 w-3.5" />}
        title={
          <>
            Learn Aura <span className="gradient-text">the smart way</span>
          </>
        }
        subtitle="Bite-sized, practical guides to help you master every feature — from your first install to power-user tricks."
      />

      {/* Search */}
      <section className="pb-8">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides..."
              className="w-full rounded-full border border-white/10 bg-white/[0.04] pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            />
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 justify-center">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`relative whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active === c ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {active === c && (
                  <motion.span
                    layoutId="guides-cat-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="py-20 text-center text-slate-400">No guides found.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((g, i) => (
                <motion.a
                  key={g.title}
                  href="#"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: (i % 6) * 0.04 }}
                  whileHover={{ y: -3 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] hover:border-white/20 transition-all"
                >
                  <div className={`relative aspect-[16/9] bg-gradient-to-br ${g.grad} overflow-hidden`}>
                    <div className="absolute inset-0 grid-bg opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="h-10 w-10 text-white/80" />
                    </div>
                    <div className="absolute top-3 left-3 inline-block rounded-full bg-white/20 backdrop-blur-sm px-2 py-0.5 text-[10px] font-semibold text-white">
                      {g.cat}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-base font-semibold text-white group-hover:text-aurora-cyan transition-colors leading-snug">
                      {g.title}
                    </h3>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {g.time}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-aurora-cyan/10 to-brand-500/5 p-6 text-center"
          >
            <Sparkles className="mx-auto h-6 w-6 text-aurora-cyan" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">
              Want a guide we haven't written?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Tell us what you want to learn. We'll write it.
            </p>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-2 rounded-full glass-light px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              Request a guide
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
