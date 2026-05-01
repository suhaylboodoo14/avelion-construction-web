import Link from "next/link";
import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CTABanner from "@/components/ui/CTABanner";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = generatePageMetadata(
  "Certifications & Standards",
  "10 certification standards covering SASO, ESMA, KEBS, CE, IEC, GSO, ASTM, EN, UL/FM, and BS 476. Pre-shipment inspection by SGS and Bureau Veritas on every order.",
  "/certifications"
);

// ─── Certification standards data ─────────────────────────────────────────────

interface CertStandard {
  code: string;
  fullName: string;
  jurisdiction: string;
  description: string;
  applicableCategories: { name: string; slug: string }[];
  corridors: string[];
}

const CERT_STANDARDS: CertStandard[] = [
  {
    code: "SASO",
    fullName: "Saudi Arabia Standards Organisation",
    jurisdiction: "Saudi Arabia",
    description:
      "Mandatory conformity mark for construction material imports into Saudi Arabia. Required for steel, aluminium, cement, glass, tiles, sanitaryware, electrical, lighting, plumbing, and solar categories. SASO certification must be coordinated pre-production — not applied post-manufacture.",
    applicableCategories: [
      { name: "Steel & Structural",         slug: "steel-structural" },
      { name: "Aluminium & Facades",        slug: "aluminium-facades" },
      { name: "Cement & Clinker",           slug: "cement-clinker" },
      { name: "Architectural Glass",        slug: "architectural-glass" },
      { name: "Tiles & Surfaces",           slug: "tiles-surfaces" },
      { name: "Bathroom & Sanitary",        slug: "bathroom-sanitary" },
      { name: "Electrical Systems",         slug: "electrical-systems" },
      { name: "Lighting Systems",           slug: "lighting-systems" },
      { name: "Plumbing Systems",           slug: "plumbing-systems" },
      { name: "Solar & Green Tech",         slug: "solar-green-tech" },
    ],
    corridors: ["GCC"],
  },
  {
    code: "ESMA",
    fullName: "Emirates Authority for Standardisation & Metrology",
    jurisdiction: "UAE",
    description:
      "UAE conformity marking for construction products. The UAE equivalent of SASO — required for imports into the UAE market. Covers the same core categories as SASO but under UAE regulatory authority. Avelion coordinates ESMA alongside SASO for combined GCC orders.",
    applicableCategories: [
      { name: "Aluminium & Facades",       slug: "aluminium-facades" },
      { name: "Architectural Glass",       slug: "architectural-glass" },
      { name: "Tiles & Surfaces",          slug: "tiles-surfaces" },
      { name: "Bathroom & Sanitary",       slug: "bathroom-sanitary" },
      { name: "Electrical Systems",        slug: "electrical-systems" },
      { name: "Lighting Systems",          slug: "lighting-systems" },
      { name: "Plumbing Systems",          slug: "plumbing-systems" },
      { name: "Solar & Green Tech",        slug: "solar-green-tech" },
    ],
    corridors: ["GCC"],
  },
  {
    code: "KEBS",
    fullName: "Kenya Bureau of Standards",
    jurisdiction: "East Africa",
    description:
      "Kenya Bureau of Standards certification is the primary conformity requirement for construction material imports into Kenya and the reference standard across East Africa. KEBS pre-export verification orders (PVoC) require third-party inspection by SGS or Bureau Veritas before loading.",
    applicableCategories: [
      { name: "Steel & Structural",          slug: "steel-structural" },
      { name: "Cement & Clinker",            slug: "cement-clinker" },
      { name: "Tiles & Surfaces",            slug: "tiles-surfaces" },
      { name: "Plumbing Systems",            slug: "plumbing-systems" },
      { name: "Electrical Systems",          slug: "electrical-systems" },
      { name: "Waterproofing & Insulation",  slug: "waterproofing-insulation" },
      { name: "Construction Chemicals",      slug: "construction-chemicals" },
    ],
    corridors: ["East Africa"],
  },
  {
    code: "CE",
    fullName: "European Conformity (Conformité Européenne)",
    jurisdiction: "EU · Accepted in GCC, East Africa, and Indian Ocean",
    description:
      "CE marking under the EU Construction Products Regulation is the broadest-acceptance conformity mark across all five Avelion corridors. Mandatory for EU imports; accepted as a quality reference standard in the GCC, East Africa, and Indian Ocean markets. Avelion coordinates CE declarations of performance for all applicable categories.",
    applicableCategories: [
      { name: "Steel & Structural",          slug: "steel-structural" },
      { name: "Aluminium & Facades",         slug: "aluminium-facades" },
      { name: "Architectural Glass",         slug: "architectural-glass" },
      { name: "Tiles & Surfaces",            slug: "tiles-surfaces" },
      { name: "Stone, Marble & Exterior",    slug: "stone-marble-exterior" },
      { name: "Bathroom & Sanitary",         slug: "bathroom-sanitary" },
      { name: "Plumbing Systems",            slug: "plumbing-systems" },
      { name: "Electrical Systems",          slug: "electrical-systems" },
      { name: "Lighting Systems",            slug: "lighting-systems" },
      { name: "Waterproofing & Insulation",  slug: "waterproofing-insulation" },
      { name: "Construction Chemicals",      slug: "construction-chemicals" },
      { name: "Solar & Green Tech",          slug: "solar-green-tech" },
      { name: "Doors, Hardware & Joinery",   slug: "doors-hardware-joinery" },
      { name: "Wood, Timber & Panels",       slug: "wood-timber-panels" },
    ],
    corridors: ["Europe", "GCC", "East Africa", "Indian Ocean"],
  },
  {
    code: "IEC",
    fullName: "International Electrotechnical Commission",
    jurisdiction: "Global",
    description:
      "IEC standards are the global reference for electrical and solar product conformity. IEC 60502 (power cable), IEC 60898 (MCBs), IEC 61215 (solar panels), IEC 62109 (inverters), IEC 62619 (battery storage), and IEC 61851 (EV charging) are coordinated by Avelion across all relevant categories.",
    applicableCategories: [
      { name: "Electrical Systems",  slug: "electrical-systems" },
      { name: "Lighting Systems",    slug: "lighting-systems" },
      { name: "Solar & Green Tech",  slug: "solar-green-tech" },
    ],
    corridors: ["All corridors"],
  },
  {
    code: "GSO",
    fullName: "Gulf Standards Organisation",
    jurisdiction: "GCC Collective (6 states)",
    description:
      "GSO standards are adopted collectively across all six GCC states — Saudi Arabia, UAE, Qatar, Oman, Kuwait, and Bahrain. A GSO conformity mark is increasingly accepted as an alternative to individual SASO and ESMA marks for intra-GCC trade and construction specifications.",
    applicableCategories: [
      { name: "Steel & Structural",    slug: "steel-structural" },
      { name: "Aluminium & Facades",   slug: "aluminium-facades" },
      { name: "Cement & Clinker",      slug: "cement-clinker" },
      { name: "Architectural Glass",   slug: "architectural-glass" },
      { name: "Bathroom & Sanitary",   slug: "bathroom-sanitary" },
      { name: "Electrical Systems",    slug: "electrical-systems" },
    ],
    corridors: ["GCC"],
  },
  {
    code: "ASTM",
    fullName: "American Society for Testing & Materials",
    jurisdiction: "Global — widely accepted in GCC, South Asia, and Europe",
    description:
      "ASTM standards are the reference for stone, glass, and waterproofing testing in specifications that follow US or international engineering practice. ASTM C503/C615 (stone), ASTM C1036/C1048 (glass), and ASTM D7176/D6878 (geomembranes) are coordinated by Avelion on applicable category orders.",
    applicableCategories: [
      { name: "Stone, Marble & Exterior",   slug: "stone-marble-exterior" },
      { name: "Architectural Glass",        slug: "architectural-glass" },
      { name: "Waterproofing & Insulation", slug: "waterproofing-insulation" },
      { name: "Construction Chemicals",     slug: "construction-chemicals" },
    ],
    corridors: ["GCC", "South Asia", "Europe"],
  },
  {
    code: "EN",
    fullName: "European Norm (European Standard)",
    jurisdiction: "EU · Accepted globally",
    description:
      "EN standards underpin CE marking across construction product categories. Key standards: EN 10080 (steel rebar), EN 572 (glass), EN 14411 (tiles), EN 13986 (wood-based panels), EN 622 (MDF), EN 636 (plywood). EN standards are accepted as technical references in GCC and East African specifications.",
    applicableCategories: [
      { name: "Steel & Structural",       slug: "steel-structural" },
      { name: "Architectural Glass",      slug: "architectural-glass" },
      { name: "Tiles & Surfaces",         slug: "tiles-surfaces" },
      { name: "Stone, Marble & Exterior", slug: "stone-marble-exterior" },
      { name: "Wood, Timber & Panels",    slug: "wood-timber-panels" },
    ],
    corridors: ["Europe", "GCC", "East Africa"],
  },
  {
    code: "UL/FM",
    fullName: "Underwriters Laboratories / Factory Mutual",
    jurisdiction: "Global — required for hotel and hospital specifications",
    description:
      "UL Listed and FM Approved certification is required for fire-rated door assemblies and CPVC fire suppression piping on hotel, hospital, and commercial building specifications worldwide. Avelion coordinates UL/FM listing verification as part of the standard order process for fire-rated categories.",
    applicableCategories: [
      { name: "Doors, Hardware & Joinery", slug: "doors-hardware-joinery" },
      { name: "Plumbing Systems",          slug: "plumbing-systems" },
    ],
    corridors: ["GCC", "East Africa", "Indian Ocean"],
  },
  {
    code: "BS 476",
    fullName: "British Standard — Fire Resistance (BS 476)",
    jurisdiction: "UK · East Africa · Indian Ocean",
    description:
      "BS 476 Part 22 fire resistance testing is the standard fire door specification for East African and Indian Ocean market projects — particularly in Kenya, Tanzania, and Mauritius where British Standards remain the engineering reference. Avelion coordinates BS 476 Part 22 test reports for fire door assemblies on applicable orders.",
    applicableCategories: [
      { name: "Doors, Hardware & Joinery", slug: "doors-hardware-joinery" },
    ],
    corridors: ["East Africa", "Indian Ocean"],
  },
];

// ─── Inspection partners ───────────────────────────────────────────────────────

const INSPECTION_STEPS = [
  {
    step: "01",
    title: "Pre-Production Review",
    description:
      "Before production begins, Avelion confirms the applicable certification standard with the buyer — SASO, ESMA, KEBS, CE, or IEC — and instructs the factory accordingly. Certification gaps identified at this stage can be resolved before manufacturing commences.",
  },
  {
    step: "02",
    title: "Factory Inspection (SGS · Bureau Veritas)",
    description:
      "Pre-shipment inspection is conducted at the factory by SGS or Bureau Veritas before loading. The inspector verifies specification conformity, packing, marking, and documentation. No container is loaded before a clean inspection report is issued.",
  },
  {
    step: "03",
    title: "Documentation Package",
    description:
      "Avelion compiles the complete documentation package — commercial invoice, packing list, certificate of origin, mill test certificates, inspection report, and applicable certification documents — issued under Avelion's name as exporter of record.",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CertificationsPage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section
        className="relative bg-graphite overflow-hidden py-20 lg:py-28"
        aria-labelledby="cert-hero-heading"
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
            items={[{ label: "Home", href: "/" }, { label: "Certifications" }]}
            variant="light"
          />
          <div className="w-12 h-0.5 bg-copper mb-6" aria-hidden="true" />
          <h1
            id="cert-hero-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight max-w-3xl"
          >
            Certification{" "}
            <span className="text-copper">Coordinated.</span>
            <br />
            Not Optional.
          </h1>
          <p className="font-body text-base sm:text-lg text-white/70 mt-6 max-w-2xl leading-relaxed">
            Every Avelion order ships with the certifications your corridor requires.
            SASO, ESMA, KEBS, CE, IEC — coordinated pre-production, not applied
            retrospectively. Pre-shipment inspection by SGS or Bureau Veritas on
            every container.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-6 py-3 rounded hover:bg-copper-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Specify Certifications in Your RFQ
            </Link>
            <Link
              href="/markets"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-body font-medium text-sm px-6 py-3 rounded hover:border-white/60 hover:bg-white/5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              View Markets & Corridors
            </Link>
          </div>
        </div>
      </section>

      {/* ── Standards grid ─────────────────────────────────────────────── */}
      <section className="bg-white py-20" aria-labelledby="standards-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-3">
              10 Standards
            </p>
            <h2
              id="standards-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-graphite"
            >
              Certification Standards Covered
            </h2>
            <p className="font-body text-base text-steel mt-4 max-w-2xl">
              Avelion coordinates compliance with all ten standards across the applicable
              categories and corridors. Certification requirements are confirmed during
              RFQ — not discovered at customs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERT_STANDARDS.map((std) => (
              <div
                key={std.code}
                id={std.code.toLowerCase().replace("/", "-")}
                className="border border-steel-light rounded-lg overflow-hidden hover:border-copper/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 scroll-mt-20"
              >
                {/* Card header */}
                <div className="bg-graphite px-6 pt-6 pb-5 flex items-start gap-4">
                  <span
                    className="font-display text-3xl font-bold text-copper leading-none flex-shrink-0"
                    aria-label={`${std.code} — ${std.fullName}`}
                  >
                    {std.code}
                  </span>
                  <div>
                    <p className="font-body text-sm font-semibold text-white leading-snug">
                      {std.fullName}
                    </p>
                    <p className="font-body text-xs text-white/50 mt-1">{std.jurisdiction}</p>
                  </div>
                </div>

                {/* Card body */}
                <div className="bg-white px-6 py-5 flex flex-col gap-4">
                  <p className="font-body text-sm text-steel leading-relaxed">
                    {std.description}
                  </p>

                  {/* Applicable categories */}
                  <div>
                    <p className="font-body text-[10px] font-semibold text-steel/50 uppercase tracking-wider mb-2">
                      Applicable categories
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {std.applicableCategories.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products/${cat.slug}`}
                          className="font-body text-[11px] font-medium text-graphite bg-ivory border border-steel-light rounded-full px-2.5 py-0.5 hover:bg-graphite hover:text-white hover:border-graphite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Corridors */}
                  <div className="flex items-center gap-2 pt-1 border-t border-steel-light">
                    <p className="font-body text-[10px] font-semibold text-steel/50 uppercase tracking-wider">
                      Corridors:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {std.corridors.map((corridor) => (
                        <span
                          key={corridor}
                          className="font-body text-[10px] font-medium text-copper uppercase tracking-wide"
                        >
                          {corridor}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Inspection process ─────────────────────────────────────────── */}
      <section
        className="bg-ivory py-20 border-t border-steel-light"
        aria-labelledby="inspection-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-3">
              Quality Assurance
            </p>
            <h2
              id="inspection-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-graphite"
            >
              Pre-Shipment Inspection Process
            </h2>
            <p className="font-body text-base text-steel mt-4 max-w-2xl">
              Every Avelion container is inspected by SGS or Bureau Veritas before loading.
              No exceptions. The inspection report is part of the standard documentation
              package included in every shipment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSPECTION_STEPS.map((step, index) => (
              <div key={step.step} className="relative flex flex-col gap-4">
                {/* Connector line — desktop only */}
                {index < INSPECTION_STEPS.length - 1 && (
                  <div
                    className="hidden md:block absolute top-7 left-[calc(100%+0px)] w-full h-0.5 bg-copper/20 z-0"
                    style={{ left: "calc(100% - 1.5rem)", width: "calc(100% - 1.5rem)" }}
                    aria-hidden="true"
                  />
                )}
                <div className="bg-white border border-steel-light rounded-lg p-6 flex flex-col gap-4 relative z-10">
                  <span
                    className="font-display text-5xl font-semibold text-copper/30 leading-none"
                    aria-hidden="true"
                  >
                    {step.step}
                  </span>
                  <h3 className="font-body text-sm font-semibold text-graphite">{step.title}</h3>
                  <p className="font-body text-xs text-steel leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Inspection partners */}
          <div className="mt-10 flex flex-wrap items-center gap-6 justify-center">
            <p className="font-body text-xs text-steel/60 uppercase tracking-wider">
              Inspection by
            </p>
            {["SGS", "Bureau Veritas"].map((partner) => (
              <span
                key={partner}
                className="font-body text-sm font-semibold text-graphite border border-steel-light rounded px-4 py-2"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── How to specify compliance in your RFQ ─────────────────────── */}
      <section
        className="bg-graphite py-20"
        aria-labelledby="rfq-spec-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="w-8 h-0.5 bg-copper mb-6" aria-hidden="true" />
            <h2
              id="rfq-spec-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-white mb-6"
            >
              How to specify compliance in your RFQ
            </h2>
            <p className="font-body text-base text-white/70 mb-10 leading-relaxed">
              Avelion&apos;s RFQ form includes a certification selection field. Select the
              standards your project requires and Avelion will coordinate compliance
              pre-production — not retrospectively. The points below explain what to
              specify for each corridor.
            </p>

            <ul className="flex flex-col gap-5" role="list">
              {[
                {
                  corridor: "Saudi Arabia (GCC)",
                  instruction:
                    "Select SASO. If the project also requires UAE compliance, add ESMA. For all-GCC projects, select GSO.",
                },
                {
                  corridor: "UAE",
                  instruction:
                    "Select ESMA. For Saudi-linked projects or multi-GCC supply, add SASO.",
                },
                {
                  corridor: "East Africa (Kenya, Tanzania, Ethiopia)",
                  instruction:
                    "Select KEBS. Avelion will initiate the KEBS PVoC pre-export verification process and schedule SGS inspection.",
                },
                {
                  corridor: "Europe",
                  instruction:
                    "Select CE. For structural steel, glass, or tiles, specify the relevant EN standard in the notes field.",
                },
                {
                  corridor: "Electrical or Solar (all corridors)",
                  instruction:
                    "Select IEC. Specify the relevant IEC sub-standard in the notes: IEC 60502 (cable), IEC 61215 (panels), IEC 62109 (inverters).",
                },
                {
                  corridor: "Fire-rated doors or CPVC pipe",
                  instruction:
                    "Select UL/FM. For East African specifications, also add BS 476. Specify the fire rating (30/60/90 min) in the notes field.",
                },
              ].map(({ corridor, instruction }) => (
                <li key={corridor} className="flex gap-4">
                  <span
                    className="flex-shrink-0 w-1.5 h-1.5 mt-2 rounded-full bg-copper"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-body text-sm font-semibold text-copper">{corridor}</p>
                    <p className="font-body text-sm text-white/70 mt-1 leading-relaxed">
                      {instruction}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-12 pt-8 border-t border-white/10">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-8 py-4 rounded hover:bg-copper-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Specify your certification requirements in your RFQ
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Terminal CTA ─────────────────────────────────────────────────── */}
      <CTABanner
        variant="graphite"
        headline="Certifications Confirmed in Your RFQ."
        subheadline="Select the standards your project requires — Avelion coordinates pre-shipment inspection and documentation through SGS or Bureau Veritas on every order."
        primaryCTA={{ text: "Submit an RFQ", href: "/get-a-quote" }}
        secondaryCTA={{ text: "Browse Product Categories", href: "/products" }}
        showCommitments
      />
    </>
  );
}
