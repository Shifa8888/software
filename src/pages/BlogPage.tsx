import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Search, Sparkles, BookOpen, TrendingUp } from "lucide-react";

const featured = {
  category: "Product",
  title: "Introducing Aura 3.0: The assistant that finally gets you",
  excerpt: "Our biggest release ever. Voice-first interactions, proactive suggestions, and a design that feels alive.",
  date: "March 18, 2026",
  readTime: "5 min",
  gradient: "from-brand-500 to-aurora-violet",
};

const categories = ["All", "Product", "AI Research", "Engineering", "Design", "Company"];

const posts = [
  {
    category: "AI Research",
    title: "How we built context-aware memory that respects your privacy",
    excerpt: "A deep dive into our approach to long-term memory, on-device embeddings, and zero data leakage.",
    date: "March 12, 2026",
    readTime: "12 min",
    gradient: "from-aurora-pink to-aurora-amber",
  },
  {
    category: "Engineering",
    title: "Scaling to 2.4M users without breaking a sweat",
    excerpt: "The architecture decisions, the incidents, and the lessons we learned along the way.",
    date: "March 8, 2026",
    readTime: "8 min",
    gradient: "from-aurora-cyan to-brand-500",
  },
  {
    category: "Design",
    title: "Why we removed 60% of our buttons",
    excerpt: "The redesign journey that taught us less is more — and made our users 2x happier.",
    date: "March 1, 2026",
    readTime: "6 min",
    gradient: "from-aurora-lime to-aurora-cyan",
  },
  {
    category: "Product",
    title: "Voice mode is here — and it's actually good",
    excerpt: "After 18 months of research, here's what we learned about latency, accents, and natural conversation.",
    date: "February 22, 2026",
    readTime: "7 min",
    gradient: "from-aurora-violet to-aurora-pink",
  },
  {
    category: "Company",
    title: "We're opening our Tokyo office",
    excerpt: "A new home for our APAC team, and what it means for the next chapter of Aura.",
    date: "February 15, 2026",
    readTime: "4 min",
    gradient: "from-aurora-amber to-aurora-pink",
  },
  {
    category: "AI Research",
    title: "The end of prompt engineering",
    excerpt: "Why the future of AI assistants isn't about clever prompts — it's about good defaults.",
    date: "February 8, 2026",
    readTime: "10 min",
    gradient: "from-brand-500 to-aurora-violet",
  },
  {
    category: "Engineering",
    title: "Building offline mode for unreliable networks",
    excerpt: "How we made Aura work on planes, trains, and rural cafés — without compromising the experience.",
    date: "February 1, 2026",
    readTime: "9 min",
    gradient: "from-aurora-cyan to-aurora-violet",
  },
  {
    category: "Design",
    title: "Designing for trust in an AI world",
    excerpt: "Our framework for making AI decisions feel transparent, reversible, and human.",
    date: "January 25, 2026",
    readTime: "11 min",
    gradient: "from-aurora-pink to-aurora-violet",
  },
  {
    category: "Product",
    title: "Weekly insights: the feature our users love most",
    excerpt: "The data behind our most-loved feature, and what we learned from millions of usage patterns.",
    date: "January 18, 2026",
    readTime: "5 min",
    gradient: "from-aurora-lime to-aurora-cyan",
  },
];

export default function BlogPage() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = posts.filter((p) => {
    const matchesCat = active === "All" || p.category === active;
    const matchesQuery =
      !query ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="pt-28 sm:pt-32">
      {/* Hero */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 left-1/4 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />
          <div className="absolute top-40 right-1/4 h-96 w-96 rounded-full bg-aurora-pink/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-cyan mb-6">
              <BookOpen className="h-3.5 w-3.5" />
              The Aura blog
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              Notes on building{" "}
              <span className="gradient-text">the future of work</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Product updates, engineering deep-dives, and the occasional manifesto.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 max-w-xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-full border border-white/10 bg-white/[0.04] pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-transparent"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured post */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.a
            href="#"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group block relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] hover:border-white/20 transition-all"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className={`relative aspect-video lg:aspect-auto bg-gradient-to-br ${featured.gradient} overflow-hidden`}>
                <div className="absolute inset-0 grid-bg opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="h-32 w-32 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center"
                  >
                    <Sparkles className="h-16 w-16 text-white" />
                  </motion.div>
                </div>
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white">
                  <Sparkles className="h-3 w-3" />
                  Featured
                </div>
              </div>

              <div className="p-8 sm:p-10 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-aurora-cyan mb-3">
                  <span className="rounded-full bg-aurora-cyan/20 px-2 py-0.5 text-aurora-cyan">
                    {featured.category}
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="text-slate-400">{featured.date}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white group-hover:text-aurora-cyan transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-3 text-slate-300 leading-relaxed">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readTime} read
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-white group-hover:gap-2 transition-all">
                    Read article
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </div>
          </motion.a>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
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
                    layoutId="blog-cat-pill"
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

      {/* Posts grid */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-slate-400">No articles found matching your search.</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((post, i) => (
                <motion.a
                  key={post.title}
                  href="#"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] hover:border-white/20 transition-all"
                >
                  <div
                    className={`relative aspect-[16/10] bg-gradient-to-br ${post.gradient} overflow-hidden`}
                  >
                    <div className="absolute inset-0 grid-bg opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-12 w-12 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded-full bg-white/5 px-2 py-0.5 font-semibold text-aurora-cyan">
                        {post.category}
                      </span>
                      <span className="text-slate-500">·</span>
                      <span className="text-slate-400">{post.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white group-hover:text-aurora-cyan transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 line-clamp-2">
                      {post.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs">
                      <span className="text-slate-500">{post.date}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/10 to-aurora-violet/5 p-8 sm:p-12"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-aurora-pink/20 blur-3xl" />
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-amber mb-3">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Newsletter
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Get the best of Aura, in your inbox
                </h2>
                <p className="mt-2 text-slate-300">
                  Monthly. No spam. Unsubscribe anytime.
                </p>
              </div>
              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="flex-1 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                />
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet px-5 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
