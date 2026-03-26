import Link from "next/link";

const CORRIDORS = [
  {
    name: "East Africa",
    slug: "east-africa",
    countries: "Kenya · Tanzania · Ethiopia · Mozambique · Angola · Rwanda · Uganda · Zambia",
    priority: "Cement, Steel, Tiles, Plumbing, Electrical, Chemicals",
    icon: (
      <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.91 0-5.64-.74-8.03-2.054" />
      </svg>
    ),
  },
  {
    name: "GCC (Gulf)",
    slug: "gcc",
    countries: "Saudi Arabia · UAE · Qatar · Oman · Kuwait",
    priority: "Aluminium, Glass, Stone, Bathroom, Lighting, Doors, Solar",
    icon: (
      <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-4.97 0-9 3.185-9 7.115 0 2.557 1.522 4.82 3.889 6.197L6 21l4.5-2.25A10.51 10.51 0 0012 19c4.97 0 9-3.185 9-7.115C21 7.955 16.97 3 12 3z" />
      </svg>
    ),
  },
  {
    name: "Indian Ocean",
    slug: "indian-ocean",
    countries: "Mauritius · Seychelles · Maldives · Sri Lanka",
    priority: "Stone & Marble, Tiles, Bathroom, Lighting, Aluminium, Wood",
    icon: (
      <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.115 5.19l.319 1.913A6 6 0 008.11 10.36L9.75 12l-.387.775c-.217.433-.132.956.21 1.298l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.723-.723a8.7 8.7 0 002.288-4.042 1.087 1.087 0 00-.358-1.099l-1.33-1.108c-.251-.21-.582-.299-.905-.245l-1.17.195a1.125 1.125 0 01-.98-.314l-.295-.295a1.125 1.125 0 010-1.591l.13-.132a1.125 1.125 0 011.3-.21l.603.302a.809.809 0 001.086-1.086L14.25 7.5l1.256-.837a4.5 4.5 0 001.528-1.732l.146-.292M6.115 5.19A9 9 0 1017.18 4.64M6.115 5.19A8.965 8.965 0 0112 3c1.929 0 3.716.607 5.18 1.64" />
      </svg>
    ),
  },
  {
    name: "South Asia",
    slug: "south-asia",
    countries: "Pakistan · India · Bangladesh",
    priority: "Steel, Cement, Glass, Electrical, Solar, Plumbing",
    icon: (
      <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    name: "Europe",
    slug: "europe",
    countries: "Selected EU and UK markets",
    priority: "Tiles, Stone, Glass, Solar, Wood & Panels",
    icon: (
      <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
];

export default function CorridorsSection() {
  return (
    <section
      id="corridors"
      className="bg-stone-50 py-24 lg:py-32"
      aria-labelledby="corridors-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            Trade Corridors
          </p>
          <h2
            id="corridors-heading"
            className="font-display text-4xl font-bold leading-tight text-navy lg:text-5xl"
          >
            Five corridors. Mauritius-routed access to every one.
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-dark">
            Mauritius operates under the UAE CEPA, COMESA, SADC, AfCFTA, and
            India CEPA frameworks — providing preferential access across 80+
            markets from a single jurisdiction.
          </p>
        </div>

        {/* Corridors */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CORRIDORS.map((corridor) => (
            <article
              key={corridor.slug}
              className="flex flex-col rounded-lg border border-navy/10 bg-white p-6"
            >
              <div className="mb-4">{corridor.icon}</div>
              <h3 className="mb-2 font-display text-xl font-bold text-navy">
                {corridor.name}
              </h3>
              <p className="mb-4 font-body text-xs leading-relaxed text-dark">
                {corridor.countries}
              </p>
              <div className="mt-auto border-t border-navy/5 pt-4">
                <p className="mb-1 font-body text-[10px] font-semibold uppercase tracking-wider text-gold/70">
                  Priority categories
                </p>
                <p className="font-body text-xs text-dark">{corridor.priority}</p>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[52px] items-center justify-center rounded bg-navy px-10 font-body text-sm font-bold uppercase tracking-widest text-white transition-colors hover:bg-navy-800 active:bg-navy-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2"
          >
            Enquire for Your Corridor
          </Link>
          <p className="mt-4 font-body text-xs text-dark">
            Or{" "}
            <Link href="/markets" className="text-gold underline-offset-2 hover:underline">
              explore our market corridors in detail →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
