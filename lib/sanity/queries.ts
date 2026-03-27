import { sanityClient } from "./client";
import { CATEGORIES, type Category, type FactoryPartner, type Product } from "@/types/index";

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

// ─── All factory partners (factory network page) ──────────────────────────────

const ALL_FACTORIES_QUERY = `
  *[_type == "factoryPartner"] | order(categoryId asc, priority asc, rating desc) {
    _id,
    code,
    name,
    city,
    province,
    categoryId,
    rating,
    certifications,
    keyProducts,
    exportMarkets,
    priority
  }
`;

/**
 * Fetch all 46 factory partners for the factory network page.
 * Returns empty array if Sanity is not configured — callers render a graceful
 * fallback without hardcoding any partner names.
 */
export async function fetchAllFactories(): Promise<FactoryPartner[]> {
  if (!sanityClient) return [];

  try {
    const data = await sanityClient.fetch<FactoryPartner[]>(ALL_FACTORIES_QUERY, {}, {
      next: { revalidate: 3600 },
    });
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn("[Sanity] fetchAllFactories failed:", err);
    return [];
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

// ─── Products ─────────────────────────────────────────────────────────────────

const PRODUCTS_BY_CATEGORY_QUERY = `
  *[_type == "product" && categorySlug == $categorySlug] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    categorySlug,
    tagline,
    description,
    specifications,
    certifications,
    factoryPartnerCode,
    minimumOrderQuantity,
    leadTimeWeeks,
    incotermsAvailable
  }
`;

const PRODUCT_QUERY = `
  *[_type == "product" && categorySlug == $categorySlug && slug.current == $slug][0] {
    _id,
    name,
    "slug": slug.current,
    categorySlug,
    tagline,
    description,
    specifications,
    certifications,
    factoryPartnerCode,
    minimumOrderQuantity,
    leadTimeWeeks,
    incotermsAvailable
  }
`;

/**
 * Fetch all products for a given category slug.
 * Returns empty array if Sanity is not configured.
 */
export async function fetchProductsByCategory(categorySlug: string): Promise<Product[]> {
  if (!sanityClient) return [];

  try {
    const data = await sanityClient.fetch<Product[]>(
      PRODUCTS_BY_CATEGORY_QUERY,
      { categorySlug },
      { next: { revalidate: 3600 } }
    );
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn(`[Sanity] fetchProductsByCategory(${categorySlug}) failed:`, err);
    return [];
  }
}

/**
 * Fetch a single product by category slug + product slug.
 * Returns null if Sanity is not configured or product not found.
 */
export async function fetchProduct(categorySlug: string, slug: string): Promise<Product | null> {
  if (!sanityClient) return null;

  try {
    const data = await sanityClient.fetch<Product | null>(
      PRODUCT_QUERY,
      { categorySlug, slug },
      { next: { revalidate: 3600 } }
    );
    return data ?? null;
  } catch (err) {
    console.warn(`[Sanity] fetchProduct(${categorySlug}/${slug}) failed:`, err);
    return null;
  }
}
