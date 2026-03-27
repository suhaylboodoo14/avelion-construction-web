// ─────────────────────────────────────────────────────────────────────────────
// Avelion — Per-category editorial content
// Static content for all 15 categories.
// First 5 categories (01–05) are fully populated.
// Categories 06–15 have complete stubs — populate with copy in subsequent days.
// RULE: Partner names, cities, and ratings are NEVER here — always from Sanity.
// ─────────────────────────────────────────────────────────────────────────────

export interface ProductTypeData {
  name: string;
  description: string;
  specs: string[]; // displayed as badge pills
}

export interface ApplicationData {
  icon: "infrastructure" | "hospitality" | "commercial" | "residential" | "industrial" | "government" | "mep" | "marine";
  title: string;
  description: string;
}

export interface CertificationData {
  code: string;
  name: string;
  jurisdiction: string;
  note: string;
}

export interface CategoryPageData {
  metaDescription: string;
  headline: string;
  intro: string;
  /** Numeric category ID e.g. "01" — used to query Sanity factory partners */
  categoryId: string;
  /** Total factory partner records for this category (for fallback display) */
  factoryCount: number;
  /** Province/region string for fallback display — does not name individual partners */
  factoryRegions: string;
  productTypes: ProductTypeData[];
  applications: ApplicationData[];
  certifications: CertificationData[];
  /** Exactly 3 related category slugs */
  relatedSlugs: [string, string, string];
  whyAvelion: {
    headline: string;
    para1: string;
    para2: string;
  };
  rfqHeadline: string;
  rfqSubtext: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORY 01 — Steel & Structural
// ─────────────────────────────────────────────────────────────────────────────

const steelStructural: CategoryPageData = {
  metaDescription:
    "Factory-gate structural steel from China's top mills — rebar, H-beams, hollow sections, plates. KEBS and SASO certified. SGS inspection. Avelion trades as principal.",
  headline: "Structural Steel.\nFactory-Gate Pricing.\nOne Invoice.",
  intro:
    "Avelion contracts as principal trader for structural steel across East Africa, the Gulf, and South Asia. We issue the commercial invoice, coordinate Mill Test Certificates, and manage SGS or Bureau Veritas pre-shipment inspection — all under one contract with the buyer.",
  categoryId: "01",
  factoryCount: 5,
  factoryRegions: "Shanghai, Shijiazhuang, Zhangjiagang, Anshan, Tianjin",
  productTypes: [
    {
      name: "Deformed Rebar (HRB400 / HRB500)",
      description:
        "High-yield deformed bar for reinforced concrete construction. Available in standard coil or cut lengths. Mill Test Certificates supplied with every shipment.",
      specs: ["HRB400 / HRB500", "Dia 8 mm – 40 mm", "BS 4449 · ASTM A615", "Cut length or coil", "MTC supplied"],
    },
    {
      name: "H-Beams & I-Beams (Wide Flange)",
      description:
        "Structural wide-flange beams for framing, columns, and heavy industrial applications. Standard HEA, HEB, IPE, and W-series profiles available.",
      specs: ["S235 / S275 / S355", "HEA · HEB · IPE · W-series", "EN 10034 · ASTM A36", "Mill-certified"],
    },
    {
      name: "Hollow Sections (RHS / SHS / CHS)",
      description:
        "Rectangular, square, and circular hollow sections for structural framing, trusses, and architectural steel. Hot-finished and cold-formed grades available.",
      specs: ["S235 / S355", "Wall thickness 2–20 mm", "EN 10219 · EN 10210", "Hot-finished & cold-formed"],
    },
    {
      name: "Steel Plates & Coils",
      description:
        "Hot-rolled and cold-rolled steel plates for fabrication, shipbuilding, and heavy machinery. Available in standard stock or custom cut-to-size.",
      specs: ["2 mm – 100 mm thickness", "S235 / S275 / S355 / A572", "EN 10025 · ASTM A36", "Custom cut available"],
    },
    {
      name: "Wire Rod",
      description:
        "Plain and ribbed wire rod for downstream wire drawing, fastener manufacturing, and construction mesh. Supplied in coils.",
      specs: ["5.5 mm – 16 mm", "SAE 1006 / 1008 / 1018", "ASTM A510", "Coil packing, 2T coils"],
    },
  ],
  applications: [
    {
      icon: "infrastructure",
      title: "Infrastructure & Civil Works",
      description:
        "Government-led road, bridge, dam, and port programmes across East Africa and South Asia require certified bulk steel. Avelion coordinates KEBS test reports and delivers CIF to Mombasa or CIF to Nhava Sheva on single multi-SKU orders.",
    },
    {
      icon: "residential",
      title: "Multi-Storey Residential Development",
      description:
        "Large-scale residential programmes in Nairobi, Dar es Salaam, and Riyadh specify deformed rebar at scale. Avelion consolidates rebar, structural sections, and mesh on a single commercial invoice for phased delivery.",
    },
    {
      icon: "industrial",
      title: "Industrial & Warehouse Construction",
      description:
        "Pre-engineered buildings, factory sheds, and logistics parks require H-beams, hollow sections, and plates. Avelion coordinates structural steel packages alongside MEP and cladding categories under one contract.",
    },
  ],
  certifications: [
    { code: "KEBS", name: "Kenya Bureau of Standards", jurisdiction: "East Africa", note: "Mandatory for structural steel imports into Kenya" },
    { code: "SASO", name: "Saudi Arabia Standards Organisation", jurisdiction: "Saudi Arabia", note: "Required for GCC imports; coordinated before production" },
    { code: "CE", name: "European Conformity", jurisdiction: "EU · selected GCC", note: "EN 10025 compliance; CE marking on structural sections" },
    { code: "EN", name: "European Norm", jurisdiction: "EU · Global", note: "EN 10034 (beams), EN 10219 (hollow sections), EN 10025 (plate)" },
    { code: "ASTM", name: "American Society for Testing & Materials", jurisdiction: "Global", note: "ASTM A36, A615, A572 — accepted in most markets" },
  ],
  relatedSlugs: ["aluminium-facades", "cement-clinker", "waterproofing-insulation"],
  whyAvelion: {
    headline: "Mill-certified steel. SGS inspection. One invoice.",
    para1:
      "Avelion contracts directly with buyers as principal trader — issuing the commercial invoice as exporter of record on every structural steel transaction. Your Letter of Credit is drawn against Avelion, not an unknown Chinese mill. Mill Test Certificates, Certificate of Origin, and pre-shipment inspection reports are coordinated as part of the standard order process.",
    para2:
      "For infrastructure projects requiring multiple steel grades across one shipment — rebar, structural sections, and plate on the same Bill of Lading — Avelion consolidates all items under one quotation and one invoice. KEBS certification for Kenya and SASO for Saudi Arabia are coordinated before production begins, with test reports included in the full documentation package.",
  },
  rfqHeadline: "Request a Structural Steel Quotation",
  rfqSubtext:
    "Submit your Bill of Quantities — steel grades, specifications, diameter ranges, and destination port — and receive an indicative FOB quotation within 5 business days.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORY 02 — Aluminium & Facades
// ─────────────────────────────────────────────────────────────────────────────

const aluminiumFacades: CategoryPageData = {
  metaDescription:
    "Curtain wall systems, aluminium extrusions, ACP cladding, and louvres from China's leading aluminium manufacturers. SASO, ESMA, CE certified. Avelion trades as principal.",
  headline: "Aluminium Facades.\nPremium Specification.\nOne Principal Trader.",
  intro:
    "Avelion delivers curtain wall systems, composite panels, extrusions, and louvres for high-specification commercial and hospitality projects across the GCC and Indian Ocean. We contract as principal, coordinate SASO and ESMA certification, and manage factory inspection before shipment.",
  categoryId: "02",
  factoryCount: 5,
  factoryRegions: "Beijing, Zouping, Foshan, Longkou",
  productTypes: [
    {
      name: "Curtain Wall Systems (Unitised & Stick)",
      description:
        "Full aluminium curtain wall systems for commercial towers and hotel facades. Unitised and stick-build options available. Thermal break profiles, EPDM gaskets, and AAMA 2605 powder coat finish as standard.",
      specs: ["Unitised & stick-build", "Thermal break profiles", "AAMA 2605 powder coat", "EPDM gasket sealing", "Custom RAL colours"],
    },
    {
      name: "Aluminium Extrusions (Standard & Custom)",
      description:
        "Architectural and industrial aluminium extrusions in 6063-T5 and 6061-T6 alloys. Anodised or powder coated. Custom profiles produced from 5-tonne minimum order quantities.",
      specs: ["6063-T5 / 6061-T6 alloy", "Anodised or powder coated", "Custom profile tooling", "Lengths to 6.5 m", "MOQ from 5T"],
    },
    {
      name: "Aluminium Composite Panels (ACP)",
      description:
        "Aluminium composite cladding panels for commercial facades and signage. A2 (non-combustible core) and B1 fire-rated options. PVDF or polyester coating with 20-year colour warranty.",
      specs: ["3 mm / 4 mm / 6 mm core", "A2 fire-rated (mineral core)", "B1 fire-rated (FR core)", "PVDF fluorocarbon coating", "Custom print available"],
    },
    {
      name: "Louvres & Fixed Sunshades",
      description:
        "Architectural aluminium louvres for sun control, ventilation, and facade articulation. Aerofoil and flat blade profiles, custom angles, and powder coat finish.",
      specs: ["Aerofoil & flat blade", "Blade spacing from 50 mm", "Custom angles & depths", "Powder coat RAL", "Anodised option"],
    },
    {
      name: "Aluminium Roofing Systems",
      description:
        "Standing seam and corrugated aluminium roofing for industrial buildings, warehouses, and airports. High UV resistance, low maintenance, and long service life.",
      specs: ["Standing seam · corrugated", "0.5 mm – 1.2 mm gauge", "PVDF or polyester coating", "Pre-painted or bare", "Custom lengths"],
    },
  ],
  applications: [
    {
      icon: "commercial",
      title: "High-Rise Office & Commercial Towers",
      description:
        "Curtain wall systems for commercial towers in Riyadh, Dubai, and Nairobi are Avelion's primary aluminium transaction type. We coordinate SASO and ESMA certification and manage factory inspection before FOB shipment.",
    },
    {
      icon: "hospitality",
      title: "Five-Star Hospitality Fit-Out",
      description:
        "Hotel facades, feature louvres, and bespoke aluminium screens for hospitality projects in Saudi Arabia, UAE, and Mauritius. Avelion handles sample approval before full production commences.",
    },
    {
      icon: "industrial",
      title: "Industrial & Logistics Cladding",
      description:
        "ACP and corrugated aluminium cladding for factories, warehouses, and logistics parks across East Africa and South Asia. Volume pricing from full-container quantities, FOB or CIF.",
    },
  ],
  certifications: [
    { code: "SASO", name: "Saudi Arabia Standards Organisation", jurisdiction: "Saudi Arabia", note: "Required for aluminium imports into the Kingdom" },
    { code: "ESMA", name: "Emirates Authority for Standardisation", jurisdiction: "UAE", note: "UAE conformity marking — coordinated pre-production" },
    { code: "CE", name: "European Conformity", jurisdiction: "EU · GCC", note: "EN 1090 for structural aluminium components" },
    { code: "GSO", name: "Gulf Standards Organisation", jurisdiction: "GCC collective", note: "GCC-wide standard accepted across 6 Gulf states" },
  ],
  relatedSlugs: ["architectural-glass", "tiles-surfaces", "doors-hardware-joinery"],
  whyAvelion: {
    headline: "One quotation for the full facade package.",
    para1:
      "Avelion contracts as principal across the full aluminium and facade category — curtain wall, ACP cladding, extrusions, and louvres — under one commercial invoice. For hospitality and commercial tower projects in the GCC, where facade specification frequently spans multiple product types, this means one counterparty, one inspection, and one Letter of Credit.",
    para2:
      "SASO and ESMA certification coordination is managed by Avelion as part of the standard order process. We appoint SGS or Bureau Veritas for pre-shipment inspection at the factory gate in Foshan, Longkou, or Beijing — and the inspection report is included in the documentation package alongside the Commercial Invoice, Packing List, and Certificate of Origin.",
  },
  rfqHeadline: "Request an Aluminium & Facades Quotation",
  rfqSubtext:
    "Submit your facade specification — system type, profile series, finishes, dimensions, and destination port — for an indicative quotation within 5 business days.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORY 03 — Cement & Clinker
// ─────────────────────────────────────────────────────────────────────────────

const cementClinker: CategoryPageData = {
  metaDescription:
    "OPC 42.5R, OPC 52.5N, blended PPC cement, and clinker from China's top cement groups. KEBS certified. Bulk vessel or containerised. Avelion trades as principal.",
  headline: "Bulk Cement & Clinker.\nKEBS Certified.\nDelivered FOB or CIF.",
  intro:
    "Avelion trades cement and clinker as principal across East Africa and South Asia — issuing the commercial invoice, coordinating KEBS certification and SGS inspection, and delivering containerised or bulk vessel shipments to Mombasa, Dar es Salaam, or Nhava Sheva.",
  categoryId: "03",
  factoryCount: 3,
  factoryRegions: "Beijing, Wuhu, Wuhan",
  productTypes: [
    {
      name: "Ordinary Portland Cement — OPC 42.5R",
      description:
        "High-early-strength Ordinary Portland Cement meeting EN 197-1 CEM I 42.5R specification. KEBS certified for Kenya and East Africa. Available in 50 kg bags or 1-tonne bulk bags.",
      specs: ["42.5 MPa (28-day)", "EN 197-1 CEM I", "BS EN 197-1", "KEBS KS 02-21", "50 kg bags · 1T bulk bags"],
    },
    {
      name: "Ordinary Portland Cement — OPC 52.5N",
      description:
        "High-strength OPC for precast concrete, prestressed elements, and fast-cycle construction. Suitable for projects requiring early formwork striking.",
      specs: ["52.5 MPa (28-day)", "EN 197-1 CEM I 52.5N", "High early strength", "Precast-grade", "50 kg bags"],
    },
    {
      name: "Portland Pozzolana Cement (PPC / Blended)",
      description:
        "Blended cement with natural or artificial pozzolana for cost-effective bulk construction. Strong KEBS specification compliance. Widely used in government housing programmes.",
      specs: ["32.5R / 42.5R", "KEBS KS 1725", "BS 6588 / ASTM C595", "Bags or bulk", "Lower heat of hydration"],
    },
    {
      name: "Portland Blast Furnace Slag Cement (BFSC)",
      description:
        "GGBFS-blended cement for marine, coastal, and aggressive-environment construction. Low heat of hydration, high sulfate resistance.",
      specs: ["CEM III / A or B", "EN 197-1", "Marine & coastal rated", "High sulfate resistance", "Low heat of hydration"],
    },
    {
      name: "Clinker (Bulk)",
      description:
        "Portland cement clinker for local grinding mills. Supplied by bulk vessel or in 1-tonne bags. LSF, C3S, and free lime analysis provided with each cargo.",
      specs: ["LSF 92–98%", "C3S 58–65%", "Free lime < 2%", "Bulk vessel or bags", "Fineness analysis supplied"],
    },
  ],
  applications: [
    {
      icon: "infrastructure",
      title: "Government Infrastructure Programmes",
      description:
        "East African government housing, road, and public works programmes drive bulk OPC 42.5R demand. Avelion delivers containerised cement CIF Mombasa with KEBS certification and SGS inspection reports.",
    },
    {
      icon: "industrial",
      title: "Precast Concrete Manufacturing",
      description:
        "Precast panel, hollow core slab, and concrete pipe manufacturers in East Africa and South Asia require consistent OPC 52.5N supply. Avelion coordinates container-lot orders with consistent batch quality documentation.",
    },
    {
      icon: "marine",
      title: "Marine & Coastal Construction",
      description:
        "Port infrastructure, sea walls, and coastal development projects in Mombasa, Dar es Salaam, and Port Louis specify BFSC or sulfate-resistant cement. Avelion coordinates specialist cement types on the same order as standard OPC.",
    },
  ],
  certifications: [
    { code: "KEBS", name: "Kenya Bureau of Standards", jurisdiction: "East Africa", note: "Mandatory for all cement imports into Kenya — coordinated pre-shipment" },
    { code: "SASO", name: "Saudi Arabia Standards Organisation", jurisdiction: "Saudi Arabia", note: "Required for GCC cement imports" },
    { code: "CE", name: "European Conformity", jurisdiction: "EU", note: "EN 197-1 compliance documentation" },
    { code: "EN", name: "European Norm", jurisdiction: "Global", note: "EN 197-1 — the primary international cement quality standard" },
  ],
  relatedSlugs: ["steel-structural", "waterproofing-insulation", "construction-chemicals"],
  whyAvelion: {
    headline: "KEBS-certified cement. One invoice per container lot.",
    para1:
      "Avelion trades cement and clinker as principal — issuing the commercial invoice and coordinating KEBS certification, COO, and SGS pre-shipment inspection as part of the standard order process. Buyers deal with one company and receive one documentation package per container lot, regardless of the number of cement grades or bag sizes ordered.",
    para2:
      "For infrastructure developers and contractors who order cement alongside steel, plumbing, or waterproofing, Avelion consolidates all categories on a single multi-category quotation. This eliminates the need to manage separate counterparties, separate Letters of Credit, and separate inspection processes for each product category.",
  },
  rfqHeadline: "Request a Cement & Clinker Quotation",
  rfqSubtext:
    "Specify grade (OPC 42.5R, 52.5N, PPC), quantity in tonnes, packing (bags or bulk), and destination port. Indicative quotation in 5 business days.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORY 04 — Architectural Glass
// ─────────────────────────────────────────────────────────────────────────────

const architecturalGlass: CategoryPageData = {
  metaDescription:
    "Float, tempered, laminated, and IGU glass from China's leading manufacturers. CE, SASO, ASTM certified. Curtain wall and glazing specification. Avelion trades as principal.",
  headline: "Architectural Glass.\nPremium Specification.\nCE and SASO Certified.",
  intro:
    "Avelion delivers float, tempered, laminated, Low-E, and insulating glass units for curtain wall and high-specification glazing projects in the GCC, Indian Ocean, and Europe. We contract as principal, coordinate CE and SASO certification, and manage SGS factory inspection before shipment.",
  categoryId: "04",
  factoryCount: 3,
  factoryRegions: "Guangdong, Shenzhen, Luoyang",
  productTypes: [
    {
      name: "Float Glass (Clear & Tinted)",
      description:
        "Base float glass for downstream fabrication, windows, and mirrors. Available in clear, bronze, green, grey, and blue tints. Supplied in full crates or cut-to-size.",
      specs: ["3 mm – 19 mm", "Clear · bronze · grey · green", "ISO 16293 · ASTM C1036", "Crate or cut-to-size", "Distortion class A"],
    },
    {
      name: "Tempered Safety Glass",
      description:
        "Heat-treated safety glass meeting EN 12150 and ASTM C1048. Used in doors, partitions, facades, and balustrades. Heat-strengthened option available for curtain wall.",
      specs: ["6 mm – 19 mm", "EN 12150 · ASTM C1048", "4× base glass strength", "Fragmentation tested", "Heat-strengthened option"],
    },
    {
      name: "Laminated Glass (PVB & SGP Interlayer)",
      description:
        "Safety laminated glass with PVB or Sentry Glass Plus (SGP) interlayer for hurricane, security, and acoustic applications. Available with coloured interlayers.",
      specs: ["PVB · SGP interlayer", "EN 14449 · ASTM C1172", "Hurricane rated", "Acoustic rated to Rw 45 dB", "Custom tint & colour interlayer"],
    },
    {
      name: "Insulating Glass Units (IGU)",
      description:
        "Double and triple-glazed sealed units with aluminium or warm-edge spacer. Argon-filled for thermal performance. U-values down to 1.0 W/m²K.",
      specs: ["Double & triple glazed", "Argon-filled", "U-value ≤ 1.0 W/m²K", "Warm-edge spacer option", "Custom unit size"],
    },
    {
      name: "Low-E Coated Glass",
      description:
        "Soft-coat and hard-coat Low-E glass for energy-efficient facades and curtain walls. Solar heat gain control and high visible light transmission.",
      specs: ["Soft coat & hard coat", "SHGC < 0.40", "Emissivity < 0.05", "VLT > 60%", "Magnetron sputtered"],
    },
  ],
  applications: [
    {
      icon: "commercial",
      title: "Curtain Wall & Commercial Glazing",
      description:
        "Tempered, laminated, and Low-E IGU for high-rise curtain wall projects in Riyadh, Dubai, and Nairobi. Avelion coordinates SASO certification and manages glass inspection with Bureau Veritas at the factory.",
    },
    {
      icon: "hospitality",
      title: "Luxury Residential & Hospitality",
      description:
        "Frameless glass balustrades, large-span glazed facades, and bespoke feature walls for hotel and villa projects in the Indian Ocean and GCC. Laminated and toughened glass in bespoke formats supplied on one invoice.",
    },
    {
      icon: "government",
      title: "Green Building & Solar Integration",
      description:
        "Low-E IGU for LEED and Estidama-rated buildings across the GCC. Avelion coordinates glass specification with the curtain wall and solar categories on a single multi-category quotation.",
    },
  ],
  certifications: [
    { code: "CE", name: "European Conformity", jurisdiction: "EU · GCC", note: "EN 12150 (tempered), EN 14449 (laminated), EN 1279 (IGU)" },
    { code: "SASO", name: "Saudi Arabia Standards Organisation", jurisdiction: "Saudi Arabia", note: "SASO 2728 for tempered, SASO 3024 for laminated glass" },
    { code: "ASTM", name: "American Society for Testing & Materials", jurisdiction: "Global", note: "ASTM C1036 (float), C1048 (tempered), C1172 (laminated)" },
    { code: "GSO", name: "Gulf Standards Organisation", jurisdiction: "GCC collective", note: "GSO-accepted CE-marked glass for non-Saudi GCC markets" },
    { code: "EN", name: "European Norm", jurisdiction: "EU · Global", note: "EN 572 (float), EN 12150 (tempered), EN 14449 (laminated)" },
  ],
  relatedSlugs: ["aluminium-facades", "stone-marble-exterior", "solar-green-tech"],
  whyAvelion: {
    headline: "Curtain wall glass coordinated as a complete package.",
    para1:
      "Avelion trades architectural glass as principal — issuing the commercial invoice for every shipment and managing CE and SASO certification as part of the order process. For curtain wall projects requiring multiple glass types on the same shipment — clear float, tempered units, and Low-E IGU on the same Bill of Lading — we consolidate under one quotation and one invoice.",
    para2:
      "Glass quality control is managed through SGS or Bureau Veritas inspection at the factory in Guangdong, Shenzhen, or Luoyang before loading. For GCC projects specifying both aluminium curtain wall and architectural glass, Avelion combines both categories on a single multi-category quotation, reducing the number of counterparties and Letters of Credit the buyer must manage.",
  },
  rfqHeadline: "Request an Architectural Glass Quotation",
  rfqSubtext:
    "Specify glass type, dimensions, thickness, quantity (sqm or crates), certifications required, and destination port. Indicative quotation in 5 business days.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORY 05 — Tiles & Surfaces
// ─────────────────────────────────────────────────────────────────────────────

const tilesSurfaces: CategoryPageData = {
  metaDescription:
    "Large-format porcelain, rectified ceramic, outdoor anti-slip, and mosaic tiles from Foshan's leading ceramics manufacturers. KEBS, SASO, CE certified. Avelion trades as principal.",
  headline: "Premium Tiles & Surfaces.\nFactory-Gate Pricing.\nKebs to SASO Certified.",
  intro:
    "Avelion delivers large-format porcelain, rectified ceramic, outdoor anti-slip, and decorative mosaic for hospitality, residential, and commercial projects across East Africa, the GCC, and the Indian Ocean. We contract as principal, coordinate KEBS and SASO certification, and manage SGS factory inspection before shipment from Foshan.",
  categoryId: "05",
  factoryCount: 5,
  factoryRegions: "Dongguan, Foshan (multiple facilities)",
  productTypes: [
    {
      name: "Large-Format Porcelain (800×800 to 800×1600)",
      description:
        "Fully vitrified large-format porcelain tiles with water absorption below 0.05%. Available in marble-effect, concrete-effect, and stone-effect finishes. Rectified edges as standard.",
      specs: ["60×60 · 80×80 · 60×120 · 80×160 cm", "Water absorption < 0.05%", "PEI IV / V wear rating", "Rectified ±0.3 mm", "Thickness 9–12 mm"],
    },
    {
      name: "Rectified Ceramic Tiles (300×300 to 600×600)",
      description:
        "High-quality rectified ceramic floor and wall tiles for mass residential and commercial fit-out. KEBS-certified options available for East African procurement.",
      specs: ["30×30 · 40×40 · 60×60 cm", "Water absorption 0.5–3%", "R9 slip resistance", "KEBS KS 02-94", "Sold per sqm"],
    },
    {
      name: "Outdoor Anti-Slip Porcelain (R11 / R12)",
      description:
        "Full-body anti-slip porcelain for outdoor areas, pool surrounds, driveways, and commercial walkways. R11 and R12 slip resistance rating. Frost resistant.",
      specs: ["R11 / R12 slip rating", "Full-body colour", "Frost resistance class F", "600×600 · 300×600", "Acid resistant"],
    },
    {
      name: "Mosaic & Decorative Tiles",
      description:
        "Glass, porcelain, and mixed-media mosaic sheets for feature walls, swimming pools, and premium fit-out. Custom patterns and colour blends available on 3,000 sqm minimum.",
      specs: ["25×25 · 48×48 mm chips", "Glass · porcelain · stone mix", "Sheet size 300×300 mm", "Pool-grade rated", "Custom colour MOQ 3,000 sqm"],
    },
    {
      name: "Ultra-Thin Porcelain Slabs (3 mm / 6 mm)",
      description:
        "Technical porcelain slabs for countertops, vanity tops, cladding overlays, and architectural feature panels. Book-match veining available. Handled with suction cup equipment.",
      specs: ["3 mm · 6 mm thickness", "1200×2400 · 1600×3200 mm", "Book-match veining", "Sintered natural mineral", "Bending strength > 60 MPa"],
    },
  ],
  applications: [
    {
      icon: "hospitality",
      title: "Five-Star Hotel Fit-Out",
      description:
        "Premium large-format porcelain and ultra-thin slabs for lobby floors, feature walls, and bathroom vanities in GCC and Indian Ocean hospitality projects. Avelion manages sample approval before full production and ships FOB Shanghai or CIF destination.",
    },
    {
      icon: "residential",
      title: "Mass Residential & Affordable Housing",
      description:
        "KEBS-certified ceramic tile programmes for government and private residential developments in Kenya, Tanzania, and Ethiopia. Container-lot pricing with consistent batch documentation across phases.",
    },
    {
      icon: "commercial",
      title: "Commercial Interiors & Retail",
      description:
        "Large-format porcelain for shopping malls, airport terminals, and office lobbies in Riyadh and Dubai. SASO-certified shipments with Bureau Veritas inspection and consolidated invoicing.",
    },
  ],
  certifications: [
    { code: "KEBS", name: "Kenya Bureau of Standards", jurisdiction: "East Africa", note: "KS 02-94 ceramic tile standard — coordinated pre-production" },
    { code: "SASO", name: "Saudi Arabia Standards Organisation", jurisdiction: "Saudi Arabia", note: "SASO 1613 tile standard for GCC imports" },
    { code: "CE", name: "European Conformity", jurisdiction: "EU · GCC", note: "EN 14411 (ceramic tiles) — accepted in most GCC specifications" },
    { code: "EN", name: "European Norm", jurisdiction: "EU · Global", note: "EN 14411 classification — PEI, R-rating, water absorption" },
    { code: "ASTM", name: "American Society for Testing & Materials", jurisdiction: "Global", note: "ASTM C648 (breaking strength), ASTM C373 (water absorption)" },
  ],
  relatedSlugs: ["stone-marble-exterior", "bathroom-sanitary", "construction-chemicals"],
  whyAvelion: {
    headline: "25–50% margin. Factory-gate pricing from Foshan.",
    para1:
      "Tiles and surfaces is one of Avelion's highest-margin categories — and the category where factory-gate trading advantage is most pronounced. Foshan, China produces the world's highest-quality porcelain at the most competitive factory-gate prices. Avelion contracts directly with five factory partners in Dongguan and Foshan, issuing the commercial invoice as principal and passing the full cost advantage to the buyer.",
    para2:
      "For hospitality developers ordering tiles alongside stone, bathroom, and lighting — a common GCC and Indian Ocean fit-out package — Avelion combines all categories under one multi-category quotation and one commercial invoice. KEBS and SASO certification is coordinated before production begins, SGS inspection is managed at the factory, and the full documentation package is delivered with the goods.",
  },
  rfqHeadline: "Request a Tiles & Surfaces Quotation",
  rfqSubtext:
    "Specify tile format, finish, quantity (sqm), slip rating if outdoor, certifications required, and destination port. Indicative quotation in 5 business days.",
};

// ─────────────────────────────────────────────────────────────────────────────
// CATEGORIES 06–15 — Complete stubs
// Full editorial copy to be added in subsequent sessions.
// These render correctly with basic content.
// ─────────────────────────────────────────────────────────────────────────────

const stoneMarbleExterior: CategoryPageData = {
  metaDescription:
    "Book-matched Calacatta marble, granite, travertine, quartzite, and exterior stone cladding from Fujian and Shandong. CE, ASTM, SASO certified. 30–55% margin. Avelion trades as principal.",
  headline: "Stone, Marble & Exterior.\nAvelion's Highest-Margin Category.\n30–55% Gross Margin.",
  intro:
    "Stone, marble, and exterior stone is Avelion's highest-margin category. We contract as principal trader for book-matched marble, granite, travertine, quartzite, and exterior stone cladding — issuing the commercial invoice, coordinating sample approval before production, and managing SGS or Bureau Veritas inspection before FOB or DDP shipment to the GCC, Indian Ocean, and East Africa.",
  categoryId: "06",
  factoryCount: 1,
  factoryRegions: "Fujian, Shandong (Stone & Marble Network)",
  productTypes: [
    {
      name: "Calacatta & Carrara-Style Marble",
      description:
        "Book-matched Italian-style marble slabs in the Calacatta Gold, Calacatta Oro, and Statuario vein patterns. Produced in Fujian and Shandong from Chinese white marble with European-equivalent veining. Available as 2 cm or 3 cm slabs, tiles, and cut-to-size pieces.",
      specs: ["Slabs 2 cm / 3 cm · tiles 60×60 · 60×120", "Honed · polished · leathered finish", "Book-match sets available", "Water absorption < 0.5%", "ASTM C503 certified"],
    },
    {
      name: "Granite Slabs & Tiles",
      description:
        "Structural and decorative granite for flooring, countertops, and exterior cladding. Available in popular grades including G603 (Bianco Crystal), G654 (Padang Dark), G664 (Bianco Sardo), and Black Galaxy. Bush-hammered, flamed, and polished finishes.",
      specs: ["G603 · G654 · G664 · Black Galaxy", "Polished · flamed · bush-hammered", "Slabs 2 cm / 3 cm · tiles 30×60 · 60×60", "Custom cut-to-size", "ASTM C615 certified"],
    },
    {
      name: "Travertine & Sandstone",
      description:
        "Natural travertine and sandstone for pool surrounds, outdoor paving, and interior wall cladding. Travertine in Roman, Silver, and Classic varieties. Filled-and-honed or unfilled finishes.",
      specs: ["Roman · Silver · Classic travertine", "Filled & honed · unfilled", "30×60 · 40×80 · 60×60 cm", "Exterior frost-resistant grade", "Non-slip bush-hammered option"],
    },
    {
      name: "Quartzite & Premium Slate",
      description:
        "High-performance quartzite for heavy-traffic flooring and feature walls. Premium Brazilian-style white and grey quartzite slabs from Fujian. Slate in split-face or honed finish for rustic exterior and interior applications.",
      specs: ["White · grey · blue quartzite", "Slate 10 mm split face · honed", "Slabs 2 cm · tiles 60×60 · 30×60", "Frost resistant class F", "ASTM C1526 quartzite"],
    },
    {
      name: "Exterior Stone Cladding Panels",
      description:
        "Pre-cut natural stone cladding panels for commercial tower facades, podiums, and feature walls. Available in granite, limestone, and sandstone. Cut to thickness and dimension for direct dry-fix or wet-fix installation.",
      specs: ["Granite · limestone · sandstone", "Thickness 20–40 mm", "Custom panel sizes", "Dry-fix anchor system option", "CE marked for cladding use"],
    },
  ],
  applications: [
    {
      icon: "hospitality",
      title: "Luxury Hotel Lobbies & Bathrooms",
      description:
        "Book-matched Calacatta marble for five-star hotel lobbies, feature walls, and bathroom vanity tops in Riyadh, Dubai, Abu Dhabi, and Grand Baie, Mauritius. Avelion manages slab selection and sample approval before full production and ships DDP to site where required.",
    },
    {
      icon: "residential",
      title: "Ultra-Luxury Villa & Private Residential",
      description:
        "Premium marble, quartzite, and travertine for private villa projects in the Indian Ocean and GCC. Full DDP delivery to site — including port handling, customs clearance, and last-mile coordination — is available for Mauritius-destination projects.",
    },
    {
      icon: "commercial",
      title: "Commercial Facades & Exterior Cladding",
      description:
        "Granite and quartzite cladding panels for commercial tower podiums, shopping mall facades, and government buildings across the GCC and East Africa. Avelion coordinates SASO certification and consolidates stone cladding with aluminium and glass on one invoice.",
    },
  ],
  certifications: [
    { code: "CE",   name: "European Conformity",                    jurisdiction: "EU · GCC",       note: "EN 1341 (paving), EN 1342 (setts), EN 1343 (kerbstones), EN 13161 (bending)" },
    { code: "ASTM", name: "American Society for Testing & Materials", jurisdiction: "Global",         note: "ASTM C503 (marble), C615 (granite), C568 (limestone), C1526 (quartzite)" },
    { code: "SASO", name: "Saudi Arabia Standards Organisation",     jurisdiction: "Saudi Arabia",   note: "Required for natural stone imports into the Kingdom — coordinated pre-production" },
    { code: "KEBS", name: "Kenya Bureau of Standards",              jurisdiction: "East Africa",    note: "KEBS stone standard for commercial and infrastructure projects in Kenya" },
  ],
  relatedSlugs: ["tiles-surfaces", "waterproofing-insulation", "construction-chemicals"],
  whyAvelion: {
    headline: "30–55% margin. Slab selection before production. One invoice.",
    para1:
      "Stone and marble is Avelion's highest-margin category — 30–55% gross margin — and the category where factory-gate trading advantage is most pronounced. China's Fujian and Shandong provinces produce natural stone that matches European quality at a fraction of the European price. Avelion contracts as principal trader, issuing the commercial invoice as exporter of record and managing slab selection, sample approval, and SGS or Bureau Veritas pre-shipment inspection.",
    para2:
      "For Indian Ocean and GCC luxury projects combining stone with tiles, bathroom, and waterproofing — Avelion issues one multi-category quotation and one commercial invoice. DDP delivery to site, including customs clearance and last-mile logistics, is available for Mauritius-destination projects. SASO certification for Saudi Arabia and KEBS for East Africa are coordinated before production begins.",
  },
  rfqHeadline: "Request a Stone & Marble Quotation",
  rfqSubtext:
    "Specify stone type (marble, granite, travertine, quartzite), finish, format (slabs or tiles), quantity (sqm), certifications required, and destination port. Sample approval is standard before full production.",
};

const bathroomSanitary: CategoryPageData = {
  metaDescription:
    "Sanitaryware, shower enclosures, vanity units, freestanding baths, and tapware from Foshan and Nan'an. SASO, ESMA, CE certified. 30–50% margin. Avelion trades as principal.",
  headline: "Bathroom & Sanitary.\nFull Package per Key.\nOne Commercial Invoice.",
  intro:
    "Avelion delivers complete bathroom fit-out packages — sanitaryware, shower systems, vanity units, freestanding baths, and tapware — for hotel and residential projects across the GCC and Indian Ocean. We contract as principal, coordinate SASO and ESMA certification, and consolidate the full bathroom specification on one commercial invoice.",
  categoryId: "07",
  factoryCount: 3,
  factoryRegions: "Foshan, Nan'an",
  productTypes: [
    {
      name: "Sanitaryware Sets (WC, Basin, Bidet)",
      description:
        "Vitreous china sanitaryware for hotel and residential fit-out. Standard and rimless WC designs with dual-flush mechanisms and soft-close quick-release seats. Wall-hung and floor-standing configurations.",
      specs: ["Vitreous china", "Rimless dual-flush WC", "SASO 521 · CE EN 997", "Water efficiency rated", "Wall-hung & floor-standing"],
    },
    {
      name: "Shower Enclosures & Trays",
      description:
        "Frameless and semi-frameless glass shower enclosures with 304 stainless steel or chrome-plated brass hardware. Walk-in, pivot, and sliding door configurations. Acrylic and stone resin trays.",
      specs: ["8 mm / 10 mm tempered glass", "Frameless & semi-frameless", "Custom sizes to 1500 mm", "SS304 or brass hardware", "CE EN 14428 marked"],
    },
    {
      name: "Vanity Units & Basin Sets",
      description:
        "Freestanding and wall-hung vanity units in timber-effect, gloss, and matte PVC carcasses with soft-close drawer systems. Counter-top, undermount, and vessel basin options in ceramic and stone resin.",
      specs: ["Wall-hung & freestanding", "Soft-close full-extension drawers", "Counter-top · undermount · vessel basin", "Custom RAL colour spray finish", "Moisture-resistant PVC carcass"],
    },
    {
      name: "Freestanding Baths",
      description:
        "Acrylic and stone resin freestanding baths for ultra-luxury residential and hospitality fit-out. Double-ended and slipper designs. Stone resin for superior heat retention and bespoke colour specification.",
      specs: ["Acrylic · stone resin", "1500 mm – 1800 mm standard", "Gloss white · matte · custom colour", "Floor-mounted waste & overflow", "Bespoke sizing on 20-unit MOQ"],
    },
    {
      name: "Tapware & Shower Mixers",
      description:
        "Basin mixers, bath fillers, and thermostatic shower systems in chrome, brushed nickel, matt black, and brushed gold finishes. Matching collections available across basin, bath, and shower.",
      specs: ["Chrome · brushed nickel · matt black · gold", "Ceramic disc cartridge", "Thermostatic bar valve option", "WRAS approved option", "Matching collection sets"],
    },
  ],
  applications: [
    {
      icon: "hospitality",
      title: "Hotel Fit-Out (Full Key Count Packages)",
      description:
        "Complete per-key bathroom packages — sanitaryware, shower, vanity, tapware — for five-star hotel key counts in Saudi Arabia, UAE, and Mauritius. Avelion issues one invoice for the complete bathroom specification, regardless of the number of rooms.",
    },
    {
      icon: "residential",
      title: "Luxury Residential & Villa Development",
      description:
        "Premium bathroom specification for high-end villa and apartment projects in the Indian Ocean and GCC. Avelion combines bathroom with tiles, stone, and lighting on a single multi-category invoice for the full interior fit-out.",
    },
    {
      icon: "commercial",
      title: "Serviced Apartments & Commercial Offices",
      description:
        "Mid-range sanitaryware and tapware programmes for serviced apartment complexes and commercial offices. SASO-certified for GCC projects, KEBS-certified options available for East Africa.",
    },
  ],
  certifications: [
    { code: "SASO", name: "Saudi Arabia Standards Organisation", jurisdiction: "Saudi Arabia",   note: "SASO 521 sanitaryware standard — coordinated before production begins" },
    { code: "ESMA", name: "Emirates Authority for Standardisation", jurisdiction: "UAE",          note: "UAE conformity marking for sanitaryware and tapware" },
    { code: "CE",   name: "European Conformity",                    jurisdiction: "EU · GCC",    note: "EN 997 (WC suites), EN 14688 (ceramic basins), EN 14428 (shower enclosures)" },
    { code: "GSO",  name: "Gulf Standards Organisation",            jurisdiction: "GCC collective", note: "GCC-wide bathroom products standard accepted across all six Gulf states" },
  ],
  relatedSlugs: ["plumbing-systems", "tiles-surfaces", "stone-marble-exterior"],
  whyAvelion: {
    headline: "One invoice for the complete bathroom package.",
    para1:
      "Avelion trades bathroom and sanitary as principal — sanitaryware, shower enclosures, vanity units, freestanding baths, and tapware on one commercial invoice. For hotel fit-out projects specifying a full bathroom package per key count, this means one quotation, one SGS or Bureau Veritas inspection at the factory in Foshan or Nan'an, and one Letter of Credit drawn against Avelion.",
    para2:
      "For the highest-value interior fit-out combination — tiles, stone, bathroom, and lighting — Avelion issues one multi-category quotation covering the entire interior package. SASO certification for Saudi Arabia and ESMA for UAE are coordinated before production begins, and the full certification documentation is included in the shipping package alongside the commercial invoice.",
  },
  rfqHeadline: "Request a Bathroom & Sanitary Quotation",
  rfqSubtext:
    "Specify product types (sanitaryware, shower, vanity, tapware), quantity (units or key count), finish preference, certification requirement, and destination port.",
};

const plumbingSystems: CategoryPageData = {
  metaDescription:
    "PPR pipe systems, CPVC fire-rated sprinkler pipe, valves, and fittings from Zhejiang and Foshan. KEBS, SASO, UL/FM certified. Avelion trades as principal.",
  headline: "Plumbing Systems.\nCPVC Fire-Rated.\nAvelion Trades as Principal.",
  intro:
    "Avelion delivers PPR, CPVC, and PVC pipe systems alongside valves and fittings for MEP contractors across East Africa, the GCC, and South Asia. We contract as principal, coordinate UL/FM fire-rated certification, and issue one commercial invoice per order.",
  categoryId: "08",
  factoryCount: 5,
  factoryRegions: "Zhejiang, Foshan, Lishui, Wenzhou",
  productTypes: [
    { name: "PPR Pipe & Fittings", description: "Polypropylene random copolymer pressure pipe for hot and cold potable water systems.", specs: ["PN10 / PN16 / PN20", "20 mm – 160 mm OD", "ISO 15874", "Green · grey · white", "20-year design life"] },
    { name: "CPVC Fire-Rated Sprinkler Pipe", description: "Listed CPVC pipe for concealed and exposed fire suppression systems. UL listed and FM approved.", specs: ["UL Listed · FM Approved", "25 mm – 150 mm", "Schedule 40 / SDR 13.5", "Orange colour coded", "ASTM F442"] },
    { name: "PVC Pressure Pipe", description: "uPVC and PVC-O pressure pipe for water supply and irrigation infrastructure.", specs: ["PN6 – PN16", "50 mm – 315 mm OD", "ISO 4422", "KEBS approved sizes", "Solvent weld & rubber ring"] },
    { name: "Butterfly & Ball Valves", description: "Industrial valves in cast iron, ductile iron, brass, and stainless steel for water, HVAC, and process applications.", specs: ["PN10 / PN16", "25 mm – 600 mm", "Wafer · lug · flanged", "EPDM / PTFE seat", "ISO 5211 actuation"] },
    { name: "Fittings & Manifolds", description: "PPR, CPVC, and brass fittings for complete system assembly. Pre-assembled manifolds for underfloor heating and bathroom distribution.", specs: ["Electrofusion & butt weld", "Brass compression fittings", "Manifold 2–12 ports", "BSPT · NPT thread options", "WRAS approved option"] },
  ],
  applications: [
    { icon: "mep", title: "MEP Contractors — GCC & East Africa", description: "Complete plumbing system packages — pipe, fittings, and valves — for MEP contractors on hotel, hospital, and commercial projects. One invoice for the full piping system." },
    { icon: "infrastructure", title: "Water Infrastructure Projects", description: "Large-diameter PVC and HDPE pressure pipe for municipal water supply and irrigation schemes across East Africa. KEBS-certified and SGS-inspected." },
    { icon: "residential", title: "Residential Development Fit-Out", description: "PPR hot and cold water systems for multi-storey residential developments. Full container-lot supply with consistent batch certification." },
  ],
  certifications: [
    { code: "UL/FM", name: "Underwriters Lab / Factory Mutual",        jurisdiction: "Global fire-rated", note: "UL Listed and FM Approved CPVC sprinkler pipe — required for hotel and hospital specifications" },
    { code: "KEBS",  name: "Kenya Bureau of Standards",                 jurisdiction: "East Africa",       note: "KEBS-approved PVC and PPR pipe for Kenya and East Africa" },
    { code: "SASO",  name: "Saudi Arabia Standards Organisation",       jurisdiction: "Saudi Arabia",      note: "SASO 1163 (PVC pipe), SASO 2737 (PPR pipe) — coordinated pre-shipment" },
    { code: "ESMA",  name: "Emirates Authority for Standardisation",    jurisdiction: "UAE",               note: "UAE conformity for plumbing system components" },
    { code: "ISO",   name: "International Organisation for Standardisation", jurisdiction: "Global",      note: "ISO 15874 (PPR), ISO 4422 (PVC-U), ISO 5211 (valve actuation)" },
  ],
  relatedSlugs: ["electrical-systems", "waterproofing-insulation", "construction-chemicals"],
  whyAvelion: {
    headline: "CPVC fire-rated to PPR potable — one plumbing package.",
    para1:
      "Avelion trades plumbing systems as principal across the full specification range — from UL/FM-listed CPVC fire-rated sprinkler pipe for GCC hotel and hospital projects to PPR potable water systems for East African residential developments. We issue the commercial invoice as exporter of record and manage UL/FM, KEBS, SASO, and ESMA certification as part of the standard order process.",
    para2:
      "MEP contractors working across multiple plumbing system types — fire suppression, potable water, HVAC hydronic — can order all pipe and valve categories under one Avelion quotation. This means one counterparty, one pre-shipment inspection, and one Letter of Credit, regardless of the number of pipe specifications or valve types in the order.",
  },
  rfqHeadline: "Request a Plumbing Systems Quotation",
  rfqSubtext:
    "Specify pipe type (PPR, CPVC, PVC), diameter ranges, valve types, quantity, certification requirements (UL/FM, KEBS, SASO), and destination port. Indicative quotation in 5 business days.",
};

const electricalSystems: CategoryPageData = {
  metaDescription:
    "Power cable, switchgear, conduit, distribution panels, and earthing systems from Wenzhou and Suzhou. IEC, SASO, CE, KEBS certified. Avelion trades as principal.",
  headline: "Electrical Systems.\nIEC and SASO Certified.\nOne MEP Invoice.",
  intro:
    "Avelion delivers full LV electrical packages — power cable, switchgear, conduit, distribution panels, and earthing systems — for MEP contractors and developers across the GCC, East Africa, and South Asia. We contract as principal, coordinate IEC, SASO, and KEBS certification, and consolidate the full electrical specification on one commercial invoice.",
  categoryId: "09",
  factoryCount: 4,
  factoryRegions: "Wenzhou, Suzhou",
  productTypes: [
    {
      name: "Power & Control Cable",
      description:
        "Low and medium voltage power cable for building services and infrastructure. XLPE and PVC insulated, armoured and unarmoured. Available in copper and aluminium conductor. Supplied on drums or cut to length.",
      specs: ["LV 0.6/1 kV · MV 6 kV · 11 kV", "Cu / Al conductor", "XLPE · PVC insulated", "SWA armoured option", "IEC 60502 · BS 5467"],
    },
    {
      name: "Switchgear & Circuit Breakers",
      description:
        "Miniature circuit breakers, RCBOs, residual current devices, and moulded case circuit breakers for LV switchboards. DIN rail and fixed mounting. SASO-approved for GCC markets.",
      specs: ["MCB · RCCB · RCBO · MCCB", "6 kA – 50 kA breaking capacity", "IEC 60898 · IEC 61009 · IEC 60947", "DIN rail & fixed mount", "SASO approved"],
    },
    {
      name: "Conduit & Cable Management",
      description:
        "PVC rigid conduit, galvanised steel conduit, and flexible conduit with full fittings ranges. Steel cable tray and ladder rack for large cable runs in commercial and industrial buildings.",
      specs: ["PVC rigid · GI · flexible conduit", "16 mm – 63 mm diameter", "Steel cable tray & ladder", "IEC 61386 · IEC 61537", "KEBS approved PVC conduit"],
    },
    {
      name: "Distribution Panels & Main Distribution Boards",
      description:
        "Main distribution boards (MDB), sub-distribution boards (SDB), and motor control centres (MCC) for LV electrical distribution in commercial, hospitality, and residential buildings. Custom configuration per schedule of loads.",
      specs: ["IEC 61439-1 / IEC 61439-2", "Busbar rating to 4000 A", "Form 2b / Form 3b / Form 4b", "IP31 – IP65 enclosure rating", "Custom layout per load schedule"],
    },
    {
      name: "Earthing & Lightning Protection Systems",
      description:
        "Copper and copper-bonded earthing rods, flat copper tape, and lightning protection components for building earthing systems compliant with IEC 62305 and BS 7671.",
      specs: ["Copper-bonded · solid copper rod", "1.2 m – 3.0 m rod lengths", "IEC 62305 · BS 7671", "Flat copper tape 25×3 mm · 50×6 mm", "Chemical earthing option"],
    },
  ],
  applications: [
    {
      icon: "mep",
      title: "MEP Electrical Packages — GCC & East Africa",
      description:
        "Complete LV electrical packages — cable, switchgear, conduit, panels, and earthing — for MEP contractors on hotel, hospital, and commercial projects. Avelion consolidates the full electrical specification on one quotation and one commercial invoice.",
    },
    {
      icon: "infrastructure",
      title: "Power Infrastructure & Utility Projects",
      description:
        "MV and LV cable for municipal power distribution, street lighting, and rural electrification projects across East Africa and South Asia. KEBS-certified and container-lot supply with consistent batch documentation.",
    },
    {
      icon: "residential",
      title: "Residential & Mixed-Use Development",
      description:
        "LV cable, wiring accessories, and distribution boards for multi-storey residential developments. Avelion consolidates electrical with plumbing and solar on one multi-category invoice for the full MEP package.",
    },
  ],
  certifications: [
    { code: "IEC",  name: "International Electrotechnical Commission", jurisdiction: "Global",        note: "IEC 60502 (cable), IEC 60898 (MCBs), IEC 61439 (panels), IEC 62305 (lightning)" },
    { code: "SASO", name: "Saudi Arabia Standards Organisation",        jurisdiction: "Saudi Arabia",  note: "SASO 197 electrical equipment — mandatory for GCC imports" },
    { code: "ESMA", name: "Emirates Authority for Standardisation",     jurisdiction: "UAE",           note: "UAE electrical equipment conformity marking" },
    { code: "CE",   name: "European Conformity",                        jurisdiction: "EU",            note: "Low Voltage Directive (LVD) and EMC Directive compliance" },
    { code: "KEBS", name: "Kenya Bureau of Standards",                  jurisdiction: "East Africa",   note: "KEBS electrical standards — coordinated for East African imports" },
  ],
  relatedSlugs: ["lighting-systems", "plumbing-systems", "solar-green-tech"],
  whyAvelion: {
    headline: "Full LV electrical package. One invoice. IEC to SASO.",
    para1:
      "Avelion trades electrical systems as principal — power cable, switchgear, conduit, distribution panels, and earthing on one commercial invoice. For MEP contractors managing separate purchases from multiple manufacturers across cable, switchgear, and panel categories, Avelion's consolidated trading model means one counterparty, one pre-shipment inspection, and one Letter of Credit.",
    para2:
      "IEC, SASO, ESMA, and KEBS certification is coordinated as part of the standard order process. For projects ordering electrical alongside plumbing and lighting — the standard MEP package — Avelion issues one multi-category quotation. Factory inspection at Chint, Delixi, Tongou, and Hengtong is managed through SGS or Bureau Veritas before loading.",
  },
  rfqHeadline: "Request an Electrical Systems Quotation",
  rfqSubtext:
    "Specify cable type (LV/MV, conductor, insulation), switchgear ratings, panel load schedule, conduit specification, and certifications required (IEC, SASO, KEBS). Indicative quotation in 5 business days.",
};

const lightingSystems: CategoryPageData = {
  metaDescription:
    "LED commercial, architectural, smart controls, outdoor, and emergency lighting from Zhejiang and Huizhou. SASO, ESMA, CE, IEC certified. Avelion trades as principal.",
  headline: "Lighting Systems.\nArchitectural LED.\nOne Principal Trader.",
  intro:
    "Avelion delivers the full LED lighting specification — commercial downlights, architectural linear profiles, smart controls, outdoor luminaires, and emergency lighting — for hospitality and commercial projects across the GCC and Indian Ocean. We contract as principal, coordinate SASO, ESMA, and CE certification, and manage pre-shipment inspection at Yankon, NVC, and Klite factories.",
  categoryId: "10",
  factoryCount: 3,
  factoryRegions: "Zhejiang, Huizhou, Jiujiang",
  productTypes: [
    {
      name: "LED Commercial Downlights & Panels",
      description:
        "Recessed and surface-mounted LED downlights and flat panel lights for office, retail, and hospitality interior lighting programmes.",
      specs: ["10W – 60W LED", "CRI > 90", "CCT 2700K – 6500K", "IP44 – IP65 rating", "DALI / 0–10V dimming"],
    },
    {
      name: "Architectural Linear Lighting",
      description:
        "Recessed and surface linear LED profiles for feature lighting, cove lighting, and architectural illumination. Custom extrusions available for specified projects.",
      specs: ["IP20 – IP67", "RGB / RGBW / Tunable white", "CRI > 95 option", "Extrusion or bespoke profile", "DMX512 / KNX control"],
    },
    {
      name: "Smart Lighting Controls",
      description:
        "DALI-2 and KNX-compatible smart lighting control systems for intelligent building management. Enables scene programming, occupancy-based control, and BMS integration.",
      specs: ["DALI-2 · KNX · Zigbee", "Scene & schedule programming", "Occupancy & daylight sensors", "Energy metering", "BMS / BACnet integration"],
    },
    {
      name: "Emergency & Exit Lighting",
      description:
        "Self-contained emergency luminaires and maintained exit signs for life-safety compliance. IEC 60598-2-22 certified with self-test functionality.",
      specs: ["IEC 60598-2-22", "3-hour / 8-hour battery", "Self-test & remote monitoring", "IP65 weatherproof option", "CE marked"],
    },
    {
      name: "Outdoor & Exterior Lighting",
      description:
        "Exterior LED luminaires for car parks, landscaping, façade washing, and street lighting. High ingress protection for coastal and humid climates across East Africa and the Indian Ocean.",
      specs: ["IP65 – IP68 rated", "20W – 400W LED", "IK10 vandal resistant", "5000K / 4000K CCT", "Photocell & DALI control"],
    },
  ],
  applications: [
    {
      icon: "hospitality",
      title: "Hotel & Hospitality Lighting",
      description:
        "Full interior and exterior lighting packages for five-star hotels — guest rooms, lobbies, F&B, pool deck, and façade — combining architectural, smart controls, and outdoor luminaires on one commercial invoice.",
    },
    {
      icon: "commercial",
      title: "Commercial & Office Lighting",
      description:
        "Energy-efficient LED office lighting with DALI-2 controls and daylight harvesting for LEED-rated buildings in Riyadh, Dubai, and Nairobi. Avelion consolidates lighting with electrical systems on one MEP invoice.",
    },
    {
      icon: "residential",
      title: "Luxury Residential & Villa Lighting",
      description:
        "Architectural lighting specification for luxury villas and high-end residential projects in the Indian Ocean and GCC. Combined with tiles, stone, and bathroom fittings on a single multi-category quotation.",
    },
  ],
  certifications: [
    { code: "CE",   name: "European Conformity",                        jurisdiction: "EU · GCC",      note: "EN 60598 (luminaires), EN 62386 (DALI-2 systems), EN 62471 (photobiological safety)" },
    { code: "SASO", name: "Saudi Arabia Standards Organisation",         jurisdiction: "Saudi Arabia",  note: "SASO lighting standards — mandatory for GCC imports; coordinated pre-production" },
    { code: "ESMA", name: "Emirates Authority for Standardisation",      jurisdiction: "UAE",           note: "UAE conformity marking for lighting products and control systems" },
    { code: "IEC",  name: "International Electrotechnical Commission",   jurisdiction: "Global",        note: "IEC 60598 (luminaires), IEC 60598-2-22 (emergency lighting), IEC 62031 (LED modules)" },
  ],
  relatedSlugs: ["electrical-systems", "bathroom-sanitary", "stone-marble-exterior"],
  whyAvelion: {
    headline: "Full lighting package — interior to exterior — one commercial invoice.",
    para1:
      "Avelion trades lighting systems as principal — commercial downlights, architectural linear profiles, smart controls, outdoor luminaires, and emergency lighting on one commercial invoice. For hotel and hospitality fit-out projects requiring a complete lighting specification across interior and exterior zones, this means one counterparty, one SGS or Bureau Veritas pre-shipment inspection, and one Letter of Credit drawn against Avelion.",
    para2:
      "For the highest-value interior fit-out combination — tiles, stone, bathroom, and lighting — Avelion issues one multi-category quotation covering the full specification. SASO certification for Saudi Arabia and ESMA for UAE are coordinated as part of the standard order process. For MEP contractors ordering electrical and lighting together, both categories are covered under one invoice — one consolidated inspection, one set of certification documents, one counterparty.",
  },
  rfqHeadline: "Request a Lighting Systems Quotation",
  rfqSubtext:
    "Specify luminaire types (commercial, architectural, outdoor, emergency), wattages, IP ratings, control system requirements (DALI, KNX), certification needs (SASO, ESMA, CE), and destination port. Indicative quotation in 5 business days.",
};

const waterproofingInsulation: CategoryPageData = {
  metaDescription:
    "HDPE membranes, TPO, bituminous waterproofing, thermal insulation, and acoustic panels. KEBS, CE certified. Avelion trades as principal.",
  headline: "Waterproofing & Insulation.\nMembrane to Thermal.\nOne Invoice.",
  intro:
    "Avelion delivers HDPE, TPO, bituminous waterproofing systems, thermal insulation, and acoustic panels for infrastructure and building projects across East Africa and the GCC. We contract as principal and coordinate KEBS and CE certification.",
  categoryId: "11",
  factoryCount: 2,
  factoryRegions: "Beijing",
  productTypes: [
    { name: "HDPE & TPO Membranes", description: "High-density polyethylene and thermoplastic polyolefin membranes for basement, roof, and civil waterproofing.", specs: ["1.0 mm – 2.0 mm", "HDPE · TPO · LLDPE", "EN 13967 · ASTM D7176", "Smooth & textured", "UV stabilised"] },
    { name: "Bituminous Waterproofing", description: "SBS and APP-modified bituminous waterproofing membranes for flat roofs, podiums, and below-grade applications.", specs: ["SBS · APP modified", "3 mm – 5 mm thickness", "EN 13707", "Torch-on & self-adhesive", "Mineral or foil surface"] },
    { name: "Thermal Insulation Boards (EPS, XPS, PIR)", description: "Expanded polystyrene, extruded polystyrene, and polyisocyanurate insulation boards for roofs, walls, and floors.", specs: ["EPS · XPS · PIR", "20 mm – 200 mm", "EN 13163 / EN 13165", "Lambda value 0.022 – 0.038", "BBA Agrement available"] },
    { name: "Acoustic Panels", description: "Fibreglass and mineral wool acoustic panels for noise control in commercial, hospitality, and industrial buildings.", specs: ["25 mm – 100 mm", "NRC 0.70 – 0.99", "Class A fire rated", "Fabric wrapped options", "Suspended & direct fix"] },
  ],
  applications: [
    { icon: "infrastructure", title: "Infrastructure & Civil Waterproofing", description: "HDPE liner systems for reservoirs, canals, and tunnels. Bituminous membrane for bridge decks and underground car parks." },
    { icon: "commercial", title: "Commercial Roofing", description: "TPO and SBS membrane systems for flat roof commercial buildings across East Africa and the GCC." },
    { icon: "hospitality", title: "Hotel & Luxury Residential", description: "Acoustic panels and thermal insulation for premium fit-out — guest room noise control and energy performance compliance." },
  ],
  certifications: [
    { code: "CE", name: "European Conformity", jurisdiction: "EU · GCC", note: "EN 13967 (membranes), EN 13163 (EPS), EN 13165 (PIR)" },
    { code: "KEBS", name: "Kenya Bureau of Standards", jurisdiction: "East Africa", note: "KEBS standards for waterproofing materials" },
    { code: "ASTM", name: "American Society for Testing & Materials", jurisdiction: "Global", note: "ASTM D7176 (HDPE liner), ASTM D6878 (TPO membrane)" },
  ],
  relatedSlugs: ["construction-chemicals", "steel-structural", "cement-clinker"],
  whyAvelion: {
    headline: "Waterproofing and insulation as part of the full project package.",
    para1: "Avelion trades waterproofing and insulation as principal — HDPE membrane, bituminous systems, and thermal insulation on one commercial invoice. For projects ordering waterproofing alongside cement and steel, Avelion consolidates all categories under one multi-category quotation.",
    para2: "KEBS and CE certification is coordinated pre-shipment. SGS inspection at Beijing factories is managed as standard.",
  },
  rfqHeadline: "Request a Waterproofing & Insulation Quotation",
  rfqSubtext: "Specify membrane type, thickness, area (sqm), insulation board specification, and destination port.",
};

const constructionChemicals: CategoryPageData = {
  metaDescription:
    "Admixtures, tile adhesives, epoxy grouts, and sealants from Sika, BASF, Mapei manufacturing in China. SASO, CE certified. Avelion trades as principal.",
  headline: "Construction Chemicals.\nGlobal Brands. Factory-Gate Pricing.",
  intro:
    "Avelion delivers admixtures, tile adhesives, epoxy grouts, and sealants for construction projects across East Africa and the GCC. We contract as principal with manufacturers including Sika China, BASF Construction Chemicals, and Mapei China.",
  categoryId: "12",
  factoryCount: 4,
  factoryRegions: "Shanghai, Guangzhou, Nanjing",
  productTypes: [
    { name: "Concrete Admixtures", description: "High-range water reducers, retarders, accelerators, and shrinkage-reducing admixtures for concrete.", specs: ["HRWR · Retarder · Accelerator", "EN 934-2 · ASTM C494", "Liquid & powder form", "Ready-mix & precast grade", "Dosage 0.5–2% by binder weight"] },
    { name: "Tile Adhesives & Grouts", description: "C2TE and C2TES1 tile adhesives for large-format porcelain. Epoxy grout for swimming pools and hygienic environments.", specs: ["C2TE · C2TES1 EN 12004", "For large-format up to 3 m²", "Epoxy grout EN 13888", "Pool-grade rated", "20 kg bags"] },
    { name: "Epoxy & Polyurethane Sealants", description: "Industrial sealants for expansion joints, construction joints, and facade sealing.", specs: ["Two-part epoxy · PU sealant", "Movement capacity ±25%", "Paintable grades", "Chemical-resistant option", "Cartridges & bulk"] },
    { name: "Curing Compounds & Surface Treatments", description: "Membrane-forming curing compounds and surface hardeners for concrete.", specs: ["EN 934-4 compliant", "Clear & white pigmented", "Loss of water < 40g/m²", "Water-based & solvent-based", "4L–200L packing"] },
  ],
  applications: [
    { icon: "infrastructure", title: "Infrastructure & Civil Works", description: "Admixtures and curing compounds for bridge decks, mass concrete, and precast infrastructure across East Africa." },
    { icon: "hospitality", title: "Tile & Stone Installation", description: "C2TES1 adhesives and epoxy grouts for large-format porcelain and marble installation in hotel fit-out projects." },
    { icon: "residential", title: "Mass Residential Construction", description: "High-volume tile adhesives and grouts for government housing programmes across East Africa." },
  ],
  certifications: [
    { code: "CE", name: "European Conformity", jurisdiction: "EU · GCC", note: "EN 12004 (tile adhesives), EN 934-2 (admixtures)" },
    { code: "SASO", name: "Saudi Arabia Standards Organisation", jurisdiction: "Saudi Arabia", note: "SASO construction chemicals standard" },
  ],
  relatedSlugs: ["tiles-surfaces", "waterproofing-insulation", "cement-clinker"],
  whyAvelion: {
    headline: "Global brands, factory-gate pricing, one invoice.",
    para1: "Avelion contracts with Sika China, BASF Construction Chemicals, Mapei China, and Sobute as principal trader — issuing the commercial invoice and managing shipment documentation. For projects ordering tiles alongside tile adhesive and grout, Avelion consolidates all on one multi-category quotation.",
    para2: "CE and SASO certification is coordinated as part of the standard order process. Construction chemicals are frequently added to steel, cement, or tile orders at no incremental logistics cost.",
  },
  rfqHeadline: "Request a Construction Chemicals Quotation",
  rfqSubtext: "Specify admixture or chemical type, approximate quantity, and project type. Indicative quotation in 5 business days.",
};

const solarGreenTech: CategoryPageData = {
  metaDescription:
    "Monocrystalline solar panels, hybrid inverters, mounting systems, and battery storage from Jiangsu and Zhejiang. CE, IEC certified. Avelion trades as principal.",
  headline: "Solar & Green Tech.\nIEC Certified.\nFactory-Gate Pricing.",
  intro:
    "Avelion delivers mono and polycrystalline solar panels, hybrid inverters, roof and ground mounting systems, and lithium battery storage for commercial and government solar projects across East Africa, the GCC, and South Asia.",
  categoryId: "13",
  factoryCount: 1,
  factoryRegions: "Jiangsu, Zhejiang (Solar Factory Network)",
  productTypes: [
    { name: "Monocrystalline Solar Panels", description: "High-efficiency mono PERC and bifacial panels for commercial and utility-scale installations.", specs: ["400W – 700W+", "Mono PERC · bifacial", "IEC 61215 · IEC 61730", "IP67 junction box", "25-year linear guarantee"] },
    { name: "String & Hybrid Inverters", description: "On-grid string inverters and hybrid inverters with battery input for commercial solar systems.", specs: ["5 kW – 250 kW", "MPPT efficiency > 99%", "IEC 62109-1 / IEC 62109-2", "WiFi monitoring", "10-year warranty"] },
    { name: "Mounting & Racking Systems", description: "Aluminium roof mounting and ground mounting systems for residential, commercial, and utility installations.", specs: ["Aluminium 6005-T5", "Roof: pitched & flat", "Ground: fixed & tracking", "Wind load to 60 m/s", "Galvanised steel option"] },
    { name: "Lithium Battery Storage (LiFePO4)", description: "Lithium iron phosphate battery storage systems for commercial and off-grid solar applications.", specs: ["LiFePO4 chemistry", "5 kWh – 500 kWh", "3000+ cycle life", "BMS included", "IEC 62619 certified"] },
  ],
  applications: [
    { icon: "government", title: "Government & Utility Solar Projects", description: "Utility-scale solar panel supply for government renewable energy programmes across East Africa and South Asia." },
    { icon: "commercial", title: "Commercial Rooftop Solar", description: "Panels, inverters, and mounting systems for commercial building rooftop installations in the GCC and Indian Ocean." },
    { icon: "residential", title: "Residential & Off-Grid Solar", description: "Hybrid systems with battery storage for off-grid and grid-tied residential applications in East Africa." },
  ],
  certifications: [
    { code: "IEC", name: "International Electrotechnical Commission", jurisdiction: "Global", note: "IEC 61215 (panels), IEC 62109 (inverters), IEC 62619 (battery)" },
    { code: "CE", name: "European Conformity", jurisdiction: "EU · GCC", note: "Required for European and some GCC solar project specifications" },
  ],
  relatedSlugs: ["electrical-systems", "architectural-glass", "aluminium-facades"],
  whyAvelion: {
    headline: "Complete solar packages — panels, inverters, mounting, storage.",
    para1: "Avelion trades solar as principal across the full system — panels, inverters, mounting, and battery storage on one commercial invoice. IEC 61215 and IEC 62109 certification is coordinated as part of the order process.",
    para2: "For commercial and government solar projects requiring structural, electrical, and solar categories on one project — Avelion consolidates all under one multi-category quotation.",
  },
  rfqHeadline: "Request a Solar & Green Tech Quotation",
  rfqSubtext: "Specify panel wattage, quantity, inverter size, battery storage requirement, and mounting type. Indicative quotation in 5 business days.",
};

const doorsHardwareJoinery: CategoryPageData = {
  metaDescription:
    "Fire-rated steel doors, architectural hardware, aluminium frames, and automatic door systems. UL/FM, CE certified. Avelion trades as principal.",
  headline: "Doors, Hardware & Joinery.\nFire-Rated to Architectural.\nOne Invoice.",
  intro:
    "Avelion delivers fire-rated steel doors, architectural hardware sets, aluminium door and window frames, and automatic door systems for commercial, hospitality, and residential projects across the GCC and East Africa.",
  categoryId: "14",
  factoryCount: 1,
  factoryRegions: "Guangdong, Zhejiang (Door & Hardware Network)",
  productTypes: [
    { name: "Fire-Rated Steel Doors", description: "UL-listed and FM-approved fire-rated steel doors for hotels, hospitals, and commercial buildings. 30, 60, and 90-minute ratings.", specs: ["30 / 60 / 90 min rating", "UL Listed · FM Approved", "BS 476 Part 22", "Panic hardware option", "Powder coat finish"] },
    { name: "Architectural Hardware Sets", description: "Door handles, locksets, hinges, closers, and exit devices for commercial and hospitality specification.", specs: ["Grade 1 ANSI / BHMA", "SS304 · SS316 · Brass", "Mortise · cylindrical locksets", "Floor spring · overhead closer", "Custom lever & knob design"] },
    { name: "Aluminium Door & Window Frames", description: "Thermally broken aluminium doors and windows for commercial and residential buildings. Powder coat and anodised finish.", specs: ["Thermally broken", "AAMA 2605 powder coat", "Double / triple glazed", "Tilt-turn · casement · sliding", "Custom RAL colour"] },
    { name: "Automatic Door Systems", description: "Sliding, swing, and revolving automatic door systems for commercial entrances and hospitals.", specs: ["Sliding · swing · revolving", "Low-energy & full-power", "EN 16005 safety standard", "IP54 drive unit", "Hold-open fire interface"] },
  ],
  applications: [
    { icon: "hospitality", title: "Hotel Fit-Out", description: "Full door and hardware packages for hotel guest rooms, corridors, and public areas — fire doors, locksets, and closers on one invoice." },
    { icon: "commercial", title: "Commercial & Office Buildings", description: "Architectural hardware and aluminium windows for commercial buildings across the GCC and East Africa." },
    { icon: "government", title: "Hospitals & Government Buildings", description: "Fire-rated doors and automatic systems for hospitals, government offices, and schools." },
  ],
  certifications: [
    { code: "UL/FM", name: "Underwriters Lab / Factory Mutual", jurisdiction: "Global fire-rated", note: "UL Listed fire door assemblies — required for hotel and hospital specification" },
    { code: "CE", name: "European Conformity", jurisdiction: "EU · GCC", note: "EN 16005 (automatic doors), EN 1125 (panic hardware)" },
    { code: "BS 476", name: "British Standard Fire Resistance", jurisdiction: "East Africa · UK", note: "BS 476 Part 22 fire door certification — common in East African specs" },
  ],
  relatedSlugs: ["aluminium-facades", "lighting-systems", "wood-timber-panels"],
  whyAvelion: {
    headline: "Fire-rated doors to architectural hardware — one package.",
    para1: "Avelion trades doors, hardware, and joinery as principal across the full specification — fire-rated steel doors, architectural hardware sets, aluminium frames, and automatic systems on one commercial invoice. UL/FM and BS 476 certification is coordinated pre-production.",
    para2: "For hotel fit-out projects ordering doors alongside tiles, bathroom, and lighting — Avelion consolidates all on one multi-category quotation.",
  },
  rfqHeadline: "Request a Doors & Hardware Quotation",
  rfqSubtext: "Specify door type (fire-rated, standard), hardware grade, quantity, and finish preference. Indicative quotation in 5 business days.",
};

const woodTimberPanels: CategoryPageData = {
  metaDescription:
    "MDF, plywood, solid timber, HPL, and engineered wood from Guangdong, Jiangsu, and Shandong. CE certified. Avelion trades as principal.",
  headline: "Wood, Timber & Panels.\nEngineered to Solid.\nOne Principal Trader.",
  intro:
    "Avelion delivers MDF, structural plywood, solid timber, HPL, and engineered wood panels for fit-out and construction projects across the Indian Ocean, GCC, and Europe. We contract as principal and coordinate CE certification.",
  categoryId: "15",
  factoryCount: 1,
  factoryRegions: "Guangdong, Jiangsu, Shandong (Wood & Panel Network)",
  productTypes: [
    { name: "MDF & HDF Boards", description: "Medium-density and high-density fibreboard for furniture, cabinetry, and interior panelling.", specs: ["3 mm – 30 mm", "E0 · E1 formaldehyde", "EN 622", "Moisture-resistant MR grade", "Pre-laminated option"] },
    { name: "Structural Plywood", description: "Marine-grade and structural plywood for construction, formwork, and marine applications.", specs: ["9 mm – 30 mm", "Marine WBP grade", "EN 314 / BS 1088", "Hardwood face veneer", "F7 / F14 / F17 structural"] },
    { name: "Solid Timber & Engineered Wood", description: "Kiln-dried solid timber and engineered lumber for structural framing and architectural applications.", specs: ["KD19 moisture content", "C16 / C24 graded", "Glulam & LVL options", "Hardwood & softwood", "FSC-certified option"] },
    { name: "HPL & Decorative Panels", description: "High-pressure laminate and decorative wall panels for commercial and hospitality interiors.", specs: ["0.6 mm – 12 mm", "EN 438 standard", "1200+ decor options", "Postforming grade", "Exterior grade HPL"] },
  ],
  applications: [
    { icon: "hospitality", title: "Hotel Interior Fit-Out", description: "MDF, HPL, and engineered wood for hotel room joinery, public area cladding, and F&B fitouts in the Indian Ocean and GCC." },
    { icon: "residential", title: "Residential Furniture & Cabinetry", description: "E0 MDF and pre-laminated panels for residential furniture manufacturing in East Africa and South Asia." },
    { icon: "commercial", title: "Commercial Interiors & Retail", description: "HPL feature walls, timber cladding, and decorative panels for commercial and retail interior fit-out." },
  ],
  certifications: [
    { code: "CE", name: "European Conformity", jurisdiction: "EU · GCC", note: "EN 622 (MDF), EN 636 (plywood), EN 438 (HPL)" },
    { code: "EN", name: "European Norm", jurisdiction: "EU · Global", note: "EN 314 (plywood bond), EN 622-5 (MDF)" },
  ],
  relatedSlugs: ["doors-hardware-joinery", "lighting-systems", "bathroom-sanitary"],
  whyAvelion: {
    headline: "Complete panel and timber packages for interior fit-out.",
    para1: "Avelion trades wood, timber, and panels as principal — MDF, plywood, solid timber, and HPL on one commercial invoice. For interior fit-out projects ordering panels alongside doors, lighting, and bathroom, Avelion combines all categories under one quotation.",
    para2: "CE certification and E0/E1 formaldehyde compliance documentation is coordinated as part of the order process.",
  },
  rfqHeadline: "Request a Wood & Panels Quotation",
  rfqSubtext: "Specify board type, thickness, sheet size, finish, and quantity. Indicative quotation in 5 business days.",
};

// ─────────────────────────────────────────────────────────────────────────────
// Export map — keyed by slug
// ─────────────────────────────────────────────────────────────────────────────

export const CATEGORY_PAGE_DATA: Record<string, CategoryPageData> = {
  "steel-structural":         steelStructural,
  "aluminium-facades":        aluminiumFacades,
  "cement-clinker":           cementClinker,
  "architectural-glass":      architecturalGlass,
  "tiles-surfaces":           tilesSurfaces,
  "stone-marble-exterior":    stoneMarbleExterior,
  "bathroom-sanitary":        bathroomSanitary,
  "plumbing-systems":         plumbingSystems,
  "electrical-systems":       electricalSystems,
  "lighting-systems":         lightingSystems,
  "waterproofing-insulation": waterproofingInsulation,
  "construction-chemicals":   constructionChemicals,
  "solar-green-tech":         solarGreenTech,
  "doors-hardware-joinery":   doorsHardwareJoinery,
  "wood-timber-panels":       woodTimberPanels,
};
