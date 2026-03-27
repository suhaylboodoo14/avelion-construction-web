import { sanityClient } from "./client";
import { CATEGORIES, type Category } from "@/types/index";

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
