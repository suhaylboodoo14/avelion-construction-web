/**
 * Static corridor data for the Markets page.
 * Editorial content layer — same pattern as lib/category-data.ts.
 * Mirrors the Sanity marketCorridor schema.
 * Factory partner data is NEVER included here — always from Sanity.
 */

export interface BuyerType {
  type: string;
  description: string;
  /** One of: infrastructure | hospitality | mep | government | distributor | residential */
  icon: string;
}

export interface PriorityCategory {
  name: string;
  slug: string;
}

export interface CorridorData {
  id: string;
  name: string;
  shortName: string;
  countries: string[];
  headline: string;
  subheadline: string;
  opportunity: string;
  marketSize: string;
  tradeRoute: {
    treatyNote: string;
    preferredPort: string;
    transitTime: string;
  };
  buyerTypes: BuyerType[];
  priorityCategories: PriorityCategory[];
  certifications: string[];
  complianceNote: string;
  whyAvelion: {
    headline: string;
    paragraph: string;
  };
  rfqHeadline: string;
}

// ─── Corridor data ─────────────────────────────────────────────────────────────

export const CORRIDORS: CorridorData[] = [
  // ── East Africa ─────────────────────────────────────────────────────────────
  {
    id: "east-africa",
    name: "East Africa",
    shortName: "East Africa",
    countries: ["Kenya", "Tanzania", "Ethiopia", "Mozambique", "Angola", "Rwanda", "Uganda", "Zambia"],
    headline: "East Africa's infrastructure cycle is structural, not cyclical.",
    subheadline: "$73 billion forecast infrastructure spend by 2028.",
    opportunity:
      "Government-led road, housing, energy, and water infrastructure programmes across Kenya, Ethiopia, Tanzania, and Mozambique are generating sustained bulk demand for anchor construction materials. Chinese manufacturing overcapacity has redirected competitive pricing to this corridor at the exact moment East African governments are executing multi-year capital programmes. Avelion is positioned to capture this demand — operating under the COMESA FTA and AfCFTA frameworks, routing through Mauritius, and delivering via Mombasa.",
    marketSize: "$73B infrastructure pipeline by 2028",
    tradeRoute: {
      treatyNote:
        "Mauritius holds COMESA FTA membership (20 African states, preferential/zero tariff), SADC membership (16 Southern African states), and full AfCFTA participation. Re-exports from Mauritius Freeport qualify for preferential treatment.",
      preferredPort: "Mombasa, Dar es Salaam, Beira",
      transitTime: "24–28 days from Chinese ports",
    },
    buyerTypes: [
      {
        type: "Infrastructure Developer",
        description:
          "Multi-year government and parastatal infrastructure programmes requiring sustained supply of bulk anchor categories — cement, steel, waterproofing, electrical cable, and plumbing systems — on consistent certification and documentation terms.",
        icon: "infrastructure",
      },
      {
        type: "Government & Parastatal",
        description:
          "Public procurement requiring KEBS certification, verifiable MTC and COO documentation, and pre-shipment inspection by SGS or Bureau Veritas. Avelion manages the full compliance documentation package.",
        icon: "government",
      },
      {
        type: "Distribution Partner",
        description:
          "Regional distributors and building materials importers seeking reliable FCL supply of tiles, plumbing, and construction chemicals for on-sale into local and regional markets.",
        icon: "distributor",
      },
    ],
    priorityCategories: [
      { name: "Steel & Structural",          slug: "steel-structural" },
      { name: "Cement & Clinker",            slug: "cement-clinker" },
      { name: "Tiles & Surfaces",            slug: "tiles-surfaces" },
      { name: "Plumbing Systems",            slug: "plumbing-systems" },
      { name: "Electrical Systems",          slug: "electrical-systems" },
      { name: "Waterproofing & Insulation",  slug: "waterproofing-insulation" },
      { name: "Construction Chemicals",      slug: "construction-chemicals" },
    ],
    certifications: ["KEBS", "CE", "IEC"],
    complianceNote:
      "Kenya Bureau of Standards (KEBS) certification is the primary conformity requirement for construction material imports into Kenya. KEBS pre-export verification orders require third-party inspection by an accredited body (SGS or Bureau Veritas). IEC standards apply to electrical and solar categories. CE is accepted across most East African specifications as a secondary standard.",
    whyAvelion: {
      headline: "COMESA access. KEBS coordination. One invoice.",
      paragraph:
        "Avelion routes all East Africa corridor orders through the Mauritius COMESA framework — delivering preferential tariff access across 20 African states from a single USD-banking jurisdiction. KEBS certification and pre-export verification is coordinated as part of the standard order process for all applicable categories. Buyers receive one counterparty, one commercial invoice, and one set of documentation — regardless of how many product categories the project requires.",
    },
    rfqHeadline: "Submit an RFQ for East Africa",
  },

  // ── GCC ─────────────────────────────────────────────────────────────────────
  {
    id: "gcc",
    name: "GCC (Gulf)",
    shortName: "GCC",
    countries: ["Saudi Arabia", "UAE", "Qatar", "Oman", "Kuwait", "Bahrain"],
    headline: "Saudi Vision 2030 is the largest construction programme in the world.",
    subheadline: "Premium fit-out demand at a scale that has never existed before.",
    opportunity:
      "Saudi Vision 2030, NEOM, and the UAE's post-Expo development pipeline have created a concentration of premium construction procurement that is unprecedented in scale. Demand is heaviest in fit-out categories — architectural facades, stone and marble, glass, bathroom fittings, and lighting — where Avelion's margin profile is strongest. The Mauritius-UAE CEPA (active July 2024) is the first bilateral trade agreement between the UAE and any African country, providing Avelion with a structured commercial advantage on every GCC transaction.",
    marketSize: "Saudi Vision 2030 — $1T+ development programme",
    tradeRoute: {
      treatyNote:
        "Mauritius-UAE CEPA: active July 2024 — first African country with a CEPA with the UAE. SASO and ESMA certification coordination managed pre-production. GSO standards apply across all six Gulf states.",
      preferredPort: "Jebel Ali (UAE), King Abdullah Port (Saudi Arabia)",
      transitTime: "18–22 days from Chinese ports",
    },
    buyerTypes: [
      {
        type: "Hospitality Developer",
        description:
          "Five-star hotel and resort developers specifying premium fit-out categories — facades, glass, stone, bathroom suites, lighting, and doors — for Saudi Arabia, UAE, and Qatar projects. Avelion's target transaction: full interior specification on one multi-category invoice.",
        icon: "hospitality",
      },
      {
        type: "MEP Contractor",
        description:
          "Mechanical, electrical, and plumbing contractors requiring SASO and ESMA-certified electrical cable, switchgear, plumbing systems, and lighting on consolidated procurement terms.",
        icon: "mep",
      },
      {
        type: "Luxury Residential Developer",
        description:
          "Premium villa and residential tower developers sourcing facades, architectural glass, stone, and bathroom fittings for Vision 2030-era residential projects across Riyadh, Dubai, and Abu Dhabi.",
        icon: "residential",
      },
    ],
    priorityCategories: [
      { name: "Aluminium & Facades",       slug: "aluminium-facades" },
      { name: "Architectural Glass",        slug: "architectural-glass" },
      { name: "Tiles & Surfaces",           slug: "tiles-surfaces" },
      { name: "Stone, Marble & Exterior",   slug: "stone-marble-exterior" },
      { name: "Bathroom & Sanitary",        slug: "bathroom-sanitary" },
      { name: "Lighting Systems",           slug: "lighting-systems" },
      { name: "Doors, Hardware & Joinery",  slug: "doors-hardware-joinery" },
      { name: "Solar & Green Tech",         slug: "solar-green-tech" },
    ],
    certifications: ["SASO", "ESMA", "GSO", "CE"],
    complianceNote:
      "SASO (Saudi Arabia Standards Organisation) certification is mandatory for all construction material imports into Saudi Arabia. ESMA (Emirates Authority for Standardisation) is the UAE equivalent. GSO standards apply across all six GCC states and are increasingly accepted as a single conformity mark. Avelion coordinates SASO and ESMA pre-production certification as part of the standard order process — not as an add-on service.",
    whyAvelion: {
      headline: "Mauritius-UAE CEPA. SASO coordination. One counterparty.",
      paragraph:
        "The Mauritius-UAE CEPA gives Avelion a structured commercial advantage on every UAE transaction — making Avelion the only African-domiciled trading company with a treaty framework for GCC trade. SASO, ESMA, and GSO certification is managed pre-production for all applicable categories. For developers running multi-category hotel or residential fit-out programmes, Avelion consolidates the full specification — facades, glass, stone, bathroom, lighting, and doors — on one commercial invoice, one inspection, and one Letter of Credit.",
    },
    rfqHeadline: "Submit an RFQ for the GCC",
  },

  // ── Indian Ocean ─────────────────────────────────────────────────────────────
  {
    id: "indian-ocean",
    name: "Indian Ocean",
    shortName: "Indian Ocean",
    countries: ["Mauritius", "Seychelles", "Maldives", "Sri Lanka"],
    headline: "Avelion's highest-margin corridor. Premium by default.",
    subheadline: "Luxury hospitality and villa development at the highest specification level.",
    opportunity:
      "The Indian Ocean corridor commands the highest specifications — and the highest margins — in the Avelion portfolio. Luxury resort and private villa development in Mauritius, the Maldives, and Seychelles routinely specifies calacatta marble, bespoke bathroom packages, architectural lighting, and thermally-broken aluminium facades. These are Avelion's premium categories, where gross margins range from 30–55%. Avelion's domicile in Mauritius gives it the lowest logistics cost and fastest customs processing of any trading company in this corridor.",
    marketSize: "Highest-margin corridor — 30–55% on premium categories",
    tradeRoute: {
      treatyNote:
        "Avelion is domiciled in Mauritius — the hub port of the Indian Ocean corridor. Port Louis Freeport offers bonded warehouse and re-export capability. USD banking and Letters of Credit available from local tier-1 banks.",
      preferredPort: "Port Louis (Mauritius), Malé (Maldives), Victoria (Seychelles)",
      transitTime: "18–22 days from Chinese ports to Port Louis",
    },
    buyerTypes: [
      {
        type: "Luxury Hospitality Developer",
        description:
          "Five-star resort developers in Mauritius, Maldives, and Seychelles specifying full interior fit-out packages — stone and marble, tiles, bathroom, lighting, and aluminium facades — where the total contract value per project can exceed $2M.",
        icon: "hospitality",
      },
      {
        type: "Villa & Residential Developer",
        description:
          "Private villa developers and luxury residential projects specifying premium Chinese materials at a fraction of European import costs. Full specification management from BOQ to delivery.",
        icon: "residential",
      },
      {
        type: "Regional Distribution Partner",
        description:
          "Mauritius-based importers and distributors serving the Indian Ocean island network — consolidating premium materials from Avelion's 15 categories for regional on-sale.",
        icon: "distributor",
      },
    ],
    priorityCategories: [
      { name: "Stone, Marble & Exterior",  slug: "stone-marble-exterior" },
      { name: "Tiles & Surfaces",          slug: "tiles-surfaces" },
      { name: "Bathroom & Sanitary",       slug: "bathroom-sanitary" },
      { name: "Lighting Systems",          slug: "lighting-systems" },
      { name: "Aluminium & Facades",       slug: "aluminium-facades" },
      { name: "Wood, Timber & Panels",     slug: "wood-timber-panels" },
      { name: "Doors, Hardware & Joinery", slug: "doors-hardware-joinery" },
    ],
    certifications: ["CE", "IEC"],
    complianceNote:
      "CE marking is the primary conformity standard accepted across Indian Ocean island markets for most construction material categories. IEC applies to electrical and lighting specifications. For Mauritius, locally-accepted standards include CE, ISO, and British Standards. Avelion's domicile in Mauritius means all documentation, import declarations, and compliance coordination is handled locally.",
    whyAvelion: {
      headline: "Domiciled in Mauritius. Shipping direct. No intermediary.",
      paragraph:
        "Avelion is incorporated in the Republic of Mauritius — the hub of the Indian Ocean corridor. This is not a coincidence of convenience; it is the commercial foundation of the business. Orders for Mauritius, the Maldives, and Seychelles are managed locally, with Port Louis Freeport clearance and direct shipping line access to Chinese ports. For luxury resort and villa developers in the Indian Ocean, Avelion offers the lowest total procurement cost, the fastest delivery timeline, and the highest specification capability of any trading company in the corridor.",
    },
    rfqHeadline: "Submit an RFQ for the Indian Ocean",
  },

  // ── South Asia ───────────────────────────────────────────────────────────────
  {
    id: "south-asia",
    name: "South Asia",
    shortName: "South Asia",
    countries: ["Pakistan", "India", "Bangladesh", "Nepal"],
    headline: "The world's largest urban construction backlog.",
    subheadline: "Anchor category volumes at scale — steel, cement, glass, electrical.",
    opportunity:
      "South Asia's urban construction boom — driven by population growth, infrastructure backlog, and housing demand — is generating high-volume demand for anchor categories at competitive price points. Pakistan, India, and Bangladesh represent three of the largest construction markets in the world by volume. The India-Mauritius CEPA (active 2025) enables cross-border national currency transactions — reducing FX risk and transaction cost on India-corridor orders. Chinese anchor category pricing into South Asia is structurally competitive against local production.",
    marketSize: "3 of the world's 10 largest construction markets by volume",
    tradeRoute: {
      treatyNote:
        "India-Mauritius CEPA: active 2025 — enables INR/MUR cross-border national currency transactions, reducing FX friction. Mauritius holds preferential trade arrangements with SAARC and SAPTA framework countries.",
      preferredPort: "Nhava Sheva / JNPT (India), Karachi (Pakistan), Chittagong (Bangladesh)",
      transitTime: "14–18 days from Chinese ports",
    },
    buyerTypes: [
      {
        type: "Infrastructure Developer",
        description:
          "Large-scale road, bridge, and urban infrastructure developers requiring bulk anchor categories — steel, cement, glass, electrical cable — on competitive price and consistent certification terms.",
        icon: "infrastructure",
      },
      {
        type: "MEP Contractor",
        description:
          "Mechanical, electrical, and plumbing contractors on large commercial and residential projects sourcing IEC-certified electrical systems, solar panels, and plumbing systems.",
        icon: "mep",
      },
      {
        type: "Housing Developer",
        description:
          "High-volume residential housing developers requiring bulk tile, cement, and electrical supply for multi-thousand-unit housing programmes at competitive per-unit material costs.",
        icon: "residential",
      },
    ],
    priorityCategories: [
      { name: "Steel & Structural",    slug: "steel-structural" },
      { name: "Cement & Clinker",      slug: "cement-clinker" },
      { name: "Architectural Glass",   slug: "architectural-glass" },
      { name: "Electrical Systems",    slug: "electrical-systems" },
      { name: "Solar & Green Tech",    slug: "solar-green-tech" },
      { name: "Plumbing Systems",      slug: "plumbing-systems" },
    ],
    certifications: ["IEC", "CE", "ASTM"],
    complianceNote:
      "IEC standards are the primary conformity requirement for electrical and solar categories across South Asia. CE marking is accepted on most categories for project specifications. ASTM applies to glass and structural steel testing standards. For India-corridor orders, Avelion coordinates BIS (Bureau of Indian Standards) compliance where required under mandatory import regulations.",
    whyAvelion: {
      headline: "India-Mauritius CEPA. IEC certification. Factory-gate pricing.",
      paragraph:
        "The India-Mauritius CEPA (2025) makes Mauritius the lowest-friction trade route for Indian-bound construction material imports — enabling national currency transactions and reducing the LC issuance overhead that makes most Chinese direct trading expensive. Avelion delivers IEC-certified electrical, solar, and plumbing systems alongside anchor categories — steel, cement, and glass — on one multi-category invoice. For South Asian infrastructure and housing developers, this means competitive pricing on Chinese materials with the compliance documentation required for large-scale project imports.",
    },
    rfqHeadline: "Submit an RFQ for South Asia",
  },

  // ── Europe ───────────────────────────────────────────────────────────────────
  {
    id: "europe",
    name: "Europe",
    shortName: "Europe",
    countries: ["UK", "France", "Germany", "Netherlands", "Spain", "Italy", "Portugal", "Belgium"],
    headline: "CE-certified Chinese materials. Competitive pricing. Clean documentation.",
    subheadline: "Premium tiles, stone, glass, and solar from China — with full EU compliance.",
    opportunity:
      "European buyers seek competitively priced, CE-certified construction materials where Chinese manufacturing has established price and quality leadership. Premium porcelain tiles, natural stone slabs, architectural glass, and solar panels from China are price-competitive against European and other Asian alternatives by 20–40%, and Chinese manufacturing quality in these categories is now broadly accepted by European architecture and engineering firms. Avelion manages CE documentation, EU customs compliance, and pre-shipment inspection — delivering materials that clear customs cleanly and meet European specification requirements.",
    marketSize: "EU construction market — €1.6T annual output",
    tradeRoute: {
      treatyNote:
        "Mauritius holds EU GSP (Generalised System of Preferences) status — providing beneficial tariff treatment on qualifying product lines for EU-bound exports. Avelion manages EUR-denominated trade finance and EU customs entry documentation.",
      preferredPort: "Rotterdam (Netherlands), Antwerp (Belgium), Felixstowe (UK)",
      transitTime: "28–35 days from Chinese ports",
    },
    buyerTypes: [
      {
        type: "Importer & Distributor",
        description:
          "European building materials importers and distributors sourcing CE-certified tiles, stone, and wood panels from China for national and regional distribution networks.",
        icon: "distributor",
      },
      {
        type: "Architecture & Design Firm",
        description:
          "Architecture and interior design practices specifying premium Chinese porcelain, natural stone, and architectural glass for high-end European residential and commercial projects.",
        icon: "hospitality",
      },
      {
        type: "Renewable Energy Developer",
        description:
          "Solar developers and EPC contractors sourcing IEC-certified mono PERC and TOPCon solar panels from China's tier-1 Solar Factory Network at factory-gate pricing.",
        icon: "infrastructure",
      },
    ],
    priorityCategories: [
      { name: "Tiles & Surfaces",          slug: "tiles-surfaces" },
      { name: "Stone, Marble & Exterior",  slug: "stone-marble-exterior" },
      { name: "Architectural Glass",        slug: "architectural-glass" },
      { name: "Solar & Green Tech",         slug: "solar-green-tech" },
      { name: "Wood, Timber & Panels",      slug: "wood-timber-panels" },
    ],
    certifications: ["CE", "EN", "ASTM"],
    complianceNote:
      "CE marking under the relevant EU Construction Products Regulation directives is the mandatory conformity requirement for all construction material imports into the EU. EN (European Norm) technical standards apply to structural, glass, tiles, and wood panel categories. ASTM is accepted as an equivalent standard on stone and glass specifications. Avelion coordinates full CE declaration of performance documentation and technical files for all EU-corridor orders.",
    whyAvelion: {
      headline: "EU GSP access. CE coordination. Clean documentation.",
      paragraph:
        "Avelion's Mauritius domicile provides EU GSP tariff access on qualifying product lines — a structural cost advantage on the highest-volume European import categories. CE documentation and declaration of performance management is coordinated pre-shipment for all EU-corridor orders. European buyers receive Chinese materials at factory-gate pricing — without the documentation gaps, inspection failures, or customs holds that are common when dealing directly with Chinese manufacturers without a professional trading counterparty.",
    },
    rfqHeadline: "Submit an RFQ for Europe",
  },
];

export const CORRIDOR_IDS = CORRIDORS.map((c) => c.id);
