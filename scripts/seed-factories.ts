/**
 * Seed script — all 46 factory partners into Sanity CMS
 *
 * Usage:
 *   npx tsx scripts/seed-factories.ts
 *
 * Requires SANITY_PROJECT_ID, SANITY_DATASET, and SANITY_API_TOKEN
 * to be set in .env.local (or as environment variables).
 *
 * Safe to re-run — uses createOrReplace so existing documents are updated.
 *
 * RULE: Factory partner names, cities, and ratings are NEVER hardcoded in JSX.
 *       This file is the ONLY permitted place to define partner data.
 */

import { createClient } from "@sanity/client";
import * as dotenv from "dotenv";
import * as path from "path";

// Load .env.local
dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const projectId = process.env.SANITY_PROJECT_ID;
const dataset   = process.env.SANITY_DATASET ?? "production";
const token     = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error(
    "\n❌  SANITY_PROJECT_ID and SANITY_API_TOKEN must be set in .env.local\n" +
    "    Get these from: https://www.sanity.io/manage\n"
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

// ─── Factory partner data ──────────────────────────────────────────────────────
// Source of truth for all 46 partners. Mirrors CLAUDE.md Section 6.
// Fields: code, name, city, province, categoryId, rating (1–5),
//         certifications[], keyProducts[], exportMarkets[], priority

interface SeedFactory {
  code: string;
  name: string;
  city: string;
  province: string;
  categoryId: string;
  rating: number;
  certifications: string[];
  keyProducts: string[];
  exportMarkets: string[];
  priority: number;
}

const FACTORY_PARTNERS: SeedFactory[] = [
  // ── Cat. 01 — Steel & Structural ───────────────────────────────────────────
  {
    code: "F01", name: "China Baowu Steel Group", city: "Shanghai", province: "Shanghai",
    categoryId: "01", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO", "KEBS"],
    keyProducts: ["Rebar HRB400/500", "Hot-rolled coil", "Structural sections", "Heavy plates"],
    exportMarkets: ["East Africa", "GCC", "South Asia", "Europe"],
    priority: 1,
  },
  {
    code: "F02", name: "HBIS Group (Hesteel)", city: "Shijiazhuang", province: "Hebei",
    categoryId: "01", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO", "KEBS"],
    keyProducts: ["Rebar", "Wire rod", "HR coil", "Galvanised sheet"],
    exportMarkets: ["East Africa", "GCC", "South Asia"],
    priority: 2,
  },
  {
    code: "F03", name: "Jiangsu Shagang Group", city: "Zhangjiagang", province: "Jiangsu",
    categoryId: "01", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO"],
    keyProducts: ["Rebar HRB400/500", "Wire rod", "HR coil", "Angle sections"],
    exportMarkets: ["East Africa", "GCC", "South Asia", "Indian Ocean"],
    priority: 3,
  },
  {
    code: "F04", name: "Ansteel Group", city: "Anshan", province: "Liaoning",
    categoryId: "01", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO"],
    keyProducts: ["Heavy plates", "H-beams", "Universal columns", "Rebar"],
    exportMarkets: ["GCC", "South Asia", "East Africa"],
    priority: 4,
  },
  {
    code: "F05", name: "Tianjin Xinyue Steel", city: "Tianjin", province: "Tianjin",
    categoryId: "01", rating: 4,
    certifications: ["ISO 9001", "API 5L", "SASO"],
    keyProducts: ["Spiral welded pipe", "ERW pipe", "Hollow sections", "Seamless pipe"],
    exportMarkets: ["GCC", "East Africa", "South Asia"],
    priority: 5,
  },

  // ── Cat. 02 — Aluminium & Facades ─────────────────────────────────────────
  {
    code: "F06", name: "CHALCO", city: "Beijing", province: "Beijing",
    categoryId: "02", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO", "ESMA"],
    keyProducts: ["Aluminium billet", "Extrusion profiles", "Sheet and coil", "Foil"],
    exportMarkets: ["GCC", "East Africa", "Europe", "South Asia"],
    priority: 1,
  },
  {
    code: "F07", name: "China Hongqiao Group", city: "Zouping", province: "Shandong",
    categoryId: "02", rating: 4,
    certifications: ["ISO 9001", "CE"],
    keyProducts: ["Aluminium ingot", "Extrusion billet", "Rolled coil"],
    exportMarkets: ["GCC", "East Africa", "South Asia"],
    priority: 2,
  },
  {
    code: "F08", name: "Guangdong Xingfa Aluminium", city: "Foshan", province: "Guangdong",
    categoryId: "02", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO", "ESMA", "AAMA 2605"],
    keyProducts: ["Curtain wall extrusions", "Door & window profiles", "Industrial sections", "Solar frames"],
    exportMarkets: ["GCC", "Indian Ocean", "East Africa", "Europe"],
    priority: 3,
  },
  {
    code: "F09", name: "Shandong Nanshan Aluminium", city: "Longkou", province: "Shandong",
    categoryId: "02", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO"],
    keyProducts: ["Architectural sheet", "Extrusion profiles", "Aerospace grade sheet"],
    exportMarkets: ["GCC", "Europe", "East Africa"],
    priority: 4,
  },
  {
    code: "F10", name: "JMA Aluminium", city: "Foshan", province: "Guangdong",
    categoryId: "02", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO", "ESMA", "AAMA 2605"],
    keyProducts: ["Architectural extrusions", "Curtain wall systems", "Solar frames", "Thermally broken profiles"],
    exportMarkets: ["GCC", "Indian Ocean", "East Africa", "Europe"],
    priority: 5,
  },

  // ── Cat. 03 — Cement & Clinker ────────────────────────────────────────────
  {
    code: "F11", name: "CNBM", city: "Beijing", province: "Beijing",
    categoryId: "03", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO", "KEBS"],
    keyProducts: ["OPC 42.5R", "Blended cement", "Clinker", "Dry mortar"],
    exportMarkets: ["East Africa", "GCC", "South Asia", "Indian Ocean"],
    priority: 1,
  },
  {
    code: "F12", name: "Anhui Conch Cement", city: "Wuhu", province: "Anhui",
    categoryId: "03", rating: 5,
    certifications: ["ISO 9001", "CE", "SASO", "KEBS"],
    keyProducts: ["OPC 52.5R", "Blended cement", "Clinker", "White cement"],
    exportMarkets: ["East Africa", "GCC", "South Asia", "Indian Ocean"],
    priority: 2,
  },
  {
    code: "F13", name: "Huaxin Cement", city: "Wuhan", province: "Hubei",
    categoryId: "03", rating: 5,
    certifications: ["ISO 9001", "CE", "KEBS"],
    keyProducts: ["OPC cement", "Slag cement", "Clinker"],
    exportMarkets: ["East Africa", "South Asia"],
    priority: 3,
  },

  // ── Cat. 04 — Architectural Glass ────────────────────────────────────────
  {
    code: "F14", name: "Xinyi Glass Holdings", city: "Guangdong", province: "Guangdong",
    categoryId: "04", rating: 5,
    certifications: ["ISO 9001", "CE EN 572", "SASO", "ESMA"],
    keyProducts: ["Float glass", "Tempered glass", "Laminated glass", "IGU assemblies"],
    exportMarkets: ["GCC", "East Africa", "South Asia", "Europe"],
    priority: 1,
  },
  {
    code: "F15", name: "CSG Holding Co.", city: "Shenzhen", province: "Guangdong",
    categoryId: "04", rating: 4,
    certifications: ["ISO 9001", "CE EN 572", "SASO"],
    keyProducts: ["Float glass", "LOW-E coated glass", "Solar glass", "Tempered glass"],
    exportMarkets: ["GCC", "East Africa", "South Asia"],
    priority: 2,
  },
  {
    code: "F16", name: "Luoyang Glass Company", city: "Luoyang", province: "Henan",
    categoryId: "04", rating: 4,
    certifications: ["ISO 9001", "CE EN 572"],
    keyProducts: ["Ultra-clear float glass", "LOW-E coated glass", "Borosilicate glass"],
    exportMarkets: ["GCC", "Europe", "South Asia"],
    priority: 3,
  },

  // ── Cat. 05 — Tiles & Surfaces ────────────────────────────────────────────
  {
    code: "F17", name: "Marco Polo (Wonderful Ceramics)", city: "Dongguan", province: "Guangdong",
    categoryId: "05", rating: 5,
    certifications: ["ISO 9001", "CE EN 14411", "SASO", "ESMA"],
    keyProducts: ["Large-format porcelain slabs", "Polished tiles", "Marble-look porcelain"],
    exportMarkets: ["GCC", "Indian Ocean", "Europe", "East Africa"],
    priority: 1,
  },
  {
    code: "F18", name: "Dongpeng Holdings", city: "Foshan", province: "Guangdong",
    categoryId: "05", rating: 5,
    certifications: ["ISO 9001", "CE EN 14411", "SASO", "KEBS"],
    keyProducts: ["Porcelain tiles", "Ceramic wall tiles", "Full-body tiles", "Outdoor tiles"],
    exportMarkets: ["GCC", "East Africa", "Indian Ocean", "South Asia"],
    priority: 2,
  },
  {
    code: "F19", name: "NewPearl Ceramics Group", city: "Foshan", province: "Guangdong",
    categoryId: "05", rating: 5,
    certifications: ["ISO 9001", "CE EN 14411", "SASO", "KEBS"],
    keyProducts: ["Full-body porcelain", "Terrazzo tiles", "Outdoor paving", "Mosaic"],
    exportMarkets: ["GCC", "East Africa", "Indian Ocean", "Europe"],
    priority: 3,
  },
  {
    code: "F20", name: "Monalisa Group", city: "Foshan", province: "Guangdong",
    categoryId: "05", rating: 4,
    certifications: ["ISO 9001", "CE EN 14411", "SASO"],
    keyProducts: ["Inkjet ceramic tiles", "Mosaic", "Large-format porcelain", "Wall tiles"],
    exportMarkets: ["GCC", "Indian Ocean", "South Asia"],
    priority: 4,
  },
  {
    code: "F21", name: "Eagle Brand", city: "Foshan", province: "Guangdong",
    categoryId: "05", rating: 3,
    certifications: ["ISO 9001", "CE EN 14411"],
    keyProducts: ["Ceramic floor tiles", "Glazed wall tiles", "Rustic tiles"],
    exportMarkets: ["East Africa", "South Asia"],
    priority: 5,
  },

  // ── Cat. 06 — Stone, Marble & Exterior ───────────────────────────────────
  {
    code: "F43", name: "Stone & Marble Factory Network", city: "Fujian", province: "Fujian",
    categoryId: "06", rating: 5,
    certifications: ["CE EN 1341", "ASTM C503", "SASO", "KEBS"],
    keyProducts: ["Calacatta marble slabs", "Granite slabs", "Travertine", "Quartzite", "Stone cladding panels"],
    exportMarkets: ["GCC", "Indian Ocean", "Europe", "East Africa"],
    priority: 1,
  },

  // ── Cat. 07 — Bathroom & Sanitary ─────────────────────────────────────────
  {
    code: "F22", name: "SSWW (Royalking)", city: "Foshan", province: "Guangdong",
    categoryId: "07", rating: 5,
    certifications: ["ISO 9001", "CE EN 997", "SASO 521", "ESMA", "GSO"],
    keyProducts: ["Sanitaryware suites", "Shower enclosures", "Bathtubs", "Vanity units"],
    exportMarkets: ["GCC", "Indian Ocean", "East Africa", "Europe"],
    priority: 1,
  },
  {
    code: "F23", name: "JOMOO Kitchen & Bath", city: "Nan'an", province: "Fujian",
    categoryId: "07", rating: 5,
    certifications: ["ISO 9001", "CE EN 997", "SASO 521", "ESMA"],
    keyProducts: ["Bathroom suites", "Tapware", "Shower systems", "Freestanding baths"],
    exportMarkets: ["GCC", "Indian Ocean", "East Africa"],
    priority: 2,
  },
  {
    code: "F24", name: "Arrow Home Group", city: "Foshan", province: "Guangdong",
    categoryId: "07", rating: 4,
    certifications: ["ISO 9001", "CE EN 997", "SASO 521"],
    keyProducts: ["Sanitaryware", "Ceramic basins", "WC suites", "Vanity cabinets"],
    exportMarkets: ["GCC", "East Africa", "South Asia"],
    priority: 3,
  },

  // ── Cat. 08 — Plumbing Systems ────────────────────────────────────────────
  {
    code: "F25", name: "Zhejiang Weixing", city: "Zhejiang", province: "Zhejiang",
    categoryId: "08", rating: 5,
    certifications: ["ISO 9001", "ISO 15874", "KEBS", "SASO"],
    keyProducts: ["PPR pipe & fittings", "HDPE pipe", "PE-RT pipe"],
    exportMarkets: ["East Africa", "GCC", "South Asia"],
    priority: 1,
  },
  {
    code: "F26", name: "Lesso Group", city: "Foshan", province: "Guangdong",
    categoryId: "08", rating: 5,
    certifications: ["ISO 9001", "ISO 15874", "UL/FM", "KEBS", "SASO"],
    keyProducts: ["PVC-U pipe", "PPR pipe", "CPVC fire-rated sprinkler pipe", "Electrical conduit"],
    exportMarkets: ["East Africa", "GCC", "South Asia", "Indian Ocean"],
    priority: 2,
  },
  {
    code: "F27", name: "Rifeng Enterprise Group", city: "Foshan", province: "Guangdong",
    categoryId: "08", rating: 4,
    certifications: ["ISO 9001", "ISO 15874", "SASO"],
    keyProducts: ["PE-RT pipe", "PPR fittings", "Floor heating systems"],
    exportMarkets: ["GCC", "East Africa"],
    priority: 3,
  },
  {
    code: "F28", name: "Zhejiang Hualong Pipe", city: "Lishui", province: "Zhejiang",
    categoryId: "08", rating: 5,
    certifications: ["ISO 9001", "ISO 15874", "ISO 4422", "KEBS"],
    keyProducts: ["PPR pressure pipe", "uPVC pipe", "HDPE pressure pipe"],
    exportMarkets: ["East Africa", "South Asia", "Indian Ocean"],
    priority: 4,
  },
  {
    code: "F29", name: "Goody Valve Co.", city: "Wenzhou", province: "Zhejiang",
    categoryId: "08", rating: 5,
    certifications: ["ISO 9001", "ISO 5211", "SASO", "ESMA"],
    keyProducts: ["Butterfly valves", "Ball valves", "Gate valves", "Check valves"],
    exportMarkets: ["GCC", "East Africa", "South Asia", "Indian Ocean"],
    priority: 5,
  },

  // ── Cat. 09 — Electrical Systems ─────────────────────────────────────────
  {
    code: "F30", name: "Chint Group", city: "Wenzhou", province: "Zhejiang",
    categoryId: "09", rating: 5,
    certifications: ["IEC 60898", "IEC 60947", "CE", "SASO", "ESMA", "KEBS"],
    keyProducts: ["MCBs", "Switchgear", "Distribution panels", "EV chargers", "Wiring accessories"],
    exportMarkets: ["East Africa", "GCC", "South Asia", "Europe"],
    priority: 1,
  },
  {
    code: "F31", name: "Delixi Electric", city: "Wenzhou", province: "Zhejiang",
    categoryId: "09", rating: 5,
    certifications: ["IEC 60898", "IEC 60947", "CE", "SASO", "KEBS"],
    keyProducts: ["MCBs", "Power cables", "Control panels", "Wiring accessories"],
    exportMarkets: ["East Africa", "GCC", "South Asia"],
    priority: 2,
  },
  {
    code: "F32", name: "Tongou Electrical", city: "Wenzhou", province: "Zhejiang",
    categoryId: "09", rating: 4,
    certifications: ["IEC 60502", "CE", "SASO"],
    keyProducts: ["PVC cable", "Flexible cable", "Armoured cable", "Control cable"],
    exportMarkets: ["GCC", "East Africa"],
    priority: 3,
  },
  {
    code: "F33", name: "Jiangsu Hengtong Group", city: "Suzhou", province: "Jiangsu",
    categoryId: "09", rating: 5,
    certifications: ["IEC 60502", "IEC 60840", "CE", "SASO", "KEBS"],
    keyProducts: ["LV power cable", "MV power cable", "Optical fibre cable", "Special cables"],
    exportMarkets: ["East Africa", "GCC", "South Asia", "Europe"],
    priority: 4,
  },

  // ── Cat. 10 — Lighting Systems ────────────────────────────────────────────
  {
    code: "F34", name: "Zhejiang Yankon Group", city: "Zhejiang", province: "Zhejiang",
    categoryId: "10", rating: 5,
    certifications: ["IEC 60598", "CE", "SASO", "ESMA"],
    keyProducts: ["LED downlights", "Linear lighting", "Emergency lighting", "Outdoor luminaires"],
    exportMarkets: ["GCC", "East Africa", "Indian Ocean", "Europe"],
    priority: 1,
  },
  {
    code: "F35", name: "NVC Lighting", city: "Huizhou", province: "Guangdong",
    categoryId: "10", rating: 5,
    certifications: ["IEC 60598", "CE", "SASO", "ESMA"],
    keyProducts: ["Commercial LED", "Track lighting", "Architectural lighting", "Smart controls"],
    exportMarkets: ["GCC", "Indian Ocean", "East Africa"],
    priority: 2,
  },
  {
    code: "F36", name: "Zhejiang Klite Lighting", city: "Jiujiang", province: "Jiangxi",
    categoryId: "10", rating: 4,
    certifications: ["IEC 60598", "CE", "SASO"],
    keyProducts: ["LED panel lights", "Outdoor luminaires", "LED strip", "Industrial LED"],
    exportMarkets: ["GCC", "East Africa", "South Asia"],
    priority: 3,
  },

  // ── Cat. 11 — Waterproofing & Insulation ─────────────────────────────────
  {
    code: "F37", name: "Oriental Yuhong", city: "Beijing", province: "Beijing",
    categoryId: "11", rating: 5,
    certifications: ["CE EN 13967", "CE EN 13707", "SASO", "KEBS"],
    keyProducts: ["HDPE waterproofing membranes", "Bituminous membranes", "Polyurethane coatings", "TPO membranes"],
    exportMarkets: ["East Africa", "GCC", "South Asia"],
    priority: 1,
  },
  {
    code: "F38", name: "BNBM", city: "Beijing", province: "Beijing",
    categoryId: "11", rating: 5,
    certifications: ["CE EN 13707", "CE EN 13163", "SASO", "KEBS"],
    keyProducts: ["SBS/APP modified bituminous membranes", "EPS insulation boards", "PIR insulation panels"],
    exportMarkets: ["East Africa", "GCC", "Indian Ocean"],
    priority: 2,
  },

  // ── Cat. 12 — Construction Chemicals ─────────────────────────────────────
  {
    code: "F39", name: "Sika China", city: "Shanghai", province: "Shanghai",
    categoryId: "12", rating: 5,
    certifications: ["CE EN 934-2", "CE EN 12004", "SASO", "KEBS"],
    keyProducts: ["Concrete admixtures", "Tile adhesives", "Epoxy grouts", "Joint sealants"],
    exportMarkets: ["East Africa", "GCC", "Indian Ocean", "South Asia"],
    priority: 1,
  },
  {
    code: "F40", name: "BASF Construction Chemicals", city: "Shanghai", province: "Shanghai",
    categoryId: "12", rating: 5,
    certifications: ["CE EN 934-2", "CE EN 1504", "SASO"],
    keyProducts: ["Concrete admixtures", "Concrete repair systems", "Protective coatings", "Waterproofing systems"],
    exportMarkets: ["GCC", "East Africa", "Europe"],
    priority: 2,
  },
  {
    code: "F41", name: "Mapei China", city: "Guangzhou", province: "Guangdong",
    categoryId: "12", rating: 5,
    certifications: ["CE EN 12004", "CE EN 13888", "SASO", "KEBS"],
    keyProducts: ["Tile adhesives C2TES1", "Epoxy grouts", "Waterproofing systems", "Cementitious grouts"],
    exportMarkets: ["GCC", "East Africa", "Indian Ocean", "Europe"],
    priority: 3,
  },
  {
    code: "F42", name: "Sobute New Materials", city: "Nanjing", province: "Jiangsu",
    categoryId: "12", rating: 4,
    certifications: ["CE EN 934-2", "ASTM C494"],
    keyProducts: ["PCE superplasticisers", "Retarders", "Accelerators", "Shrinkage-reducing admixtures"],
    exportMarkets: ["East Africa", "South Asia"],
    priority: 4,
  },

  // ── Cat. 13 — Solar & Green Tech ─────────────────────────────────────────
  {
    code: "F44", name: "Solar Factory Network", city: "Jiangsu", province: "Jiangsu",
    categoryId: "13", rating: 5,
    certifications: ["IEC 61215", "IEC 61730", "IEC 62109", "CE", "SASO"],
    keyProducts: ["Mono PERC solar panels", "Bifacial TOPCon panels", "String inverters", "Aluminium mounting systems", "LiFePO4 battery storage"],
    exportMarkets: ["East Africa", "GCC", "South Asia", "Indian Ocean"],
    priority: 1,
  },

  // ── Cat. 14 — Doors, Hardware & Joinery ──────────────────────────────────
  {
    code: "F45", name: "Door & Hardware Network", city: "Guangdong", province: "Guangdong",
    categoryId: "14", rating: 5,
    certifications: ["UL/FM", "BS 476", "CE EN 16005", "SASO"],
    keyProducts: ["UL/FM fire-rated steel doors", "Timber internal doors", "Architectural hardware sets", "Aluminium frames", "Automatic entrance systems"],
    exportMarkets: ["GCC", "East Africa", "Indian Ocean"],
    priority: 1,
  },

  // ── Cat. 15 — Wood, Timber & Panels ─────────────────────────────────────
  {
    code: "F46", name: "Wood & Panel Network", city: "Guangdong", province: "Guangdong",
    categoryId: "15", rating: 5,
    certifications: ["CE EN 622", "CE EN 636", "CE EN 438", "FSC"],
    keyProducts: ["MDF E0/E1", "Structural plywood", "HPL decorative panels", "Solid timber", "Acoustic panels"],
    exportMarkets: ["Indian Ocean", "GCC", "Europe", "East Africa"],
    priority: 1,
  },
];

// ─── Seed function ────────────────────────────────────────────────────────────

async function seedFactories() {
  console.log(`\n🏭  Seeding ${FACTORY_PARTNERS.length} factory partners to Sanity...\n`);
  console.log(`   Project: ${projectId}`);
  console.log(`   Dataset: ${dataset}\n`);

  let successCount = 0;
  let errorCount   = 0;

  for (const factory of FACTORY_PARTNERS) {
    const docId = `factory-${factory.code.toLowerCase()}`;

    try {
      await client.createOrReplace({
        _id:   docId,
        _type: "factoryPartner",
        code:         factory.code,
        name:         factory.name,
        city:         factory.city,
        province:     factory.province,
        categoryId:   factory.categoryId,
        rating:       factory.rating,
        certifications: factory.certifications,
        keyProducts:    factory.keyProducts,
        exportMarkets:  factory.exportMarkets,
        priority:       factory.priority,
      });

      console.log(`   ✓  ${factory.code} — ${factory.name} (Cat. ${factory.categoryId})`);
      successCount++;
    } catch (err) {
      console.error(`   ✗  ${factory.code} — ${factory.name}: ${err}`);
      errorCount++;
    }
  }

  console.log(`\n${"─".repeat(60)}`);
  console.log(`   ✓  Seeded:  ${successCount} factory partners`);
  if (errorCount > 0) {
    console.log(`   ✗  Errors:  ${errorCount} partners failed`);
  }
  console.log(
    `\n   Next: open Sanity Studio → factoryPartner to verify all 46 documents.\n`
  );
}

seedFactories().catch((err) => {
  console.error("\n❌  Seed failed:", err);
  process.exit(1);
});
