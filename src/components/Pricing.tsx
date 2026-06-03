import { motion } from "framer-motion";
import { useState } from "react";
import { Check, Sparkles, Zap, Crown, Building2 } from "lucide-react";
import { cn } from "../utils/cn";

const plans = [
  {
    name: "Free",
    icon: Sparkles,
    description: "Everything to get started",
    monthlyPrice: 0,
    yearlyPrice: 0,
    cta: "Get started",
    features: [
      "Up to 100 tasks / month",
      "Basic AI conversations",
      "Mobile + Desktop apps",
      "3 integrations",
      "Community support",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    icon: Zap,
    description: "For power users",
    monthlyPrice: 12,
    yearlyPrice: 9,
    cta: "Start free trial",
    features: [
      "Unlimited tasks & automations",
      "Advanced AI + Voice mode",
      "All 100+ integrations",
      "Smart scheduling",
      "Weekly insights reports",
      "Priority email support",
    ],
    highlight: true,
  },
  {
    name: "Team",
    icon: Crown,
    description: "For small teams",
    monthlyPrice: 24,
    yearlyPrice: 19,
    cta: "Start free trial",
    features: [
      "Everything in Pro",
      "Up to 10 team members",
      "Shared workspaces",
      "Admin controls",
      "SSO (Google, Microsoft)",
      "Dedicated success manager",
    ],
    highlight: false,
  },
  {
    name: "Enterprise",
    icon: Building2,
    description: "For large orgs",
    monthlyPrice: null,
    yearlyPrice: null,
    cta: "Contact sales",
    features: [
      "Everything in Team",
      "Unlimited members",
      "Custom data residency",
      "SOC 2 + HIPAA compliance",
      "Custom AI training",
      "SLA & 24/7 support",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-aurora-violet/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-pink mb-4">
            <Crown className="h-3.5 w-3.5" />
            Simple pricing
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Pay for the <span className="gradient-text">value, not the seats</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300">
            Start free. Upgrade when Aura starts paying for itself — usually day one.
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 rounded-full glass-light p-1.5">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !yearly ? "text-white" : "text-slate-400"
              )}
            >
              {!yearly && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative">Monthly</span>
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors flex items-center gap-2",
                yearly ? "text-white" : "text-slate-400"
              )}
            >
              {yearly && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative">Yearly</span>
              <span
                className={cn(
                  "relative rounded-full px-2 py-0.5 text-[10px] font-bold",
                  yearly ? "bg-white/20 text-white" : "bg-aurora-lime/20 text-aurora-lime"
                )}
              >
                -25%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Plans */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={cn(
                "relative overflow-hidden rounded-2xl border p-6 flex flex-col",
                p.highlight
                  ? "border-brand-400/40 bg-gradient-to-b from-brand-500/10 to-aurora-violet/5 shadow-2xl shadow-brand-500/20"
                  : "border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01]"
              )}
            >
              {p.highlight && (
                <div className="absolute top-0 right-0">
                  <div className="bg-gradient-to-r from-brand-500 to-aurora-violet text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
                    Most popular
                  </div>
                </div>
              )}

              {p.highlight && (
                <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-brand-500/30 to-aurora-violet/30 opacity-50 blur-xl" />
              )}

              <div className="relative">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-violet">
                  <p.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {p.name}
                </h3>
                <p className="text-sm text-slate-400">{p.description}</p>

                <div className="mt-5 flex items-baseline gap-1">
                  {p.monthlyPrice === null ? (
                    <span className="font-display text-3xl font-bold text-white">Custom</span>
                  ) : p.monthlyPrice === 0 ? (
                    <>
                      <span className="font-display text-4xl font-bold text-white">$0</span>
                      <span className="text-sm text-slate-400">/forever</span>
                    </>
                  ) : (
                    <>
                      <span className="font-display text-4xl font-bold text-white">
                        ${yearly ? p.yearlyPrice : p.monthlyPrice}
                      </span>
                      <span className="text-sm text-slate-400">/user/mo</span>
                    </>
                  )}
                </div>
                {yearly && p.monthlyPrice !== 0 && p.monthlyPrice !== null && (
                  <div className="mt-1 text-xs text-aurora-lime">
                    Save ${(p.monthlyPrice - (p.yearlyPrice ?? 0)) * 12}/year
                  </div>
                )}

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="#"
                  className={cn(
                    "mt-6 inline-flex w-full items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
                    p.highlight
                      ? "bg-gradient-to-r from-brand-500 to-aurora-violet text-white shadow-lg shadow-brand-500/30"
                      : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                  )}
                >
                  {p.cta}
                </motion.a>

                <div className="mt-6 space-y-2.5">
                  {p.features.map((f) => (
                    <div key={f} className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500/30 to-aurora-violet/30">
                        <Check className="h-2.5 w-2.5 text-brand-300" strokeWidth={3} />
                      </div>
                      <span className="text-sm text-slate-300">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
