import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, type FactoryPartner } from "@/types/index";
import { fetchCategoryFactories } from "@/lib/sanity/queries";
import { CATEGORY_PAGE_DATA, type ApplicationData } from "@/lib/category-data";
import { generatePageMetadata } from "@/lib/metadata";
import { productCategorySchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import CategoryIcon from "@/components/icons/CategoryIcon";
import Breadcrumb from "@/components/ui/Breadcrumb";
import TrackPageView from "@/components/analytics/TrackPageView";

// ─── Static params — all 15 slugs ─────────────────────────────────────────────

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

// ─── Dynamic metadata ─────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: { category: string };
}): Promise<Metadata> {
  const cat  = CATEGORIES.find((c) => c.slug === params.category);
  const data = CATEGORY_PAGE_DATA[params.category];
  if (!cat || !data) return {};
  return generatePageMetadata(
    cat.name,
    data.metaDescription,
    `/products/${cat.slug}`
  );
}

// ─── Application icon ─────────────────────────────────────────────────────────

function ApplicationIcon({ icon, cls = "h-6 w-6" }: { icon: ApplicationData["icon"]; cls?: string }) {
  switch (icon) {
    case "infrastructure":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
        </svg>
      );
    case "hospitality":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
        </svg>
      );
    case "commercial":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
        </svg>
      );
    case "residential":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      );
    case "industrial":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
        </svg>
      );
    case "government":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
      );
    case "mep":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
        </svg>
      );
    case "marine":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
        </svg>
      );
  }
}

// ─── Rating stars ──────────────────────────────────────────────────────────────

function RatingStars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          className={`h-3 w-3 ${n <= rating ? "text-copper" : "text-white/20"}`}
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

// ─── Factory highlights ────────────────────────────────────────────────────────
// When Sanity is not configured, factories = [] and the fallback renders.
// RULE: This is the ONLY place factory partner data is displayed.
//       Never pass factory names from static data — only from Sanity.

function FactoryHighlights({
  factories,
  factoryCount,
  factoryRegions,
  categoryName,
}: {
  factories: FactoryPartner[];
  factoryCount: number;
  factoryRegions: string;
  categoryName: string;
}) {
  return (
    <section className="bg-ivory py-24 lg:py-32" aria-labelledby="factory-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-10">
          <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
            Factory Network
          </p>
          <h2
            id="factory-heading"
            className="font-display text-3xl font-bold text-graphite lg:text-4xl"
          >
            Pre-qualified manufacturing partners.
          </h2>
          <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-steel">
            Avelion maintains pre-qualified factory partnerships for {categoryName}. All partners
            are subject to SGS or Bureau Veritas pre-shipment inspection before loading.
          </p>
        </div>

        {factories.length > 0 ? (
          // Sanity is live — show real factory cards
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {factories.map((f) => (
              <div
                key={f._id}
                className="rounded-xl border border-graphite/8 bg-white p-6 shadow-sm"
              >
                <div className="mb-3 flex items-start justify-between">
                  <span className="font-body text-[10px] font-bold uppercase tracking-widest text-copper/60">
                    {f.code}
                  </span>
                  <RatingStars rating={f.rating} />
                </div>
                <h3 className="font-body text-sm font-bold leading-snug text-graphite">{f.name}</h3>
                <p className="mt-1 font-body text-xs text-steel">
                  {f.city}, {f.province}
                </p>
                {f.certifications && f.certifications.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {f.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="rounded border border-copper/20 px-2 py-0.5 font-body text-[9px] font-semibold text-copper/80"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          // Sanity not yet configured — show factual fallback without names
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="md:col-span-2 rounded-xl border border-copper/20 bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-copper/10">
                <svg className="h-7 w-7 text-copper" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                </svg>
              </div>
              <p className="font-display text-2xl font-bold text-graphite">
                {factoryCount} Certified Factory {factoryCount === 1 ? "Network" : "Partners"}
              </p>
              <p className="mt-2 font-body text-sm leading-relaxed text-steel">
                Avelion&apos;s {categoryName} factory network spans {factoryRegions}. All
                manufacturing partners are pre-qualified and subject to SGS or Bureau Veritas
                pre-shipment inspection before every shipment.
              </p>
              <p className="mt-4 font-body text-sm text-steel">
                Factory details, sample documentation, and inspection reports are shared as
                part of the quotation and order process.
              </p>
            </div>
            <div className="flex flex-col gap-4 rounded-xl border border-graphite/8 bg-graphite p-6 text-center shadow-sm">
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-copper/70">
                Pre-shipment inspection
              </p>
              <div className="flex flex-col items-center gap-3">
                <div className="rounded-full border border-copper/30 px-4 py-2 font-body text-sm font-bold text-copper">
                  SGS
                </div>
                <div className="rounded-full border border-copper/30 px-4 py-2 font-body text-sm font-bold text-copper">
                  Bureau Veritas
                </div>
              </div>
              <p className="mt-auto font-body text-xs leading-relaxed text-white/50">
                Independent inspection at factory gate before loading — inspection reports
                included in documentation package.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const cat  = CATEGORIES.find((c) => c.slug === params.category);
  const data = CATEGORY_PAGE_DATA[params.category];

  if (!cat || !data) notFound();

  // Fetch factories from Sanity — returns [] when Sanity is not configured
  const factories = await fetchCategoryFactories(data.categoryId);

  // Related categories
  const relatedCats = data.relatedSlugs
    .map((slug) => CATEGORIES.find((c) => c.slug === slug))
    .filter(Boolean) as typeof CATEGORIES;

  // Headline split for multi-line display
  const headlineLines = data.headline.split("\n");

  // ── JSON-LD schemas ──────────────────────────────────────────────────────
  const productSchema = productCategorySchema({
    name: cat.name,
    description: data.metaDescription,
    slug: cat.slug,
    certifications: data.certifications.map((c) => c.code),
  });

  const bcSchema = breadcrumbSchema([
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: cat.name },
  ]);

  const faqs = faqSchema([
    {
      question: `What ${cat.name} products does Avelion supply?`,
      answer: data.productTypes.map((pt) => pt.name).join(", ") + ". Avelion trades as principal — one invoice, one inspection, one contract.",
    },
    {
      question: `What certifications are available for ${cat.name}?`,
      answer: `Avelion supports the following certifications for ${cat.name}: ${data.certifications.map((c) => `${c.code} (${c.jurisdiction})`).join(", ")}. Pre-shipment inspection by SGS or Bureau Veritas is available on every order.`,
    },
    {
      question: `What is the lead time for ${cat.name} from China?`,
      answer: "Standard lead time is 8–14 weeks FOB from order confirmation. This includes factory production time, pre-shipment inspection, documentation, and loading. Avelion provides an indicative quotation within 5 business days of receiving your RFQ.",
    },
    {
      question: `Which markets does Avelion supply ${cat.name} to?`,
      answer: "Avelion supplies construction materials across East Africa (Kenya, Tanzania, Ethiopia), the GCC (Saudi Arabia, UAE, Qatar), Indian Ocean (Mauritius, Seychelles, Maldives), South Asia (Pakistan, Bangladesh), and selected European markets — all via Mauritius as exporter of record.",
    },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bcSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqs) }} />
      <TrackPageView event="category" categorySlug={params.category} />
      {/* ── 1. CategoryHero ────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-graphite pb-20 pt-12 lg:pt-16 lg:pb-24"
        aria-labelledby="category-hero-heading"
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

        {/* Copper top bar */}
        <div className="absolute inset-x-0 top-0 h-[3px] bg-copper" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          {/* Breadcrumb */}
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: cat.name },
            ]}
            variant="light"
          />

          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-16">
            {/* Text */}
            <div className="flex-1">
              <div className="mb-4 flex items-center gap-3">
                <span className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-copper/60">
                  Cat. {cat.id}
                </span>
                <span className="h-px w-8 bg-copper/30" aria-hidden="true" />
                <span className="font-body text-[10px] font-semibold uppercase tracking-widest text-copper/60">
                  {cat.tier === "anchor+premium" ? "Anchor · Premium" : cat.tier.charAt(0).toUpperCase() + cat.tier.slice(1)} · {cat.marginRange} margin
                </span>
              </div>

              <h1
                id="category-hero-heading"
                className="font-display text-4xl font-bold leading-[1.05] text-white lg:text-6xl"
              >
                {headlineLines.map((line, i) => (
                  <span key={i} className={i === headlineLines.length - 1 ? "text-copper" : ""}>
                    {line}
                    {i < headlineLines.length - 1 && <br />}
                  </span>
                ))}
              </h1>

              <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/60 lg:text-lg">
                {data.intro}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/get-a-quote?category=${cat.slug}`}
                  className="inline-flex min-h-[52px] items-center justify-center rounded bg-copper px-8 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
                >
                  Get a {cat.name} Quote
                </Link>
                <Link
                  href="/products"
                  className="inline-flex min-h-[52px] items-center justify-center rounded border-2 border-white/20 px-8 font-body text-sm font-semibold text-white/80 transition-colors hover:border-copper/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
                >
                  ← All Categories
                </Link>
              </div>
            </div>

            {/* Large category icon */}
            <div
              className="flex h-36 w-36 flex-shrink-0 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10 lg:h-48 lg:w-48"
              aria-hidden="true"
            >
              <CategoryIcon slug={cat.slug} className="h-20 w-20 text-copper lg:h-28 lg:w-28" />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. ProductTypes ────────────────────────────────────────────── */}
      <section className="bg-ivory py-20 lg:py-24" aria-labelledby="products-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-10">
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
              Product Range
            </p>
            <h2
              id="products-heading"
              className="font-display text-3xl font-bold text-graphite lg:text-4xl"
            >
              What Avelion delivers in {cat.name}.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.productTypes.map((product) => (
              <div
                key={product.name}
                className="flex flex-col rounded-xl border border-graphite/8 border-t-2 border-t-copper/40 bg-white p-6 shadow-sm"
              >
                <h3 className="mb-2 font-body text-sm font-bold text-graphite">{product.name}</h3>
                <p className="flex-1 font-body text-xs leading-relaxed text-steel">
                  {product.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-graphite/5 pt-4">
                  {product.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded bg-ivory px-2 py-0.5 font-body text-[10px] font-semibold text-steel ring-1 ring-graphite/10"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-copper/20 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-body text-sm leading-relaxed text-steel">
                <strong className="text-graphite">Not seeing your specification?</strong>{" "}
                Avelion can procure custom grades and non-standard specifications. Submit an RFQ
                with your technical requirements and receive an indicative quotation within 5
                business days.
              </p>
              <Link
                href={`/get-a-quote?category=${cat.slug}`}
                className="flex-shrink-0 inline-flex min-h-[44px] items-center justify-center rounded bg-copper px-6 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
              >
                Submit RFQ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Applications ────────────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-24" aria-labelledby="applications-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-10">
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
              Project Applications
            </p>
            <h2
              id="applications-heading"
              className="font-display text-3xl font-bold text-graphite lg:text-4xl"
            >
              Where {cat.name} is specified.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {data.applications.map((app) => (
              <div
                key={app.title}
                className="flex flex-col gap-4 rounded-xl border border-graphite/8 p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-copper/10 text-copper">
                  <ApplicationIcon icon={app.icon} cls="h-6 w-6" />
                </div>
                <h3 className="font-body text-sm font-bold text-graphite">{app.title}</h3>
                <p className="font-body text-xs leading-relaxed text-steel">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. CertificationsBlock ─────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-graphite py-20 lg:py-24"
        aria-labelledby="certifications-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #D4A855 0px, #D4A855 1px, transparent 1px, transparent 72px)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-10">
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper/70">
              Certification Standards
            </p>
            <h2
              id="certifications-heading"
              className="font-display text-3xl font-bold text-white lg:text-4xl"
            >
              Compliance for your destination market.
            </h2>
            <p className="mt-3 max-w-xl font-body text-sm leading-relaxed text-white/60">
              Avelion coordinates certification as part of the standard order process —
              test reports and certificates are included in the documentation package.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.certifications.map((cert) => (
              <div
                key={cert.code}
                className="rounded-xl border border-copper/20 bg-white/5 p-5"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-body text-lg font-bold text-copper">{cert.code}</span>
                  <span className="rounded border border-white/10 px-2 py-0.5 font-body text-[9px] font-semibold text-white/40">
                    {cert.jurisdiction}
                  </span>
                </div>
                <p className="font-body text-xs font-semibold text-white/80">{cert.name}</p>
                <p className="mt-1.5 font-body text-[11px] leading-relaxed text-white/50">{cert.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/get-a-quote?category=${cat.slug}`}
              className="inline-flex min-h-[56px] w-full sm:w-auto items-center justify-center rounded bg-copper px-8 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
            >
              Include Certifications in RFQ
            </Link>
            <Link
              href="/certifications"
              className="inline-flex min-h-[56px] w-full sm:w-auto items-center justify-center rounded border-2 border-white/20 px-8 font-body text-sm font-semibold text-white transition-colors hover:border-copper/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
            >
              Full Standards Guide →
            </Link>
          </div>
        </div>
      </section>

      {/* ── 5. FactoryHighlights ───────────────────────────────────────── */}
      <FactoryHighlights
        factories={factories}
        factoryCount={data.factoryCount}
        factoryRegions={data.factoryRegions}
        categoryName={cat.name}
      />

      {/* ── 6. WhyAvelionForCategory ───────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-graphite py-20 lg:py-24"
        aria-labelledby="why-avelion-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #D4A855 0px, #D4A855 1px, transparent 1px, transparent 72px)",
          }}
        />
        {/* Copper left accent bar */}
        <div className="absolute inset-y-0 left-0 w-[3px] bg-copper" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper/60">
              Why Avelion for {cat.name}
            </p>
            <h2
              id="why-avelion-heading"
              className="font-display text-3xl font-bold text-copper lg:text-4xl"
            >
              {data.whyAvelion.headline}
            </h2>
            <p className="mt-6 font-body text-base leading-relaxed text-white/70">
              {data.whyAvelion.para1}
            </p>
            <p className="mt-4 font-body text-base leading-relaxed text-white/70">
              {data.whyAvelion.para2}
            </p>
          </div>
        </div>
      </section>

      {/* ── 7. RelatedCategories ───────────────────────────────────────── */}
      <section className="bg-white py-20 lg:py-24" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
                Related Categories
              </p>
              <h2
                id="related-heading"
                className="font-display text-3xl font-bold text-graphite lg:text-4xl"
              >
                Frequently ordered together.
              </h2>
            </div>
            <Link
              href="/products"
              className="flex-shrink-0 font-body text-sm font-semibold text-copper underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              View all 15 categories →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedCats.map((related) => (
              <Link
                key={related.slug}
                href={`/products/${related.slug}`}
                className="group flex flex-col gap-4 rounded-xl border border-graphite/8 bg-ivory p-6 transition-all duration-200 hover:border-copper/40 hover:bg-white hover:shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-graphite/5 text-graphite transition-colors group-hover:bg-copper/10 group-hover:text-copper">
                    <CategoryIcon slug={related.slug} className="h-5 w-5" />
                  </div>
                  <span className="font-body text-[10px] font-bold uppercase tracking-widest text-graphite/30">
                    Cat. {related.id}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold leading-tight text-graphite transition-colors group-hover:text-copper">
                    {related.name}
                  </h3>
                  <p className="mt-1 font-body text-xs text-steel">{related.tagline}</p>
                </div>
                <span className="mt-auto flex items-center gap-1 font-body text-xs font-semibold text-graphite/40 transition-colors group-hover:text-copper">
                  Explore
                  <svg className="h-3 w-3 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CategoryRFQBanner ───────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-graphite py-20 lg:py-28"
        aria-labelledby="rfq-banner-heading"
      >
        <div className="absolute inset-x-0 top-0 h-[3px] bg-copper" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #D4A855 0px, #D4A855 1px, transparent 1px, transparent 72px)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper/60">
              {cat.name} · Request for Quotation
            </p>
            <h2
              id="rfq-banner-heading"
              className="font-display text-4xl font-bold leading-tight text-white lg:text-5xl"
            >
              {data.rfqHeadline}
            </h2>
            <p className="mt-5 font-body text-base leading-relaxed text-white/60">
              {data.rfqSubtext}
            </p>

            {/* Response commitments */}
            <ul className="my-8 flex flex-wrap justify-center gap-x-8 gap-y-2">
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

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href={`/get-a-quote?category=${cat.slug}`}
                className="inline-flex min-h-[56px] w-full items-center justify-center rounded bg-copper px-10 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite sm:w-auto"
              >
                Get a {cat.name} Quote
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[56px] w-full items-center justify-center rounded border-2 border-white/20 px-10 font-body text-sm font-semibold text-white transition-colors hover:border-copper/40 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-graphite sm:w-auto"
              >
                Talk to a Trade Specialist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
