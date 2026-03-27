// ─── Metadata factory (canonical location: lib/metadata.ts) ──────────────────
// Re-exported here for backward compatibility with existing imports.
export { generatePageMetadata } from "@/lib/metadata";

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

