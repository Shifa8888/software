import { Lock } from "lucide-react";
import LegalPage from "../components/LegalPage";

export default function SecurityPage() {
  return (
    <LegalPage
      title="Security at Aura"
      badge="Trust & Security"
      badgeIcon={<Lock className="h-3.5 w-3.5" />}
      lastUpdated="March 1, 2026"
      intro="Security is built into every layer of Aura — from how we write code to how we train our team. This page explains what we do, why we do it, and how you can report issues to us."
      sections={[
        {
          title: "Our security principles",
          content: (
            <ul>
              <li><strong>Defense in depth</strong> — multiple layers of protection at every level</li>
              <li><strong>Least privilege</strong> — every system and person gets only the access they need</li>
              <li><strong>Zero trust</strong> — we verify everything, even internal requests</li>
              <li><strong>Privacy by design</strong> — we collect and retain the minimum data needed</li>
            </ul>
          ),
        },
        {
          title: "Encryption",
          content: (
            <ul>
              <li><strong>In transit:</strong> TLS 1.3 with modern cipher suites</li>
              <li><strong>At rest:</strong> AES-256 encryption for all stored data</li>
              <li><strong>End-to-end:</strong> for messages, files, and voice notes</li>
              <li><strong>Key management:</strong> Hardware Security Modules (HSMs)</li>
            </ul>
          ),
        },
        {
          title: "Infrastructure",
          content: (
            <p>
              Aura runs on AWS with full SOC 2 Type II, ISO 27001, and HIPAA-compliant controls. We use isolated environments, automated patching, and immutable infrastructure where possible.
            </p>
          ),
        },
        {
          title: "Authentication & access",
          content: (
            <ul>
              <li>Two-factor authentication (2FA) for all employee accounts</li>
              <li>SSO (Google, Microsoft) and SAML for Team and Enterprise plans</li>
              <li>Hardware security keys for production access</li>
              <li>Audit logs for all sensitive operations</li>
            </ul>
          ),
        },
        {
          title: "Application security",
          content: (
            <ul>
              <li>Regular third-party penetration tests (annually + after major changes)</li>
              <li>Automated SAST, DAST, and dependency scanning in CI</li>
              <li>Bug bounty program on HackerOne</li>
              <li>Mandatory secure code review for all changes</li>
            </ul>
          ),
        },
        {
          title: "AI & model security",
          content: (
            <p>
              Our AI models run in isolated environments. We use prompt-injection defenses, output filtering, and strict rate limits. We never use customer data for model training.
            </p>
          ),
        },
        {
          title: "Compliance & certifications",
          content: (
            <ul>
              <li>SOC 2 Type II</li>
              <li>ISO 27001</li>
              <li>GDPR & UK GDPR</li>
              <li>HIPAA (Enterprise plan)</li>
              <li>CCPA / CPRA</li>
            </ul>
          ),
        },
        {
          title: "Incident response",
          content: (
            <p>
              We have a 24/7 incident response team. In the event of a breach affecting your data, we'll notify you within 72 hours, in line with GDPR. Our post-mortems are published publicly.
            </p>
          ),
        },
        {
          title: "Business continuity",
          content: (
            <p>
              Multi-region replication, automated backups (with tested restores), and a documented disaster recovery plan. Our RTO is &lt; 4 hours; RPO is &lt; 15 minutes.
            </p>
          ),
        },
        {
          title: "Report a vulnerability",
          content: (
            <>
              <p>
                Found a security issue? We'd love to hear from you. Please email <strong>security@aura.app</strong> with details and we'll respond within 24 hours.
              </p>
              <p>
                For responsible disclosure, we don't pursue legal action against good-faith researchers who follow our policy. We run a public bug bounty program at <strong>hackerone.com/aura</strong>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
