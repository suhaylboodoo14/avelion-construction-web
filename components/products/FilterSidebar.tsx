"use client";

import type { SearchFilters } from "@/lib/search";

// ─── Filter option sets ───────────────────────────────────────────────────────

const CORRIDOR_OPTIONS = [
  { id: "east-africa",  label: "East Africa" },
  { id: "gcc",          label: "GCC" },
  { id: "indian-ocean", label: "Indian Ocean" },
  { id: "south-asia",   label: "South Asia" },
  { id: "europe",       label: "Europe" },
] as const;

const CERT_OPTIONS = [
  { code: "SASO",  label: "SASO — Saudi Arabia" },
  { code: "ESMA",  label: "ESMA — UAE" },
  { code: "KEBS",  label: "KEBS — East Africa" },
  { code: "CE",    label: "CE — Europe / GCC" },
  { code: "IEC",   label: "IEC — Global electrical" },
  { code: "Other", label: "Other" },
] as const;

const PRODUCT_TYPE_OPTIONS = [
  { id: "anchor",  label: "Anchor — volume & infrastructure", sub: "Steel, Cement, Plumbing, Electrical, Waterproofing" },
  { id: "premium", label: "Premium — margin & fit-out",       sub: "Stone, Tiles, Bathroom, Lighting, Glass, Doors" },
] as const;

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-steel-light pb-5">
      <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-copper mb-3">
        {title}
      </p>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function CheckItem({
  checked,
  onChange,
  label,
  sub,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  sub?: string;
}) {
  return (
    <label className="flex items-start gap-2.5 cursor-pointer group">
      <div className="relative flex-shrink-0 mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="peer sr-only"
        />
        <div className={[
          "h-4 w-4 rounded border transition-colors",
          checked
            ? "bg-copper border-copper"
            : "border-steel-light bg-white group-hover:border-copper/50",
        ].join(" ")}>
          {checked && (
            <svg className="h-4 w-4 text-graphite p-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      <div>
        <span className={`font-body text-sm leading-tight ${checked ? "text-graphite font-medium" : "text-steel group-hover:text-graphite"}`}>
          {label}
        </span>
        {sub && (
          <p className="font-body text-xs text-steel/60 mt-0.5 leading-snug">{sub}</p>
        )}
      </div>
    </label>
  );
}

// ─── FilterSidebar ────────────────────────────────────────────────────────────

interface FilterSidebarProps {
  filters: SearchFilters;
  onChange: (next: SearchFilters) => void;
  /** Total results count for header display */
  resultCount: number;
}

function toggle<T>(arr: T[], item: T): T[] {
  return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
}

export default function FilterSidebar({ filters, onChange, resultCount }: FilterSidebarProps) {
  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.corridors.length > 0 ||
    filters.certifications.length > 0 ||
    filters.productTypes.length > 0;

  return (
    <aside aria-label="Product filters" className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="font-body text-sm font-semibold text-graphite">
          Filters
          {hasActiveFilters && (
            <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-copper text-[10px] font-bold text-graphite">
              {[filters.categories, filters.corridors, filters.certifications, filters.productTypes]
                .reduce((sum, arr) => sum + arr.length, 0)}
            </span>
          )}
        </p>
        {hasActiveFilters && (
          <button
            onClick={() => onChange({ categories: [], corridors: [], certifications: [], productTypes: [] })}
            className="font-body text-xs font-medium text-copper underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded"
          >
            Clear all
          </button>
        )}
      </div>

      <p className="font-body text-xs text-steel -mt-3">
        {resultCount} {resultCount === 1 ? "category" : "categories"} found
      </p>

      {/* Target corridor */}
      <FilterGroup title="Target corridor">
        {CORRIDOR_OPTIONS.map(({ id, label }) => (
          <CheckItem
            key={id}
            checked={filters.corridors.includes(id)}
            onChange={() => onChange({ ...filters, corridors: toggle(filters.corridors, id) })}
            label={label}
          />
        ))}
      </FilterGroup>

      {/* Product type */}
      <FilterGroup title="Product type">
        {PRODUCT_TYPE_OPTIONS.map(({ id, label, sub }) => (
          <CheckItem
            key={id}
            checked={filters.productTypes.includes(id)}
            onChange={() => onChange({ ...filters, productTypes: toggle(filters.productTypes, id) })}
            label={label}
            sub={sub}
          />
        ))}
      </FilterGroup>

      {/* Certifications */}
      <FilterGroup title="Certifications">
        {CERT_OPTIONS.map(({ code, label }) => (
          <CheckItem
            key={code}
            checked={filters.certifications.includes(code)}
            onChange={() => onChange({ ...filters, certifications: toggle(filters.certifications, code) })}
            label={label}
          />
        ))}
      </FilterGroup>
    </aside>
  );
}
