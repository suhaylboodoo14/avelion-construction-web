import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.avelion.mu";
const SITE_NAME = "Avelion Construction Supply";

/**
 * Generates consistent Next.js Metadata for every page.
 *
 * Enforces:
 * - Title template: "{title} | Avelion Construction Supply"
 * - Description capped at 155 characters
 * - Canonical URL from NEXT_PUBLIC_SITE_URL env var
 * - OpenGraph with image, siteName, type
 * - Twitter summary_large_image card
 *
 * @param title       Page title (layout.tsx appends " | Avelion Construction Supply")
 * @param description Page description — truncated to 155 chars
 * @param path        Absolute path e.g. "/products/tiles-surfaces"
 * @param type        OG type — "website" (default) or "product"
 * @param options     ogImage: custom image path; noIndex: exclude from search engines
 */
export function generatePageMetadata(
  title: string,
  description: string,
  path: string,
  type: "website" | "article" = "website",
  options?: { ogImage?: string; noIndex?: boolean }
): Metadata {
  const canonical = `${SITE_URL}${path}`;
  const desc =
    description.length > 155 ? description.slice(0, 152) + "..." : description;
  const ogImage = options?.ogImage ?? "/og-default.jpg";
  const fullTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description: desc,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: canonical,
      siteName: SITE_NAME,
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
    ...(options?.noIndex && { robots: { index: false, follow: false } }),
  };
}
