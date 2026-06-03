import { Cookie } from "lucide-react";
import LegalPage from "../components/LegalPage";

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      badge="Legal"
      badgeIcon={<Cookie className="h-3.5 w-3.5" />}
      lastUpdated="March 1, 2026"
      intro="We use cookies and similar technologies to make Aura work. This page explains what we use, why we use it, and how you can control it."
      sections={[
        {
          title: "What are cookies?",
          content: (
            <p>
              Cookies are small text files that websites store on your device. They help us remember your preferences, keep you signed in, and understand how you use Aura.
            </p>
          ),
        },
        {
          title: "Cookies we use",
          content: (
            <>
              <p>We use four categories of cookies:</p>
              <ul>
                <li><strong>Strictly necessary</strong> — required for the service to work (sign-in, security, preferences). Cannot be disabled.</li>
                <li><strong>Performance</strong> — anonymous analytics so we know which features are useful.</li>
                <li><strong>Functional</strong> — remember your choices (theme, language, layout).</li>
                <li><strong>Marketing</strong> — measure the effectiveness of our campaigns. Off by default in the EU.</li>
              </ul>
            </>
          ),
        },
        {
          title: "Specific cookies we set",
          content: (
            <ul>
              <li><code>aura_session</code> — keeps you signed in. Expires when you log out.</li>
              <li><code>aura_pref</code> — stores UI preferences like theme and language.</li>
              <li><code>aura_csrf</code> — prevents cross-site request forgery. Strictly necessary.</li>
              <li><code>_aura_analytics</code> — anonymous usage analytics. Optional.</li>
            </ul>
          ),
        },
        {
          title: "Third-party cookies",
          content: (
            <p>
              Some cookies are set by third-party services we use: Stripe (payments), Intercom (support), Google Analytics (optional). These are governed by their respective privacy policies.
            </p>
          ),
        },
        {
          title: "Your choices",
          content: (
            <p>
              You can control cookies in several ways:
            </p>
          ),
        },
        {
          title: "Browser controls",
          content: (
            <p>
              All modern browsers let you block or delete cookies. Note that blocking strictly necessary cookies will break sign-in and basic functionality.
            </p>
          ),
        },
        {
          title: "In-app controls",
          content: (
            <p>
              Go to Settings → Privacy → Cookies to toggle analytics and marketing cookies at any time. Your choice is remembered across devices.
            </p>
          ),
        },
        {
          title: "Do Not Track",
          content: (
            <p>
              We honor Do Not Track (DNT) and Global Privacy Control (GPC) signals. When detected, we automatically disable non-essential cookies.
            </p>
          ),
        },
        {
          title: "Mobile identifiers",
          content: (
            <p>
              Our iOS and Android apps use Apple's IDFA and Google's GAID only with your explicit permission, and only for the analytics you opt into.
            </p>
          ),
        },
        {
          title: "Changes",
          content: (
            <p>
              We may update this policy as the technology evolves. Material changes will be announced via email and in-app notification.
            </p>
          ),
        },
        {
          title: "Contact",
          content: (
            <p>
              Questions about cookies? Email <strong>privacy@aura.app</strong>.
            </p>
          ),
        },
      ]}
    />
  );
}
