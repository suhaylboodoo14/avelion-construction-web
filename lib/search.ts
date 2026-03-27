/**
 * Client-side search and filtering for Avelion product categories.
 * All logic runs in the browser — no API calls.
 */

import { CATEGORIES, type Category } from "@/types/index";
import { CATEGORY_PAGE_DATA } from "@/lib/category-data";
import { CORRIDORS } from "@/lib/corridors-data";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SearchFilters {
  /** Category slugs to include (empty = all) */
  categories: string[];
  /** Corridor IDs to include (empty = all) */
  corridors: string[];
  /** Certification codes to require (empty = all) */
  certifications: string[];
  /** "anchor" | "premium" (empty = all) */
  productTypes: string[];
}

export const EMPTY_FILTERS: SearchFilters = {
  categories: [],
  corridors: [],
  certifications: [],
  productTypes: [],
};

export interface SearchResult {
  category: Category;
  /** Higher = better match */
  score: number;
  matchType: "name" | "tagline" | "product" | "description" | "cert";
}

// ─── Corridor → category slug map ─────────────────────────────────────────────

const CORRIDOR_CATEGORY_MAP: Record<string, Set<string>> = {};

for (const corridor of CORRIDORS) {
  CORRIDOR_CATEGORY_MAP[corridor.id] = new Set(
    corridor.priorityCategories.map((c) => c.slug)
  );
}

// ─── Tier → product type ──────────────────────────────────────────────────────

function matchesProductType(cat: Category, types: string[]): boolean {
  if (types.length === 0) return true;
  const tier = cat.tier;
  if (types.includes("anchor")) {
    if (tier === "anchor" || tier === "anchor+premium") return true;
  }
  if (types.includes("premium")) {
    if (
      tier === "premium" ||
      tier === "anchor+premium" ||
      tier === "growth" ||
      tier === "universal" ||
      tier === "fit-out"
    ) {
      return true;
    }
  }
  return false;
}

// ─── Scoring ──────────────────────────────────────────────────────────────────

function scoreCategory(cat: Category, q: string): SearchResult | null {
  if (!q.trim()) return { category: cat, score: 0, matchType: "name" };

  const query = q.toLowerCase().trim();
  const data = CATEGORY_PAGE_DATA[cat.slug];
  const name = cat.name.toLowerCase();
  const tagline = cat.tagline.toLowerCase();

  // Exact name match
  if (name === query) return { category: cat, score: 100, matchType: "name" };

  // Name starts with query
  if (name.startsWith(query)) return { category: cat, score: 90, matchType: "name" };

  // Name contains query
  if (name.includes(query)) return { category: cat, score: 80, matchType: "name" };

  // Tagline contains query
  if (tagline.includes(query)) return { category: cat, score: 60, matchType: "tagline" };

  // Product type names
  if (data) {
    for (const pt of data.productTypes) {
      if (pt.name.toLowerCase().includes(query)) {
        return { category: cat, score: 50, matchType: "product" };
      }
    }

    // Cert codes
    for (const cert of data.certifications) {
      if (cert.code.toLowerCase().includes(query) || cert.name.toLowerCase().includes(query)) {
        return { category: cat, score: 30, matchType: "cert" };
      }
    }

    // Category description
    if (data.intro.toLowerCase().includes(query)) {
      return { category: cat, score: 40, matchType: "description" };
    }
  }

  return null;
}

// ─── Main search function ─────────────────────────────────────────────────────

export function searchCategories(
  query: string,
  filters: SearchFilters = EMPTY_FILTERS
): SearchResult[] {
  let candidates = CATEGORIES;

  // Filter: explicit category selection
  if (filters.categories.length > 0) {
    candidates = candidates.filter((c) => filters.categories.includes(c.slug));
  }

  // Filter: corridor
  if (filters.corridors.length > 0) {
    candidates = candidates.filter((c) =>
      filters.corridors.some((corridorId) =>
        CORRIDOR_CATEGORY_MAP[corridorId]?.has(c.slug)
      )
    );
  }

  // Filter: certifications
  if (filters.certifications.length > 0) {
    candidates = candidates.filter((c) => {
      const data = CATEGORY_PAGE_DATA[c.slug];
      if (!data) return false;
      const certCodes = data.certifications.map((cert) => cert.code);
      return filters.certifications.some((code) => certCodes.includes(code));
    });
  }

  // Filter: product type
  if (filters.productTypes.length > 0) {
    candidates = candidates.filter((c) => matchesProductType(c, filters.productTypes));
  }

  // Score and rank
  const results: SearchResult[] = [];
  for (const cat of candidates) {
    const result = scoreCategory(cat, query);
    if (result) {
      if (query.trim() && result.score === 0) continue; // query given, no match
      results.push(result);
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

// ─── Suggested categories (for overlay zero state) ───────────────────────────

/** Top categories by tier — anchor first for infrastructure buyers, then premium */
export const SUGGESTED_CATEGORIES = CATEGORIES.filter((c) =>
  [
    "steel-structural",
    "cement-clinker",
    "tiles-surfaces",
    "stone-marble-exterior",
    "bathroom-sanitary",
    "electrical-systems",
    "solar-green-tech",
    "aluminium-facades",
  ].includes(c.slug)
);
