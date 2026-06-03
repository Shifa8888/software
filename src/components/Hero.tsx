import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Play,
  Star,
  CheckCircle2,
  Zap,
  Brain,
  Mic,
  Calendar,
  MessageSquare,
  TrendingUp,
  Coffee,
  Download,
} from "lucide-react";
import type { Page } from "../App";

interface HeroProps {
  onNavigate: (p: Page) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Grid */}
        <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

        {/* Blobs */}
        <motion.div
          animate={{ x: [0, 60, -40, 0], y: [0, -50, 30, 0], scale: [1, 1.2, 0.9, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -50, 40, 0], y: [0, 60, -30, 0], scale: [1, 0.85, 1.1, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 -right-20 h-96 w-96 rounded-full bg-aurora-violet/30 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 30, -50, 0], y: [0, -30, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-aurora-pink/20 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Announcement pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center"
        >
          <button
            onClick={() => onNavigate("blog")}
            className="group inline-flex items-center gap-2 rounded-full glass-light px-3 py-1.5 text-xs sm:text-sm text-slate-200 hover:bg-white/10 transition-all"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aurora-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-aurora-lime" />
            </span>
            <span className="font-medium">v3.0 just shipped</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-300 group-hover:text-white">Read changelog</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-8 max-w-4xl text-center"
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]">
            Your personal AI,{" "}
            <span className="gradient-text">everywhere</span> you work.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Aura is the intelligent assistant that lives on your desktop and phone. Plan
            your day, automate tasks, and stay focused — with one conversation.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="#download"
            className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-2xl shadow-white/10"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-brand-200 to-white transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative flex items-center gap-2">
              <Download className="h-4 w-4" />
              Download for free
            </span>
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="#showcase"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full glass-light px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
              <Play className="h-3 w-3 fill-white text-white" />
            </span>
            Watch demo
            <span className="text-slate-400">2:14</span>
          </motion.a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm text-slate-400"
        >
          <div className="flex items-center gap-1.5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-aurora-amber text-aurora-amber" />
              ))}
            </div>
            <span className="text-slate-200 font-medium">4.9</span>
            <span>· 12,000+ reviews</span>
          </div>
          <div className="hidden sm:block h-4 w-px bg-slate-700" />
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-aurora-lime" />
            <span>Free 14-day trial</span>
          </div>
          <div className="hidden sm:block h-4 w-px bg-slate-700" />
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-aurora-lime" />
            <span>No credit card</span>
          </div>
        </motion.div>

        {/* Hero product mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
          className="relative mt-16 sm:mt-20 mx-auto max-w-6xl"
        >
          <HeroMockup />
        </motion.div>
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div className="relative">
      {/* Glow */}
      <div className="absolute -inset-8 bg-gradient-to-r from-brand-500/20 via-aurora-violet/20 to-aurora-pink/20 blur-3xl rounded-[3rem]" />

      <div className="relative">
        {/* Desktop window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="relative rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900/90 to-slate-950/90 shadow-2xl shadow-black/50 overflow-hidden backdrop-blur-xl"
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-3">
            <div className="flex items-center gap-1.5">
              <div className="h-3 w-3 rounded-full bg-red-500/80" />
              <div className="h-3 w-3 rounded-full bg-amber-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="flex items-center gap-2 rounded-md bg-white/5 px-3 py-1 text-xs text-slate-400">
              <Sparkles className="h-3 w-3" />
              aura.app
            </div>
            <div className="w-12" />
          </div>

          {/* App content */}
          <div className="grid grid-cols-12 gap-0 min-h-[420px] sm:min-h-[520px]">
            {/* Sidebar */}
            <div className="hidden md:flex col-span-2 flex-col border-r border-white/5 bg-white/[0.01] p-3">
              <div className="space-y-1">
                {["Today", "Tasks", "Calendar", "Notes", "Insights"].map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                      i === 0
                        ? "bg-gradient-to-r from-brand-500/20 to-aurora-violet/20 text-white"
                        : "text-slate-400"
                    }`}
                  >
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${
                        i === 0 ? "bg-brand-400" : "bg-slate-600"
                      }`}
                    />
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-auto rounded-xl bg-gradient-to-br from-brand-500/20 to-aurora-violet/20 p-3 border border-white/5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Pro tip
                </div>
                <div className="mt-1 text-xs text-slate-200">
                  Ask Aura to summarize your week
                </div>
              </div>
            </div>

            {/* Main area */}
            <div className="col-span-12 md:col-span-7 p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Tuesday, March 18</div>
                  <div className="font-display text-xl sm:text-2xl font-semibold text-white">
                    Good morning, Alex ☀️
                  </div>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-aurora-violet text-sm font-semibold text-white">
                  A
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { label: "Tasks", value: "8/12", color: "from-brand-500 to-aurora-violet", icon: CheckCircle2 },
                  { label: "Focus", value: "4.2h", color: "from-aurora-cyan to-brand-500", icon: Zap },
                  { label: "Streak", value: "27d", color: "from-aurora-pink to-aurora-amber", icon: TrendingUp },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-3"
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br ${s.color}`}
                      >
                        <s.icon className="h-3.5 w-3.5 text-white" />
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400">
                        {s.label}
                      </div>
                    </div>
                    <div className="mt-2 font-display text-xl font-semibold text-white">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat */}
              <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-4 space-y-3">
                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-aurora-violet">
                    <Brain className="h-3.5 w-3.5 text-white" />
                  </div>
                  <div className="rounded-2xl rounded-tl-md bg-white/5 px-3 py-2 text-sm text-slate-200 max-w-[85%]">
                    I've cleared your inbox, scheduled 3 deep-work blocks, and prepped a brief for your 2pm call.
                  </div>
                </div>
                <div className="flex gap-3 justify-end">
                  <div className="rounded-2xl rounded-tr-md bg-gradient-to-r from-brand-500 to-aurora-violet px-3 py-2 text-sm text-white max-w-[85%]">
                    Move the 2pm to tomorrow and add 30 min prep.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-aurora-violet">
                    <Brain className="h-3.5 w-3.5 text-white" />
                  </div>
                  <div className="rounded-2xl rounded-tl-md bg-white/5 px-3 py-2 text-sm text-slate-200 max-w-[85%] flex items-center gap-2">
                    Done. Reminder set for 1:30pm tomorrow.
                    <motion.span
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="h-1.5 w-1.5 rounded-full bg-aurora-lime"
                    />
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5">
                <Mic className="h-4 w-4 text-slate-400" />
                <div className="flex-1 text-sm text-slate-500">
                  Ask Aura anything...
                </div>
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600 animate-[typing_1.4s_infinite]" style={{ animationDelay: "0s" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600 animate-[typing_1.4s_infinite]" style={{ animationDelay: "0.2s" }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-600 animate-[typing_1.4s_infinite]" style={{ animationDelay: "0.4s" }} />
                </div>
                <div className="rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet p-1.5">
                  <ArrowRight className="h-3 w-3 text-white" />
                </div>
              </div>
            </div>

            {/* Right rail */}
            <div className="hidden md:block col-span-3 border-l border-white/5 bg-white/[0.01] p-4 space-y-3">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">
                Today
              </div>
              {[
                { time: "10:00", title: "Design review", color: "bg-aurora-pink" },
                { time: "13:00", title: "Lunch with Sam", color: "bg-aurora-amber" },
                { time: "15:30", title: "Standup", color: "bg-aurora-cyan" },
                { time: "17:00", title: "Wrap-up", color: "bg-brand-400" },
              ].map((ev, i) => (
                <motion.div
                  key={ev.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 + i * 0.1 }}
                  className="flex items-start gap-2 rounded-lg border border-white/5 bg-white/[0.02] p-2.5"
                >
                  <div className={`mt-1 h-2 w-2 shrink-0 rounded-full ${ev.color}`} />
                  <div>
                    <div className="text-[10px] text-slate-400">{ev.time}</div>
                    <div className="text-xs font-medium text-slate-200">
                      {ev.title}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Floating phone mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3, ease: "easeOut" }}
          className="absolute -right-4 sm:-right-8 -bottom-12 sm:-bottom-16 w-[140px] sm:w-[200px] hidden sm:block"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <PhoneMockup />
          </motion.div>
        </motion.div>

        {/* Floating notification cards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          className="absolute -left-4 sm:-left-12 top-32 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="glass rounded-2xl p-3 w-56 shadow-2xl shadow-black/40"
          >
            <div className="flex items-start gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-aurora-amber to-aurora-pink">
                <Coffee className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white">Break time</div>
                <div className="mt-0.5 text-[11px] text-slate-300">
                  You've been focused for 90 min. Take 5?
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="absolute -right-2 lg:-right-20 top-16 hidden lg:block"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="glass rounded-2xl p-3 w-60 shadow-2xl shadow-black/40"
          >
            <div className="flex items-start gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-aurora-cyan to-brand-500">
                <MessageSquare className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white">3 new messages</div>
                <div className="mt-0.5 text-[11px] text-slate-300">
                  Aura drafted replies for your review
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="relative rounded-[2.5rem] border-[6px] border-slate-800 bg-slate-950 shadow-2xl shadow-black/60 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-5 w-24 bg-slate-800 rounded-b-2xl z-10" />
      <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 p-3 pt-7 space-y-3 min-h-[380px]">
        <div className="flex items-center justify-between text-[10px] text-slate-400 px-2">
          <span>9:41</span>
          <span>● ● ●</span>
        </div>
        <div className="flex items-center gap-2 px-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-violet">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <div className="text-xs font-semibold text-white">Aura</div>
            <div className="text-[9px] text-aurora-lime flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-aurora-lime" />
              Online
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white/5 p-2.5 text-[11px] text-slate-200">
          3 tasks completed today. Ready for a 25-min focus session?
        </div>

        <div className="space-y-1.5">
          {[
            { icon: Calendar, label: "Next: Sync with team" },
            { icon: Zap, label: "Focus mode ready" },
          ].map((it) => (
            <div
              key={it.label}
              className="flex items-center gap-2 rounded-xl bg-white/[0.03] border border-white/5 p-2 text-[10px] text-slate-200"
            >
              <it.icon className="h-3 w-3 text-brand-400" />
              {it.label}
            </div>
          ))}
        </div>

        <div className="rounded-2xl rounded-br-md bg-gradient-to-r from-brand-500 to-aurora-violet p-2.5 text-[11px] text-white ml-6">
          Start it 🚀
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5">
          <Mic className="h-3 w-3 text-slate-400" />
          <span className="text-[10px] text-slate-500">Type or speak...</span>
        </div>
      </div>
    </div>
  );
}
