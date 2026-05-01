import Link from "next/link";

export default function FinalCTABanner() {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-graphite to-[#0A1628] py-28 lg:py-36"
      aria-labelledby="final-cta-heading"
    >
      {/* Copper top border */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-copper" aria-hidden="true" />

      {/* Subtle diagonal repeat */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #D4A855 0px, #D4A855 1px, transparent 1px, transparent 72px)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow */}
          <p className="mb-6 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper/60">
            Start your enquiry today
          </p>

          {/* Headline — Cormorant Garamond */}
          <h2
            id="final-cta-heading"
            className="font-display text-5xl font-bold leading-[1.05] text-white lg:text-7xl"
          >
            One Invoice.
            <br />
            One Inspection.
            <br />
            One Relationship.
          </h2>

          {/* Copper subtext */}
          <p className="mt-6 font-body text-lg font-medium text-copper lg:text-xl">
            15 categories · 46 factory partners · Factory-gate pricing.
          </p>

          {/* Supporting copy */}
          <p className="mx-auto mt-4 max-w-xl font-body text-base leading-relaxed text-white/50">
            Avelion contracts as principal on every transaction — you deal with
            one company, sign one contract, and receive one invoice, regardless
            of how many product categories your project requires.
          </p>

          {/* Response commitments */}
          <ul className="my-10 flex flex-wrap justify-center gap-x-8 gap-y-2">
            {[
              "Acknowledgement within 24 hours",
              "Indicative quotation in 5 business days",
              "8–14 weeks standard FOB lead time",
              "SGS · Bureau Veritas inspection",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 font-body text-sm text-white/60">
                <span className="text-copper" aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>

          {/* CTA buttons */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/get-a-quote"
              className="inline-flex min-h-[56px] w-full items-center justify-center rounded bg-copper px-10 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors duration-200 hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite sm:w-auto"
            >
              Get a Quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[56px] w-full items-center justify-center gap-2 rounded border-2 border-white/20 px-10 font-body text-sm font-semibold text-white transition-colors duration-200 hover:border-copper/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-graphite sm:w-auto"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download Catalogue
            </Link>
          </div>

          {/* Trust line */}
          <p className="mt-10 font-body text-xs text-white/25">
            Avelion Construction Supply Ltd · contact@avelion.mu · Republic of Mauritius
            <br />
            All transactions governed by ICC Incoterms 2020 · Prices in USD
          </p>
        </div>
      </div>
    </section>
  );
}
