import Link from "next/link";

const PILLARS = [
  {
    number: "01",
    title: "One Principal. Zero Intermediaries.",
    body: "Avelion contracts directly with you as the exporter of record on every transaction. You sign one contract, receive one commercial invoice, and deal with one counterparty — regardless of how many product categories your project requires.",
    cta: "How it works →",
    href: "#how-it-works",
  },
  {
    number: "02",
    title: "15 Categories. One Relationship.",
    body: "From structural steel and cement to architectural glass, stone & marble, bathroom fittings, electrical systems, and solar — your entire project supply requirement is handled through a single trading relationship with Avelion.",
    cta: "Browse categories →",
    href: "/products",
  },
  {
    number: "03",
    title: "Mauritius-Based. Globally Wired.",
    body: "Registered in the Republic of Mauritius, Avelion operates under the Mauritius-UAE CEPA, COMESA, SADC, and AfCFTA frameworks — giving buyers in the Gulf, East Africa, and Indian Ocean preferential trade access and USD banking certainty.",
    cta: "Our trade corridors →",
    href: "/markets",
  },
];

export default function WhyAvelion() {
  return (
    <section
      id="why-avelion"
      className="bg-ivory py-24 lg:py-32"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper" aria-hidden="true">
            Why Avelion
          </p>
          <h2
            id="why-heading"
            className="font-display text-4xl font-bold leading-tight text-graphite lg:text-5xl"
          >
            The organised trading channel between Chinese manufacturing and your
            project.
          </h2>
        </div>

        {/* Three pillars */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8">
          {PILLARS.map((pillar) => (
            <article key={pillar.number} className="flex flex-col">
              {/* Large number */}
              <span
                className="mb-6 block font-display text-[72px] font-bold leading-none text-copper/20 lg:text-[80px]"
                aria-hidden="true"
              >
                {pillar.number}
              </span>

              {/* Title */}
              <h3 className="mb-4 font-display text-2xl font-bold leading-tight text-graphite lg:text-3xl">
                {pillar.title}
              </h3>

              {/* Body */}
              <p className="font-body text-base leading-relaxed text-steel">
                {pillar.body}
              </p>

              {/* CTA */}
              <Link
                href={pillar.href}
                className="mt-6 inline-flex items-center font-body text-sm font-semibold text-copper underline-offset-4 transition-all duration-200 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
              >
                {pillar.cta}
              </Link>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 border-t border-graphite/10 pt-10 text-center">
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[52px] items-center justify-center rounded bg-graphite px-10 font-body text-sm font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-graphite-900 active:bg-carbon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite focus-visible:ring-offset-2"
          >
            Start Your Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
