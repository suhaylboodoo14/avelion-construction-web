import { z } from "zod";

// ─── Step schemas (used for per-step client validation) ───────────────────────

export const step1Schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  company: z.string().min(1, "Company name is required"),
  email: z.string().email("Please enter a valid email address"),
  whatsapp: z.string().optional().or(z.literal("")),
  country: z.string().min(1, "Please select a country"),
  role: z.enum(
    ["Developer", "Contractor", "MEP Engineer", "Distributor", "Government", "Other"] as const,
    { error: "Please select your role" }
  ),
});

export const step2Schema = z.object({
  categories: z.array(z.string()).min(1, "Please select at least one category"),
  quantity: z.string().min(1, "Please enter a quantity"),
  quantityUnit: z.enum(["tonnes", "sqm", "cartons", "containers", "units", "other"] as const),
  destinationPort: z.string().min(2, "Please enter a destination port"),
  certifications: z.array(z.string()).optional().default([]),
  incoterm: z.enum(["FOB", "CFR", "CIF", "DDP"] as const, {
    error: "Please select an Incoterm",
  }),
  paymentPreference: z.enum(
    ["LC at sight", "TT advance", "Open account", "Other"] as const,
    { error: "Please select a payment preference" }
  ),
});

export const step3Schema = z.object({
  projectTimeline: z.enum(["urgent", "4-8wk", "8-16wk", "6mo+"] as const, {
    error: "Please select a project timeline",
  }),
  notes: z.string().max(2000, "Notes must be under 2000 characters").optional().or(z.literal("")),
  boqFileName: z.string().optional(),
});

// ─── Full schema — server-side validation ────────────────────────────────────

export const rfqSchema = step1Schema.merge(step2Schema).merge(step3Schema);

export type RFQFormData = z.infer<typeof rfqSchema>;
export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;

// ─── Constants ────────────────────────────────────────────────────────────────

export const ROLES = [
  "Developer",
  "Contractor",
  "MEP Engineer",
  "Distributor",
  "Government",
  "Other",
] as const;

export const INCOTERMS = ["FOB", "CFR", "CIF", "DDP"] as const;

export const PAYMENT_OPTIONS = [
  "LC at sight",
  "TT advance",
  "Open account",
  "Other",
] as const;

export const QUANTITY_UNITS = [
  "tonnes",
  "sqm",
  "cartons",
  "containers",
  "units",
  "other",
] as const;

export const TIMELINE_OPTIONS = [
  { value: "urgent", label: "Urgent — under 4 weeks" },
  { value: "4-8wk", label: "4–8 weeks" },
  { value: "8-16wk", label: "8–16 weeks" },
  { value: "6mo+", label: "6+ months" },
] as const;

export const CERTIFICATION_OPTIONS = [
  { code: "SASO", label: "SASO — Saudi Arabia" },
  { code: "ESMA", label: "ESMA — UAE" },
  { code: "KEBS", label: "KEBS — Kenya / East Africa" },
  { code: "CE", label: "CE — European Conformity" },
  { code: "IEC", label: "IEC — Electrical / Solar" },
  { code: "Other", label: "Other (specify in notes)" },
] as const;

export const COUNTRIES = [
  // East Africa
  "Kenya",
  "Tanzania",
  "Ethiopia",
  "Mozambique",
  "Angola",
  "Rwanda",
  "Uganda",
  "Zambia",
  "South Africa",
  "Zimbabwe",
  // GCC
  "Saudi Arabia",
  "United Arab Emirates",
  "Qatar",
  "Oman",
  "Kuwait",
  "Bahrain",
  // Indian Ocean
  "Mauritius",
  "Seychelles",
  "Maldives",
  "Sri Lanka",
  // South Asia
  "India",
  "Pakistan",
  "Bangladesh",
  "Nepal",
  // Europe
  "United Kingdom",
  "France",
  "Germany",
  "Netherlands",
  "Spain",
  "Italy",
  "Portugal",
  // Other
  "Australia",
  "Canada",
  "United States",
  "Other",
].sort();
