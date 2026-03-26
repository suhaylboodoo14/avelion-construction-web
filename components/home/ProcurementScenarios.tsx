import Link from "next/link";

const SCENARIOS = [
  {
    profile: "Infrastructure Developer",
    corridor: "East Africa",
    headline: "Multi-category procurement for a residential development in Nairobi.",
    need: "15,000 tonnes rebar, 2,000 tonnes cement, 80,000 sqm tiles, full plumbing and electrical systems — KEBS certified, CIF Mombasa.",
    outcome:
      "Avelion issues one commercial invoice covering all six categories. One pre-shipment inspection. One Bill of Lading. Delivered CIF Mombasa in 11 weeks.",
    categories: ["Steel", "Cement", "Tiles", "Plumbing", "Electrical", "Waterproofing"],
  },
  {
    profile: "Hospitality Developer",
    corridor: "GCC (Gulf)",
    headline: "Fit-out supply for a 240-key hotel in Riyadh.",
    need: "Stone & marble for lobbies, large-format porcelain tiles, Italian-spec bathroom fittings, architectural lighting, aluminium facades — SASO certified, FOB Shanghai.",
    outcome:
      "Avelion sources across five categories from four factory partners. Single quotation, single contract, single invoice. SASO test reports coordinated pre-shipment.",
    categories: ["Stone & Marble", "Tiles", "Bathroom", "Lighting", "Aluminium"],
  },
  {
    profile: "MEP Contractor",
    corridor: "GCC (Gulf)",
    headline: "CPVC fire-rated piping and electrical systems for a commercial complex in Dubai.",
    need: "CPVC fire-rated sprinkler pipe, conduit, cable and switchgear — ESMA certified, DDP Jebel Ali, Letter of Credit.",
    outcome:
      "Avelion manages factory selection, UL/FM test certificates, ESMA documentation, and DDP delivery to site. One counterparty, zero import headaches.",
    categories: ["Plumbing Systems", "Electrical Systems"],
  },
];

export default function ProcurementScenarios() {
  return (
    <section
      className="bg-navy-800 py-24 lg:py-32"
      aria-labelledby="scenarios-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold/70">
            Procurement Scenarios
          </p>
          <h2
            id="scenarios-heading"
            className="font-display text-4xl font-bold leading-tight text-white lg:text-5xl"
          >
            How buyers use Avelion.
          </h2>
          <p className="mt-4 font-body text-base text-white/60">
            Three examples of how Avelion delivers as the principal trading
            counterparty across different project types and corridors.
          </p>
        </div>

        {/* Scenario cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SCENARIOS.map((s) => (
            <article
              key={s.profile}
              className="flex flex-col rounded-lg border border-white/10 bg-navy p-8"
            >
              {/* Profile + corridor */}
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <span className="rounded border border-gold/30 px-2.5 py-1 font-body text-xs font-semibold text-gold">
                  {s.profile}
                </span>
                <span className="rounded border border-white/10 px-2.5 py-1 font-body text-xs text-white/50">
                  {s.corridor}
                </span>
              </div>

              {/* Headline */}
              <h3 className="mb-4 font-display text-xl font-bold leading-tight text-white">
                {s.headline}
              </h3>

              {/* Need */}
              <div className="mb-4">
                <p className="mb-1 font-body text-[10px] font-semibold uppercase tracking-wider text-gold/60">
                  Requirement
                </p>
                <p className="font-body text-sm leading-relaxed text-white/60">
                  {s.need}
                </p>
              </div>

              {/* Outcome */}
              <div className="mb-6">
                <p className="mb-1 font-body text-[10px] font-semibold uppercase tracking-wider text-gold/60">
                  Avelion&apos;s delivery
                </p>
                <p className="font-body text-sm leading-relaxed text-white/80">
                  {s.outcome}
                </p>
              </div>

              {/* Category tags */}
              <div className="mt-auto flex flex-wrap gap-1.5 border-t border-white/5 pt-6">
                {s.categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded border border-white/10 px-2 py-0.5 font-body text-[10px] text-white/40"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[52px] items-center justify-center rounded bg-gold px-10 font-body text-sm font-bold uppercase tracking-widest text-navy transition-colors hover:bg-gold-400 active:bg-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy-800"
          >
            Describe Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}
