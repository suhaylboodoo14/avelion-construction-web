import { generatePageMetadata } from "@/lib/metadata";

export const metadata = generatePageMetadata(
  "Privacy Policy",
  "Privacy Policy and data handling practices for Avelion Construction Supply Ltd.",
  "/privacy"
);

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero section */}
      <section className="relative overflow-hidden bg-graphite px-6 py-20 lg:px-12 lg:py-32">
        <div className="absolute inset-0 z-0 opacity-10" aria-hidden="true">
          <svg className="h-full w-full" width="100%" height="100%">
            <defs>
              <pattern
                id="diagonal-pattern"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="2" height="40" fill="currentColor" className="text-copper" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#diagonal-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-semibold text-white sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-body text-lg text-white/70">
            Last updated: March 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto w-full max-w-3xl px-6 py-16 font-body text-graphite lg:px-12 lg:py-24">
        <div className="prose prose-graphite max-w-none prose-headings:font-display prose-headings:font-semibold prose-a:text-copper hover:prose-a:text-copper-600 prose-p:leading-relaxed prose-li:marker:text-copper">
          <h2>1. Introduction</h2>
          <p>
            Avelion Construction Supply Ltd (&quot;Avelion&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is 
            committed to protecting the privacy and security of your personal data. 
            This Privacy Policy explains how we collect, use, and share information 
            about you when you use our website or interact with our trading services.
          </p>
          <p>
            We are incorporated in the Republic of Mauritius. As an international 
            principal trading company, we adhere strictly to commercial 
            confidentiality and data protection standards governing global trade.
          </p>

          <h2>2. Information We Collect</h2>
          <p>We may collect and process the following categories of data:</p>
          <ul>
            <li>
              <strong>Business Contact Information:</strong> Names, job titles, 
              company names, email addresses, phone numbers, and WhatsApp contact 
              details provided via our RFQ and contact forms.
            </li>
            <li>
              <strong>Trade Requirements:</strong> Information detailed in your 
              Requests for Quotation (RFQs), including project locations, required 
              materials, quantities, and target timelines.
            </li>
            <li>
              <strong>Technical Data:</strong> IP addresses, browser types, 
              operating systems, and interaction metrics collected automatically via 
              cookies and analytics providers (Google Analytics 4 and Microsoft Clarity).
            </li>
          </ul>

          <h2>3. How We Use Your Information</h2>
          <p>We process your data primarily to facilitate international trade transactions:</p>
          <ul>
            <li>To respond to RFQs and provide commercial invoices and quotations.</li>
            <li>To manage the logistics, pre-shipment inspections, and delivery of materials.</li>
            <li>To manage CRM relations via HubSpot.</li>
            <li>To analyze website performance and improve our digital procurement interface.</li>
          </ul>

          <h2>4. Data Sharing and Disclosure</h2>
          <p>
            As a principal trading company, Avelion is your sole counterparty. 
            We do not sell your personal data. We may share necessary 
            aspects of your enquiry with our factory network partners, inspection 
            agencies (e.g., SGS, Bureau Veritas), or logistics providers solely 
            for the purpose of fulfilling your procurement requirements.
          </p>

          <h2>5. Your Rights</h2>
          <p>
            Depending on your jurisdiction, you may have the right to access, 
            correct, or delete your personal data. To exercise these rights, 
            please contact our compliance team.
          </p>

          <h2>6. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at:<br />
            <strong>Avelion Construction Supply Ltd</strong><br />
            Email: <a href="mailto:contact@avelion.mu">contact@avelion.mu</a>
          </p>
        </div>
      </section>
    </div>
  );
}
