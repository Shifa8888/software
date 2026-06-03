import { motion } from "framer-motion";
import { Activity, Clock, Bell, ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import PageHero from "../components/PageHero";

const services = [
  { name: "Aura Web App", status: "operational", uptime: "99.99%" },
  { name: "Desktop Apps (Mac / Windows)", status: "operational", uptime: "99.98%" },
  { name: "Mobile Apps (iOS / Android)", status: "operational", uptime: "99.97%" },
  { name: "AI Conversations", status: "operational", uptime: "99.99%" },
  { name: "Voice Mode", status: "operational", uptime: "99.95%" },
  { name: "Calendar Sync", status: "degraded", uptime: "99.82%" },
  { name: "Email Integration", status: "operational", uptime: "99.96%" },
  { name: "Automations Engine", status: "operational", uptime: "99.99%" },
  { name: "API", status: "operational", uptime: "99.99%" },
  { name: "Webhooks", status: "operational", uptime: "99.98%" },
  { name: "Webhooks delivery", status: "operational", uptime: "99.95%" },
  { name: "File Storage", status: "operational", uptime: "99.99%" },
];

const incidents = [
  {
    date: "March 15, 2026",
    title: "Calendar sync delays for some users",
    status: "monitoring",
    color: "from-aurora-amber to-aurora-pink",
    updates: [
      { time: "2:34 PM", text: "We're investigating reports of slow calendar sync for Google Workspace users." },
      { time: "3:12 PM", text: "Identified the cause — a rate limit on our provider. Implementing fix." },
      { time: "4:05 PM", text: "Fix deployed. Monitoring sync speeds over the next 24 hours." },
    ],
  },
  {
    date: "March 8, 2026",
    title: "Resolved: Brief API outage",
    status: "resolved",
    color: "from-aurora-lime to-aurora-cyan",
    updates: [
      { time: "9:14 AM", text: "API requests returning 502 errors. Investigating." },
      { time: "9:38 AM", text: "Identified a misconfigured load balancer. Rolling back." },
      { time: "9:51 AM", text: "All systems operational. Post-mortem to follow." },
    ],
  },
  {
    date: "Feb 28, 2026",
    title: "Voice mode intermittent failures on iOS",
    status: "resolved",
    color: "from-aurora-lime to-aurora-cyan",
    updates: [
      { time: "11:02 AM", text: "Some iOS users reporting voice mode fails to start. Investigating." },
      { time: "12:48 PM", text: "Bug in iOS 17.4 mic permission handling. Fix in review." },
      { time: "2:30 PM", text: "v2.8.1 released with the fix. All users should be back to normal." },
    ],
  },
];

const stats = [
  { label: "Overall uptime", value: "99.98%", sub: "Last 90 days" },
  { label: "Active incidents", value: "1", sub: "Calendar sync (minor)" },
  { label: "Avg. response time", value: "124 ms", sub: "API global average" },
  { label: "Last incident", value: "0d", sub: "Today, monitoring" },
];

function statusColor(s: string) {
  if (s === "operational") return "bg-aurora-lime";
  if (s === "degraded") return "bg-aurora-amber";
  if (s === "outage") return "bg-aurora-pink";
  return "bg-slate-500";
}

function statusLabel(s: string) {
  if (s === "operational") return "Operational";
  if (s === "degraded") return "Degraded performance";
  if (s === "outage") return "Major outage";
  return "Unknown";
}

export default function StatusPage() {
  const [lastUpdated, setLastUpdated] = useState("just now");

  useEffect(() => {
    const id = setInterval(() => {
      setLastUpdated("just now");
    }, 30000);
    return () => clearInterval(id);
  }, []);

  const allOk = services.every((s) => s.status === "operational");

  return (
    <div className="pt-28 sm:pt-32">
      <PageHero
        badge="System Status"
        badgeIcon={<Activity className="h-3.5 w-3.5" />}
        title={
          allOk ? (
            <>
              All systems <span className="gradient-text">operational</span>
            </>
          ) : (
            <>
              Some systems <span className="gradient-text">need attention</span>
            </>
          )
        }
        subtitle="Real-time status of every Aura service. We update this page within 60 seconds of any incident."
      />

      {/* Banner */}
      <section className="pb-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`relative overflow-hidden rounded-2xl border p-5 ${
              allOk
                ? "border-aurora-lime/30 bg-gradient-to-br from-aurora-lime/10 to-aurora-cyan/5"
                : "border-aurora-amber/30 bg-gradient-to-br from-aurora-amber/10 to-aurora-pink/5"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="relative flex h-3 w-3">
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full ${
                    allOk ? "bg-aurora-lime" : "bg-aurora-amber"
                  } opacity-75`}
                />
                <span
                  className={`relative inline-flex h-3 w-3 rounded-full ${
                    allOk ? "bg-aurora-lime" : "bg-aurora-amber"
                  }`}
                />
              </div>
              <div className="flex-1">
                <div className="font-semibold text-white">
                  {allOk
                    ? "All Aura services are running normally"
                    : "Calendar sync is experiencing delays for some users"}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Last updated: {lastUpdated} · Refreshes automatically
                </div>
              </div>
              <a
                href="#"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full glass-light px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
              >
                <Bell className="h-3.5 w-3.5" />
                Subscribe
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5"
              >
                <div className="text-xs text-slate-400">{s.label}</div>
                <div className="mt-1 font-display text-2xl font-bold text-white">
                  {s.value}
                </div>
                <div className="mt-1 text-[11px] text-slate-500">{s.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl sm:text-3xl font-bold text-white mb-6"
          >
            Services
          </motion.h2>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01]">
            {services.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.02 }}
                className={`flex items-center gap-4 px-5 py-3.5 ${
                  i < services.length - 1 ? "border-b border-white/5" : ""
                }`}
              >
                <div className={`h-2.5 w-2.5 rounded-full ${statusColor(s.status)}`} />
                <div className="flex-1 text-sm text-slate-200">{s.name}</div>
                <div className="text-xs text-slate-500 hidden sm:block">
                  {s.uptime} uptime
                </div>
                <div
                  className={`text-xs font-medium ${
                    s.status === "operational"
                      ? "text-aurora-lime"
                      : s.status === "degraded"
                      ? "text-aurora-amber"
                      : "text-aurora-pink"
                  }`}
                >
                  {statusLabel(s.status)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Incidents */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl sm:text-3xl font-bold text-white mb-6"
          >
            Recent incidents
          </motion.h2>

          <div className="space-y-5">
            {incidents.map((inc, i) => (
              <motion.div
                key={inc.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.05 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01]"
              >
                <div
                  className={`bg-gradient-to-r ${inc.color} px-5 py-2 text-xs font-bold text-slate-900`}
                >
                  {inc.status === "resolved" ? "RESOLVED" : "MONITORING"} · {inc.date}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {inc.title}
                  </h3>
                  <div className="mt-4 space-y-3">
                    {inc.updates.map((u, j) => (
                      <div key={j} className="flex gap-3 text-sm">
                        <div className="shrink-0 flex flex-col items-center">
                          <div className="h-2 w-2 rounded-full bg-brand-400 mt-1.5" />
                          {j < inc.updates.length - 1 && (
                            <div className="w-px flex-1 bg-white/10 mt-1" />
                          )}
                        </div>
                        <div className="flex-1 pb-2">
                          <div className="flex items-center gap-2 text-xs">
                            <Clock className="h-3 w-3 text-slate-500" />
                            <span className="text-slate-400">{u.time}</span>
                          </div>
                          <p className="mt-1 text-slate-200">{u.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-aurora-cyan/10 to-brand-500/5 p-6 text-center"
          >
            <Sparkles className="mx-auto h-6 w-6 text-aurora-cyan" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">
              Get notified
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Subscribe to status updates via email, Slack, or webhook.
            </p>
            <div className="mt-4 flex flex-col sm:flex-row gap-2 justify-center">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900"
              >
                <Bell className="h-3.5 w-3.5" />
                Email alerts
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-full glass-light px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
              >
                Webhook
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
