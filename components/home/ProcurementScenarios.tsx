import Link from "next/link";

const SCENARIOS = [
  {
    id: "east-africa-infrastructure",
    corridor: "East Africa",
    clientType: "Infrastructure Developer",
    title: "Mixed-use residential development — Nairobi, Kenya",
    description:
      "A Nairobi-based developer is constructing 350 residential units across three phases. The project requires structural materials, finishes, MEP systems, and waterproofing — all KEBS certified and delivered CIF Mombasa.",
    fobValue: "$1.2M – $1.8M FOB",
    timeline: "Phase 1: 11 weeks FOB",
    incoterm: "CIF Mombasa",
    categories: [
      "Steel & Structural",
      "Cement & Clinker",
      "Tiles & Surfaces",
      "Plumbing Systems",
      "Electrical Systems",
      "Waterproofing & Insulation",
    ],
    certifications: ["KEBS"],
    avelionDelivery:
      "One commercial invoice across six categories. SGS pre-shipment inspection coordinated at factory. KEBS test reports supplied with documentation package.",
  },
  {
    id: "gcc-hotel-fitout",
    corridor: "GCC (Gulf)",
    clientType: "Hospitality Developer",
    title: "240-key hotel fit-out — Riyadh, Saudi Arabia",
    description:
      "A Riyadh hospitality group is completing the interior specification for a five-star property. The project demands premium tiles, natural stone for public areas, Italian-specification bathroom fittings, architectural lighting, and aluminium curtain wall — all SASO certified.",
    fobValue: "$2.4M – $3.1M FOB",
    timeline: "12 weeks FOB",
    incoterm: "FOB Shanghai",
    categories: [
      "Tiles & Surfaces",
      "Stone, Marble & Exterior",
      "Bathroom & Sanitary",
      "Lighting Systems",
      "Aluminium & Facades",
      "Doors, Hardware & Joinery",
    ],
    certifications: ["SASO"],
    avelionDelivery:
      "Single Avelion quotation across six categories sourced from four factory partners. SASO test certificates coordinated before production begins. One consolidated Bill of Lading, FOB Shanghai.",
  },
  {
    id: "indian-ocean-villa",
    corridor: "Indian Ocean",
    clientType: "Private Developer",
    title: "Luxury villa complex — Grand Baie, Mauritius",
    description:
      "A private developer is constructing four ultra-luxury villas on the Mauritius north coast. The specification calls for book-matched Italian-style marble, large-format porcelain, bespoke sanitary fittings, designer lighting, and engineered timber — the highest-margin product mix in Avelion's portfolio.",
    fobValue: "$380K – $520K FOB",
    timeline: "9 weeks FOB",
    incoterm: "DDP Grand Baie",
    categories: [
      "Stone, Marble & Exterior",
      "Tiles & Surfaces",
      "Bathroom & Sanitary",
      "Lighting Systems",
      "Wood, Timber & Panels",
      "Doors, Hardware & Joinery",
    ],
    certifications: ["CE"],
    avelionDelivery:
      "DDP delivery to site — Avelion manages customs clearance, port handling, and last-mile delivery within Mauritius. Premium factory selection with sample approval before production. One invoice, one relationship.",
  },
];

const CORRIDOR_COLOR: Record<string, string> = {
  "East Africa": "border-copper/30 text-copper bg-copper/5",
  "GCC (Gulf)": "border-copper/40 text-copper bg-copper/10",
  "Indian Ocean": "border-copper/50 text-copper bg-copper/15",
};

export default function ProcurementScenarios() {
  return (
    <section
      className="bg-ivory py-28 lg:py-36"
      aria-labelledby="scenarios-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
            What an Avelion Transaction Looks Like
          </p>
          <h2
            id="scenarios-heading"
            className="font-display text-4xl font-bold leading-tight text-graphite lg:text-5xl"
          >
            Three projects. Three corridors. One trading company.
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-steel">
            These representative scenarios illustrate how Avelion functions as
            the principal trading counterparty across different project types,
            order values, and corridors.
          </p>
        </div>

        {/* Scenario cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SCENARIOS.map((s) => (
            <article
              key={s.id}
              className="flex flex-col overflow-hidden rounded-xl border border-graphite/10 bg-white shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              {/* Card header */}
              <div className="border-b border-graphite/5 bg-graphite p-6">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className={`rounded border px-2.5 py-1 font-body text-xs font-semibold ${CORRIDOR_COLOR[s.corridor] ?? "border-copper/30 text-copper"}`}>
                    {s.corridor}
                  </span>
                  <span className="rounded border border-white/10 px-2.5 py-1 font-body text-xs text-white/50">
                    {s.clientType}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold leading-snug text-white">
                  {s.title}
                </h3>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col gap-5 p-6 lg:p-8">
                <p className="font-body text-sm leading-relaxed text-steel">
                  {s.description}
                </p>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-3 rounded-lg border border-graphite/5 bg-ivory p-4">
                  {[
                    ["FOB value", s.fobValue],
                    ["Incoterm", s.incoterm],
                    ["Timeline", s.timeline],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="font-body text-[9px] font-bold uppercase tracking-widest text-copper/60">
                        {label}
                      </p>
                      <p className="mt-0.5 font-body text-xs font-semibold text-graphite">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Categories */}
                <div>
                  <p className="mb-2 font-body text-[10px] font-bold uppercase tracking-widest text-copper/60">
                    Categories included
                  </p>
                  <ul className="flex flex-col gap-1" role="list">
                    {s.categories.map((cat) => (
                      <li key={cat} className="flex items-center gap-2">
                        <span className="h-[3px] w-3 flex-shrink-0 rounded-full bg-copper" aria-hidden="true" />
                        <span className="font-body text-xs text-graphite">{cat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Avelion delivery */}
                <div className="rounded-lg border border-copper/15 bg-copper/5 p-4">
                  <p className="mb-1 font-body text-[10px] font-bold uppercase tracking-widest text-copper">
                    Avelion&apos;s role
                  </p>
                  <p className="font-body text-xs leading-relaxed text-graphite/80">
                    {s.avelionDelivery}
                  </p>
                </div>
              </div>

              {/* Card footer */}
              <div className="border-t border-graphite/5 px-6 py-4">
                <Link
                  href="/get-a-quote"
                  className="inline-flex w-full min-h-[44px] items-center justify-center rounded bg-copper font-body text-xs font-bold uppercase tracking-widest text-graphite transition-colors duration-200 hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
                >
                  Submit a Similar Enquiry
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-center font-body text-xs text-steel/50">
          FOB values are illustrative. Actual values depend on specification,
          quantity, and factory selection.
        </p>
      </div>
    </section>
  );
}
