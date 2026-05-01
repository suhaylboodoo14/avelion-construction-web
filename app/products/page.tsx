import type { Metadata } from "next";
import Link from "next/link";
import { fetchCategories } from "@/lib/sanity/queries";
import CategoryIcon from "@/components/icons/CategoryIcon";
import { generatePageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/ui/Breadcrumb";
import type { Category } from "@/types/index";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = generatePageMetadata(
  "All 15 Product Categories",
  "Steel, aluminium, cement, glass, tiles, stone, bathroom, plumbing, electrical, lighting — 15 categories, 46 factory partners, one principal trading company.",
  "/products"
);

const bcSchema = breadcrumbSchema([
  { label: "Home", href: "/" },
  { label: "Products" },
]);

// ─── Supplementary static data ────────────────────────────────────────────────
// Key products and factory counts are display configuration — not CMS content.
// These will be migrated to Sanity category schema when the CMS is live.

const CATEGORY_KEY_PRODUCTS: Record<string, string[]> = {
  "steel-structural":        ["Deformed rebar HRB400/500", "H-beams & I-beams", "Hollow sections RHS/SHS", "Steel plates & coils"],
  "aluminium-facades":       ["Curtain wall systems", "Aluminium extrusions", "Composite cladding panels", "Louvres & sunshades"],
  "cement-clinker":          ["OPC 42.5R", "OPC 52.5N", "Blended / PPC cement", "Clinker (bulk)"],
  "architectural-glass":     ["Float glass", "Tempered safety glass", "Laminated glass", "Insulating glass units (IGU)"],
  "tiles-surfaces":          ["Large-format porcelain (80×80, 60×120)", "Rectified ceramic tiles", "Outdoor anti-slip", "Mosaic & decorative"],
  "stone-marble-exterior":   ["Calacatta & Carrara-style marble", "Granite slabs & tiles", "Travertine & sandstone", "Quartzite & slate"],
  "bathroom-sanitary":       ["Sanitaryware sets", "Shower enclosures & trays", "Vanity units & basins", "Freestanding baths"],
  "plumbing-systems":        ["PPR pipe systems", "CPVC fire-rated sprinkler pipe", "Butterfly & ball valves", "Fittings & manifolds"],
  "electrical-systems":      ["Power & control cable", "Switchgear & MCBs", "Conduit & cable management", "Distribution panels"],
  "lighting-systems":        ["LED commercial downlights", "Architectural linear lighting", "Smart lighting controls", "Emergency & exit lighting"],
  "waterproofing-insulation":["HDPE / TPO membranes", "Bituminous waterproofing", "Thermal insulation boards", "Acoustic panels"],
  "construction-chemicals":  ["Concrete admixtures", "Tile adhesives & grouts", "Epoxy & polyurethane sealants", "Curing compounds"],
  "solar-green-tech":        ["Mono & polycrystalline panels", "String & hybrid inverters", "Mounting & racking systems", "Lithium battery storage"],
  "doors-hardware-joinery":  ["Fire-rated steel doors (UL/FM)", "Architectural hardware sets", "Aluminium door frames", "Automatic door systems"],
  "wood-timber-panels":      ["MDF & HDF boards", "Structural plywood", "Solid timber & engineered wood", "HPL & decorative panels"],
};

// Counts from CLAUDE.md factory partner list (46 total across 15 categories)
const CATEGORY_FACTORY_COUNT: Record<string, number> = {
  "steel-structural":         5,
  "aluminium-facades":        5,
  "cement-clinker":           3,
  "architectural-glass":      3,
  "tiles-surfaces":           5,
  "stone-marble-exterior":    1, // Stone & Marble Factory Network
  "bathroom-sanitary":        3,
  "plumbing-systems":         5,
  "electrical-systems":       4,
  "lighting-systems":         3,
  "waterproofing-insulation": 2,
  "construction-chemicals":   4,
  "solar-green-tech":         1, // Solar Factory Network
  "doors-hardware-joinery":   1, // Door & Hardware Network
  "wood-timber-panels":       1, // Wood & Panel Network
};

const TIER_LABEL: Record<Category["tier"], string> = {
  anchor:           "Anchor",
  premium:          "Premium",
  "anchor+premium": "Anchor · Premium",
  growth:           "Growth",
  universal:        "Universal",
  "fit-out":        "Fit-out",
};

const TIER_COLOR: Record<Category["tier"], string> = {
  anchor:           "border-steel-light text-steel",
  premium:          "border-copper/40 text-copper",
  "anchor+premium": "border-copper/30 text-copper/80",
  growth:           "border-copper/50 text-copper",
  universal:        "border-steel-light text-steel",
  "fit-out":        "border-steel-light text-steel",
};

const CERTIFICATIONS_QUICK = [
  { code: "SASO",   region: "Saudi Arabia" },
  { code: "ESMA",   region: "UAE" },
  { code: "KEBS",   region: "East Africa" },
  { code: "CE",     region: "Europe · GCC" },
  { code: "IEC",    region: "Global electrical" },
  { code: "GSO",    region: "GCC collective" },
  { code: "ASTM",   region: "Stone · Glass" },
  { code: "EN",     region: "Structural · EU" },
  { code: "UL/FM",  region: "Fire-rated" },
  { code: "BS 476", region: "Fire doors" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProductsPage() {
  const categories = await fetchCategories();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bcSchema) }} />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-graphite py-24 lg:py-32"
        aria-labelledby="products-hero-heading"
      >
        {/* Diagonal texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #D4A855 0px, #D4A855 1px, transparent 1px, transparent 72px)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Products" }]}
            variant="light"
          />
          <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper/70">
            Product Categories
          </p>
          <h1
            id="products-hero-heading"
            className="font-display text-5xl font-bold leading-[1.05] text-white lg:text-7xl"
          >
            All 15 Categories.
            <br />
            <span className="text-copper">One Principal Trader.</span>
          </h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-white/60 lg:text-lg">
            From structural steel to architectural lighting — Avelion contracts as
            principal across every category. One quotation, one commercial invoice,
            one counterparty, regardless of how many categories your project requires.
          </p>

          {/* Stats row */}
          <div className="mt-10 flex flex-wrap gap-8 lg:gap-12">
            {[
              ["15", "Product categories"],
              ["46", "Factory partners"],
              ["5",  "Trade corridors"],
              ["8–14 wk", "Standard FOB lead time"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-3xl font-bold text-copper lg:text-4xl">{value}</p>
                <p className="mt-0.5 font-body text-xs text-white/50">{label}</p>
              </div>
            ))}
          </div>

          {/* CTA row */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/get-a-quote"
              className="inline-flex min-h-[52px] items-center justify-center rounded bg-copper px-10 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
            >
              Get a Multi-Category Quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[52px] items-center justify-center rounded border-2 border-white/20 px-10 font-body text-sm font-semibold text-white transition-colors hover:border-copper/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
            >
              Talk to a Trade Specialist
            </Link>
          </div>
        </div>
      </section>

      {/* ── Quick-jump navigation ──────────────────────────────────────────── */}
      <nav
        className="sticky top-16 z-20 border-b border-graphite/10 bg-white/90 py-4 shadow-sm backdrop-blur-md"
        aria-label="Jump to category"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <span className="mr-1 flex-shrink-0 font-body text-[10px] font-bold uppercase tracking-widest text-copper/50">
              Jump to:
            </span>
            {categories.map((cat) => (
              <a
                key={cat.slug}
                href={`#${cat.slug}`}
                className="flex-shrink-0 rounded-full border border-copper/30 px-3 py-1 font-body text-xs font-semibold text-graphite transition-colors hover:border-copper hover:bg-copper hover:text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                {cat.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Full category grid ─────────────────────────────────────────────── */}
      <section
        className="bg-ivory py-20 lg:py-28"
        aria-label="All 15 product categories"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((cat) => {
              const keyProducts = CATEGORY_KEY_PRODUCTS[cat.slug] ?? [];
              const factoryCount = CATEGORY_FACTORY_COUNT[cat.slug] ?? 1;
              const factoryLabel =
                factoryCount === 1 ? "Factory network" : `${factoryCount} factory partners`;

              return (
                <article
                  key={cat.slug}
                  id={cat.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-graphite/8 bg-white shadow-sm scroll-mt-32 transition-all duration-200 hover:border-copper/40 hover:shadow-lg hover:-translate-y-0.5"
                >
                  {/* Card header — graphite */}
                  <div className="border-b border-graphite/5 bg-graphite p-6">
                    <div className="mb-4 flex items-start justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/10 text-copper">
                        <CategoryIcon slug={cat.slug} className="h-6 w-6" />
                      </div>
                      <span className="font-body text-[10px] font-bold uppercase tracking-widest text-white/50">
                        Cat. {cat.id}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl font-bold leading-snug text-white">
                      {cat.name}
                    </h2>
                    <p className="mt-1 font-body text-sm text-white/60">{cat.tagline}</p>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col gap-5 p-6">
                    {/* Key products list */}
                    <div>
                      <p className="mb-2 font-body text-[10px] font-bold uppercase tracking-widest text-copper/60">
                        Key products
                      </p>
                      <ul className="flex flex-col gap-1.5" role="list">
                        {keyProducts.map((product) => (
                          <li key={product} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-[5px] w-[5px] flex-shrink-0 rounded-full bg-copper"
                              aria-hidden="true"
                            />
                            <span className="font-body text-xs leading-relaxed text-steel">
                              {product}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Badges row */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-graphite/5 pt-4">
                      <span
                        className={`rounded border px-2 py-0.5 font-body text-[9px] font-semibold uppercase tracking-wider ${TIER_COLOR[cat.tier]}`}
                      >
                        {TIER_LABEL[cat.tier]}
                      </span>
                      <span className="rounded border border-copper/20 bg-copper/5 px-2 py-0.5 font-body text-[9px] font-semibold text-copper/80">
                        {cat.marginRange} margin
                      </span>
                      <span className="rounded border border-graphite/10 px-2 py-0.5 font-body text-[9px] font-semibold text-steel">
                        {factoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card footer — CTA */}
                  <div className="border-t border-graphite/5 px-6 py-4">
                    <Link
                      href={`/products/${cat.slug}`}
                      className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded bg-graphite font-body text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-graphite-900 active:bg-carbon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite focus-visible:ring-offset-2"
                    >
                      Explore {cat.name}
                      <svg
                        className="h-3.5 w-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Not sure which category — RFQ prompt */}
          <div className="mt-12 rounded-xl border border-copper/20 bg-graphite p-8 text-center shadow-sm ring-1 ring-copper/10">
            <p className="font-display text-2xl font-bold text-white lg:text-3xl">
              Not sure which category your project needs?
            </p>
            <p className="mx-auto mt-3 max-w-xl font-body text-sm leading-relaxed text-white/70">
              Submit an RFQ with your project description and Bill of Quantities.
              Avelion will recommend the right categories and issue an indicative
              multi-category quotation within 5 business days.
            </p>
            <Link
              href="/get-a-quote"
              className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded bg-copper px-10 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
            >
              Submit an RFQ
            </Link>
          </div>
        </div>
      </section>

      {/* ── Certifications quick reference ────────────────────────────────── */}
      <section
        className="bg-white py-16 lg:py-20"
        aria-labelledby="certs-quick-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
                Certification Standards
              </p>
              <h2
                id="certs-quick-heading"
                className="font-display text-3xl font-bold text-graphite lg:text-4xl"
              >
                Compliance coordinated as standard.
              </h2>
            </div>
            <Link
              href="/certifications"
              className="flex-shrink-0 font-body text-sm font-semibold text-copper underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              Full standards guide →
            </Link>
          </div>

          {/* Cert badges */}
          <div className="flex flex-wrap gap-3">
            {CERTIFICATIONS_QUICK.map((cert) => (
              <div
                key={cert.code}
                className="flex flex-col rounded-lg border border-copper/20 bg-ivory px-5 py-3"
              >
                <span className="font-body text-base font-bold text-graphite">{cert.code}</span>
                <span className="mt-0.5 font-body text-[10px] text-steel">{cert.region}</span>
              </div>
            ))}
          </div>

          <p className="mt-6 max-w-2xl font-body text-sm leading-relaxed text-steel">
            Certification coordination — SASO for Saudi Arabia, ESMA for UAE, KEBS
            for East Africa, CE for Europe — is managed by Avelion as part of the
            standard order process. Test reports and certificates are included in
            the documentation package alongside the commercial invoice.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/get-a-quote"
              className="inline-flex min-h-[52px] items-center justify-center rounded bg-copper px-10 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
            >
              Include Certifications in RFQ
            </Link>
            <Link
              href="/certifications"
              className="inline-flex min-h-[52px] items-center justify-center rounded border-2 border-graphite/20 px-10 font-body text-sm font-semibold text-graphite transition-colors hover:border-graphite hover:bg-graphite hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite focus-visible:ring-offset-2"
            >
              View All Standards
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
