import { motion } from "framer-motion";
import { Users, MessageSquare, Heart, Sparkles, ArrowRight, Globe } from "lucide-react";
import PageHero from "../components/PageHero";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const channels = [
  { name: "Discord", members: "24,500", desc: "Real-time chat, share tips, get help fast", color: "from-indigo-500 to-purple-500", icon: MessageSquare },
  { name: "Forum", members: "18,200", desc: "Long-form discussions, feature requests, AMAs", color: "from-aurora-cyan to-brand-500", icon: MessageSquare },
  { name: "GitHub Discussions", members: "9,800", desc: "Technical deep-dives and contribution talk", color: "from-slate-300 to-slate-500", icon: GithubIcon },
  { name: "X / Twitter", members: "62,000", desc: "News, updates, and the occasional meme", color: "from-aurora-pink to-aurora-amber", icon: Globe },
];

const ambassadors = [
  { name: "Alex Kim", role: "Designer", city: "Seoul", initial: "A", color: "from-aurora-pink to-aurora-amber" },
  { name: "Maya Patel", role: "Founder", city: "London", initial: "M", color: "from-brand-500 to-aurora-violet" },
  { name: "Diego Silva", role: "Developer", city: "São Paulo", initial: "D", color: "from-aurora-cyan to-brand-500" },
  { name: "Yuki Sato", role: "Student", city: "Tokyo", initial: "Y", color: "from-aurora-lime to-aurora-cyan" },
  { name: "Lena Müller", role: "PM", city: "Berlin", initial: "L", color: "from-aurora-violet to-aurora-pink" },
  { name: "Sam Okafor", role: "Writer", city: "Lagos", initial: "S", color: "from-aurora-amber to-aurora-pink" },
];

const events = [
  { date: "Apr 12", title: "Aura Community AMA", desc: "Live Q&A with our product team", tag: "Online" },
  { date: "Apr 28", title: "Build with Aura — Hackathon", desc: "48 hours, $10K in prizes", tag: "Online" },
  { date: "May 8", title: "Aura Meetup — Berlin", desc: "Casual drinks + lightning talks", tag: "Berlin" },
  { date: "May 22", title: "Office hours with engineering", desc: "Bring your hardest questions", tag: "Online" },
];

export default function CommunityPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <PageHero
        badge="Community"
        badgeIcon={<Users className="h-3.5 w-3.5" />}
        title={
          <>
            Join 100,000+ Aura <span className="gradient-text">power users</span>
          </>
        }
        subtitle="Get help, share workflows, suggest features, and meet the humans behind the assistant."
      />

      {/* Channels */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {channels.map((c, i) => (
              <motion.a
                key={c.name}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 hover:border-white/20 transition-all"
              >
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${c.color}`}
                >
                  <c.icon className="h-5 w-5 text-white" />
                </div>
                <div className="mt-3 flex items-baseline justify-between">
                  <h3 className="font-semibold text-white">{c.name}</h3>
                  <span className="text-xs text-slate-500">{c.members}</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{c.desc}</p>
                <ArrowRight className="absolute bottom-4 right-4 h-4 w-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Upcoming events
            </h2>
          </motion.div>

          <div className="space-y-3">
            {events.map((e, i) => (
              <motion.a
                key={e.title}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.05 }}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-4 hover:border-white/20 transition-all"
              >
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-aurora-violet/20 border border-white/10">
                  <span className="text-[10px] uppercase tracking-wider text-aurora-cyan">
                    {e.date.split(" ")[0]}
                  </span>
                  <span className="font-display text-lg font-bold text-white">
                    {e.date.split(" ")[1]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-white group-hover:text-aurora-cyan transition-colors">
                    {e.title}
                  </div>
                  <div className="text-xs text-slate-400">{e.desc}</div>
                </div>
                <span className="hidden sm:inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                  {e.tag}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Ambassadors */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-pink mb-3">
              <Heart className="h-3.5 w-3.5" />
              Ambassadors
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Meet the people behind the love
            </h2>
            <p className="mt-2 text-slate-400">
              Our ambassadors help shape the product and welcome newcomers.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ambassadors.map((a, i) => (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="group"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] flex items-center justify-center">
                  <div className={`absolute inset-0 bg-gradient-to-br ${a.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                  <div
                    className={`relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${a.color} text-2xl font-bold text-white`}
                  >
                    {a.initial}
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <div className="text-sm font-semibold text-white">{a.name}</div>
                  <div className="text-[11px] text-slate-400">
                    {a.role} · {a.city}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-500/10 to-aurora-violet/5 p-8 text-center"
          >
            <Sparkles className="mx-auto h-8 w-8 text-aurora-amber" />
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
              Be part of something
            </h2>
            <p className="mt-2 text-slate-300 max-w-md mx-auto">
              Every feature, every workflow, every "Aura moment" — it started with
              someone like you in our community.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900"
              >
                Join Discord
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full glass-light px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Become an ambassador
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
