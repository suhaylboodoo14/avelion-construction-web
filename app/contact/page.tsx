import Link from "next/link";
import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ContactForm from "./ContactForm";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = generatePageMetadata(
  "Contact",
  "Contact Avelion Construction Supply Ltd. Email: contact@avelion.mu. For procurement enquiries and quotation requests, use our RFQ form for a structured 5-business-day response.",
  "/contact"
);

// ─── Response times ───────────────────────────────────────────────────────────

const RESPONSE_TIMES = [
  { label: "General enquiries",       value: "Within 24 hours" },
  { label: "RFQ acknowledgement",     value: "Within 24 hours" },
  { label: "Indicative quotation",    value: "Within 5 business days" },
  { label: "Standard order lead time", value: "8–14 weeks FOB" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section
        className="relative bg-graphite overflow-hidden py-20 lg:py-24"
        aria-labelledby="contact-hero-heading"
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #D4A855 0, #D4A855 1px, transparent 0, transparent 50%)",
            backgroundSize: "12px 12px",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
            variant="light"
          />
          <div className="w-12 h-0.5 bg-copper mb-6" aria-hidden="true" />
          <h1
            id="contact-hero-heading"
            className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight max-w-2xl"
          >
            Get in Touch
          </h1>
          <p className="font-body text-base text-white/70 mt-4 max-w-xl leading-relaxed">
            For general enquiries, use the contact form below. For procurement
            requests requiring a quotation, use the RFQ form for a structured
            5-business-day response.
          </p>
        </div>
      </section>

      {/* ── RFQ prompt banner ───────────────────────────────────────── */}
      <div className="bg-copper/10 border-b border-copper/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-2 text-graphite">
            <svg className="w-4 h-4 flex-shrink-0 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="font-body text-sm font-medium text-graphite">
              <strong>For procurement enquiries:</strong> use our structured RFQ form for a formal indicative quotation within 5 business days.
            </p>
          </div>
          <Link
            href="/get-a-quote"
            className="flex-shrink-0 inline-flex items-center gap-1.5 font-body text-sm font-semibold text-copper hover:text-copper-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper underline-offset-2 hover:underline"
          >
            Use the RFQ form →
          </Link>
        </div>
      </div>

      {/* ── Two-column layout ────────────────────────────────────────── */}
      <section className="bg-ivory py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* ── Left: Contact form ─────────────────────────────────── */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-steel-light rounded-lg p-8">
                <h2 className="font-display text-2xl font-semibold text-graphite mb-2">
                  Send a Message
                </h2>
                <p className="font-body text-sm text-steel mb-8 leading-relaxed">
                  General enquiries, partnership discussions, or any other questions.
                  We respond to all messages within 24 hours.
                </p>
                <ContactForm />
              </div>
            </div>

            {/* ── Right: Contact details panel ──────────────────────── */}
            <div className="lg:col-span-2 flex flex-col gap-6">

              {/* Contact details */}
              <div className="bg-graphite rounded-lg p-6 flex flex-col gap-6">
                <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest">
                  Contact Details
                </p>

                <div className="flex flex-col gap-5">
                  {/* Email */}
                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-copper/10 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-wider mb-1">Email</p>
                      <a
                        href="mailto:contact@avelion.mu"
                        className="font-body text-sm text-white hover:text-copper transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        contact@avelion.mu
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-copper/10 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-copper" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-wider mb-1">WhatsApp</p>
                      <a
                        href="https://wa.me/message/avelion"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-sm text-white hover:text-copper transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        Message us on WhatsApp
                      </a>
                      <p className="font-body text-xs text-white/60 mt-0.5">
                        Number confirmed upon company registration
                      </p>
                    </div>
                  </div>

                  {/* Office */}
                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-copper/10 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-wider mb-1">Registered Office</p>
                      <p className="font-body text-sm text-white">Republic of Mauritius</p>
                      <p className="font-body text-xs text-white/60 mt-0.5">UTC+4 · Overlaps China AM and Gulf/Africa business hours</p>
                    </div>
                  </div>

                  {/* Website */}
                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-copper/10 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                      </svg>
                    </span>
                    <div>
                      <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-wider mb-1">Website</p>
                      <p className="font-body text-sm text-white">www.avelion.mu</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response times */}
              <div className="bg-white border border-steel-light rounded-lg p-6">
                <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-4">
                  Response Times
                </p>
                <dl className="flex flex-col gap-3">
                  {RESPONSE_TIMES.map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between gap-4">
                      <dt className="font-body text-xs text-steel">{label}</dt>
                      <dd className="font-body text-xs font-semibold text-graphite flex-shrink-0">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Prominent RFQ link */}
              <div className="bg-copper/10 border border-copper/30 rounded-lg p-6 flex flex-col gap-3">
                <p className="font-body text-sm font-semibold text-graphite">
                  For a full procurement enquiry
                </p>
                <p className="font-body text-xs text-steel leading-relaxed">
                  Use our structured RFQ form to specify categories, quantities,
                  destination port, certifications, Incoterm, and payment preference.
                  Indicative quotation within 5 business days.
                </p>
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-5 py-2.5 rounded hover:bg-copper-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite self-start"
                >
                  Use our RFQ form →
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
