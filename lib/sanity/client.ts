import { createClient } from "@sanity/client";

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET ?? "production";

/**
 * Sanity client. Returns null if SANITY_PROJECT_ID is not set —
 * callers must handle the null case and fall back to static data.
 */
export const sanityClient = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2024-01-01",
      useCdn: true,
      token: process.env.SANITY_API_TOKEN,
    })
  : null;

export const isSanityConfigured = !!projectId;
