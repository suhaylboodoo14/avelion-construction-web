import Link from "next/link";
import { CATEGORIES } from "@/types/index";

const TIER_LABEL: Record<string, string> = {
  anchor: "Anchor",
  premium: "Premium",
  "anchor+premium": "Anchor · Premium",
  growth: "Growth",
  universal: "Universal",
  "fit-out": "Fit-out",
};

export default function CategoriesGrid() {
  return (
    <section
      id="categories"
      className="bg-navy py-24 lg:py-32"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Section header */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-gold/70">
              15 Product Categories
            </p>
            <h2
              id="categories-heading"
              className="font-display text-4xl font-bold leading-tight text-white lg:text-5xl"
            >
              Every material your project needs. One trading company.
            </h2>
          </div>
          <Link
            href="/get-a-quote"
            className="flex-shrink-0 font-body text-sm font-semibold text-gold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Request multi-category quote →
          </Link>
        </div>

        {/* Category grid */}
        <ul
          className="grid grid-cols-1 gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          role="list"
        >
          {CATEGORIES.map((cat) => (
            <li key={cat.slug} className="bg-navy">
              <Link
                href={`/products/${cat.slug}`}
                className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
              >
                {/* ID + tier */}
                <div className="flex items-center justify-between">
                  <span className="font-body text-[10px] font-bold uppercase tracking-widest text-gold/40">
                    {cat.id}
                  </span>
                  <span className="font-body text-[9px] font-semibold uppercase tracking-wider text-white/20">
                    {TIER_LABEL[cat.tier]}
                  </span>
                </div>

                {/* Name */}
                <h3 className="font-body text-sm font-semibold leading-tight text-white transition-colors group-hover:text-gold">
                  {cat.name}
                </h3>

                {/* Tagline */}
                <p className="font-body text-xs leading-relaxed text-white/40">
                  {cat.tagline}
                </p>

                {/* Explore CTA */}
                <span className="mt-auto font-body text-xs font-semibold text-gold/50 transition-colors group-hover:text-gold">
                  Explore →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[52px] items-center justify-center rounded bg-gold px-10 font-body text-sm font-bold uppercase tracking-widest text-navy transition-colors hover:bg-gold-400 active:bg-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            Get a Multi-Category Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
