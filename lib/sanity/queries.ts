import { sanityClient } from "./client";
import { CATEGORIES, type Category, type FactoryPartner } from "@/types/index";

// ─── GROQ queries ─────────────────────────────────────────────────────────────

const CATEGORIES_QUERY = `
  *[_type == "category"] | order(id asc) {
    id,
    name,
    "slug": slug.current,
    tagline,
    tier,
    marginRange
  }
`;

// ─── Fetch functions with static fallback ─────────────────────────────────────

/**
 * Fetch all 15 categories.
 * Falls back to the static CATEGORIES constant if Sanity is not configured
 * or the query fails — so the page always renders.
 */
export async function fetchCategories(): Promise<Category[]> {
  if (!sanityClient) return CATEGORIES;

  try {
    const data = await sanityClient.fetch<Category[]>(CATEGORIES_QUERY, {}, {
      next: { revalidate: 3600 }, // ISR — revalidate every hour
    });
    return Array.isArray(data) && data.length > 0 ? data : CATEGORIES;
  } catch (err) {
    console.warn("[Sanity] fetchCategories failed, using static data:", err);
    return CATEGORIES;
  }
}

// ─── Factory partners by category ─────────────────────────────────────────────

const FACTORIES_BY_CATEGORY_QUERY = `
  *[_type == "factoryPartner" && categoryId == $categoryId] | order(rating desc) [0...3] {
    _id,
    code,
    name,
    city,
    province,
    categoryId,
    rating,
    certifications
  }
`;

/**
 * Fetch factory partners for a given category.
 * Returns empty array if Sanity is not configured — callers must handle the
 * empty case and render an appropriate fallback (no names hardcoded).
 *
 * RULE: Factory partner names, cities, and ratings are NEVER hardcoded in JSX.
 *       Always fetched from Sanity. This function is the only permitted source.
 */
export async function fetchCategoryFactories(categoryId: string): Promise<FactoryPartner[]> {
  if (!sanityClient) return [];

  try {
    const data = await sanityClient.fetch<FactoryPartner[]>(
      FACTORIES_BY_CATEGORY_QUERY,
      { categoryId },
      { next: { revalidate: 3600 } }
    );
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn(`[Sanity] fetchCategoryFactories(${categoryId}) failed:`, err);
    return [];
  }
}
