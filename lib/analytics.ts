/**
 * Typed GA4 event functions for Avelion Construction Supply.
 *
 * All events fire to GA4 via window.gtag (loaded via @next/third-parties
 * GoogleAnalytics component in app/layout.tsx).
 *
 * Usage: import the function and call it on user interaction or page load.
 * All functions guard against SSR (window not defined).
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}

// ─── Conversion events ────────────────────────────────────────────────────────

/** User clicks "Get a Quote" from any page. source = component name or page slug. */
export function trackRFQStart(source: string) {
  track("rfq_start", { source });
}

/** User advances to next RFQ step. */
export function trackRFQStep(step: 1 | 2 | 3) {
  track("rfq_step", { step_number: step });
}

/** Successful RFQ form submission. */
export function trackRFQSubmit(categories: string[], corridor: string) {
  track("rfq_submit", {
    categories: categories.join(","),
    corridor,
    category_count: categories.length,
  });
}

// ─── Engagement events ────────────────────────────────────────────────────────

/** Category page loaded. */
export function trackCategoryView(categorySlug: string) {
  track("category_view", { category_slug: categorySlug });
}

/** Product page loaded. */
export function trackProductView(productSlug: string, category: string) {
  track("product_view", { product_slug: productSlug, category });
}

/** Markets corridor tab clicked. */
export function trackCorridorView(corridor: string) {
  track("corridor_view", { corridor });
}

/** Search executed from the search overlay or /products/search. */
export function trackSearch(query: string, resultsCount: number) {
  track("search", { search_term: query, results_count: resultsCount });
}
