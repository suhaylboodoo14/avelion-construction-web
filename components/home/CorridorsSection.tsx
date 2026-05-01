"use client";

import Link from "next/link";
import { useState } from "react";

const CORRIDORS = [
  {
    id: "east-africa",
    name: "East Africa",
    flag: "🌍",
    countries: ["Kenya", "Tanzania", "Ethiopia", "Mozambique", "Angola", "Rwanda", "Uganda", "Zambia"],
    opportunity:
      "East Africa's infrastructure spend is forecast to reach $73 billion by 2028. Government-led road, housing, and energy programmes are driving sustained bulk demand for structural materials, cement, electrical systems, and waterproofing.",
    tradeNote:
      "Avelion routes through Mauritius under the COMESA and AfCFTA frameworks — providing preferential or zero-tariff access to 20 African states. Preferred port: Mombasa. Transit time from China: 24–28 days.",
    priorityCategories: [
      "Steel & Structural",
      "Cement & Clinker",
      "Tiles & Surfaces",
      "Plumbing Systems",
      "Electrical Systems",
      "Waterproofing & Insulation",
      "Construction Chemicals",
    ],
    certifications: ["KEBS", "CE", "IEC"],
  },
  {
    id: "gcc",
    name: "GCC (Gulf)",
    flag: "🏗️",
    countries: ["Saudi Arabia", "UAE", "Qatar", "Oman", "Kuwait"],
    opportunity:
      "Saudi Vision 2030 and UAE's Expo legacy pipeline are sustaining the world's densest concentration of premium construction projects. Demand is concentrated in fit-out materials — facades, stone, glass, bathroom, lighting — where Avelion's margin profile is strongest.",
    tradeNote:
      "Avelion operates under the Mauritius-UAE CEPA (active July 2024) — the first African country with a CEPA with the UAE. SASO and ESMA certification coordination is managed as part of the standard order process. Preferred port: Jebel Ali. Transit: 18–22 days.",
    priorityCategories: [
      "Aluminium & Facades",
      "Architectural Glass",
      "Tiles & Surfaces",
      "Stone, Marble & Exterior",
      "Bathroom & Sanitary",
      "Lighting Systems",
      "Doors, Hardware & Joinery",
      "Solar & Green Tech",
    ],
    certifications: ["SASO", "ESMA", "GSO", "CE"],
  },
  {
    id: "indian-ocean",
    name: "Indian Ocean",
    flag: "🏝️",
    countries: ["Mauritius", "Seychelles", "Maldives", "Sri Lanka"],
    opportunity:
      "The Indian Ocean corridor is Avelion's highest-margin corridor. Luxury hospitality and private villa development in Mauritius, Maldives, and Seychelles commands premium specifications — stone & marble, bespoke bathroom fittings, architectural lighting, and aluminium facades.",
    tradeNote:
      "Avelion is domiciled in Mauritius — the hub of this corridor. Port Louis offers direct shipping lines from Chinese ports. USD banking, Freeport Zone re-export capability, and the Mauritius Freeport Authority structure give maximum flexibility.",
    priorityCategories: [
      "Stone, Marble & Exterior",
      "Tiles & Surfaces",
      "Bathroom & Sanitary",
      "Lighting Systems",
      "Aluminium & Facades",
      "Wood, Timber & Panels",
      "Doors, Hardware & Joinery",
    ],
    certifications: ["CE", "IEC"],
  },
  {
    id: "south-asia",
    name: "South Asia",
    flag: "🏙️",
    countries: ["Pakistan", "India", "Bangladesh", "Nepal"],
    opportunity:
      "South Asia's urban construction boom — driven by population growth, infrastructure backlog, and housing demand — is creating high-volume demand for anchor categories: steel, cement, glass, and electrical systems.",
    tradeNote:
      "The India-Mauritius CEPA (active 2025) enables cross-border national currency transactions. Avelion routes via Nhava Sheva (Mumbai) for India and Pakistan. Transit time from China: 14–18 days.",
    priorityCategories: [
      "Steel & Structural",
      "Cement & Clinker",
      "Architectural Glass",
      "Electrical Systems",
      "Solar & Green Tech",
      "Plumbing Systems",
    ],
    certifications: ["IEC", "CE", "ASTM"],
  },
  {
    id: "europe",
    name: "Europe",
    flag: "🏛️",
    countries: ["UK", "France", "Germany", "Netherlands", "Spain", "Italy", "Portugal"],
    opportunity:
      "European buyers seek competitively priced, CE-certified construction materials — particularly premium tiles, natural stone, architectural glass, and solar panels — where Chinese manufacturing has established price leadership without quality compromise.",
    tradeNote:
      "CE marking coordination and EU customs documentation are managed by Avelion. Mauritius's status under the EU GSP framework provides beneficial tariff treatment on qualifying product lines.",
    priorityCategories: [
      "Tiles & Surfaces",
      "Stone, Marble & Exterior",
      "Architectural Glass",
      "Solar & Green Tech",
      "Wood, Timber & Panels",
    ],
    certifications: ["CE", "EN", "ASTM"],
  },
];

// ─── Desktop tab navigation ───────────────────────────────────────────────────

function DesktopTabs({ active, onSelect }: { active: string; onSelect: (id: string) => void }) {
  return (
    <div className="hidden border-b border-graphite/10 lg:block" role="tablist" aria-label="Market corridors">
      <div className="flex gap-0">
        {CORRIDORS.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={active === c.id}
            aria-controls={`panel-${c.id}`}
            id={`tab-${c.id}`}
            onClick={() => onSelect(c.id)}
            className={`relative px-6 py-4 font-body text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 ${
              active === c.id
                ? "text-graphite after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-copper"
                : "text-steel hover:text-graphite"
            }`}
          >
            <span className="mr-2" aria-hidden="true">{c.flag}</span>
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Corridor panel content ───────────────────────────────────────────────────

function CorridorPanel({ corridor }: { corridor: typeof CORRIDORS[number] }) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
      {/* Left: opportunity + trade note */}
      <div className="lg:col-span-2">
        <div className="mb-6 flex flex-wrap gap-2">
          {corridor.countries.map((c) => (
            <span key={c} className="rounded border border-graphite/10 px-2.5 py-1 font-body text-xs text-steel">
              {c}
            </span>
          ))}
        </div>

        <h3 className="mb-3 font-display text-2xl font-bold text-graphite lg:text-3xl">
          {corridor.name}
        </h3>

        <p className="mb-4 font-body text-base leading-relaxed text-steel">
          {corridor.opportunity}
        </p>

        <div className="rounded-lg border border-copper/20 bg-copper/5 p-4">
          <p className="mb-1 font-body text-[10px] font-bold uppercase tracking-widest text-copper">
            Trade route
          </p>
          <p className="font-body text-sm leading-relaxed text-graphite">
            {corridor.tradeNote}
          </p>
        </div>
      </div>

      {/* Right: priority categories + certifications */}
      <div className="flex flex-col gap-6">
        <div>
          <p className="mb-3 font-body text-[10px] font-bold uppercase tracking-widest text-copper/70">
            Priority categories
          </p>
          <ul className="flex flex-col gap-1.5" role="list">
            {corridor.priorityCategories.map((cat) => (
              <li key={cat} className="flex items-center gap-2 font-body text-sm text-graphite">
                <span className="h-1 w-1 flex-shrink-0 rounded-full bg-copper" aria-hidden="true" />
                {cat}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 font-body text-[10px] font-bold uppercase tracking-widest text-copper/70">
            Typical certifications
          </p>
          <div className="flex flex-wrap gap-2">
            {corridor.certifications.map((cert) => (
              <span
                key={cert}
                className="rounded border border-copper/30 px-2.5 py-1 font-body text-xs font-semibold text-copper"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>

        <Link
          href="/get-a-quote"
          className="mt-auto inline-flex min-h-[44px] items-center justify-center rounded bg-copper px-6 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors duration-200 hover:bg-copper-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
        >
          Enquire for {corridor.name}
        </Link>
      </div>
    </div>
  );
}

// ─── Mobile accordion item ────────────────────────────────────────────────────

function AccordionItem({
  corridor,
  isOpen,
  onToggle,
}: {
  corridor: typeof CORRIDORS[number];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-graphite/10">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
      >
        <span className="font-body text-base font-semibold text-graphite">
          <span className="mr-2" aria-hidden="true">{corridor.flag}</span>
          {corridor.name}
        </span>
        <svg
          className={`h-5 w-5 flex-shrink-0 text-copper transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="pb-6">
          <CorridorPanel corridor={corridor} />
        </div>
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function CorridorsSection() {
  const [activeTab, setActiveTab] = useState(CORRIDORS[0].id);
  const [openAccordion, setOpenAccordion] = useState<string | null>(CORRIDORS[0].id);

  const activeCorridorData = CORRIDORS.find((c) => c.id === activeTab)!;

  function toggleAccordion(id: string) {
    setOpenAccordion((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="corridors"
      className="bg-white py-28 lg:py-36"
      aria-labelledby="corridors-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
            Trade Corridors
          </p>
          <h2
            id="corridors-heading"
            className="font-display text-4xl font-bold leading-tight text-graphite lg:text-5xl"
          >
            Five corridors. Mauritius-routed access to every one.
          </h2>
          <p className="mt-4 font-body text-base text-steel">
            Avelion operates under the Mauritius-UAE CEPA, COMESA, SADC, AfCFTA,
            and India-Mauritius CEPA — preferential access across 80+ markets
            from a single USD-banking jurisdiction.
          </p>
        </div>

        {/* Desktop tabs */}
        <DesktopTabs active={activeTab} onSelect={setActiveTab} />

        {/* Desktop panel */}
        <div
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="hidden pt-10 lg:block"
        >
          <CorridorPanel corridor={activeCorridorData} />
        </div>

        {/* Mobile accordion */}
        <div className="lg:hidden">
          {CORRIDORS.map((corridor) => (
            <AccordionItem
              key={corridor.id}
              corridor={corridor}
              isOpen={openAccordion === corridor.id}
              onToggle={() => toggleAccordion(corridor.id)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 border-t border-graphite/10 pt-8 text-center">
          <Link
            href="/markets"
            className="font-body text-sm font-semibold text-copper underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            Explore all corridors in detail →
          </Link>
        </div>
      </div>
    </section>
  );
}
