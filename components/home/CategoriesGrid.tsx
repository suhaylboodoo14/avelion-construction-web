import Link from "next/link";
import { fetchCategories } from "@/lib/sanity/queries";
import CategoryIcon from "@/components/icons/CategoryIcon";
import type { Category } from "@/types/index";

const TIER_COLOR: Record<Category["tier"], string> = {
  anchor:         "border-steel-light text-steel",
  premium:        "border-copper/40 text-copper",
  "anchor+premium": "border-copper/30 text-copper/80",
  growth:         "border-copper/50 text-copper",
  universal:      "border-steel-light text-steel",
  "fit-out":      "border-steel-light text-steel",
};

const TIER_LABEL: Record<Category["tier"], string> = {
  anchor:         "Anchor",
  premium:        "Premium",
  "anchor+premium": "Anchor · Premium",
  growth:         "Growth",
  universal:      "Universal",
  "fit-out":      "Fit-out",
};

function CategoryCard({ cat }: { cat: Category }) {
  return (
    <li>
      <Link
        href={`/products/${cat.slug}`}
        className="group relative flex h-full flex-col gap-4 border-l-2 border-transparent bg-white p-6 lg:p-8 shadow-sm ring-1 ring-graphite/5 transition-all duration-200 hover:border-l-copper hover:bg-ivory hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
      >
        {/* Icon + id row */}
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-graphite/5 text-graphite transition-colors group-hover:bg-copper/10 group-hover:text-copper">
            <CategoryIcon slug={cat.slug} className="h-5 w-5" />
          </div>
          <span className="font-body text-[10px] font-bold uppercase tracking-widest text-graphite/30">
            {cat.id}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-body text-sm font-bold leading-tight text-graphite transition-colors group-hover:text-copper">
          {cat.name}
        </h3>

        {/* Tagline */}
        <p className="flex-1 font-body text-xs leading-relaxed text-steel">
          {cat.tagline}
        </p>

        {/* Footer row: tier badge + margin */}
        <div className="flex items-center justify-between border-t border-graphite/5 pt-3">
          <span className={`rounded border px-2 py-0.5 font-body text-[9px] font-semibold uppercase tracking-wider ${TIER_COLOR[cat.tier]}`}>
            {TIER_LABEL[cat.tier]}
          </span>
          <span className="font-body text-[10px] font-semibold text-copper/70">
            {cat.marginRange} margin
          </span>
        </div>

        {/* Explore arrow */}
        <span className="mt-auto flex items-center gap-1 font-body text-xs font-semibold text-graphite/40 transition-colors group-hover:text-copper">
          Explore
          <svg className="h-3 w-3 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </span>
      </Link>
    </li>
  );
}

export default async function CategoriesGrid() {
  const categories = await fetchCategories();

  return (
    <section
      id="categories"
      className="bg-ivory py-28 lg:py-36"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
              15 Product Categories
            </p>
            <h2
              id="categories-heading"
              className="font-display text-4xl font-bold leading-tight text-graphite lg:text-5xl"
            >
              Every material your project needs.
              <br className="hidden sm:block" />
              One trading relationship.
            </h2>
          </div>
          <Link
            href="/get-a-quote"
            className="flex-shrink-0 font-body text-sm font-semibold text-copper underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            Request multi-category quote →
          </Link>
        </div>

        {/* 5-col desktop, 2-col mobile grid */}
        <ul
          className="grid grid-cols-2 gap-px bg-graphite/5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          role="list"
          aria-label="Product categories"
        >
          {categories.map((cat) => (
            <CategoryCard key={cat.slug} cat={cat} />
          ))}
        </ul>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/products"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded bg-graphite px-10 font-body text-sm font-bold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-graphite-900 active:bg-carbon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite focus-visible:ring-offset-2 sm:w-auto"
          >
            View All 15 Categories
          </Link>
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded border-2 border-copper px-10 font-body text-sm font-semibold text-copper transition-colors duration-200 hover:bg-copper hover:text-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 sm:w-auto"
          >
            Get a Multi-Category Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
