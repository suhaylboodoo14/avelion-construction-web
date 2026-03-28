"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { searchCategories, EMPTY_FILTERS, type SearchFilters, type SearchResult } from "@/lib/search";
import FilterSidebar from "@/components/products/FilterSidebar";
import CategoryIcon from "@/components/icons/CategoryIcon";
import { trackSearch } from "@/lib/analytics";

// ─── Category result card ──────────────────────────────────────────────────────

function CategoryCard({ result }: { result: SearchResult }) {
  const { category } = result;
  return (
    <Link
      href={`/products/${category.slug}`}
      className="group flex gap-4 rounded-lg border border-mid bg-white p-5 hover:border-gold/40 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <span className="flex-shrink-0 w-10 h-10 rounded-full bg-navy/5 flex items-center justify-center text-navy group-hover:bg-gold/10 transition-colors">
        <CategoryIcon slug={category.slug} className="w-5 h-5" />
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-body text-sm font-semibold text-navy group-hover:text-gold transition-colors">
            {category.name}
          </h3>
          <span className={[
            "flex-shrink-0 font-body text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border",
            category.tier === "anchor" || category.tier === "anchor+premium"
              ? "border-mid text-dark"
              : "border-gold/40 text-gold",
          ].join(" ")}>
            {category.tier === "anchor+premium" ? "Anchor · Premium" : category.tier.charAt(0).toUpperCase() + category.tier.slice(1)}
          </span>
        </div>
        <p className="font-body text-xs text-dark mt-1">{category.tagline}</p>
        <p className="font-body text-xs text-gold/70 mt-1.5 font-medium">{category.marginRange} margin</p>
      </div>
      <div className="flex-shrink-0 self-center text-dark/30 group-hover:text-gold transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </div>
    </Link>
  );
}

// ─── Empty state ──────────────────────────────────────────────────────────────

function EmptyState({ query }: { query: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
        <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
      </div>
      <h3 className="font-display text-xl font-semibold text-navy mb-2">
        No categories match {query ? `"${query}"` : "your filters"}
      </h3>
      <p className="font-body text-sm text-dark max-w-sm leading-relaxed mb-6">
        No categories match your filters. Submit an RFQ and we will recommend the right category for your project requirements.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/get-a-quote"
          className="inline-flex items-center gap-2 bg-gold text-navy font-body font-semibold text-sm px-6 py-3 rounded hover:bg-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          Submit an RFQ
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 border border-navy/20 text-navy font-body font-medium text-sm px-6 py-3 rounded hover:border-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          Browse all 15 categories
        </Link>
      </div>
    </div>
  );
}

// ─── Main client component ────────────────────────────────────────────────────

interface SearchClientProps {
  initialQuery: string;
  initialFilters: Partial<SearchFilters>;
}

export default function SearchClient({ initialQuery, initialFilters }: SearchClientProps) {
  const router = useRouter();

  const [query, setQuery] = useState(initialQuery);
  const [filters, setFilters] = useState<SearchFilters>({
    ...EMPTY_FILTERS,
    ...initialFilters,
  });
  const [results, setResults] = useState<SearchResult[]>([]);
  const [inputValue, setInputValue] = useState(initialQuery);

  // Run search whenever query or filters change
  useEffect(() => {
    setResults(searchCategories(query, filters));
  }, [query, filters]);

  // Update URL params
  const updateURL = useCallback((q: string, f: SearchFilters) => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (f.corridors.length) params.set("corridors", f.corridors.join(","));
    if (f.certifications.length) params.set("certs", f.certifications.join(","));
    if (f.productTypes.length) params.set("types", f.productTypes.join(","));
    const qs = params.toString();
    router.replace(`/products/search${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [router]);

  function handleQuerySubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = inputValue.trim();
    setQuery(trimmed);
    updateURL(trimmed, filters);
    if (trimmed) {
      const count = searchCategories(trimmed, filters).length;
      trackSearch(trimmed, count);
    }
  }

  function handleFilterChange(next: SearchFilters) {
    setFilters(next);
    updateURL(query, next);
  }

  const hasActiveFilters = Object.values(filters).some((arr) => (arr as string[]).length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Search bar */}
      <form onSubmit={handleQuerySubmit} className="mb-10">
        <div className="flex gap-3 max-w-2xl">
          <div className="relative flex-1">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-dark/40"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            <input
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search categories, products, certifications…"
              aria-label="Search product categories"
              className="w-full rounded-lg border border-mid py-3 pl-11 pr-4 font-body text-sm text-navy placeholder-dark/40 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-navy text-white font-body font-semibold text-sm px-6 py-3 rounded-lg hover:bg-navy-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Search
          </button>
        </div>

        {/* Active filter pills */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mt-3">
            {filters.corridors.map((id) => (
              <span key={id} className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-navy bg-navy/5 border border-navy/15 rounded-full px-3 py-1">
                {id.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                <button onClick={() => handleFilterChange({ ...filters, corridors: filters.corridors.filter((c) => c !== id) })} className="text-dark hover:text-navy" aria-label={`Remove ${id} filter`}>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </span>
            ))}
            {filters.certifications.map((code) => (
              <span key={code} className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-gold border border-gold/40 rounded-full px-3 py-1">
                {code}
                <button onClick={() => handleFilterChange({ ...filters, certifications: filters.certifications.filter((c) => c !== code) })} className="text-gold/70 hover:text-gold" aria-label={`Remove ${code} filter`}>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </span>
            ))}
            {filters.productTypes.map((type) => (
              <span key={type} className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-dark border border-mid rounded-full px-3 py-1 capitalize">
                {type}
                <button onClick={() => handleFilterChange({ ...filters, productTypes: filters.productTypes.filter((t) => t !== type) })} className="text-dark/60 hover:text-dark" aria-label={`Remove ${type} filter`}>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </span>
            ))}
          </div>
        )}
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <FilterSidebar
            filters={filters}
            onChange={handleFilterChange}
            resultCount={results.length}
          />
        </div>

        {/* Results */}
        <div className="lg:col-span-3">
          {results.length === 0 ? (
            <EmptyState query={query} />
          ) : (
            <>
              <p className="font-body text-xs text-dark mb-5">
                {query
                  ? `${results.length} ${results.length === 1 ? "category" : "categories"} matching "${query}"`
                  : `All ${results.length} categories`}
                {hasActiveFilters && " with active filters"}
              </p>
              <div className="flex flex-col gap-3">
                {results.map((result) => (
                  <CategoryCard key={result.category.slug} result={result} />
                ))}
              </div>

              {/* RFQ nudge */}
              <div className="mt-10 rounded-lg border border-gold/30 bg-gold/5 p-6">
                <p className="font-body text-sm font-semibold text-navy mb-1">
                  Can&apos;t find what you need?
                </p>
                <p className="font-body text-xs text-dark leading-relaxed mb-4">
                  Avelion supplies 15 categories — if your requirement spans categories or requires a
                  non-standard specification, submit an RFQ and we will identify the right solution.
                </p>
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-2 bg-gold text-navy font-body font-semibold text-sm px-5 py-2.5 rounded hover:bg-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                >
                  Submit an RFQ →
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
