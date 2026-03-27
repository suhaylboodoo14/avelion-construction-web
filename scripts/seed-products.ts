/**
 * Seed script — 20 products across key Avelion categories.
 *
 * Run: npm run seed:products
 * Requires: SANITY_PROJECT_ID and SANITY_API_TOKEN in .env.local
 */

import { createClient } from "@sanity/client";
import * as dotenv from "dotenv";
import * as path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID!,
  dataset: process.env.SANITY_DATASET ?? "production",
  token: process.env.SANITY_API_TOKEN!,
  apiVersion: "2024-01-01",
  useCdn: false,
});

// ─── Product definitions ───────────────────────────────────────────────────────

interface SeedProduct {
  _id: string;
  _type: "product";
  name: string;
  slug: { _type: "slug"; current: string };
  categorySlug: string;
  tagline: string;
  description: string;
  specifications: Record<string, string>;
  certifications: string[];
  factoryPartnerCode: string;
  minimumOrderQuantity: string;
  leadTimeWeeks: string;
  incotermsAvailable: string[];
}

const PRODUCTS: SeedProduct[] = [
  // ── Cat 01 — Steel & Structural (2 products) ──────────────────────────────
  {
    _id: "product-steel-deformed-rebar",
    _type: "product",
    name: "Deformed Rebar HRB400/500",
    slug: { _type: "slug", current: "deformed-rebar-hrb400-500" },
    categorySlug: "steel-structural",
    tagline: "High-yield reinforcement bar for concrete construction",
    description:
      "Avelion supplies deformed reinforcement bar in HRB400 and HRB500 grades from China's top integrated mills. Mill Test Certificates accompany every shipment. Pre-shipment inspection by SGS or Bureau Veritas on all orders above 100 MT. Available in cut lengths (6m, 9m, 12m) or coil.",
    specifications: {
      "Grade": "HRB400 / HRB500",
      "Diameter": "8 mm – 40 mm",
      "Length": "6 m / 9 m / 12 m or coil",
      "Standard": "GB/T 1499.2, BS 4449, ASTM A615",
      "Yield strength": "≥ 400 MPa (HRB400)",
      "Tensile strength": "≥ 540 MPa (HRB400)",
      "Certificate": "Mill Test Certificate (MTC) per heat",
      "Inspection": "SGS / Bureau Veritas pre-shipment",
    },
    certifications: ["KEBS", "SASO", "CE"],
    factoryPartnerCode: "F01",
    minimumOrderQuantity: "100 MT (one 40ft container)",
    leadTimeWeeks: "6–10",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },
  {
    _id: "product-steel-h-beams",
    _type: "product",
    name: "H-Beams & Wide Flange Sections",
    slug: { _type: "slug", current: "h-beams-wide-flange" },
    categorySlug: "steel-structural",
    tagline: "Structural wide-flange beams for framing and industrial builds",
    description:
      "Wide-flange H-beams and I-beams for structural framing, columns, and industrial applications. Standard HEA, HEB, IPE, and W-series profiles available from mill stock. Avelion issues one commercial invoice and coordinates pre-shipment inspection across all steel categories on multi-product orders.",
    specifications: {
      "Grade": "S235 / S275 / S355 / A36",
      "Profiles": "HEA · HEB · IPE · W-series",
      "Standard": "EN 10034 · ASTM A36 · GB/T 11263",
      "Web height": "100 mm – 900 mm",
      "Flange width": "100 mm – 400 mm",
      "Length": "6 m, 9 m, 12 m (custom on request)",
      "Certificate": "Mill Test Certificate per heat",
      "Coating": "Black mill scale (paint or galvanised on request)",
    },
    certifications: ["KEBS", "CE"],
    factoryPartnerCode: "F02",
    minimumOrderQuantity: "50 MT",
    leadTimeWeeks: "6–10",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },

  // ── Cat 02 — Aluminium & Facades (1 product) ─────────────────────────────
  {
    _id: "product-aluminium-curtain-wall",
    _type: "product",
    name: "Unitised Curtain Wall System",
    slug: { _type: "slug", current: "unitised-curtain-wall-system" },
    categorySlug: "aluminium-facades",
    tagline: "Factory-assembled aluminium curtain wall for commercial facades",
    description:
      "Factory-assembled unitised curtain wall panels with thermally broken aluminium frames. Each panel is glazed and sealed at the factory before shipping, ensuring consistent quality and rapid on-site installation. Available with single, double, or triple glazing configurations. Avelion coordinates full documentation including CE conformity declarations.",
    specifications: {
      "Frame alloy": "6063-T5 / 6061-T6",
      "Thermal break": "Polyamide 66 GF25, ≥ 24 mm",
      "Glazing": "Single / DGU (4+16A+4) / TGU",
      "Air permeability": "Class 4 (EN 12152)",
      "Water tightness": "Class E1050 (EN 12154)",
      "Wind resistance": "Class C5 (EN 12179)",
      "U-value (DGU)": "≤ 1.6 W/m²K",
      "Surface treatment": "Powder coat RAL or anodised",
    },
    certifications: ["CE", "SASO", "ESMA"],
    factoryPartnerCode: "F08",
    minimumOrderQuantity: "500 m² (one project lot)",
    leadTimeWeeks: "8–12",
    incotermsAvailable: ["FOB", "CFR", "CIF", "DDP"],
  },

  // ── Cat 03 — Cement & Clinker (1 product) ─────────────────────────────────
  {
    _id: "product-cement-opc-bulk",
    _type: "product",
    name: "Ordinary Portland Cement OPC 42.5N/R",
    slug: { _type: "slug", current: "opc-42-5-portland-cement" },
    categorySlug: "cement-clinker",
    tagline: "Bulk OPC for large-scale infrastructure and construction",
    description:
      "Grade 42.5N/R Ordinary Portland Cement from China's top producers. Supplied in 50 kg multi-wall paper bags or bulk (jumbo bags). All shipments include factory quality certificates and independent SGS or Bureau Veritas pre-shipment testing. Avelion manages KEBS and SASO pre-export certification where required.",
    specifications: {
      "Grade": "OPC 42.5N / 42.5R",
      "Standard": "EN 197-1 · ASTM C150 Type I · GB 175",
      "Fineness (Blaine)": "≥ 3,200 cm²/g",
      "Setting time (initial)": "≥ 45 minutes",
      "Compressive 28d": "≥ 42.5 MPa",
      "Packaging": "50 kg bag / 1,000 kg jumbo bag / bulk",
      "Moisture": "≤ 1.0%",
      "Shelf life": "90 days sealed",
    },
    certifications: ["KEBS", "SASO"],
    factoryPartnerCode: "F12",
    minimumOrderQuantity: "1 × 20ft FCL (approx. 420 bags / 21 MT)",
    leadTimeWeeks: "6–8",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },

  // ── Cat 04 — Architectural Glass (1 product) ──────────────────────────────
  {
    _id: "product-glass-tempered-safety",
    _type: "product",
    name: "Tempered Safety Glass",
    slug: { _type: "slug", current: "tempered-safety-glass" },
    categorySlug: "architectural-glass",
    tagline: "Heat-strengthened toughened glass for facades, doors, and partitions",
    description:
      "Heat-treated tempered safety glass manufactured to EN 12150. On breakage the glass fragments into small cuboid pieces rather than sharp shards, meeting safety glazing requirements for facades, balustrades, shower enclosures, and frameless doors. Available clear, low-iron (ultra-clear), tinted, and with low-E coatings.",
    specifications: {
      "Standard": "EN 12150-1 · ASTM C1048 · GB 15763.2",
      "Thickness range": "4 mm – 19 mm",
      "Max size": "3,300 × 12,000 mm",
      "Surface treatment": "Clear / Low-iron / Tinted / Low-E coated",
      "Edge work": "Flat polish / Bevelled / Arrised",
      "Fragmentation": "≥ 40 fragments per 50×50 mm",
      "Heat soak test": "Available (eliminates NiS risk)",
      "CE marking": "Included",
    },
    certifications: ["CE", "SASO", "ESMA"],
    factoryPartnerCode: "F14",
    minimumOrderQuantity: "1 × 20ft FCL (approx. 100–200 m² depending on thickness)",
    leadTimeWeeks: "5–8",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },

  // ── Cat 05 — Tiles & Surfaces (2 products) ────────────────────────────────
  {
    _id: "product-tiles-large-format-porcelain",
    _type: "product",
    name: "Large Format Porcelain Slab (1200×2400 mm)",
    slug: { _type: "slug", current: "large-format-porcelain-slab-1200x2400" },
    categorySlug: "tiles-surfaces",
    tagline: "Sintered stone porcelain slabs for floors, walls, and feature surfaces",
    description:
      "Ultra-large format full-body porcelain slabs in 1200×2400 mm and 900×1800 mm formats. Rectified, calibrated edges allow 1 mm grout joints. Stone, concrete, and wood-look finishes available. Highly resistant to staining, scratching, and UV fading — suitable for exterior cladding in addition to interior applications.",
    specifications: {
      "Format": "1200×2400 mm / 900×1800 mm",
      "Thickness": "6 mm / 9 mm / 12 mm / 20 mm",
      "Water absorption": "≤ 0.05% (ISO 10545-3)",
      "Breaking strength": "≥ 1,300 N",
      "Surface hardness": "≥ 6 (Mohs)",
      "Slip resistance": "R10 (DIN 51130)",
      "Finish": "Matt / Polished / Lappato / Structured",
      "Standard": "ISO 13006 Class BIa",
    },
    certifications: ["CE", "SASO"],
    factoryPartnerCode: "F17",
    minimumOrderQuantity: "300 m² (one pallet lot)",
    leadTimeWeeks: "6–10",
    incotermsAvailable: ["FOB", "CFR", "CIF", "DDP"],
  },
  {
    _id: "product-tiles-ceramic-floor",
    _type: "product",
    name: "Ceramic Floor Tile 600×600 mm",
    slug: { _type: "slug", current: "ceramic-floor-tile-600x600" },
    categorySlug: "tiles-surfaces",
    tagline: "Commercial-grade ceramic floor tile for high-traffic applications",
    description:
      "Standard commercial ceramic floor tile in 600×600 mm format. Double-fired glazed body with consistent calibration across pallet lots. Widely used in commercial, retail, hospitality, and residential floor applications. Available in matte and semi-gloss finishes; solid colours and stone-look prints.",
    specifications: {
      "Format": "600×600 mm (±0.5 mm)",
      "Thickness": "9 mm",
      "Water absorption": "3–6%",
      "Breaking strength": "≥ 1,000 N",
      "Slip resistance": "R9 (DIN 51130)",
      "Finish": "Matt / Semi-gloss",
      "Standard": "ISO 13006 Class BIII",
      "MOQ per colour": "500 m²",
    },
    certifications: ["CE", "SASO", "KEBS"],
    factoryPartnerCode: "F18",
    minimumOrderQuantity: "500 m²",
    leadTimeWeeks: "5–8",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },

  // ── Cat 06 — Stone, Marble & Exterior (1 product) ─────────────────────────
  {
    _id: "product-stone-carrara-marble-slabs",
    _type: "product",
    name: "Carrara White Marble Slabs",
    slug: { _type: "slug", current: "carrara-white-marble-slabs" },
    categorySlug: "stone-marble-exterior",
    tagline: "Book-matched Carrara white marble for luxury interiors and facades",
    description:
      "Carrara white marble slabs quarried and processed in Fujian and Shandong provinces — China's premier natural stone processing regions. Each bundle is book-matched and photographed before shipment. Suitable for feature walls, flooring, vanity tops, and exterior cladding in sheltered locations. Avelion coordinates SGS inspection and CITES compliance where applicable.",
    specifications: {
      "Material": "Natural marble (Calcite base)",
      "Background": "White with grey veining",
      "Slab size": "260×160 cm (approx.) or custom cut",
      "Thickness": "18 mm / 20 mm / 30 mm",
      "Finish": "Polished / Honed / Brushed",
      "Bundle": "Book-matched pairs, photographed",
      "Water absorption": "≤ 0.2%",
      "Compressive strength": "≥ 100 MPa",
    },
    certifications: ["CE"],
    factoryPartnerCode: "F43",
    minimumOrderQuantity: "20 m² (2 slabs per bundle)",
    leadTimeWeeks: "6–10",
    incotermsAvailable: ["FOB", "CFR", "CIF", "DDP"],
  },

  // ── Cat 07 — Bathroom & Sanitary (2 products) ─────────────────────────────
  {
    _id: "product-bathroom-wall-hung-wc",
    _type: "product",
    name: "Wall-Hung WC Suite (Rimless)",
    slug: { _type: "slug", current: "wall-hung-wc-rimless" },
    categorySlug: "bathroom-sanitary",
    tagline: "Rimless wall-hung toilet with concealed cistern for hotels and residential",
    description:
      "Rimless wall-hung WC pan with concealed in-wall cistern and soft-close slim seat. Tornado-flush or dual-flush 3/6L mechanism. Glazed vitreous china body — hygienic, easy-clean surface. Suitable for hotel, luxury residential, and commercial washroom applications. Avelion supplies complete suite including cistern, flush plate, carrier frame, and seat.",
    specifications: {
      "Type": "Rimless wall-hung pan + concealed cistern",
      "Material": "Vitreous china (glazed)",
      "Flush volume": "3 L / 6 L dual-flush",
      "Flush mechanism": "Tornado-flush / direct-flush",
      "Seat": "Soft-close slim seat (UF material)",
      "Carrier frame": "Included, adjustable 820–1,020 mm",
      "Flush plate": "Dual-button (chrome / matt black / white)",
      "Standard": "EN 997 / SASO",
    },
    certifications: ["CE", "SASO", "ESMA"],
    factoryPartnerCode: "F22",
    minimumOrderQuantity: "20 suites",
    leadTimeWeeks: "6–8",
    incotermsAvailable: ["FOB", "CFR", "CIF", "DDP"],
  },
  {
    _id: "product-bathroom-shower-enclosure",
    _type: "product",
    name: "Frameless Glass Shower Enclosure",
    slug: { _type: "slug", current: "frameless-glass-shower-enclosure" },
    categorySlug: "bathroom-sanitary",
    tagline: "Frameless tempered glass shower for premium residential and hotel fit-out",
    description:
      "10 mm tempered safety glass frameless shower enclosure with chrome or brushed stainless fittings. Clean minimalist profile — no aluminium frame on glass panels. Pivot or hinged door, single or double entry configurations. Avelion supplies matching linear drain and waste trap as optional add-on for single-invoice procurement.",
    specifications: {
      "Glass": "10 mm clear tempered safety glass (EN 12150)",
      "Hardware": "316 stainless steel / chrome-plated brass",
      "Door type": "Pivot / Hinged / Sliding",
      "Opening": "Single / Double entry",
      "Height": "1,900 mm / 2,000 mm / 2,100 mm",
      "Easy-clean coating": "Nano hydrophobic coating (optional)",
      "Drain": "Linear drain add-on available",
      "Lead time": "6–8 weeks FOB",
    },
    certifications: ["CE", "SASO"],
    factoryPartnerCode: "F23",
    minimumOrderQuantity: "10 enclosures",
    leadTimeWeeks: "6–8",
    incotermsAvailable: ["FOB", "CFR", "CIF", "DDP"],
  },

  // ── Cat 08 — Plumbing Systems (2 products) ────────────────────────────────
  {
    _id: "product-plumbing-ppr-pipe-system",
    _type: "product",
    name: "PPR Pipe & Fittings System (PN16/20/25)",
    slug: { _type: "slug", current: "ppr-pipe-fittings-pn16-pn20" },
    categorySlug: "plumbing-systems",
    tagline: "Polypropylene random copolymer hot and cold water pipe system",
    description:
      "Random polypropylene (PP-R) pipe and compression fittings for hot and cold potable water distribution. Available in PN10, PN16, PN20, and PN25 pressure classes. Green pipe = cold water, white pipe = hot water (by convention). Full fittings range including elbows, tees, reducers, ball valves, and manifolds. ISO 15874 certified.",
    specifications: {
      "Material": "PP-R Type 3 (random copolymer)",
      "Pressure class": "PN10 / PN16 / PN20 / PN25",
      "Diameter range": "Ø16 mm – Ø160 mm",
      "Standard": "ISO 15874 · DIN 8077/8078 · SASO 2091",
      "Temperature rating": "Up to 95°C operating (PN20)",
      "Joining method": "Heat fusion socket welding",
      "Colour": "Green (cold) / White (hot) / Grey (industrial)",
      "Testing": "Hydrostatic pressure test per batch",
    },
    certifications: ["SASO", "CE", "KEBS"],
    factoryPartnerCode: "F26",
    minimumOrderQuantity: "1 × 20ft FCL",
    leadTimeWeeks: "5–8",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },
  {
    _id: "product-plumbing-cpvc-fire-sprinkler",
    _type: "product",
    name: "CPVC Fire Sprinkler Pipe System",
    slug: { _type: "slug", current: "cpvc-fire-sprinkler-pipe" },
    categorySlug: "plumbing-systems",
    tagline: "Listed CPVC pipe for concealed and exposed fire suppression systems",
    description:
      "UL/FM listed chlorinated polyvinyl chloride (CPVC) piping system for light-hazard wet-pipe fire sprinkler installations. Orange pipe colour identifies fire-rated service. Lighter and faster to install than steel pipe. Avelion supplies full systems including pipe, fittings, and listed sprinkler heads from certified manufacturers.",
    specifications: {
      "Material": "CPVC (chlorinated PVC)",
      "Listing": "UL Listed · FM Approved",
      "Standard": "ASTM F442 · NFPA 13",
      "Diameter": "Ø25 mm – Ø100 mm (1\" – 4\")",
      "Pressure rating": "175 psi (12 bar) at 49°C",
      "Colour": "Orange (fire-rated identification)",
      "Joining": "Solvent cement (CPVC-specific)",
      "Sprinkler heads": "K5.6 / K8 pendent and concealed",
    },
    certifications: ["CE"],
    factoryPartnerCode: "F25",
    minimumOrderQuantity: "1 × 20ft FCL",
    leadTimeWeeks: "6–9",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },

  // ── Cat 09 — Electrical Systems (2 products) ──────────────────────────────
  {
    _id: "product-electrical-lv-cable",
    _type: "product",
    name: "Low Voltage Power Cable (0.6/1 kV)",
    slug: { _type: "slug", current: "low-voltage-power-cable-0-6-1kv" },
    categorySlug: "electrical-systems",
    tagline: "XLPE insulated armoured and unarmoured LV power cable",
    description:
      "Low voltage power cable rated 0.6/1 kV for power distribution, industrial, and building applications. Copper or aluminium conductor, XLPE insulation, PVC or LSZH sheath. Armoured (SWA) and unarmoured variants available. Drum lengths from 100 m to 500 m. IEC 60502-1 certified. Avelion supplies full drum quantities with test reports.",
    specifications: {
      "Voltage rating": "0.6/1 kV",
      "Standard": "IEC 60502-1 · BS 5467 · SASO",
      "Conductor": "Copper or aluminium, Class 1 or 2",
      "Insulation": "XLPE",
      "Sheath": "PVC (ST2) or LSZH",
      "Armour": "SWA (galvanised steel wire) or unarmoured",
      "Cores": "1C / 2C / 3C / 3C+E / 4C / 5C",
      "Cross-section": "1.5 mm² – 630 mm²",
    },
    certifications: ["IEC", "CE", "SASO", "KEBS"],
    factoryPartnerCode: "F33",
    minimumOrderQuantity: "5 drums (500 m minimum per size)",
    leadTimeWeeks: "5–8",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },
  {
    _id: "product-electrical-distribution-panel",
    _type: "product",
    name: "LV Distribution Board (MCB/MCCB Panel)",
    slug: { _type: "slug", current: "lv-distribution-board-mcb-mccb" },
    categorySlug: "electrical-systems",
    tagline: "Factory-assembled low voltage distribution board for commercial and industrial",
    description:
      "Factory-assembled LV distribution boards (DBs and MSBs) with MCB, MCCB, RCCB, and busbar configurations. IP43 or IP65 enclosures in mild steel or stainless. IEC 61439-1 type-tested. Avelion supplies turnkey panel boards including circuit breakers from Chint Group or Delixi Electric — all supplied on one commercial invoice.",
    specifications: {
      "Standard": "IEC 61439-1 & -2 type-tested",
      "Voltage": "415V / 3Ph+N / TN-S",
      "Busbar rating": "125 A – 3,200 A",
      "Short circuit withstand": "Up to 50 kA (1s)",
      "Enclosure": "IP43 / IP65 (mill steel / stainless)",
      "Breaker brand": "Chint / Delixi Electric",
      "Metering": "DIN-rail energy meter included (optional)",
      "Certificates": "IEC 61439 type test report",
    },
    certifications: ["IEC", "CE", "SASO"],
    factoryPartnerCode: "F30",
    minimumOrderQuantity: "5 panels",
    leadTimeWeeks: "6–10",
    incotermsAvailable: ["FOB", "CFR", "CIF", "DDP"],
  },

  // ── Cat 10 — Lighting Systems (1 product) ─────────────────────────────────
  {
    _id: "product-lighting-led-panel",
    _type: "product",
    name: "LED Panel Light 600×600 mm (40W)",
    slug: { _type: "slug", current: "led-panel-600x600-40w" },
    categorySlug: "lighting-systems",
    tagline: "Recessed LED panel for offices, retail, and hospitality ceilings",
    description:
      "600×600 mm recessed LED panel light with even-spread diffuser and high CRI for commercial office, retail, and hospitality interior lighting. Dimmable (DALI or 0–10V) and colour-tunable (CCT switchable) variants available. Suitable for SASO and CE compliant installations across GCC, East Africa, and Europe.",
    specifications: {
      "Format": "600×600 mm (suspended or recessed)",
      "Power": "40 W (±5%)",
      "Lumens": "≥ 4,000 lm (100 lm/W)",
      "CRI": "Ra ≥ 80 (Ra ≥ 90 optional)",
      "CCT": "3000K / 4000K / 6000K / CCT tunable",
      "Beam angle": "110°",
      "Lifetime": "L70 ≥ 50,000 hours",
      "Dimming": "DALI / 0–10V / Triac (optional)",
    },
    certifications: ["CE", "IEC", "SASO"],
    factoryPartnerCode: "F35",
    minimumOrderQuantity: "100 units",
    leadTimeWeeks: "4–6",
    incotermsAvailable: ["FOB", "CFR", "CIF", "DDP"],
  },

  // ── Cat 11 — Waterproofing & Insulation (1 product) ───────────────────────
  {
    _id: "product-waterproofing-sbs-membrane",
    _type: "product",
    name: "SBS Modified Bitumen Waterproofing Membrane",
    slug: { _type: "slug", current: "sbs-modified-bitumen-membrane" },
    categorySlug: "waterproofing-insulation",
    tagline: "Torch-applied SBS bitumen membrane for roofs and podium decks",
    description:
      "Styrene-butadiene-styrene (SBS) modified bitumen waterproofing membrane for torch-applied installation on flat roofs, podium decks, basement slabs, and retaining walls. Available in APP and SBS polymer variants; 3 mm and 4 mm thicknesses; glass fibre or polyester reinforcement. Avelion supplies complete systems including primer, detail membrane, and protection board.",
    specifications: {
      "Type": "SBS modified bitumen (elastomeric)",
      "Thickness": "3 mm / 4 mm",
      "Reinforcement": "Glass fibre or polyester fleece",
      "Top surface": "Sand / Slate granule / Aluminium foil",
      "Bottom surface": "Polyethylene film (torch-apply)",
      "Standard": "EN 13707 · ASTM D6163",
      "Temperature resistance": "-25°C to +100°C",
      "Roll size": "10 m × 1 m (10 m²)",
    },
    certifications: ["CE", "SASO"],
    factoryPartnerCode: "F37",
    minimumOrderQuantity: "200 rolls (one 20ft FCL)",
    leadTimeWeeks: "5–8",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },

  // ── Cat 12 — Construction Chemicals (1 product) ───────────────────────────
  {
    _id: "product-chemicals-concrete-admixture",
    _type: "product",
    name: "Polycarboxylate High-Range Water Reducer",
    slug: { _type: "slug", current: "polycarboxylate-water-reducer-hrwr" },
    categorySlug: "construction-chemicals",
    tagline: "PCE superplasticiser for high-strength and self-compacting concrete",
    description:
      "Polycarboxylate ether (PCE) based high-range water reducer (HRWR / superplasticiser) for high-strength, self-compacting, and low-permeability concrete. Reduces water demand by up to 35% while maintaining workability. Compatible with OPC, GGBS, fly ash, and silica fume blends. Supplied in 200 L drums or 1,000 L IBC totes.",
    specifications: {
      "Type": "Polycarboxylate ether (PCE) HRWR",
      "Standard": "ASTM C494 Type F · EN 934-2 · GB 8076",
      "Dosage": "0.5–1.5% by binder weight",
      "Water reduction": "Up to 35%",
      "Chloride content": "< 0.1%",
      "Shelf life": "12 months from manufacture",
      "Packaging": "200 L drum / 1,000 L IBC tote",
      "pH": "6–8 (neutral)",
    },
    certifications: ["CE", "SASO"],
    factoryPartnerCode: "F39",
    minimumOrderQuantity: "10 × 200 L drums (2,000 L)",
    leadTimeWeeks: "4–6",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },

  // ── Cat 13 — Solar & Green Tech (1 product) ───────────────────────────────
  {
    _id: "product-solar-monocrystalline-panel",
    _type: "product",
    name: "Monocrystalline Solar Panel 550W–580W",
    slug: { _type: "slug", current: "monocrystalline-solar-panel-550w-580w" },
    categorySlug: "solar-green-tech",
    tagline: "High-efficiency mono PERC panels for rooftop and utility-scale solar",
    description:
      "High-efficiency monocrystalline PERC solar panels in 550W–580W range. Suitable for commercial rooftop, large-scale C&I, and utility-scale ground-mount installations. Bifacial versions available for increased ground-reflected yield. Avelion supplies complete BOS (balance of system) on request including inverters, mounting rails, and DC cabling on a single commercial invoice.",
    specifications: {
      "Technology": "Monocrystalline PERC (half-cell)",
      "Power output": "550 W – 580 W (STC)",
      "Efficiency": "≥ 21.0%",
      "Voc": "49.5 V (typical)",
      "Isc": "13.8 A (typical)",
      "Temperature coefficient (Pmax)": "-0.34%/°C",
      "Standard": "IEC 61215 · IEC 61730 · CE",
      "Warranty": "10 years product / 25 years linear performance",
    },
    certifications: ["IEC", "CE", "SASO"],
    factoryPartnerCode: "F44",
    minimumOrderQuantity: "1 × 40ft container (approx. 700–800 panels)",
    leadTimeWeeks: "4–6",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },

  // ── Cat 14 — Doors, Hardware & Joinery (1 product) ────────────────────────
  {
    _id: "product-doors-steel-fire-door",
    _type: "product",
    name: "Steel Fire Door FD30/FD60/FD90",
    slug: { _type: "slug", current: "steel-fire-door-fd30-fd60-fd90" },
    categorySlug: "doors-hardware-joinery",
    tagline: "Certified fire-rated steel doors for stairwells, plant rooms, and corridors",
    description:
      "Certified steel fire doors in FD30, FD60, and FD90 ratings for stairwell enclosures, plant rooms, and compartment boundaries. Galvanised cold-rolled steel skin over mineral wool core. Supplied as complete door sets including frame, door leaf, intumescent seal, overhead door closer, and flush bolt. Avelion manages BS 476 and SASO certification documentation.",
    specifications: {
      "Rating": "FD30 / FD60 / FD90 (EN 1634-1 · BS 476-22)",
      "Construction": "Galvanised steel skin + mineral wool core",
      "Steel gauge": "1.2 mm outer / 1.0 mm inner",
      "Sizes": "Single: up to 1,100×2,100 mm; Double: up to 2,100×2,100 mm",
      "Frame": "Galvanised steel sub-frame included",
      "Hardware": "Overhead closer + intumescent seal + flush bolt",
      "Finish": "Primer or powder coat (RAL colour on request)",
      "Certification": "BS 476-22 · EN 1634-1 · SASO",
    },
    certifications: ["CE", "SASO"],
    factoryPartnerCode: "F45",
    minimumOrderQuantity: "20 door sets",
    leadTimeWeeks: "6–8",
    incotermsAvailable: ["FOB", "CFR", "CIF", "DDP"],
  },

  // ── Cat 15 — Wood, Timber & Panels (1 product) ────────────────────────────
  {
    _id: "product-wood-marine-plywood",
    _type: "product",
    name: "Marine Grade Plywood (BS 1088)",
    slug: { _type: "slug", current: "marine-grade-plywood-bs1088" },
    categorySlug: "wood-timber-panels",
    tagline: "WBP-bonded hardwood plywood for marine, construction, and exterior use",
    description:
      "Marine grade plywood bonded with weather and boil proof (WBP) phenolic glue to BS 1088 and EN 636-3. Hardwood face veneers (Okoumé, Meranti, or Poplar) with cross-grain ply core. Zero voids, A/B face grade, sanded to ±0.2 mm thickness tolerance. Suitable for marine, construction formwork, exterior cladding, and high-moisture interior applications.",
    specifications: {
      "Standard": "BS 1088 / EN 636-3 (WBP exterior)",
      "Species": "Okoumé / Meranti / Poplar core",
      "Sheet size": "1,220×2,440 mm / 1,525×3,050 mm",
      "Thickness": "6 / 9 / 12 / 15 / 18 / 21 / 25 mm",
      "Face grade": "A/B (sanded both sides)",
      "Glue type": "WBP phenolic resin (E1 formaldehyde emission)",
      "Moisture resistance": "Class 3 (wet conditions)",
      "Certification": "FSC / PEFC on request",
    },
    certifications: ["CE"],
    factoryPartnerCode: "F46",
    minimumOrderQuantity: "1 × 20ft FCL (approx. 300–500 sheets)",
    leadTimeWeeks: "5–8",
    incotermsAvailable: ["FOB", "CFR", "CIF"],
  },
];

// ─── Seed runner ──────────────────────────────────────────────────────────────

async function seedProducts() {
  console.log(`Seeding ${PRODUCTS.length} products to Sanity…\n`);

  let success = 0;
  let failed = 0;

  for (const product of PRODUCTS) {
    try {
      await client.createOrReplace(product);
      console.log(`  ✓  ${product.categorySlug} / ${product.slug.current}`);
      success++;
    } catch (err) {
      console.error(`  ✗  ${product.slug.current}:`, err);
      failed++;
    }
  }

  console.log(`\nDone. ${success} seeded, ${failed} failed.`);
}

seedProducts().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
