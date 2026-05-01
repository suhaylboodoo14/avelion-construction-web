import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Enquiry Received",
  description: "Your RFQ has been received. Avelion will be in touch within 24 hours.",
  robots: { index: false, follow: false },
};

interface Props {
  searchParams: { id?: string };
}

export default function ThankYouPage({ searchParams }: Props) {
  const submissionId = searchParams.id ?? null;

  return (
    <div className="min-h-screen bg-ivory">
      <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8 lg:py-28">
        {/* Confirmation card */}
        <div className="rounded-2xl border border-graphite/10 bg-white p-8 shadow-sm sm:p-12">
          {/* Icon */}
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-copper/10">
            <svg
              className="h-8 w-8 text-copper"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          {/* Heading */}
          <h1 className="font-display text-3xl font-bold text-graphite lg:text-4xl">
            Enquiry received.
          </h1>
          <p className="mt-3 font-body text-base text-steel">
            Thank you for submitting your Request for Quotation. The Avelion
            trading team will review your requirements and be in touch shortly.
          </p>

          {/* Submission ID */}
          {submissionId && (
            <div className="mt-6 rounded-lg border border-copper/20 bg-ivory px-5 py-4">
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-copper/70">
                Your reference number
              </p>
              <p className="mt-1 font-body text-lg font-bold text-graphite">
                {submissionId}
              </p>
              <p className="mt-1 font-body text-xs text-steel/60">
                Please quote this reference in all correspondence.
              </p>
            </div>
          )}

          {/* Next steps */}
          <div className="mt-8">
            <h2 className="mb-4 font-display text-xl font-bold text-graphite">
              What happens next
            </h2>
            <ol className="flex flex-col gap-4" role="list">
              {[
                {
                  step: "1",
                  title: "Acknowledgement within 24 hours",
                  body: "You will receive an email confirmation from contact@avelion.mu with your submission details.",
                },
                {
                  step: "2",
                  title: "Indicative quotation within 5 business days",
                  body: "Avelion will prepare an indicative commercial quotation covering the categories you specified, including factory selection and Incoterm pricing.",
                },
                {
                  step: "3",
                  title: "Order confirmation",
                  body: "Once you are satisfied with the quotation, Avelion issues a formal commercial offer. You sign one contract with Avelion as the exporter of record.",
                },
              ].map((item) => (
                <li key={item.step} className="flex items-start gap-4">
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-copper font-body text-xs font-bold text-graphite">
                    {item.step}
                  </span>
                  <div>
                    <p className="font-body text-sm font-semibold text-graphite">
                      {item.title}
                    </p>
                    <p className="mt-0.5 font-body text-sm text-steel">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* WhatsApp follow-up */}
          <div className="mt-8 rounded-lg border border-copper/20 bg-graphite p-5">
            <p className="font-body text-sm font-semibold text-white">
              Need a faster response?
            </p>
            <p className="mt-1 font-body text-xs text-white/60">
              Send us a WhatsApp message with your reference number and we will
              prioritise your enquiry.
            </p>
            <a
              href={`https://wa.me/message/avelion${submissionId ? `?text=Hi%2C%20my%20RFQ%20reference%20is%20${encodeURIComponent(submissionId)}` : ""}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded border border-copper/40 px-5 py-2 font-body text-sm font-semibold text-copper transition-colors hover:bg-copper/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Follow up on WhatsApp
            </a>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex flex-col gap-3 border-t border-graphite/10 pt-6 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded border-2 border-graphite/20 px-6 font-body text-sm font-semibold text-graphite transition-colors hover:border-graphite hover:bg-graphite/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite"
            >
              Browse all products
            </Link>
            <Link
              href="/get-a-quote"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded bg-graphite px-6 font-body text-sm font-semibold text-white transition-colors hover:bg-graphite-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite"
            >
              Submit another RFQ
            </Link>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-6 text-center font-body text-xs text-steel/40">
          Avelion Construction Supply Ltd · contact@avelion.mu · Republic of Mauritius
        </p>
      </div>
    </div>
  );
}
