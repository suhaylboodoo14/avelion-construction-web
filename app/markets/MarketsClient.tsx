"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CORRIDORS, type CorridorData, type BuyerType } from "@/lib/corridors-data";
import { trackCorridorView } from "@/lib/analytics";

// ─── Buyer type icon ──────────────────────────────────────────────────────────

function BuyerIcon({ type }: { type: string }) {
  switch (type) {
    case "infrastructure":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
        </svg>
      );
    case "hospitality":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      );
    case "mep":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      );
    case "government":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
        </svg>
      );
    case "distributor":
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125v-4.034a3.75 3.75 0 00-.22-1.272l-1.157-3.086a3.75 3.75 0 00-3.499-2.433H8.25a3.75 3.75 0 00-3.5 2.433L3.595 13.13a3.75 3.75 0 00-.22 1.272V17.625c0 .621.504 1.125 1.125 1.125H4.5m16.5 0h-16.5" />
        </svg>
      );
    default: // residential
      return (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
        </svg>
      );
  }
}

// ─── Corridor panel (shown for the active tab) ────────────────────────────────

function CorridorPanel({ corridor }: { corridor: CorridorData }) {
  return (
    <div className="flex flex-col gap-16">

      {/* ── Opportunity hero ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-3">
            {corridor.countries.join(" · ")}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-graphite leading-tight mb-4">
            {corridor.headline}
          </h2>
          <p className="font-body text-base text-steel leading-relaxed">
            {corridor.opportunity}
          </p>
        </div>

        {/* Trade route panel */}
        <div className="bg-graphite rounded-lg p-6 flex flex-col gap-4">
          <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest">
            Trade Route
          </p>
          <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
            <div>
              <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-wider mb-1">Preferred port</p>
              <p className="font-body text-sm text-white">{corridor.tradeRoute.preferredPort}</p>
            </div>
            <div>
              <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-wider mb-1">Transit time</p>
              <p className="font-body text-sm text-white">{corridor.tradeRoute.transitTime}</p>
            </div>
            <div>
              <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-wider mb-1">Trade framework</p>
              <p className="font-body text-xs text-white/70 leading-relaxed">{corridor.tradeRoute.treatyNote}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Buyer types ─────────────────────────────────────────────────── */}
      <div>
        <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-6">
          Ideal Buyer Profiles
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {corridor.buyerTypes.map((buyer: BuyerType) => (
            <div
              key={buyer.type}
              className="bg-ivory border border-steel-light rounded-lg p-5 flex flex-col gap-3 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <span className="flex-shrink-0 w-9 h-9 rounded-full bg-graphite/5 flex items-center justify-center text-graphite">
                  <BuyerIcon type={buyer.icon} />
                </span>
                <h3 className="font-body text-sm font-semibold text-graphite">{buyer.type}</h3>
              </div>
              <p className="font-body text-xs text-steel leading-relaxed">{buyer.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Priority categories ──────────────────────────────────────────── */}
      <div>
        <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-4">
          Priority Categories for This Corridor
        </p>
        <div className="flex flex-wrap gap-2">
          {corridor.priorityCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products/${cat.slug}`}
              className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-graphite bg-graphite/5 border border-graphite/15 rounded-full px-4 py-1.5 hover:bg-graphite hover:text-white hover:border-graphite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              {cat.name}
              <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Compliance note ──────────────────────────────────────────────── */}
      <div>
        <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-4">
          Certification Requirements
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex gap-2 flex-shrink-0">
            {corridor.certifications.map((cert) => (
              <Link
                key={cert}
                href="/certifications"
                className="inline-flex items-center font-body text-sm font-bold text-copper border-2 border-copper rounded px-3 py-1 hover:bg-copper hover:text-graphite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                {cert}
              </Link>
            ))}
          </div>
          <p className="font-body text-sm text-steel leading-relaxed">{corridor.complianceNote}</p>
        </div>
      </div>

      {/* ── Why Avelion ──────────────────────────────────────────────────── */}
      <div className="bg-graphite rounded-lg p-8">
        <div className="w-8 h-0.5 bg-copper mb-5" aria-hidden="true" />
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-copper mb-4">
          {corridor.whyAvelion.headline}
        </h3>
        <p className="font-body text-sm text-white/80 leading-relaxed max-w-3xl">
          {corridor.whyAvelion.paragraph}
        </p>
      </div>

      {/* ── Per-corridor CTA ─────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 border border-copper/30 rounded-lg bg-copper/5">
        <div>
          <p className="font-display text-lg font-semibold text-graphite">{corridor.rfqHeadline}</p>
          <p className="font-body text-sm text-steel mt-1">
            Indicative quotation within 5 business days for standard enquiries.
          </p>
        </div>
        <Link
          href={`/get-a-quote?corridor=${corridor.id}`}
          className="flex-shrink-0 inline-flex items-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-6 py-3 rounded hover:bg-copper-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-graphite"
        >
          Get a Quote
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>

    </div>
  );
}

// ─── Main Markets Client Component ───────────────────────────────────────────

export default function MarketsClient() {
  const [activeId, setActiveId] = useState(CORRIDORS[0].id);

  // Sync active tab with URL hash on mount and hash changes
  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.replace("#", "");
      if (hash && CORRIDORS.some((c) => c.id === hash)) {
        setActiveId(hash);
        // Scroll to top of tab section
        document.getElementById("corridor-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  // Track the initially-visible corridor on mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    const initialId = (hash && CORRIDORS.some((c) => c.id === hash)) ? hash : CORRIDORS[0].id;
    trackCorridorView(initialId);
  }, []);

  function selectTab(id: string) {
    setActiveId(id);
    window.history.replaceState(null, "", `#${id}`);
    trackCorridorView(id);
  }

  return (
    <section id="corridor-tabs" className="scroll-mt-20 bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Tab bar */}
        <div
          role="tablist"
          aria-label="Market corridors"
          className="flex overflow-x-auto gap-0 border-b border-steel-light mb-12 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {CORRIDORS.map((corridor) => {
            const isActive = corridor.id === activeId;
            return (
              <button
                key={corridor.id}
                id={`tab-${corridor.id}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${corridor.id}`}
                onClick={() => selectTab(corridor.id)}
                className={[
                  "flex-shrink-0 px-5 py-4 font-body text-sm font-medium transition-colors duration-200 border-b-2 -mb-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-copper",
                  isActive
                    ? "border-copper text-graphite font-semibold"
                    : "border-transparent text-steel hover:text-graphite hover:border-steel-light",
                ].join(" ")}
              >
                {corridor.shortName}
              </button>
            );
          })}
        </div>

        {/* Active panel */}
        {CORRIDORS.map((corridor) => (
          <div
            key={corridor.id}
            id={`panel-${corridor.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${corridor.id}`}
            hidden={corridor.id !== activeId}
          >
            <CorridorPanel corridor={corridor} />
          </div>
        ))}

      </div>
    </section>
  );
}
