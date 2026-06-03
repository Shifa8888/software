import { motion } from "framer-motion";
import { Download, MessageCircle, Wand2, Rocket } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: Download,
    title: "Install in 30 seconds",
    description:
      "Download the app on Mac, Windows, iOS, or Android. Sign in once — your data follows you everywhere.",
  },
  {
    n: "02",
    icon: MessageCircle,
    title: "Just ask",
    description:
      "Type or talk. \"Plan my week\", \"Draft a reply\", \"What's on my plate tomorrow?\" — Aura handles it.",
  },
  {
    n: "03",
    icon: Wand2,
    title: "Aura takes action",
    description:
      "Not just answers — outcomes. Schedule, send, summarize, automate. You approve anything risky.",
  },
  {
    n: "04",
    icon: Rocket,
    title: "Reclaim your time",
    description:
      "On average, Aura users save 6.4 hours per week. Imagine what you could do with an extra day.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-lime mb-4">
            <Rocket className="h-3.5 w-3.5" />
            How it works
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            From install to{" "}
            <span className="gradient-text">"wow" in minutes</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            No setup, no learning curve. Aura feels like a colleague who's been with
            you for years.
          </p>
        </motion.div>

        <div className="relative mt-16">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-brand-500/40 to-transparent hidden md:block" />

          <div className="space-y-6 md:space-y-12">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
                  i % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Number + icon */}
                <div className="flex-1 flex justify-center md:justify-end">
                  <div
                    className={`relative w-full max-w-md ${
                      i % 2 === 1 ? "md:text-left" : "md:text-right"
                    }`}
                  >
                    <div className="font-display text-7xl sm:text-8xl font-bold text-white/5 absolute -top-6 select-none">
                      {s.n}
                    </div>
                    <div className="relative">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-aurora-violet shadow-lg shadow-brand-500/30">
                        <s.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-white">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">
                        {s.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="relative flex-shrink-0 hidden md:flex">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-brand-500/40 blur-md animate-pulse" />
                    <div className="relative h-5 w-5 rounded-full bg-gradient-to-br from-brand-400 to-aurora-violet border-2 border-slate-950" />
                  </div>
                </div>

                {/* Visual */}
                <div className="flex-1 flex justify-center md:justify-start">
                  <StepVisual index={i} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepVisual({ index }: { index: number }) {
  const visuals = [
    // Install - download icon with progress
    <div key="v0" className="relative w-56 h-40 rounded-2xl glass-light p-4 flex flex-col justify-center items-center">
      <div className="text-xs text-slate-400 mb-2">Installing Aura...</div>
      <div className="h-2 w-40 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="h-full bg-gradient-to-r from-brand-500 to-aurora-violet"
        />
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-aurora-lime">
        <Download className="h-3 w-3" />
        Ready
      </div>
    </div>,
    // Ask - chat bubble
    <div key="v1" className="relative w-56 space-y-2">
      <div className="rounded-2xl rounded-tl-md bg-white/5 border border-white/5 p-3 text-xs text-slate-200 max-w-[80%]">
        "Plan my week around the launch 🚀"
      </div>
      <div className="ml-auto rounded-2xl rounded-tr-md bg-gradient-to-r from-brand-500 to-aurora-violet p-3 text-xs text-white max-w-[80%]">
        On it. Drafting now...
      </div>
    </div>,
    // Action - sparkles
    <div key="v2" className="relative w-56 h-40 rounded-2xl glass-light p-4 flex items-center justify-center">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute h-2 w-2 rounded-full bg-gradient-to-r from-brand-400 to-aurora-pink"
              style={{
                top: "50%",
                left: "50%",
                transform: `rotate(${i * 90}deg) translateY(-32px) translateX(-4px)`,
              }}
            />
          ))}
        </motion.div>
        <div className="relative h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-500 to-aurora-violet flex items-center justify-center shadow-2xl shadow-brand-500/40">
          <Wand2 className="h-7 w-7 text-white" />
        </div>
      </div>
    </div>,
    // Time saved
    <div key="v3" className="relative w-56 rounded-2xl glass-light p-5">
      <div className="text-xs uppercase tracking-wider text-slate-400">Time saved</div>
      <div className="mt-1 font-display text-4xl font-bold gradient-text">6.4h</div>
      <div className="mt-1 text-xs text-slate-300">per week, on average</div>
      <div className="mt-3 flex gap-0.5">
        {[...Array(7)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: 4 }}
            whileInView={{ height: 8 + Math.random() * 24 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
            className="flex-1 rounded-sm bg-gradient-to-t from-brand-500 to-aurora-pink"
            style={{ height: 8 + (i * 3) }}
          />
        ))}
      </div>
    </div>,
  ];
  return visuals[index] ?? null;
}
