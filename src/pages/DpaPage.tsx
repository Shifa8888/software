import { FileSignature } from "lucide-react";
import LegalPage from "../components/LegalPage";

export default function DpaPage() {
  return (
    <LegalPage
      title="Data Processing Addendum"
      badge="Legal"
      badgeIcon={<FileSignature className="h-3.5 w-3.5" />}
      lastUpdated="March 1, 2026"
      intro="This Data Processing Addendum (DPA) forms part of your Master Subscription Agreement with Aura Labs Inc. and applies to the processing of personal data on behalf of your organization."
      sections={[
        {
          title: "1. Definitions",
          content: (
            <ul>
              <li><strong>"Controller"</strong> — your organization, which determines the purposes and means of processing personal data.</li>
              <li><strong>"Processor"</strong> — Aura Labs Inc., which processes personal data on behalf of the Controller.</li>
              <li><strong>"Personal Data"</strong> — any data relating to an identified or identifiable person, as defined in the GDPR.</li>
              <li><strong>"Sub-processor"</strong> — any third party engaged by Aura to process Personal Data.</li>
            </ul>
          ),
        },
        {
          title: "2. Scope and roles",
          content: (
            <p>
              You are the Controller of any personal data you submit to Aura. Aura acts as Processor, processing personal data only on your documented instructions and as necessary to provide the service.
            </p>
          ),
        },
        {
          title: "3. Processing activities",
          content: (
            <p>
              Aura processes personal data to: provide the Aura service, send transactional communications, perform security and fraud prevention, comply with legal obligations, and improve the service via aggregated, anonymized analytics.
            </p>
          ),
        },
        {
          title: "4. Sub-processors",
          content: (
            <>
              <p>Aura uses the following sub-processors. We'll notify you at least 30 days before adding new ones.</p>
              <ul>
                <li>Amazon Web Services (hosting)</li>
                <li>Stripe (payment processing)</li>
                <li>Intercom (customer support)</li>
                <li>Google Cloud (specific AI workloads)</li>
                <li>SendGrid (transactional email)</li>
              </ul>
            </>
          ),
        },
        {
          title: "5. Security measures",
          content: (
            <p>
              Aura implements technical and organizational measures as described in our Security page, including encryption at rest and in transit, access controls, audit logging, and regular penetration testing.
            </p>
          ),
        },
        {
          title: "6. Data subject rights",
          content: (
            <p>
              Aura will assist you in fulfilling data subject rights requests (access, rectification, erasure, portability, objection) via the in-app privacy tools and dedicated support channels.
            </p>
          ),
        },
        {
          title: "7. International transfers",
          content: (
            <p>
              Personal data may be transferred to and processed in the United States and other countries. For transfers from the EU/EEA, UK, or Switzerland, we rely on Standard Contractual Clauses (SCCs) and the EU-US Data Privacy Framework.
            </p>
          ),
        },
        {
          title: "8. Data breach notification",
          content: (
            <p>
              In the event of a personal data breach, Aura will notify affected Controllers without undue delay and in any case within 72 hours of becoming aware of it.
            </p>
          ),
        },
        {
          title: "9. Return and deletion of data",
          content: (
            <p>
              On termination of your subscription, you can export all personal data for 30 days. After 30 days, all personal data is permanently deleted from production systems within 30 additional days.
            </p>
          ),
        },
        {
          title: "10. Audits",
          content: (
            <p>
              Aura will make available to you all information necessary to demonstrate compliance with this DPA, including our SOC 2 Type II report and ISO 27001 certificate, upon request under NDA.
            </p>
          ),
        },
        {
          title: "11. Liability",
          content: (
            <p>
              Liability under this DPA is subject to the limitation of liability provisions in the Master Subscription Agreement.
            </p>
          ),
        },
        {
          title: "12. How to accept",
          content: (
            <p>
              This DPA is automatically accepted when you sign our Master Subscription Agreement. For Enterprise customers, a countersigned DPA is available on request — contact <strong>legal@aura.app</strong>.
            </p>
          ),
        },
      ]}
    />
  );
}
