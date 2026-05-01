import Link from "next/link";

const STEPS = [
  {
    number: "01",
    title: "Submit Your RFQ",
    body: "Complete our structured Request for Quotation form. Specify categories, quantities, destination port, required certifications, Incoterm, and payment preference.",
    detail: "Acknowledgement within 24 hours",
  },
  {
    number: "02",
    title: "Receive Indicative Quotation",
    body: "Avelion sources from pre-vetted factory partners, prepares the indicative quotation under its own letterhead, and delivers a commercial offer within 5 business days.",
    detail: "5 business days for standard enquiries",
  },
  {
    number: "03",
    title: "Confirm Order",
    body: "Sign one contract with Avelion. Avelion issues the commercial invoice as exporter of record. Pre-shipment inspection by SGS or Bureau Veritas is coordinated by Avelion.",
    detail: "One contract · one invoice",
  },
  {
    number: "04",
    title: "Delivery to Your Port",
    body: "Avelion manages documentation, Bill of Lading, Certificate of Origin, and logistics coordination. Standard lead time is 8–14 weeks FOB from order confirmation.",
    detail: "8–14 weeks FOB · China to your port",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-white py-24 lg:py-32"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper" aria-hidden="true">
            How It Works
          </p>
          <h2
            id="how-heading"
            className="font-display text-4xl font-bold leading-tight text-graphite lg:text-5xl"
          >
            Four steps from requirement to delivery.
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-steel">
            All transactions follow ICC Incoterms 2020. All prices in USD.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line — desktop only */}
          <div
            className="absolute left-0 right-0 top-8 hidden h-[1px] bg-copper/20 lg:block"
            aria-hidden="true"
            style={{ left: "4rem", right: "4rem" }}
          />

          <ol
            className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6"
            role="list"
          >
            {STEPS.map((step) => (
              <li key={step.number} className="relative flex flex-col">
                {/* Step circle */}
                <div className="mb-6 flex items-center gap-4 lg:flex-col lg:items-start">
                  <div className="relative flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full border-2 border-copper bg-white">
                    <span className="font-display text-lg font-bold text-copper">
                      {step.number}
                    </span>
                    {/* Arrow — desktop only */}
                    <div
                      className="absolute -right-[1.65rem] top-1/2 hidden h-4 w-4 -translate-y-1/2 text-copper/40 lg:block"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 0l8 8-8 8-1.4-1.4L12.2 9H0V7h12.2L6.6 1.4z" />
                      </svg>
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold leading-tight text-graphite lg:hidden">
                    {step.title}
                  </h3>
                </div>

                {/* Desktop title */}
                <h3 className="mb-3 hidden font-display text-xl font-bold leading-tight text-graphite lg:block">
                  {step.title}
                </h3>

                <p className="font-body text-sm leading-relaxed text-steel">
                  {step.body}
                </p>

                <p className="mt-4 font-body text-xs font-semibold text-copper/80">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <div className="mt-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded bg-copper px-10 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors duration-200 hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 sm:w-auto"
          >
            Submit Your RFQ
          </Link>
          <Link
            href="/certifications"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded border-2 border-graphite/20 px-10 font-body text-sm font-semibold text-graphite transition-colors duration-200 hover:border-graphite hover:bg-graphite/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite focus-visible:ring-offset-2 sm:w-auto"
          >
            View certification standards
          </Link>
        </div>
      </div>
    </section>
  );
}
