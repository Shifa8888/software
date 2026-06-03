import { motion } from "framer-motion";
import { Code2, Terminal, Copy, Check, Sparkles, ArrowRight, Book, Zap, Key } from "lucide-react";
import { useState } from "react";
import PageHero from "../components/PageHero";

const codeExamples = [
  {
    title: "Authentication",
    lang: "bash",
    code: `# Get your API key from aura.app/dashboard
curl https://api.aura.app/v1/auth \\
  -H "Authorization: Bearer YOUR_API_KEY"`,
  },
  {
    title: "Create a conversation",
    lang: "javascript",
    code: `import { Aura } from "@aura/sdk";

const aura = new Aura({ apiKey: process.env.AURA_KEY });

const conv = await aura.conversations.create({
  message: "Plan my week around the launch",
  context: { timezone: "America/Los_Angeles" }
});

console.log(conv.response);
// "I've blocked 3 focus sessions..."`,
  },
  {
    title: "Trigger an automation",
    lang: "python",
    code: `from aura import Aura

aura = Aura(api_key="YOUR_API_KEY")

result = aura.automations.run(
    name="weekly_review",
    params={"include": ["calendar", "email", "tasks"]}
)

print(result.summary)`,
  },
];

const endpoints = [
  { method: "GET", path: "/v1/conversations", desc: "List recent conversations" },
  { method: "POST", path: "/v1/conversations", desc: "Create a new conversation" },
  { method: "GET", path: "/v1/tasks", desc: "List user's tasks" },
  { method: "POST", path: "/v1/tasks", desc: "Create a task" },
  { method: "POST", path: "/v1/automations/run", desc: "Run an automation" },
  { method: "GET", path: "/v1/insights/weekly", desc: "Get weekly insights" },
  { method: "POST", path: "/v1/voice/synthesize", desc: "Convert text to speech" },
  { method: "GET", path: "/v1/integrations", desc: "List available integrations" },
];

const methodColors: Record<string, string> = {
  GET: "bg-aurora-lime/20 text-aurora-lime",
  POST: "bg-aurora-cyan/20 text-aurora-cyan",
  PUT: "bg-aurora-amber/20 text-aurora-amber",
  DELETE: "bg-aurora-pink/20 text-aurora-pink",
};

const sdks = [
  { name: "JavaScript", icon: "JS", color: "from-amber-400 to-yellow-500" },
  { name: "Python", icon: "PY", color: "from-blue-400 to-cyan-500" },
  { name: "Go", icon: "GO", color: "from-cyan-400 to-teal-500" },
  { name: "Ruby", icon: "RB", color: "from-pink-500 to-rose-500" },
  { name: "Swift", icon: "SW", color: "from-orange-400 to-red-500" },
  { name: "Kotlin", icon: "KT", color: "from-violet-400 to-purple-500" },
];

function CodeBlock({ code, lang }: { code: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative rounded-xl border border-white/10 bg-slate-950/80 overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-2">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Terminal className="h-3.5 w-3.5" />
          {lang}
        </div>
        <button
          onClick={() => {
            navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="flex items-center gap-1.5 rounded-md bg-white/5 px-2 py-1 text-xs text-slate-300 hover:bg-white/10"
        >
          {copied ? <Check className="h-3 w-3 text-aurora-lime" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-xs sm:text-sm">
        <code className="font-mono text-slate-200 whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}

export default function ApiPage() {
  return (
    <div className="pt-28 sm:pt-32">
      <PageHero
        badge="API Reference"
        badgeIcon={<Code2 className="h-3.5 w-3.5" />}
        title={
          <>
            Build with <span className="gradient-text">Aura's API</span>
          </>
        }
        subtitle="Integrate Aura's intelligence into your own apps. RESTful, fast, and properly documented."
      />

      {/* Quick links */}
      <section className="pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Book, title: "Read the docs", desc: "Full reference, examples, and guides" },
              { icon: Key, title: "Get an API key", desc: "Free 10,000 calls/month to start" },
              { icon: Zap, title: "Webhooks", desc: "React to events in real-time" },
            ].map((c, i) => (
              <motion.a
                key={c.title}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 hover:border-white/20 transition-all"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aurora-violet">
                  <c.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-3 font-semibold text-white">{c.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{c.desc}</p>
                <ArrowRight className="absolute bottom-4 right-4 h-4 w-4 text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Code examples */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl sm:text-3xl font-bold text-white mb-6"
          >
            Quick start
          </motion.h2>

          <div className="space-y-5">
            {codeExamples.map((ex, i) => (
              <motion.div
                key={ex.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.05 }}
              >
                <h3 className="mb-2 text-sm font-semibold text-slate-200">
                  {ex.title}
                </h3>
                <CodeBlock code={ex.code} lang={ex.lang} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl sm:text-3xl font-bold text-white mb-6"
          >
            Popular endpoints
          </motion.h2>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01]">
            {endpoints.map((ep, i) => (
              <motion.a
                key={ep.path}
                href="#"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className={`flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.03] transition-colors ${
                  i < endpoints.length - 1 ? "border-b border-white/5" : ""
                }`}
              >
                <span
                  className={`shrink-0 inline-block rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wider ${
                    methodColors[ep.method]
                  }`}
                >
                  {ep.method}
                </span>
                <code className="flex-1 font-mono text-sm text-slate-200">{ep.path}</code>
                <span className="hidden sm:inline text-xs text-slate-500">{ep.desc}</span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* SDKs */}
      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-2xl sm:text-3xl font-bold text-white mb-6"
          >
            Official SDKs
          </motion.h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {sdks.map((s, i) => (
              <motion.a
                key={s.name}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ y: -3 }}
                className="group rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center hover:border-white/20 transition-all"
              >
                <div
                  className={`mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-sm font-bold text-white`}
                >
                  {s.icon}
                </div>
                <div className="mt-2 text-sm font-semibold text-white">{s.name}</div>
                <div className="text-[10px] text-slate-500 group-hover:text-aurora-cyan transition-colors">
                  Install →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-aurora-pink/10 to-aurora-violet/5 p-6 text-center"
          >
            <Sparkles className="mx-auto h-6 w-6 text-aurora-pink" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">
              Ready to build something?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Get a free API key and start integrating in minutes.
            </p>
            <a
              href="#"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900"
            >
              Get API key
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
