import Link from "next/link";

export default function FinalCTABanner() {
  return (
    <section
      className="relative overflow-hidden bg-navy py-24 lg:py-32"
      aria-labelledby="final-cta-heading"
    >
      {/* Background accent — gold diagonal */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #D4A855 0px, #D4A855 1px, transparent 1px, transparent 64px)",
        }}
      />

      {/* Gold top border */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-gold" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          {/* Eyebrow */}
          <p className="mb-6 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold/70">
            Ready to trade
          </p>

          {/* Headline */}
          <h2
            id="final-cta-heading"
            className="font-display text-4xl font-bold leading-tight text-white lg:text-6xl"
          >
            One enquiry. One relationship. One invoice.
          </h2>

          {/* Supporting copy */}
          <p className="mx-auto mt-6 max-w-xl font-body text-base leading-relaxed text-white/60 lg:text-lg">
            Submit your RFQ today. Avelion will send an indicative quotation
            within 5 business days. All currencies in USD. All Incoterms follow
            ICC 2020.
          </p>

          {/* Commitments */}
          <ul className="my-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[
              "Acknowledgement within 24 hours",
              "Indicative quotation in 5 business days",
              "Standard lead time: 8–14 weeks FOB",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 font-body text-sm text-white/70">
                <span className="text-gold" aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/get-a-quote"
              className="inline-flex min-h-[56px] w-full items-center justify-center rounded bg-gold px-10 font-body text-sm font-bold uppercase tracking-widest text-navy transition-colors hover:bg-gold-400 active:bg-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
            >
              Submit RFQ
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[56px] w-full items-center justify-center rounded border-2 border-white/20 px-10 font-body text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:w-auto"
            >
              Contact us directly
            </Link>
          </div>

          {/* Trust line */}
          <p className="mt-8 font-body text-xs text-white/30">
            Avelion Construction Supply Ltd · Republic of Mauritius ·{" "}
            contact@avelion.mu
          </p>
        </div>
      </div>
    </section>
  );
}
