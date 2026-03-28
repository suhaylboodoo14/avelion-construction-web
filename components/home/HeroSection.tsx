import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-navy"
      aria-label="Hero"
    >
      {/* Subtle diagonal grid texture — CSS only, no raster */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.015]"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(45deg, #D4A855 1px, transparent 1px),
            linear-gradient(-45deg, #D4A855 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
        }}
      />

      {/* Radial vignette — deepens toward edges */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 50%, transparent 40%, rgba(7,11,20,0.7) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        {/* Gold accent bar */}
        <div className="mb-8 h-[3px] w-16 rounded-full bg-gold" aria-hidden="true" />

        {/* Eyebrow */}
        <p className="mb-6 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold/70">
          Principal Trading Company · Republic of Mauritius
        </p>

        {/* Headline */}
        <h1 className="font-display text-5xl font-bold leading-[1.08] text-white sm:text-6xl lg:text-7xl xl:text-[80px]">
          <span className="block">China&apos;s Capacity.</span>
          <span className="block text-gold">Your Market&apos;s Demand.</span>
          <span className="block">One Trade.</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-8 max-w-2xl font-body text-lg leading-relaxed text-white/70 lg:text-xl">
          Avelion is the organised, professional trading channel between Chinese
          manufacturing and construction projects across Africa, the Gulf, and the
          Indian Ocean. We contract as principal — one invoice, one inspection, one
          relationship.
        </p>

        {/* CTA row */}
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[52px] items-center justify-center rounded bg-gold px-8 font-body text-sm font-bold uppercase tracking-widest text-navy transition-colors duration-200 hover:bg-gold-400 active:bg-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            Get a Quote
          </Link>
          <Link
            href="/products"
            className="inline-flex min-h-[52px] items-center justify-center rounded border-2 border-gold/60 px-8 font-body text-sm font-bold uppercase tracking-widest text-gold transition-colors duration-200 hover:border-gold hover:bg-gold/10 active:bg-gold/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            Explore Categories
          </Link>
        </div>

        {/* Proof points */}
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-8">
          {[
            ["15", "Product categories"],
            ["46", "Factory partners"],
            ["5", "Trade corridors"],
            ["8–14 wk", "Standard lead time"],
          ].map(([stat, label]) => (
            <div key={label} className="flex flex-col">
              <span className="font-display text-2xl font-bold text-gold">
                {stat}
              </span>
              <span className="font-body text-xs text-white/50">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
        <div className="flex flex-col items-center gap-2">
          <span className="font-body text-[10px] uppercase tracking-widest text-white/30">
            Scroll
          </span>
          <div className="h-8 w-[1px] animate-pulse bg-gradient-to-b from-gold/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}
