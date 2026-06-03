import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PageHeroProps {
  badge?: string;
  badgeIcon?: ReactNode;
  title: ReactNode;
  subtitle?: string;
}

export default function PageHero({ badge, badgeIcon, title, subtitle }: PageHeroProps) {
  return (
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
          {badge && (
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-cyan mb-6">
              {badgeIcon}
              {badge}
            </div>
          )}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05]">
            {title}
          </h1>
          {subtitle && <p className="mt-6 text-lg text-slate-300">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}
