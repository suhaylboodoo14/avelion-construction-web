import type { Metadata } from "next";

// ─── Image sizing constants ───────────────────────────────────────────────────

/**
 * Consistent `sizes` attribute values for next/image across layout contexts.
 * Usage: <Image sizes={IMAGE_SIZES.card} ... />
 */
export const IMAGE_SIZES = {
  /** Full-bleed hero images */
  hero: "100vw",
  /** 5-col category cards — mobile 2-col, tablet 3-col, desktop 5-col */
  card: "(max-width: 639px) calc(50vw - 24px), (max-width: 1023px) calc(33vw - 24px), calc(20vw - 24px)",
  /** 3-col grid cards */
  grid3: "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw",
  /** 2-col grid cards */
  grid2: "(max-width: 767px) 100vw, 50vw",
  /** Small thumbnails and avatar-sized images */
  thumb: "80px",
} as const;

// ─── Blur placeholder ─────────────────────────────────────────────────────────

/**
 * Base64 SVG blur placeholder for next/image.
 * Navy-tinted — consistent with brand; prevents layout shift during load.
 */
export const BLUR_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMEExNjI4Ii8+PC9zdmc+";

// ─── Metadata factory ─────────────────────────────────────────────────────────

/**
 * Generates consistent Metadata for each page.
 * Enforces title template, 155-char description cap, canonical URL, and OG tags.
 *
 * @param title       - Page title (without site suffix — layout.tsx adds it)
 * @param description - Page description (truncated to 155 chars)
 * @param path        - Absolute path from root e.g. "/products"
 * @param options     - noIndex: exclude from search engines; ogImage: custom OG image path
 */
export function generatePageMetadata(
  title: string,
  description: string,
  path: string,
  options?: { noIndex?: boolean; ogImage?: string }
): Metadata {
  const canonical = `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.avelion.mu"}${path}`;
  const desc =
    description.length > 155 ? description.slice(0, 152) + "..." : description;
  const ogImage = options?.ogImage ?? "/og-default.jpg";

  return {
    title,
    description: desc,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Avelion Construction Supply`,
      description: desc,
      url: canonical,
      siteName: "Avelion Construction Supply",
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${title} | Avelion Construction Supply` }],
    },
    ...(options?.noIndex && { robots: { index: false, follow: false } }),
  };
}
