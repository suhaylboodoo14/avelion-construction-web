import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, productCategorySchema } from "@/lib/schema";
import Breadcrumb from "@/components/ui/Breadcrumb";
import CategoryIcon from "@/components/icons/CategoryIcon";
import { CATEGORIES } from "@/types/index";
import { fetchProduct, fetchProductsByCategory } from "@/lib/sanity/queries";
import { CATEGORY_PAGE_DATA } from "@/lib/category-data";
import TrackPageView from "@/components/analytics/TrackPageView";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Props {
  params: { category: string; product: string };
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await fetchProduct(params.category, params.product);
  const category = CATEGORIES.find((c) => c.slug === params.category);
  if (!product || !category) {
    return generatePageMetadata("Product Not Found", "This product could not be found.", `/${params.category}/${params.product}`);
  }
  return generatePageMetadata(
    `${product.name} | ${category.name}`,
    `${product.tagline}. ${product.description.slice(0, 100)}… Avelion trades as principal — one invoice, one relationship.`,
    `/products/${params.category}/${params.product}`
  );
}

// ─── Static params ────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  // When Sanity is not configured, return empty — routes are generated on demand.
  // When configured, all known product routes are pre-built at deploy time.
  try {
    const results: { category: string; product: string }[] = [];
    for (const cat of CATEGORIES) {
      const products = await fetchProductsByCategory(cat.slug);
      for (const p of products) {
        results.push({ category: cat.slug, product: p.slug });
      }
    }
    return results;
  } catch {
    return [];
  }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <tr className="border-b border-steel-light last:border-0">
      <td className="py-3 pr-6 font-body text-xs font-semibold text-steel uppercase tracking-wider w-48 align-top">
        {label}
      </td>
      <td className="py-3 font-body text-sm text-graphite">
        {value}
      </td>
    </tr>
  );
}

function CertBadge({ code }: { code: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1.5 rounded border border-copper/40 font-body text-xs font-semibold text-copper bg-copper/5">
      {code}
    </span>
  );
}

function IncotermsTag({ term }: { term: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded border border-graphite/20 font-body text-xs font-medium text-graphite">
      {term}
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProductPage({ params }: Props) {
  const [product, allInCategory] = await Promise.all([
    fetchProduct(params.category, params.product),
    fetchProductsByCategory(params.category),
  ]);

  const category = CATEGORIES.find((c) => c.slug === params.category);
  const catData = CATEGORY_PAGE_DATA[params.category];

  if (!product || !category) {
    notFound();
  }

  const relatedProducts = allInCategory
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  const rfqHref = `/get-a-quote?category=${params.category}&product=${params.product}`;

  const bcSchema = breadcrumbSchema([
    { label: "Home",      href: "/" },
    { label: "Products",  href: "/products" },
    { label: category.name, href: `/products/${params.category}` },
    { label: product.name },
  ]);

  const productSchema = productCategorySchema({
    name: product.name,
    description: product.description,
    slug: `/products/${params.category}/${params.product}`,
    certifications: product.certifications,
  });

  return (
    <>
      {/* ── JSON-LD ─────────────────────────────────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bcSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <TrackPageView event="product" categorySlug={params.category} productSlug={params.product} />

      {/* ── 1. Product Hero ─────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-graphite"
        aria-labelledby="product-hero-heading"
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
        <div className="absolute inset-x-0 top-0 h-[3px] bg-copper" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: "Home",        href: "/" },
              { label: "Products",    href: "/products" },
              { label: category.name, href: `/products/${params.category}` },
              { label: product.name },
            ]}
            variant="light"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left — product identity */}
            <div className="lg:col-span-2">
              <div className="flex items-start gap-4 mb-6">
                <span className="flex-shrink-0 w-14 h-14 rounded-full bg-copper/10 flex items-center justify-center">
                  <CategoryIcon slug={params.category} className="w-7 h-7 text-copper" />
                </span>
                <div>
                  <p className="font-body text-xs font-semibold uppercase tracking-widest text-copper/60 mb-1">
                    {category.name}
                  </p>
                  <h1
                    id="product-hero-heading"
                    className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight"
                  >
                    {product.name}
                  </h1>
                </div>
              </div>

              <p className="font-body text-base text-white/70 leading-relaxed max-w-2xl mb-8">
                {product.description}
              </p>

              {/* Quick-facts strip */}
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <span className="font-body text-xs text-white/60 uppercase tracking-wider">MOQ</span>
                  <span className="font-body text-sm font-semibold text-white">{product.minimumOrderQuantity}</span>
                </div>
                <span className="text-white/20" aria-hidden="true">·</span>
                <div className="flex items-center gap-2">
                  <span className="font-body text-xs text-white/60 uppercase tracking-wider">Lead time</span>
                  <span className="font-body text-sm font-semibold text-white">{product.leadTimeWeeks} weeks FOB</span>
                </div>
                <span className="text-white/20" aria-hidden="true">·</span>
                <div className="flex items-center gap-2">
                  <span className="font-body text-xs text-white/60 uppercase tracking-wider">Incoterms</span>
                  <span className="font-body text-sm font-semibold text-white">{product.incotermsAvailable.join(" · ")}</span>
                </div>
              </div>
            </div>

            {/* Right — sticky RFQ card (desktop) */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-lg border border-copper/20 bg-graphite-900 p-6">
                <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-copper/60 mb-3">
                  Request a Quote
                </p>
                <p className="font-display text-lg font-semibold text-white leading-snug mb-5">
                  {product.name}
                </p>
                <Link
                  href={rfqHref}
                  className="flex w-full items-center justify-center gap-2 bg-copper text-graphite font-body font-semibold text-sm py-3.5 rounded hover:bg-copper-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white mb-5"
                >
                  Submit an RFQ →
                </Link>

                <dl className="flex flex-col gap-3">
                  <div className="flex justify-between">
                    <dt className="font-body text-xs text-white/60">Lead time</dt>
                    <dd className="font-body text-xs font-semibold text-white">{product.leadTimeWeeks} wks FOB</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-body text-xs text-white/60">MOQ</dt>
                    <dd className="font-body text-xs font-semibold text-white text-right max-w-[60%]">{product.minimumOrderQuantity}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-body text-xs text-white/60">Incoterms</dt>
                    <dd className="font-body text-xs font-semibold text-white">{product.incotermsAvailable.join(" / ")}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="font-body text-xs text-white/60">Inspection</dt>
                    <dd className="font-body text-xs font-semibold text-white">SGS / Bureau Veritas</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2 + 3. Spec Table + Certifications ──────────────────────────────── */}
      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Spec table */}
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold text-graphite mb-6">
                Technical Specifications
              </h2>
              <div className="rounded-lg border border-steel-light bg-white overflow-hidden">
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.specifications).map(([label, value]) => (
                      <SpecRow key={label} label={label} value={value} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Certifications */}
            <div className="lg:col-span-1 flex flex-col gap-8">
              <div>
                <h2 className="font-display text-2xl font-semibold text-graphite mb-4">
                  Certifications
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.certifications.map((code) => (
                    <CertBadge key={code} code={code} />
                  ))}
                </div>
                <p className="font-body text-xs text-steel mt-4 leading-relaxed">
                  Certification documentation is coordinated by Avelion as part of every transaction. Specify required standards in your RFQ.
                </p>
              </div>

              {/* Incoterms available */}
              <div>
                <h3 className="font-body text-xs font-semibold uppercase tracking-widest text-copper mb-3">
                  Incoterms Available
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.incotermsAvailable.map((term) => (
                    <IncotermsTag key={term} term={term} />
                  ))}
                </div>
              </div>

              {/* Mobile RFQ CTA */}
              <div className="lg:hidden rounded-lg border border-copper/30 bg-copper/5 p-5">
                <p className="font-body text-sm font-semibold text-graphite mb-3">
                  Ready to request a price?
                </p>
                <Link
                  href={rfqHref}
                  className="inline-flex items-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-5 py-2.5 rounded hover:bg-copper-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite"
                >
                  Submit an RFQ →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Applications ─────────────────────────────────────────────────── */}
      {catData && catData.applications.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-graphite mb-8">
              Typical Applications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {catData.applications.map((app) => (
                <div
                  key={app.title}
                  className="rounded-lg border border-steel-light p-6 hover:border-copper/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-full bg-graphite/5 flex items-center justify-center mb-4">
                    <ApplicationIcon type={app.icon} />
                  </div>
                  <h3 className="font-body text-sm font-semibold text-graphite mb-2">{app.title}</h3>
                  <p className="font-body text-xs text-steel leading-relaxed">{app.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 5. Available Variants (incoterms + packaging options) ───────────── */}
      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-display text-2xl font-semibold text-graphite mb-4">
                Order Options
              </h2>
              <p className="font-body text-sm text-steel leading-relaxed mb-6">
                Avelion can supply this product on any of the following Incoterms. Select your preferred trade term in the RFQ form — we will confirm availability and pricing for your destination port.
              </p>
              <div className="flex flex-col gap-3">
                {product.incotermsAvailable.map((term) => (
                  <div key={term} className="flex items-start gap-3 p-4 rounded-lg border border-steel-light bg-white">
                    <span className="flex-shrink-0 w-16 font-body text-sm font-bold text-copper">{term}</span>
                    <span className="font-body text-sm text-steel">
                      {term === "FOB" && "Avelion delivers to port of loading. Buyer arranges freight and insurance from origin port."}
                      {term === "CFR" && "Avelion pays freight to destination port. Buyer arranges insurance and import clearance."}
                      {term === "CIF" && "Avelion pays freight and insurance to destination port. Buyer handles import clearance."}
                      {term === "DDP" && "Avelion delivers to buyer's premises, all duties and taxes paid. Fully landed price."}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-graphite mb-4">
                Minimum Order Quantity
              </h2>
              <div className="rounded-lg border border-copper/30 bg-copper/5 p-6 mb-6">
                <p className="font-body text-2xl font-bold text-graphite mb-1">{product.minimumOrderQuantity}</p>
                <p className="font-body text-xs text-steel">Minimum order quantity — larger volumes available on request</p>
              </div>
              <p className="font-body text-sm text-steel leading-relaxed">
                Multi-category orders are consolidated on a single commercial invoice. If this product is part of a larger project requiring multiple categories, Avelion can combine all items into one shipment — one inspection, one invoice, one Bill of Lading.
              </p>
              <Link
                href={rfqHref}
                className="inline-flex items-center gap-2 mt-5 bg-graphite text-white font-body font-semibold text-sm px-6 py-3 rounded hover:bg-graphite-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                Request this product →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Lead Time Panel ──────────────────────────────────────────────── */}
      <section className="bg-graphite py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-8">
            <div className="sm:col-span-1">
              <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-copper/60 mb-2">
                Standard Lead Time
              </p>
              <p className="font-display text-3xl font-semibold text-white">
                {product.leadTimeWeeks} wks
              </p>
              <p className="font-body text-xs text-white/50 mt-1">FOB from order confirmation</p>
            </div>
            <div className="sm:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { step: "01", label: "Order Confirmation", desc: "Contract signed, deposit received, factory allocation confirmed." },
                { step: "02", label: "Production & Inspection", desc: "Factory production + SGS/Bureau Veritas pre-shipment inspection. MTC and COO issued." },
                { step: "03", label: "FOB Loading", desc: "Goods loaded at origin port. Bill of Lading, packing list, and full documentation package issued." },
              ].map(({ step, label, desc }) => (
                <div key={step} className="flex flex-col gap-2">
                  <span className="font-display text-copper/30 text-4xl font-bold leading-none">{step}</span>
                  <p className="font-body text-sm font-semibold text-white">{label}</p>
                  <p className="font-body text-xs text-white/50 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Factory Confidence ────────────────────────────────────────────── */}
      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-graphite mb-4">
                Pre-Shipment Inspection — Standard on Every Order
              </h2>
              <p className="font-body text-sm text-steel leading-relaxed mb-4">
                Avelion mandates independent pre-shipment inspection (PSI) by SGS or Bureau Veritas on all orders. Inspection covers dimensional conformity, quantity verification, packaging integrity, and compliance with the applicable certification standards specified in the RFQ.
              </p>
              <p className="font-body text-sm text-steel leading-relaxed mb-6">
                The PSI report, Mill Test Certificates (MTC), Certificate of Origin (COO), and all required certification documentation are issued by Avelion as part of the standard documentation package — before the Bill of Lading is released.
              </p>
              <div className="flex flex-wrap gap-4">
                {[
                  { label: "SGS", desc: "Société Générale de Surveillance" },
                  { label: "Bureau Veritas", desc: "International inspection body" },
                ].map(({ label, desc }) => (
                  <div key={label} className="flex items-center gap-3 px-4 py-3 rounded-lg border border-steel-light bg-white">
                    <span className="font-body text-sm font-bold text-graphite">{label}</span>
                    <span className="font-body text-xs text-steel">{desc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-graphite/10 bg-white p-8">
              <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-copper mb-5">
                Documentation Package — Standard
              </p>
              <ul className="flex flex-col gap-3">
                {[
                  "Commercial Invoice (Avelion as exporter of record)",
                  "Bill of Lading / Air Waybill",
                  "Packing List",
                  "Certificate of Origin (COO)",
                  "Mill Test Certificates (MTC) — where applicable",
                  "Pre-Shipment Inspection Report (SGS / BV)",
                  "Certification compliance documentation (SASO / KEBS / CE / IEC as specified)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-sm text-steel">
                    <svg className="flex-shrink-0 w-4 h-4 text-copper mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Related Products ──────────────────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <h2 className="font-display text-2xl font-semibold text-graphite">
                More from {category.name}
              </h2>
              <Link
                href={`/products/${params.category}`}
                className="font-body text-sm font-medium text-copper hover:text-copper-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded"
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/products/${params.category}/${rel.slug}`}
                  className="group flex flex-col gap-3 rounded-lg border border-steel-light p-5 hover:border-copper/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  <span className="w-9 h-9 rounded-full bg-graphite/5 flex items-center justify-center group-hover:bg-copper/10 transition-colors">
                    <CategoryIcon slug={params.category} className="w-4 h-4 text-graphite group-hover:text-copper transition-colors" />
                  </span>
                  <div>
                    <h3 className="font-body text-sm font-semibold text-graphite group-hover:text-copper transition-colors leading-snug mb-1">
                      {rel.name}
                    </h3>
                    <p className="font-body text-xs text-steel leading-snug">{rel.tagline}</p>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-auto">
                    {rel.certifications.slice(0, 3).map((c) => (
                      <span key={c} className="font-body text-[10px] font-semibold text-copper/70 border border-copper/30 rounded px-1.5 py-0.5">
                        {c}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 9. Product RFQ Banner ────────────────────────────────────────────── */}
      <section className="bg-graphite py-20 relative">
        <div className="absolute inset-x-0 top-0 h-[3px] bg-copper" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
            Request a Quotation for {product.name}
          </h2>
          <p className="font-body text-base text-copper max-w-xl mx-auto mb-10 leading-relaxed">
            Submit your RFQ with quantity, destination port, and required certifications. Avelion will respond with an indicative FOB price within 5 business days.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={rfqHref}
              className="inline-flex items-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-8 py-4 rounded hover:bg-copper-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Submit an RFQ
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href={`/products/${params.category}`}
              className="inline-flex items-center gap-2 border border-white/30 text-white font-body font-medium text-sm px-8 py-4 rounded hover:border-white/60 hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              Browse {category.name}
            </Link>
          </div>

          {/* Commitments */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 pt-10 border-t border-white/10 max-w-2xl mx-auto">
            {[
              { label: "Acknowledgement",      value: "Within 24 hours" },
              { label: "Indicative quotation", value: "Within 5 business days" },
              { label: "Standard lead time",   value: "8–14 weeks FOB" },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <dt className="font-body text-xs uppercase tracking-wider text-white/60">{label}</dt>
                <dd className="font-body text-sm font-semibold text-white mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

// ─── Application icon helper ──────────────────────────────────────────────────

function ApplicationIcon({ type }: { type: string }) {
  const cls = "w-5 h-5 text-graphite";
  switch (type) {
    case "infrastructure":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
        </svg>
      );
    case "hospitality":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      );
    case "commercial":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
        </svg>
      );
    case "industrial":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
        </svg>
      );
    case "residential":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
        </svg>
      );
    case "government":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
      );
    case "mep":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
        </svg>
      );
    case "marine":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.249 2.249 0 0017.128 15H16.5l-.324-.324a1.453 1.453 0 00-2.328.377l-.036.073a1.586 1.586 0 01-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643" />
        </svg>
      );
    default:
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
        </svg>
      );
  }
}
