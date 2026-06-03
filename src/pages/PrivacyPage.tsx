import { Shield } from "lucide-react";
import LegalPage from "../components/LegalPage";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      badge="Legal"
      badgeIcon={<Shield className="h-3.5 w-3.5" />}
      lastUpdated="March 1, 2026"
      intro="At Aura, privacy isn't a feature — it's the foundation. This policy explains, in plain language, what data we collect, why we need it, what we never do with it, and the choices you have."
      sections={[
        {
          title: "1. Information we collect",
          content: (
            <>
              <p>
                We collect only what we need to make Aura work for you:
              </p>
              <ul>
                <li><strong>Account info</strong> — your name, email, and optional profile details.</li>
                <li><strong>Conversations</strong> — the messages, voice notes, and files you share with Aura.</li>
                <li><strong>Connected services</strong> — calendar, email, and tasks data you choose to integrate.</li>
                <li><strong>Usage data</strong> — anonymous, aggregated stats about which features are used most.</li>
              </ul>
            </>
          ),
        },
        {
          title: "2. How we use your data",
          content: (
            <p>
              Your data is used solely to provide and improve the Aura experience for you. We process it on-device wherever possible, and on our secure servers when needed. We <strong>never sell your data</strong>, and we <strong>never use your conversations to train AI models</strong> — not ours, not anyone else's.
            </p>
          ),
        },
        {
          title: "3. Encryption & security",
          content: (
            <>
              <p>All data is protected by:</p>
              <ul>
                <li>End-to-end encryption for messages and files</li>
                <li>AES-256 encryption at rest</li>
                <li>TLS 1.3 for data in transit</li>
                <li>Regular third-party security audits</li>
                <li>SOC 2 Type II and ISO 27001 certified infrastructure</li>
              </ul>
            </>
          ),
        },
        {
          title: "4. Your rights",
          content: (
            <p>
              You own your data. You can export, edit, or permanently delete it at any time from Settings → Privacy. EU and UK users have additional rights under GDPR, including data portability and the right to be forgotten.
            </p>
          ),
        },
        {
          title: "5. Data retention",
          content: (
            <p>
              We keep your data only as long as your account is active. If you delete your account, all personal data is permanently removed within 30 days (some anonymized, aggregated analytics may remain).
            </p>
          ),
        },
        {
          title: "6. Third-party services",
          content: (
            <p>
              When you connect a third-party service (Google, Slack, etc.), we request only the minimum permissions needed. We never store your third-party passwords. You can revoke access at any time.
            </p>
          ),
        },
        {
          title: "7. International transfers",
          content: (
            <p>
              Aura is hosted on AWS in multiple regions. We use Standard Contractual Clauses (SCCs) for any data transfer outside the EU/EEA, ensuring your data gets the same protection regardless of where it's processed.
            </p>
          ),
        },
        {
          title: "8. Children's privacy",
          content: (
            <p>
              Aura is not intended for children under 13 (or 16 in some regions). We do not knowingly collect data from children. If you believe a child has created an account, please contact us and we'll delete it.
            </p>
          ),
        },
        {
          title: "9. Changes to this policy",
          content: (
            <p>
              If we make material changes, we'll email you at least 30 days in advance. The date of the last update is always at the top of this page.
            </p>
          ),
        },
        {
          title: "10. Contact us",
          content: (
            <p>
              Questions? Email <strong>privacy@aura.app</strong> or write to us at Aura Labs Inc., 548 Market St, Suite 92310, San Francisco, CA 94104.
            </p>
          ),
        },
      ]}
    />
  );
}
