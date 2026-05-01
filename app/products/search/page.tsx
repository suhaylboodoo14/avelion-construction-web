import { Suspense } from "react";
import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SearchClient from "./SearchClient";
import type { SearchFilters } from "@/lib/search";

export const metadata: Metadata = generatePageMetadata(
  "Search Products & Categories",
  "Search across all 15 Avelion product categories — steel, aluminium, cement, glass, tiles, stone, bathroom, plumbing, electrical, lighting and more.",
  "/products/search"
);

interface Props {
  searchParams: {
    q?: string;
    corridors?: string;
    certs?: string;
    types?: string;
    categories?: string;
  };
}

export default function SearchPage({ searchParams }: Props) {
  const initialQuery = searchParams.q ?? "";

  // Parse URL params into initial filter state
  const initialFilters: Partial<SearchFilters> = {
    corridors: searchParams.corridors ? searchParams.corridors.split(",").filter(Boolean) : [],
    certifications: searchParams.certs ? searchParams.certs.split(",").filter(Boolean) : [],
    productTypes: searchParams.types ? searchParams.types.split(",").filter(Boolean) : [],
    categories: searchParams.categories ? searchParams.categories.split(",").filter(Boolean) : [],
  };

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-graphite py-16 lg:py-20"
        aria-labelledby="search-hero-heading"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #D4A855 0px, #D4A855 1px, transparent 1px, transparent 72px)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-[3px] bg-copper" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Products", href: "/products" },
              { label: "Search" },
            ]}
            variant="light"
          />
          <h1
            id="search-hero-heading"
            className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight"
          >
            {initialQuery
              ? <>Search: <span className="text-copper">&ldquo;{initialQuery}&rdquo;</span></>
              : "Browse & Filter Categories"}
          </h1>
          <p className="font-body text-base text-white/60 mt-3 max-w-xl">
            15 categories · filter by corridor, certification, and product type
          </p>
        </div>
      </section>

      {/* ── Search + Filter + Results ─────────────────────────────────────── */}
      <section className="bg-ivory min-h-screen">
        <Suspense fallback={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <p className="font-body text-sm text-steel">Loading…</p>
          </div>
        }>
          <SearchClient
            initialQuery={initialQuery}
            initialFilters={initialFilters}
          />
        </Suspense>
      </section>
    </>
  );
}
