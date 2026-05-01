import Link from "next/link";
import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { fetchAllFactories } from "@/lib/sanity/queries";
import { CATEGORIES } from "@/types/index";
import { CATEGORY_PAGE_DATA } from "@/lib/category-data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CTABanner from "@/components/ui/CTABanner";
import type { FactoryPartner } from "@/types/index";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = generatePageMetadata(
  "Factory Network",
  "46 verified factory partners across 15 construction material categories. Selected for export certification, pre-shipment inspection track record, and corridor market compliance.",
  "/factory-network"
);

// ─── Static selection criteria ────────────────────────────────────────────────

const SELECTION_CRITERIA = [
  {
    number: "01",
    title: "Export Certification Track Record",
    description:
      "Every partner holds the certifications required for our target corridors — SASO for Saudi Arabia, ESMA for UAE, KEBS for East Africa, IEC for electrical categories. Certification history is verified before engagement, not assumed.",
  },
  {
    number: "02",
    title: "Pre-Shipment Inspection History",
    description:
      "Partners must have an established track record of third-party pre-shipment inspection by SGS or Bureau Veritas. Avelion requires clean inspection records on recent export shipments as a minimum entry requirement.",
  },
  {
    number: "03",
    title: "Corridor Market Compliance",
    description:
      "Partners are selected for specific corridors based on their compliance with the port-of-entry standards of our buyer markets. A partner cleared for GCC (SASO/ESMA) is not automatically approved for East Africa (KEBS) without verification.",
  },
  {
    number: "04",
    title: "Minimum Capacity Thresholds",
    description:
      "We work only with partners capable of filling 40ft FCL orders at consistent specification. Small-batch manufacturers, trading companies, and non-export-grade production facilities are excluded from the network.",
  },
];

// ─── Rating stars ─────────────────────────────────────────────────────────────

function RatingStars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-3 h-3 ${i < rating ? "text-copper" : "text-carbon"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

// ─── Factory card ─────────────────────────────────────────────────────────────

function FactoryCard({ partner }: { partner: FactoryPartner }) {
  return (
    <div className="bg-white border border-steel-light rounded-lg p-5 flex flex-col gap-3 hover:border-copper/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-body text-[10px] font-medium text-steel uppercase tracking-wider mb-0.5">
            {partner.code}
          </p>
          <h3 className="font-body text-sm font-semibold text-graphite leading-snug">
            {partner.name}
          </h3>
          <p className="font-body text-xs text-steel mt-0.5">
            {partner.city}{partner.province && partner.city !== partner.province ? `, ${partner.province}` : ""}
          </p>
        </div>
        <RatingStars rating={partner.rating} />
      </div>

      {/* Key products */}
      {partner.keyProducts && partner.keyProducts.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {partner.keyProducts.slice(0, 4).map((product) => (
            <span
              key={product}
              className="font-body text-[10px] font-medium text-steel bg-ivory border border-steel-light rounded px-2 py-0.5"
            >
              {product}
            </span>
          ))}
        </div>
      )}

      {/* Export corridors */}
      {partner.exportMarkets && partner.exportMarkets.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5 border-t border-steel-light">
          {partner.exportMarkets.map((market) => (
            <span
              key={market}
              className="font-body text-[10px] font-medium text-copper/80 uppercase tracking-wide"
            >
              {market}
            </span>
          ))}
        </div>
      )}

      {/* Certifications */}
      {partner.certifications && partner.certifications.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {partner.certifications.map((cert) => (
            <span
              key={cert}
              className="font-body text-[9px] font-semibold text-graphite border border-graphite/20 rounded px-1.5 py-0.5 uppercase tracking-wide"
            >
              {cert}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Category section with fallback ──────────────────────────────────────────

function CategorySection({
  category,
  partners,
  sanityConfigured,
}: {
  category: (typeof CATEGORIES)[number];
  partners: FactoryPartner[];
  sanityConfigured: boolean;
}) {
  const pageData = CATEGORY_PAGE_DATA[category.slug];

  return (
    <div id={`cat-${category.id}`} className="scroll-mt-20">
      {/* Category heading strip */}
      <div className="flex items-center gap-4 mb-4">
        <div className="w-1 h-10 bg-copper rounded-full flex-shrink-0" aria-hidden="true" />
        <div>
          <div className="flex items-center gap-3">
            <span className="font-body text-xs font-semibold text-steel uppercase tracking-widest">
              Cat. {category.id}
            </span>
            <span className="font-body text-[10px] font-medium text-copper border border-copper/30 rounded px-2 py-0.5 uppercase tracking-wider">
              {category.tier}
            </span>
          </div>
          <h2 className="font-display text-xl font-semibold text-graphite leading-tight mt-0.5">
            {category.name}
          </h2>
        </div>
        <div className="ml-auto text-right hidden sm:block">
          <p className="font-body text-xs text-steel">
            {pageData?.factoryCount ?? partners.length} partners
          </p>
          {pageData?.factoryRegions && (
            <p className="font-body text-xs text-steel/60">{pageData.factoryRegions}</p>
          )}
        </div>
      </div>

      {/* Partner grid or fallback */}
      {sanityConfigured && partners.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {partners.map((partner) => (
            <FactoryCard key={partner._id} partner={partner} />
          ))}
        </div>
      ) : (
        <div className="bg-ivory border border-steel-light rounded-lg px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex-1">
            <p className="font-body text-sm font-medium text-graphite">
              {pageData?.factoryCount ?? "—"} certified factory{(pageData?.factoryCount ?? 0) !== 1 ? " partners" : " partner"}
              {pageData?.factoryRegions ? ` · ${pageData.factoryRegions}` : ""}
            </p>
            <p className="font-body text-xs text-steel mt-1">
              Partner identities, audit reports, and certification documentation available upon RFQ and NDA.
            </p>
          </div>
          <Link
            href={`/get-a-quote?category=${category.slug}`}
            className="flex-shrink-0 inline-flex items-center gap-2 bg-graphite text-white font-body text-xs font-semibold px-4 py-2 rounded hover:bg-graphite-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            Request Details
          </Link>
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function FactoryNetworkPage() {
  const allFactories = await fetchAllFactories();
  const sanityConfigured = allFactories.length > 0;

  // Group by categoryId
  const factoriesByCategory = CATEGORIES.reduce<Record<string, FactoryPartner[]>>(
    (acc, cat) => {
      acc[cat.id] = allFactories.filter((f) => f.categoryId === cat.id);
      return acc;
    },
    {}
  );

  return (
    <>
      {/* ── 1. Hero ────────────────────────────────────────────────────────── */}
      <section
        className="relative bg-graphite overflow-hidden py-20 lg:py-28"
        aria-labelledby="factory-hero-heading"
      >
        {/* Diagonal texture */}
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
            items={[
              { label: "Home", href: "/" },
              { label: "Factory Network" },
            ]}
            variant="light"
          />

          <div className="w-12 h-0.5 bg-copper mb-6" aria-hidden="true" />

          <h1
            id="factory-hero-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight max-w-3xl"
          >
            A Verified Network Built for{" "}
            <span className="text-copper">Export Performance</span>
          </h1>

          <p className="font-body text-base sm:text-lg text-white/70 mt-6 max-w-2xl leading-relaxed">
            46 factory partners across 15 categories, selected for certification track record,
            pre-shipment inspection history, and corridor market fit. Avelion contracts with
            every partner directly as principal — buyers deal with Avelion alone.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-6 py-3 rounded hover:bg-copper-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Request Factory References
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-body font-medium text-sm px-6 py-3 rounded hover:border-white/60 hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. Stats bar ──────────────────────────────────────────────────── */}
      <section className="bg-graphite-900 border-y border-copper/20" aria-label="Factory network statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-copper/20">
            {[
              { value: "46", label: "Factory Partners" },
              { value: "15", label: "Product Categories" },
              { value: "5",  label: "Export Corridors" },
              { value: "180+", label: "Export Countries" },
            ].map(({ value, label }) => (
              <div key={label} className="px-6 py-6 text-center">
                <dt className="font-display text-3xl font-semibold text-copper">{value}</dt>
                <dd className="font-body text-xs text-white/60 mt-1 uppercase tracking-wider">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 3. How we select partners ──────────────────────────────────────── */}
      <section
        className="bg-ivory py-20"
        aria-labelledby="selection-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-3">
              Network Standards
            </p>
            <h2
              id="selection-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-graphite"
            >
              How Avelion Selects Factory Partners
            </h2>
            <p className="font-body text-base text-steel mt-4 max-w-2xl">
              Every partner in the Avelion network passes four criteria before engagement.
              These are minimum requirements, not preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {SELECTION_CRITERIA.map((criterion) => (
              <div
                key={criterion.number}
                className="bg-white border border-steel-light rounded-lg p-6 flex flex-col gap-4"
              >
                <span
                  className="font-display text-5xl font-semibold text-copper/30 leading-none"
                  aria-hidden="true"
                >
                  {criterion.number}
                </span>
                <h3 className="font-body text-sm font-semibold text-graphite leading-snug">
                  {criterion.title}
                </h3>
                <p className="font-body text-xs text-steel leading-relaxed">
                  {criterion.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Category-by-category factory list ──────────────────────────── */}
      <section
        className="bg-white py-20"
        aria-labelledby="network-list-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-3">
              The Network
            </p>
            <h2
              id="network-list-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-graphite"
            >
              46 Partners · 15 Categories
            </h2>
            <p className="font-body text-base text-steel mt-4 max-w-2xl">
              Partners are listed by category. For each category, Avelion works with the
              top-rated export-capable manufacturers in China. All ratings reflect export
              performance track record, not general capacity.
            </p>
          </div>

          {/* Category jump nav */}
          <div className="flex flex-wrap gap-2 mb-12 pb-8 border-b border-steel-light">
            {CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#cat-${cat.id}`}
                className="font-body text-xs font-medium text-steel border border-steel-light rounded-full px-3 py-1 hover:border-copper hover:text-graphite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                {cat.id}. {cat.name}
              </a>
            ))}
          </div>

          {/* Category sections */}
          <div className="flex flex-col gap-14">
            {CATEGORIES.map((cat) => (
              <CategorySection
                key={cat.id}
                category={cat}
                partners={factoriesByCategory[cat.id] ?? []}
                sanityConfigured={sanityConfigured}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Network trust note ─────────────────────────────────────────── */}
      <section className="bg-ivory border-t border-steel-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-8 h-0.5 bg-copper mx-auto mb-6" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-graphite mb-4">
              Partner Confidentiality
            </h2>
            <p className="font-body text-sm text-steel leading-relaxed">
              Avelion does not publish all factory partner details publicly. Project-specific
              factory references, audit reports, and inspection histories are available upon
              request and NDA. This protects both our partners and our buyers — ensuring that
              the relationships and compliance work Avelion has built remain a service
              advantage, not a public directory.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 bg-graphite text-white font-body font-semibold text-sm px-6 py-3 rounded hover:bg-graphite-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                Request Partner References
              </Link>
              <Link
                href="/certifications"
                className="inline-flex items-center justify-center gap-2 border border-graphite/30 text-graphite font-body font-medium text-sm px-6 py-3 rounded hover:border-graphite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                View Certifications
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. RFQ CTA banner ─────────────────────────────────────────────── */}
      <CTABanner
        variant="graphite"
        headline="One RFQ. One Invoice. The Full Network Behind It."
        subheadline="Submit an RFQ and Avelion will match your project to the right factory partners across any combination of the 15 categories — one commercial invoice, one principal trader."
        primaryCTA={{ text: "Submit an RFQ", href: "/get-a-quote" }}
        secondaryCTA={{ text: "Browse All Categories", href: "/products" }}
        showCommitments
      />
    </>
  );
}
