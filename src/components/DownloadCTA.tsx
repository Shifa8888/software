import { motion } from "framer-motion";
import { Download, Apple, Monitor, Smartphone, ArrowRight, Sparkles } from "lucide-react";

export default function DownloadCTA() {
  return (
    <section id="download" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-8 sm:p-12 lg:p-16"
        >
          {/* Animated orbs */}
          <motion.div
            animate={{ x: [0, 60, -40, 0], y: [0, -50, 30, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -60, 40, 0], y: [0, 50, -30, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-aurora-pink/30 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-lime mb-5">
                <Sparkles className="h-3.5 w-3.5" />
                Get started in 30 seconds
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
                Your smarter self is <span className="gradient-text">one download</span> away.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-lg leading-relaxed">
                Join 2.4 million people who stopped juggling tools and started getting
                things done. Free forever — no credit card.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="#"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 shadow-xl shadow-white/10"
                >
                  <Apple className="h-5 w-5" />
                  <div className="text-left">
                    <div className="text-[10px] text-slate-500 leading-none">Download on the</div>
                    <div className="leading-none mt-0.5">App Store</div>
                  </div>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="#"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white/5 backdrop-blur border border-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814 13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zM14.5 12.7l2.36 2.36-9.79 5.61 7.43-7.97zm2.36-1.4L14.5 13.3l-7.43-7.97 9.79 5.61zM20.4 11.1l-2.7 1.55-2.86-2.65 2.86-2.65 2.7 1.55a1 1 0 0 1 0 1.7z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] text-slate-400 leading-none">Get it on</div>
                    <div className="leading-none mt-0.5">Google Play</div>
                  </div>
                </motion.a>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="#"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500/20 to-aurora-violet/20 border border-white/10 px-4 py-2.5 text-sm font-medium text-white hover:from-brand-500/30 hover:to-aurora-violet/30"
                >
                  <Monitor className="h-4 w-4" />
                  Download for Mac
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="#"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aurora-cyan/20 to-brand-500/20 border border-white/10 px-4 py-2.5 text-sm font-medium text-white hover:from-aurora-cyan/30 hover:to-brand-500/30"
                >
                  <Monitor className="h-4 w-4" />
                  Download for Windows
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </motion.a>
              </div>

              <div className="mt-8 flex items-center gap-2 text-xs text-slate-400">
                <div className="flex -space-x-1.5">
                  {["from-aurora-pink to-aurora-amber", "from-brand-500 to-aurora-violet", "from-aurora-cyan to-brand-500", "from-aurora-lime to-aurora-cyan"].map((c, i) => (
                    <div
                      key={i}
                      className={`h-6 w-6 rounded-full bg-gradient-to-br ${c} border-2 border-slate-950`}
                    />
                  ))}
                </div>
                <span>
                  <span className="text-white font-semibold">12,847</span> people downloaded
                  today
                </span>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="relative hidden lg:flex justify-center items-center">
              <div className="relative">
                {/* Big aura logo */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1], rotate: [0, 3, -3, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-500 to-aurora-pink rounded-full blur-3xl opacity-50" />
                  <div className="relative h-56 w-56 rounded-3xl bg-gradient-to-br from-brand-500 via-aurora-violet to-aurora-pink flex items-center justify-center shadow-2xl shadow-brand-500/40">
                    <Sparkles className="h-24 w-24 text-white" strokeWidth={1.5} />
                  </div>

                  {/* Orbiting icons */}
                  {[Monitor, Smartphone, Apple, Download].map((Icon, i) => (
                    <motion.div
                      key={i}
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "linear",
                        delay: i * 0.5,
                      }}
                      style={{ transformOrigin: "center" }}
                      className="absolute top-1/2 left-1/2"
                    >
                      <div
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                        style={{
                          transform: `rotate(${i * 90}deg) translateY(-160px) rotate(-${i * 90}deg)`,
                        }}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl glass-light shadow-xl">
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
