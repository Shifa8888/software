import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sarah Chen",
    role: "Head of Product, Northwind",
    avatar: "S",
    color: "from-aurora-pink to-aurora-amber",
    quote:
      "Aura is the first tool my entire team adopted without a mandate. It just makes work feel lighter.",
    rating: 5,
  },
  {
    name: "Marcus Reeves",
    role: "Indie Developer",
    avatar: "M",
    color: "from-brand-500 to-aurora-violet",
    quote:
      "I used to spend Sunday evenings planning my week. Now Aura does it in 20 seconds while I make coffee.",
    rating: 5,
  },
  {
    name: "Priya Anand",
    role: "Founder, Mosaic Studio",
    avatar: "P",
    color: "from-aurora-cyan to-brand-500",
    quote:
      "The voice features are scary good. I talk to Aura on my walks and come back to a fully written brief.",
    rating: 5,
  },
  {
    name: "Daniel Park",
    role: "Engineering Manager",
    avatar: "D",
    color: "from-aurora-lime to-aurora-cyan",
    quote:
      "It's like having a chief of staff who never sleeps. My calendar, inbox, and tasks — finally one brain.",
    rating: 5,
  },
  {
    name: "Emma Wilson",
    role: "Designer & Writer",
    avatar: "E",
    color: "from-aurora-violet to-aurora-pink",
    quote:
      "I canceled four other apps the day I installed Aura. It quietly does all of it better.",
    rating: 5,
  },
  {
    name: "Yuki Tanaka",
    role: "PhD Student",
    avatar: "Y",
    color: "from-aurora-amber to-aurora-pink",
    quote:
      "Research, references, reminders — Aura holds the entire chaotic shape of my work in its head.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/3 h-72 w-72 rounded-full bg-aurora-violet/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-amber mb-4">
            <Star className="h-3.5 w-3.5 fill-aurora-amber text-aurora-amber" />
            Loved by 2.4M+
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            What people are <span className="gradient-text">saying</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            From solo founders to Fortune 500 teams — Aura fits the way you work.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 hover:border-white/20 transition-colors"
            >
              <Quote className="absolute top-4 right-4 h-7 w-7 text-white/5" />

              <div className="flex gap-0.5 mb-4">
                {[...Array(r.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-aurora-amber text-aurora-amber"
                  />
                ))}
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                "{r.quote}"
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${r.color} text-sm font-semibold text-white`}
                >
                  {r.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{r.name}</div>
                  <div className="text-xs text-slate-400">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
