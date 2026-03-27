// ─────────────────────────────────────────────────────────────────────────────
// Avelion — TypeScript interfaces
// Single source of truth for all content entities.
// These mirror Sanity schemas exactly. Import from here — never define inline.
// ─────────────────────────────────────────────────────────────────────────────

// ─── Category ────────────────────────────────────────────────────────────────

export interface Category {
  /** Numeric ID, 01–15 */
  id: string;
  /** Display name */
  name: string;
  /** URL slug — must match CLAUDE.md routing table exactly */
  slug: string;
  /** Short descriptor shown on category cards */
  tagline: string;
  /** Margin tier label */
  tier: "anchor" | "premium" | "anchor+premium" | "growth" | "universal" | "fit-out";
  /** Gross margin range from CLAUDE.md (e.g. "8–20%") */
  marginRange: string;
}

/** Static category list — source of truth until Sanity is wired (Day 6+).
 *  NEVER duplicate or redefine elsewhere — import from here. */
export const CATEGORIES: Category[] = [
  { id: "01", name: "Steel & Structural",         slug: "steel-structural",         tagline: "Rebar, I-beams, structural sections",         tier: "anchor",       marginRange: "8–20%" },
  { id: "02", name: "Aluminium & Facades",         slug: "aluminium-facades",         tagline: "Curtain wall, extrusions, cladding",          tier: "premium",      marginRange: "15–30%" },
  { id: "03", name: "Cement & Clinker",            slug: "cement-clinker",            tagline: "OPC, blended cements, clinker",               tier: "anchor",       marginRange: "12–22%" },
  { id: "04", name: "Architectural Glass",         slug: "architectural-glass",       tagline: "Float, tempered, laminated, IGU",             tier: "premium",      marginRange: "20–35%" },
  { id: "05", name: "Tiles & Surfaces",            slug: "tiles-surfaces",            tagline: "Porcelain, ceramic, large-format",            tier: "anchor+premium", marginRange: "25–50%" },
  { id: "06", name: "Stone, Marble & Exterior",    slug: "stone-marble-exterior",     tagline: "Marble, granite, travertine, slate",          tier: "premium",      marginRange: "30–55%" },
  { id: "07", name: "Bathroom & Sanitary",         slug: "bathroom-sanitary",         tagline: "Sanitaryware, showers, vanities",             tier: "premium",      marginRange: "30–50%" },
  { id: "08", name: "Plumbing Systems",            slug: "plumbing-systems",          tagline: "PPR, CPVC, valves, fittings",                 tier: "anchor",       marginRange: "18–30%" },
  { id: "09", name: "Electrical Systems",          slug: "electrical-systems",        tagline: "Cable, switchgear, conduit, panels",          tier: "anchor",       marginRange: "20–30%" },
  { id: "10", name: "Lighting Systems",            slug: "lighting-systems",          tagline: "LED commercial, architectural, smart",        tier: "premium",      marginRange: "30–45%" },
  { id: "11", name: "Waterproofing & Insulation",  slug: "waterproofing-insulation",  tagline: "Membranes, thermal, acoustic",                tier: "anchor",       marginRange: "20–35%" },
  { id: "12", name: "Construction Chemicals",      slug: "construction-chemicals",    tagline: "Admixtures, adhesives, grouts, sealants",    tier: "anchor+premium", marginRange: "22–40%" },
  { id: "13", name: "Solar & Green Tech",          slug: "solar-green-tech",          tagline: "Panels, inverters, mounting systems",         tier: "growth",       marginRange: "25–45%" },
  { id: "14", name: "Doors, Hardware & Joinery",   slug: "doors-hardware-joinery",    tagline: "Fire doors, hardware, aluminium frames",      tier: "universal",    marginRange: "25–45%" },
  { id: "15", name: "Wood, Timber & Panels",       slug: "wood-timber-panels",        tagline: "MDF, plywood, solid timber, HPL",             tier: "fit-out",      marginRange: "20–40%" },
];

// ─── Market corridor ──────────────────────────────────────────────────────────

export interface MarketCorridor {
  id: string;
  name: string;
  slug: string;
  countries: string[];
  priorityCategories: string[]; // category slugs
}

// ─── Factory partner (mirrors Sanity factoryPartner schema) ──────────────────

export interface FactoryPartner {
  _id: string;
  code: string; // e.g. "F01"
  name: string;
  city: string;
  province: string;
  categoryId: string; // e.g. "01"
  rating: 1 | 2 | 3 | 4 | 5;
  certifications: string[];
  /** Key product types this partner exports */
  keyProducts?: string[];
  /** Export corridors this partner serves */
  exportMarkets?: string[];
  /** Display sort priority within a category (lower = higher priority) */
  priority?: number;
}

// ─── Certification standard ───────────────────────────────────────────────────

export interface Certification {
  _id: string;
  code: string; // e.g. "SASO"
  fullName: string;
  jurisdiction: string;
  applicableCategories: string[]; // category slugs
}

// ─── Product ──────────────────────────────────────────────────────────────────

export interface Product {
  _id: string;
  name: string;
  slug: string;
  categorySlug: string;
  tagline: string;
  description: string;
  specifications: Record<string, string>;
  certifications: string[]; // certification codes
  factoryPartnerCode: string;
  minimumOrderQuantity: string;
  leadTimeWeeks: string;
  incotermsAvailable: ("FOB" | "CFR" | "CIF" | "DDP")[];
}

// ─── RFQ submission ───────────────────────────────────────────────────────────

export interface RFQSubmission {
  id?: string;
  createdAt?: string;
  // Contact
  fullName: string;
  company: string;
  email: string;
  whatsapp?: string;
  country: string;
  role: "Developer" | "Contractor" | "MEP" | "Distributor" | "Government" | "Other";
  // Enquiry
  categories: string[]; // category slugs
  quantity: string;
  quantityUnit: "tonnes" | "sqm" | "cartons" | "containers" | "units" | "other";
  destinationPort: string;
  certifications: string[]; // certification codes
  timeline: "urgent" | "4-8wk" | "8-16wk" | "6mo+";
  incoterm: "FOB" | "CFR" | "CIF" | "DDP";
  paymentPreference: "LC at sight" | "TT advance" | "Open account" | "Other";
  notes?: string;
  boqFileName?: string;
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Products", href: "/products" },
  { label: "Markets", href: "/markets" },
  { label: "Certifications", href: "/certifications" },
  { label: "Factory Network", href: "/factory-network" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const TRUST_STRIP_ITEMS = [
  "Principal Trader",
  "15 Product Categories",
  "46 Factory Partners",
  "One Invoice",
] as const;
