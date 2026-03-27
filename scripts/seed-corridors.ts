/**
 * Seed script — 5 market corridors into Sanity CMS
 *
 * Usage:
 *   npx tsx scripts/seed-corridors.ts
 *
 * Requires SANITY_PROJECT_ID, SANITY_DATASET, and SANITY_API_TOKEN
 * to be set in .env.local.
 *
 * Safe to re-run — uses createOrReplace.
 */

import { createClient } from "@sanity/client";
import * as dotenv from "dotenv";
import * as path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const projectId = process.env.SANITY_PROJECT_ID;
const dataset   = process.env.SANITY_DATASET ?? "production";
const token     = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error(
    "\n❌  SANITY_PROJECT_ID and SANITY_API_TOKEN must be set in .env.local\n"
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  useCdn: false,
  token,
});

// ─── Corridor data ────────────────────────────────────────────────────────────

const CORRIDORS = [
  {
    id: "corridor-east-africa",
    slug: "east-africa",
    name: "East Africa",
    countries: ["Kenya", "Tanzania", "Ethiopia", "Mozambique", "Angola", "Rwanda", "Uganda", "Zambia"],
    priorityCategories: [
      "steel-structural",
      "cement-clinker",
      "tiles-surfaces",
      "plumbing-systems",
      "electrical-systems",
      "waterproofing-insulation",
      "construction-chemicals",
    ],
    certifications: ["KEBS", "CE", "IEC"],
    preferredPort: "Mombasa",
    transitDays: "24–28",
    treatyFrameworks: ["COMESA FTA", "SADC FTA", "AfCFTA"],
  },
  {
    id: "corridor-gcc",
    slug: "gcc",
    name: "GCC",
    countries: ["Saudi Arabia", "UAE", "Qatar", "Oman", "Kuwait", "Bahrain"],
    priorityCategories: [
      "aluminium-facades",
      "architectural-glass",
      "tiles-surfaces",
      "stone-marble-exterior",
      "bathroom-sanitary",
      "lighting-systems",
      "doors-hardware-joinery",
      "solar-green-tech",
    ],
    certifications: ["SASO", "ESMA", "GSO", "CE"],
    preferredPort: "Jebel Ali",
    transitDays: "18–22",
    treatyFrameworks: ["Mauritius-UAE CEPA"],
  },
  {
    id: "corridor-indian-ocean",
    slug: "indian-ocean",
    name: "Indian Ocean",
    countries: ["Mauritius", "Seychelles", "Maldives", "Sri Lanka"],
    priorityCategories: [
      "stone-marble-exterior",
      "tiles-surfaces",
      "bathroom-sanitary",
      "lighting-systems",
      "aluminium-facades",
      "wood-timber-panels",
      "doors-hardware-joinery",
    ],
    certifications: ["CE", "IEC"],
    preferredPort: "Port Louis",
    transitDays: "18–22",
    treatyFrameworks: ["Mauritius Freeport"],
  },
  {
    id: "corridor-south-asia",
    slug: "south-asia",
    name: "South Asia",
    countries: ["Pakistan", "India", "Bangladesh", "Nepal"],
    priorityCategories: [
      "steel-structural",
      "cement-clinker",
      "architectural-glass",
      "electrical-systems",
      "solar-green-tech",
      "plumbing-systems",
    ],
    certifications: ["IEC", "CE", "ASTM"],
    preferredPort: "Nhava Sheva",
    transitDays: "14–18",
    treatyFrameworks: ["India-Mauritius CEPA"],
  },
  {
    id: "corridor-europe",
    slug: "europe",
    name: "Europe",
    countries: ["UK", "France", "Germany", "Netherlands", "Spain", "Italy", "Portugal", "Belgium"],
    priorityCategories: [
      "tiles-surfaces",
      "stone-marble-exterior",
      "architectural-glass",
      "solar-green-tech",
      "wood-timber-panels",
    ],
    certifications: ["CE", "EN", "ASTM"],
    preferredPort: "Rotterdam",
    transitDays: "28–35",
    treatyFrameworks: ["EU GSP"],
  },
];

async function seedCorridors() {
  console.log(`\n🌍  Seeding ${CORRIDORS.length} market corridors to Sanity...\n`);

  let successCount = 0;
  let errorCount   = 0;

  for (const corridor of CORRIDORS) {
    try {
      await client.createOrReplace({
        _id:   corridor.id,
        _type: "marketCorridor",
        slug: { _type: "slug", current: corridor.slug },
        name:               corridor.name,
        countries:          corridor.countries,
        priorityCategories: corridor.priorityCategories,
        certifications:     corridor.certifications,
        preferredPort:      corridor.preferredPort,
        transitDays:        corridor.transitDays,
        treatyFrameworks:   corridor.treatyFrameworks,
      });
      console.log(`   ✓  ${corridor.name}`);
      successCount++;
    } catch (err) {
      console.error(`   ✗  ${corridor.name}: ${err}`);
      errorCount++;
    }
  }

  console.log(`\n${"─".repeat(50)}`);
  console.log(`   ✓  Seeded: ${successCount} corridors`);
  if (errorCount > 0) console.log(`   ✗  Errors: ${errorCount}`);
  console.log(`\n   Next: open Sanity Studio → marketCorridor to verify.\n`);
}

seedCorridors().catch((err) => {
  console.error("\n❌  Seed failed:", err);
  process.exit(1);
});
