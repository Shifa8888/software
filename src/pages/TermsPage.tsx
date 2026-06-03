import { FileText } from "lucide-react";
import LegalPage from "../components/LegalPage";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      badge="Legal"
      badgeIcon={<FileText className="h-3.5 w-3.5" />}
      lastUpdated="March 1, 2026"
      intro="These Terms govern your use of Aura. By using Aura, you agree to these Terms. We've tried to keep them short, clear, and free of legalese wherever possible."
      sections={[
        {
          title: "1. Your account",
          content: (
            <>
              <p>
                To use Aura, you need to create an account. You're responsible for:
              </p>
              <ul>
                <li>Keeping your password secure</li>
                <li>Everything that happens under your account</li>
                <li>Notifying us immediately if you suspect unauthorized access</li>
              </ul>
            </>
          ),
        },
        {
          title: "2. Acceptable use",
          content: (
            <>
              <p>You agree not to:</p>
              <ul>
                <li>Use Aura to violate any law or third-party right</li>
                <li>Reverse-engineer, decompile, or attempt to extract source code</li>
                <li>Resell or sublicense Aura without our written permission</li>
                <li>Use Aura to send spam, malware, or harmful content</li>
                <li>Interfere with or disrupt the service</li>
              </ul>
            </>
          ),
        },
        {
          title: "3. Subscriptions & billing",
          content: (
            <>
              <p>
                Paid plans are billed monthly or annually in advance. You can:
              </p>
              <ul>
                <li>Upgrade or downgrade at any time (prorated)</li>
                <li>Cancel anytime — your plan stays active until the end of the billing period</li>
                <li>Request a refund within 14 days of purchase (no questions asked)</li>
              </ul>
            </>
          ),
        },
        {
          title: "4. Free plan",
          content: (
            <p>
              The Free plan is, and always will be, free. We reserve the right to change its limits, but we'll always notify you at least 60 days in advance.
            </p>
          ),
        },
        {
          title: "5. Your content",
          content: (
            <p>
              You own everything you create or upload to Aura. By using Aura, you grant us a limited license to process your content solely to provide the service. We never claim ownership of your data.
            </p>
          ),
        },
        {
          title: "6. Our intellectual property",
          content: (
            <p>
              Aura, the logo, and our underlying technology are owned by Aura Labs Inc. You're free to use the service; you're not free to copy the service itself.
            </p>
          ),
        },
        {
          title: "7. Third-party integrations",
          content: (
            <p>
              Aura integrates with third-party services (Google, Slack, etc.). When you connect them, their terms also apply. We're not responsible for third-party services, but we'll always do our best to help if something goes wrong.
            </p>
          ),
        },
        {
          title: "8. Service availability",
          content: (
            <p>
              We aim for 99.9% uptime but don't guarantee uninterrupted access. We may occasionally need to perform maintenance, during which we'll provide advance notice when possible.
            </p>
          ),
        },
        {
          title: "9. Termination",
          content: (
            <p>
              You can terminate your account at any time from Settings. We may suspend or terminate accounts that violate these Terms, but we'll always try to warn you first.
            </p>
          ),
        },
        {
          title: "10. Disclaimers & liability",
          content: (
            <p>
              Aura is provided "as is." To the maximum extent permitted by law, our liability is limited to the amount you've paid us in the last 12 months. Nothing in these Terms limits rights you have as a consumer.
            </p>
          ),
        },
        {
          title: "11. Disputes",
          content: (
            <p>
              We try to resolve disputes informally first — email legal@aura.app. If we can't, disputes will be resolved in the courts of San Francisco, California, except where consumer law says otherwise.
            </p>
          ),
        },
        {
          title: "12. Changes",
          content: (
            <p>
              If we update these Terms in a material way, we'll email you at least 30 days before the changes take effect. Continued use after that date means you accept the new Terms.
            </p>
          ),
        },
        {
          title: "13. Contact",
          content: (
            <p>
              Questions? Email <strong>legal@aura.app</strong> or write to us at Aura Labs Inc., 548 Market St, Suite 92310, San Francisco, CA 94104.
            </p>
          ),
        },
      ]}
    />
  );
}
