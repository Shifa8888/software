import { motion } from "framer-motion";
import { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

interface LegalSection {
  title: string;
  content: ReactNode;
}

interface LegalPageProps {
  title: string;
  badge: string;
  badgeIcon: ReactNode;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export default function LegalPage({
  title,
  badge,
  badgeIcon,
  lastUpdated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <div className="pt-28 sm:pt-32">
      <section className="relative py-12 sm:py-16 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 left-1/4 h-96 w-96 rounded-full bg-brand-500/15 blur-3xl" />
          <div className="absolute top-40 right-1/4 h-96 w-96 rounded-full bg-aurora-pink/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-amber mb-6">
              {badgeIcon}
              {badge}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              {title}
            </h1>
            <p className="mt-4 text-sm text-slate-400">
              Last updated: <span className="text-slate-300">{lastUpdated}</span>
            </p>
            <p className="mt-6 text-lg text-slate-300 leading-relaxed">{intro}</p>
          </motion.div>

          <div className="mt-12 space-y-10">
            {sections.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 sm:p-8"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-aurora-violet">
                    <ChevronRight className="h-3.5 w-3.5 text-white" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {s.title}
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-slate-300 leading-relaxed space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ul]:mt-2 [&_strong]:text-white">
                  {s.content}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
