import { Sparkles, ArrowUpRight } from "lucide-react";
import type { Page } from "../App";

interface FooterProps {
  onNavigate: (p: Page) => void;
}

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

interface LinkItem {
  label: string;
  page?: Page;
  href?: string;
  badge?: string;
}

interface Section {
  title: string;
  links: LinkItem[];
}

const sections: Section[] = [
  {
    title: "Product",
    links: [
      { label: "Features", page: "home" },
      { label: "Showcase", page: "home" },
      { label: "How it works", page: "home" },
      { label: "Pricing", page: "home" },
      { label: "Changelog", page: "changelog" },
      { label: "Roadmap", page: "roadmap" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", page: "about" },
      { label: "Careers", page: "careers", badge: "Hiring" },
      { label: "Press", page: "press" },
      { label: "Blog", page: "blog" },
      { label: "Contact", page: "contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help center", page: "help" },
      { label: "Community", page: "community" },
      { label: "Guides", page: "guides" },
      { label: "API docs", page: "api" },
      { label: "Status", page: "status" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", page: "privacy" },
      { label: "Terms", page: "terms" },
      { label: "Security", page: "security" },
      { label: "Cookies", page: "cookies" },
      { label: "DPA", page: "dpa" },
    ],
  },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative pt-20 pb-10 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12 border-b border-white/10">
          <div>
            <button
              onClick={() => onNavigate("home")}
              className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 via-aurora-violet to-aurora-pink">
                <Sparkles className="h-5 w-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Aura
              </span>
            </button>
            <p className="mt-4 text-sm text-slate-400 max-w-sm leading-relaxed">
              The intelligent assistant that lives on your desktop and phone. Built for
              the way modern people actually work.
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">
              Get product updates
            </div>
            <p className="mt-1 text-sm text-slate-400">
              Monthly. No spam. Just what's worth knowing.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 flex flex-col sm:flex-row gap-2"
            >
              <input
                type="email"
                placeholder="you@company.com"
                className="flex-1 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-brand-500 to-aurora-violet px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Sitemap */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-12">
          {sections.map((s) => (
            <div key={s.title}>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                {s.title}
              </div>
              <ul className="mt-4 space-y-2.5">
                {s.links.map((l) => (
                  <li key={l.label}>
                    {l.page ? (
                      <button
                        onClick={() => onNavigate(l.page!)}
                        className="group inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {l.label}
                        {l.badge && (
                          <span className="ml-1 rounded-full bg-aurora-lime/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-aurora-lime">
                            {l.badge}
                          </span>
                        )}
                      </button>
                    ) : (
                      <a
                        href={l.href}
                        className="group inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white transition-colors"
                      >
                        {l.label}
                        {l.badge && (
                          <span className="ml-1 rounded-full bg-aurora-lime/20 px-1.5 py-0.5 text-[9px] font-bold uppercase text-aurora-lime">
                            {l.badge}
                          </span>
                        )}
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <div className="text-xs text-slate-500">
            © 2026 Aura Labs Inc. Made with care in San Francisco, Berlin & Tokyo.
          </div>

          <div className="flex items-center gap-2">
            {[
              { Icon: TwitterIcon, href: "#", label: "Twitter" },
              { Icon: GithubIcon, href: "#", label: "GitHub" },
              { Icon: LinkedInIcon, href: "#", label: "LinkedIn" },
              { Icon: YouTubeIcon, href: "#", label: "YouTube" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="group inline-flex h-9 w-9 items-center justify-center rounded-full glass-light text-slate-400 hover:text-white hover:scale-110 transition-all"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="ml-2 inline-flex items-center gap-1.5 rounded-full glass-light px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Back to top"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
              </svg>
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
