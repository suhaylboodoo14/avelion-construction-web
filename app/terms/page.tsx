import { generatePageMetadata } from "@/lib/metadata";

export const metadata = generatePageMetadata(
  "Terms of Service",
  "Terms of Service governing the use of Avelion Construction Supply Ltd website and trading platform.",
  "/terms"
);

export default function TermsOfServicePage() {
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
            Terms of Service
          </h1>
          <p className="mx-auto mt-6 max-w-2xl font-body text-lg text-white/70">
            Last updated: March 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto w-full max-w-3xl px-6 py-16 font-body text-graphite lg:px-12 lg:py-24">
        <div className="prose prose-graphite max-w-none prose-headings:font-display prose-headings:font-semibold prose-a:text-copper hover:prose-a:text-copper-600 prose-p:leading-relaxed prose-li:marker:text-copper">
          <h2>1. Agreement to Terms</h2>
          <p>
            By accessing the website of Avelion Construction Supply Ltd (&quot;Avelion&quot;, 
            &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), you agree to be bound by these Terms of Service. 
            If you do not agree with any part of these terms, you must not use our website.
          </p>

          <h2>2. Commercial Nature of Operations</h2>
          <p>
            Avelion Construction Supply Ltd acts as a <strong>Principal Trading Company</strong>. 
            When you conduct business with us, Avelion is the sole counterparty to 
            the transaction, signs the commercial contract, and issues the commercial invoice. 
            Avelion is the principal counterparty in every transaction and does
            not act on behalf of any third party — neither factory nor buyer.
          </p>

          <h2>3. Requests for Quotation (RFQs)</h2>
          <p>
            Submitting an RFQ through our website does not represent a binding 
            commercial contract. Indicative quotations provided in response to RFQs 
            are subject to final confirmation, market material prices at the time 
            of binding contract execution, and final logistical assessments.
          </p>

          <h2>4. Incoterms and Delivery</h2>
          <p>
            Unless explicitly agreed otherwise in a finalized commercial contract, 
            all references to shipping terms or fulfillment on this website are 
            governed by ICC Incoterms® 2020.
          </p>

          <h2>5. Intellectual Property</h2>
          <p>
            The content, structure, and design of this website are the property 
            of Avelion Construction Supply Ltd. You may not copy, reproduce, or 
            distribute any materials from this website without explicit written permission.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, Avelion shall not be liable 
            for any indirect, incidental, or consequential damages resulting from 
            the use or inability to use this website.
          </p>

          <h2>7. Governing Law and Jurisdiction</h2>
          <p>
            These Terms of Service are governed by and construed in accordance 
            with the laws of the Republic of Mauritius. Any commercial disputes 
            arising from transacting with Avelion will be subject to the exclusive 
            jurisdiction of the courts of Mauritius.
          </p>
        </div>
      </section>
    </div>
  );
}
