import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageSquare,
  MapPin,
  Send,
  Check,
  Sparkles,
} from "lucide-react";

const Twitter = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Github = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const Linkedin = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const offices = [
  { city: "San Francisco", address: "548 Market St, Suite 92310", role: "HQ", timezone: "PT" },
  { city: "Berlin", address: "Friedrichstraße 68, 10117", role: "Engineering", timezone: "CET" },
  { city: "Tokyo", address: "Shibuya Stream Hall, 15F", role: "APAC", timezone: "JST" },
];

const channels = [
  {
    icon: Mail,
    title: "Email us",
    description: "For support, partnerships, and everything else.",
    value: "hello@aura.app",
    color: "from-brand-500 to-aurora-violet",
  },
  {
    icon: MessageSquare,
    title: "Live chat",
    description: "24/7 in-app support for Pro and Team plans.",
    value: "Open in app",
    color: "from-aurora-pink to-aurora-amber",
  },
  {
    icon: Github,
    title: "GitHub",
    description: "Open source, public roadmap, and issue tracker.",
    value: "github.com/aura-labs",
    color: "from-aurora-cyan to-brand-500",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    subject: "General",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", company: "", subject: "General", message: "" });
    }, 3500);
  };

  return (
    <div className="pt-28 sm:pt-32">
      {/* Hero */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-20 left-1/4 h-96 w-96 rounded-full bg-aurora-violet/20 blur-3xl" />
          <div className="absolute top-40 right-1/4 h-96 w-96 rounded-full bg-aurora-pink/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full glass-light px-3 py-1 text-xs font-medium text-aurora-amber mb-6">
              <Mail className="h-3.5 w-3.5" />
              Get in touch
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              Let's start a{" "}
              <span className="gradient-text">conversation</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Questions, feedback, or just want to say hi? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Channels */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {channels.map((c, i) => (
              <motion.a
                key={c.title}
                href="#"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 hover:border-white/20 transition-all"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c.color}`}
                >
                  <c.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{c.description}</p>
                <div className="mt-3 text-sm font-medium text-aurora-cyan group-hover:underline">
                  {c.value}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Offices */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3 relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 sm:p-8"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Send us a message
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                We typically respond within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Name"
                    required
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                  />
                  <Field
                    label="Email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    label="Company (optional)"
                    value={form.company}
                    onChange={(v) => setForm({ ...form, company: v })}
                  />
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      What's this about?
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                    >
                      {["General", "Sales", "Support", "Partnership", "Press", "Bug report"].map(
                        (s) => (
                          <option key={s} value={s} className="bg-slate-900">
                            {s}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    placeholder="Tell us a bit more..."
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  disabled={submitted}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 disabled:opacity-70"
                >
                  {submitted ? (
                    <>
                      <Check className="h-4 w-4" />
                      Message sent!
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send message
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>

            {/* Offices */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 space-y-4"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Our offices
              </h2>
              <p className="text-sm text-slate-400">
                Stop by for a coffee. Or a virtual tour.
              </p>

              <div className="space-y-3 mt-4">
                {offices.map((o) => (
                  <div
                    key={o.city}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 hover:border-white/20 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-aurora-cyan" />
                          <span className="font-display text-lg font-semibold text-white">
                            {o.city}
                          </span>
                        </div>
                        <div className="mt-1 text-sm text-slate-400">{o.address}</div>
                      </div>
                      <div className="text-right">
                        <div className="inline-block rounded-full bg-gradient-to-r from-brand-500/20 to-aurora-violet/20 px-2 py-0.5 text-[10px] font-bold uppercase text-aurora-cyan border border-white/10">
                          {o.role}
                        </div>
                        <div className="mt-1 text-xs text-slate-500">{o.timezone}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-brand-500/10 to-aurora-violet/5 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-4 w-4 text-aurora-amber" />
                  <span className="text-sm font-semibold text-white">Press inquiries</span>
                </div>
                <p className="text-sm text-slate-400 mb-3">
                  For media kits, interviews, and quotes.
                </p>
                <a
                  href="mailto:press@aura.app"
                  className="text-sm font-medium text-aurora-cyan hover:underline"
                >
                  press@aura.app
                </a>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Follow us:</span>
                {[Twitter, Github, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full glass-light text-slate-400 hover:text-white hover:scale-110 transition-all"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-300 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
      />
    </div>
  );
}
