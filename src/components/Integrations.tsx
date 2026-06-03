import { motion } from "framer-motion";

const integrations = [
  { name: "Notion", color: "from-white to-slate-200", letter: "N" },
  { name: "Slack", color: "from-purple-400 to-pink-500", letter: "S" },
  { name: "Google", color: "from-blue-400 to-red-400", letter: "G" },
  { name: "GitHub", color: "from-slate-300 to-slate-500", letter: "G" },
  { name: "Linear", color: "from-indigo-400 to-purple-500", letter: "L" },
  { name: "Figma", color: "from-pink-400 to-orange-400", letter: "F" },
  { name: "Zoom", color: "from-blue-400 to-cyan-400", letter: "Z" },
  { name: "Spotify", color: "from-green-400 to-emerald-500", letter: "S" },
  { name: "Apple", color: "from-slate-200 to-slate-400", letter: "" },
  { name: "Trello", color: "from-cyan-400 to-blue-500", letter: "T" },
  { name: "Asana", color: "from-pink-400 to-red-400", letter: "A" },
  { name: "Discord", color: "from-indigo-400 to-indigo-600", letter: "D" },
  { name: "Dropbox", color: "from-blue-400 to-blue-600", letter: "D" },
  { name: "Jira", color: "from-blue-400 to-cyan-500", letter: "J" },
  { name: "Gmail", color: "from-red-400 to-amber-400", letter: "M" },
  { name: "Calendar", color: "from-blue-400 to-indigo-500", letter: "C" },
];

export default function Integrations() {
  return (
    <section className="relative py-20 sm:py-24 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-semibold">
            Works with your favorite tools
          </div>
          <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-white">
            100+ native integrations — and counting
          </h3>
        </motion.div>

        {/* Marquee row 1 */}
        <div className="mt-12 relative">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050511] to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050511] to-transparent z-10 pointer-events-none" />

          <div className="flex overflow-hidden">
            <div className="flex gap-4 animate-marquee whitespace-nowrap py-2">
              {[...integrations, ...integrations].map((it, i) => (
                <div
                  key={i}
                  className="group flex items-center gap-3 rounded-2xl glass-light px-5 py-3 hover:bg-white/[0.08] transition-all"
                >
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${it.color} text-xs font-bold text-slate-900`}
                  >
                    {it.letter || (
                      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-slate-900">
                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                      </svg>
                    )}
                  </div>
                  <span className="text-sm font-medium text-slate-200">{it.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            See all integrations
            <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
