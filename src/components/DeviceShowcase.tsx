import { motion } from "framer-motion";
import { useState } from "react";
import {
  Monitor,
  Smartphone,
  Apple,
  CheckCircle2,
  Bell,
  Mic,
  Calendar as CalIcon,
  MessageSquare,
  Sparkles,
  Inbox,
  TrendingUp,
  Sun,
  Settings,
} from "lucide-react";
import { cn } from "../utils/cn";

export default function DeviceShowcase() {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  return (
    <section id="showcase" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-brand-600/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-cyan mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            Cross-platform
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            One assistant. <span className="gradient-text">Every screen.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Native apps for macOS, Windows, iOS, and Android — synced in real-time.
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex justify-center"
        >
          <div className="inline-flex rounded-full glass-light p-1">
            {[
              { id: "desktop" as const, label: "Desktop", icon: Monitor },
              { id: "mobile" as const, label: "Mobile", icon: Smartphone },
            ].map((d) => (
              <button
                key={d.id}
                onClick={() => setDevice(d.id)}
                className={cn(
                  "relative inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors",
                  device === d.id
                    ? "text-white"
                    : "text-slate-400 hover:text-slate-200"
                )}
              >
                {device === d.id && (
                  <motion.span
                    layoutId="device-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <d.icon className="relative h-4 w-4" />
                <span className="relative">{d.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Mockup display */}
        <motion.div
          key={device}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex justify-center"
        >
          {device === "desktop" ? <DesktopMockup /> : <MobileMockup />}
        </motion.div>

        {/* Platform badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {[
            { name: "macOS", icon: Apple },
            { name: "Windows", icon: Monitor },
            { name: "iOS", icon: Smartphone },
            { name: "Android", icon: Smartphone },
          ].map((p) => (
            <div
              key={p.name}
              className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1.5 text-xs font-medium text-slate-300"
            >
              <p.icon className="h-3.5 w-3.5" />
              {p.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function DesktopMockup() {
  return (
    <div className="relative w-full max-w-5xl">
      <div className="absolute -inset-4 bg-gradient-to-r from-brand-500/20 to-aurora-violet/20 blur-3xl rounded-3xl" />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <div className="text-xs text-slate-400">Aura for Desktop</div>
          <div className="w-10" />
        </div>

        <div className="grid grid-cols-12 min-h-[400px]">
          {/* Sidebar */}
          <div className="col-span-3 border-r border-white/5 p-4 space-y-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-500 to-aurora-violet flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div className="font-display text-sm font-semibold text-white">Aura</div>
            </div>
            {[
              { icon: Sun, label: "Today" },
              { icon: CalIcon, label: "Calendar" },
              { icon: Inbox, label: "Inbox" },
              { icon: MessageSquare, label: "Conversations" },
              { icon: TrendingUp, label: "Insights" },
              { icon: Settings, label: "Settings" },
            ].map((it, i) => (
              <div
                key={it.label}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium",
                  i === 0
                    ? "bg-gradient-to-r from-brand-500/20 to-aurora-violet/10 text-white border border-white/5"
                    : "text-slate-400"
                )}
              >
                <it.icon className="h-3.5 w-3.5" />
                {it.label}
              </div>
            ))}
          </div>

          {/* Main */}
          <div className="col-span-9 p-5 space-y-4">
            <div>
              <div className="text-xs text-slate-400">Tuesday</div>
              <div className="font-display text-2xl font-semibold text-white">
                Your day at a glance
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { l: "Meetings", v: "3", c: "from-brand-500 to-aurora-violet" },
                { l: "Focus", v: "5.2h", c: "from-aurora-cyan to-brand-500" },
                { l: "Done", v: "8/12", c: "from-aurora-lime to-aurora-cyan" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-white/5 bg-white/[0.02] p-3"
                >
                  <div className="flex items-center gap-2">
                    <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${s.c}`} />
                    <div className="text-[10px] uppercase tracking-wider text-slate-400">
                      {s.l}
                    </div>
                  </div>
                  <div className="mt-1.5 font-display text-xl font-semibold text-white">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 space-y-2.5">
              {[
                { t: "Team standup", time: "10:00", color: "bg-aurora-cyan" },
                { t: "Design review", time: "13:00", color: "bg-aurora-pink" },
                { t: "1:1 with Maya", time: "15:00", color: "bg-aurora-amber" },
              ].map((ev) => (
                <div
                  key={ev.t}
                  className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-2.5"
                >
                  <div className={`h-2 w-2 rounded-full ${ev.color}`} />
                  <div className="flex-1 text-sm text-slate-200">{ev.t}</div>
                  <div className="text-xs text-slate-400">{ev.time}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5">
              <Mic className="h-4 w-4 text-slate-400" />
              <div className="flex-1 text-sm text-slate-500">
                Ask Aura to plan tomorrow's priorities...
              </div>
              <div className="rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet p-1.5">
                <Sparkles className="h-3 w-3 text-white" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function MobileMockup() {
  return (
    <div className="relative w-full max-w-sm">
      <div className="absolute -inset-8 bg-gradient-to-r from-aurora-pink/20 to-aurora-violet/20 blur-3xl rounded-[3rem]" />

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative mx-auto w-[280px] sm:w-[300px]"
      >
        <div className="relative rounded-[2.5rem] border-[8px] border-slate-800 bg-slate-950 shadow-2xl shadow-black/60 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-28 bg-slate-800 rounded-b-2xl z-20" />
          <div className="relative bg-gradient-to-b from-slate-900 to-slate-950 p-4 pt-9 space-y-4 min-h-[560px]">
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-2">
              <span className="font-semibold">9:41</span>
              <div className="flex items-center gap-1">
                <span>●</span>
                <span>●</span>
                <span>●</span>
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <div>
                <div className="text-[11px] text-slate-400">Tuesday</div>
                <div className="font-display text-lg font-semibold text-white">
                  Hi, Alex 👋
                </div>
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-aurora-violet text-sm font-semibold text-white">
                A
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { l: "Tasks", v: "8/12" },
                { l: "Focus", v: "4.2h" },
                { l: "Streak", v: "27d" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-xl border border-white/5 bg-white/[0.03] p-2 text-center"
                >
                  <div className="text-[9px] uppercase tracking-wider text-slate-400">
                    {s.l}
                  </div>
                  <div className="mt-0.5 font-display text-sm font-semibold text-white">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-brand-500/10 to-aurora-violet/10 p-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="h-6 w-6 rounded-md bg-gradient-to-br from-brand-500 to-aurora-violet flex items-center justify-center">
                  <Sparkles className="h-3 w-3 text-white" />
                </div>
                <div className="text-xs font-semibold text-white">Today's plan</div>
              </div>
              <div className="space-y-1.5">
                {[
                  { t: "Deep work: project spec", done: true },
                  { t: "Review PR #234", done: true },
                  { t: "Draft Q3 strategy", done: false },
                ].map((task) => (
                  <div key={task.t} className="flex items-center gap-2 text-[11px]">
                    <CheckCircle2
                      className={cn(
                        "h-3.5 w-3.5 shrink-0",
                        task.done ? "text-aurora-lime" : "text-slate-500"
                      )}
                    />
                    <span className={task.done ? "text-slate-500 line-through" : "text-slate-200"}>
                      {task.t}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {[
                { icon: Bell, t: "Standup in 15 min", time: "now" },
                { icon: MessageSquare, t: "Maya replied", time: "5m" },
                { icon: Inbox, t: "3 emails drafted", time: "12m" },
              ].map((n) => (
                <div
                  key={n.t}
                  className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-2.5"
                >
                  <div className="h-7 w-7 rounded-lg bg-white/5 flex items-center justify-center">
                    <n.icon className="h-3.5 w-3.5 text-brand-400" />
                  </div>
                  <div className="flex-1 text-[11px] text-slate-200">{n.t}</div>
                  <div className="text-[10px] text-slate-500">{n.time}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2">
              <Mic className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-[11px] text-slate-500 flex-1">
                Ask Aura...
              </span>
              <div className="rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet p-1">
                <Sparkles className="h-2.5 w-2.5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
