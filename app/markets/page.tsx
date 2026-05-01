import Link from "next/link";
import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/ui/Breadcrumb";
import MarketsClient from "./MarketsClient";

const bcSchema = breadcrumbSchema([
  { label: "Home", href: "/" },
  { label: "Markets" },
]);

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = generatePageMetadata(
  "Market Corridors",
  "Avelion trades into 5 corridors: East Africa, GCC, Indian Ocean, South Asia, and Europe. Mauritius-routed access under COMESA, UAE CEPA, AfCFTA, and India CEPA.",
  "/markets"
);

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MarketsPage() {
  return (
    <>
      {/* JSON-LD BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bcSchema) }}
      />
      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section
        className="relative bg-graphite overflow-hidden py-20 lg:py-32"
        aria-labelledby="markets-hero-heading"
      >
        {/* Diagonal texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #D4A855 0, #D4A855 1px, transparent 0, transparent 50%)",
            backgroundSize: "12px 12px",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Markets" }]}
            variant="light"
          />

          <div className="w-12 h-0.5 bg-copper mb-6" aria-hidden="true" />

          <h1
            id="markets-hero-heading"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight max-w-3xl"
          >
            Five Corridors.{" "}
            <span className="text-copper">Mauritius-Routed Access</span>{" "}
            to Every One.
          </h1>

          <p className="font-body text-base sm:text-lg text-white/70 mt-6 max-w-2xl leading-relaxed">
            Avelion operates under the Mauritius-UAE CEPA, COMESA, SADC, AfCFTA, and
            India-Mauritius CEPA — preferential trade access across 80+ markets from a
            single USD-banking jurisdiction. We trade as principal on every transaction.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-6 py-3 rounded hover:bg-copper-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Get a Quote for Your Corridor
            </Link>
            <Link
              href="/certifications"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-body font-medium text-sm px-6 py-3 rounded hover:border-white/60 hover:bg-white/5 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              View Certifications
            </Link>
          </div>
        </div>
      </section>

      {/* ── Treaty advantage bar ────────────────────────────────────────── */}
      <section
        className="bg-graphite-900 border-y border-copper/20"
        aria-label="Mauritius trade treaty advantages"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 justify-center">
            {[
              { code: "UAE CEPA", note: "Active Jul 2024 · First African signatory" },
              { code: "COMESA FTA", note: "20 African states" },
              { code: "SADC FTA", note: "16 Southern African states" },
              { code: "AfCFTA", note: "54 African countries" },
              { code: "India CEPA", note: "Active 2025 · INR/MUR transactions" },
            ].map(({ code, note }) => (
              <div key={code} className="flex items-center gap-2">
                <span className="font-body text-xs font-bold text-copper border border-copper/40 rounded px-2 py-0.5">
                  {code}
                </span>
                <span className="font-body text-xs text-white/50">{note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tabbed corridor content (Client Component) ──────────────────── */}
      <MarketsClient />

      {/* ── Page-level CTA banner ────────────────────────────────────────── */}
      <section
        className="bg-graphite py-20 lg:py-32 border-t-2 border-copper"
        aria-labelledby="markets-cta-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-body text-xs font-semibold text-copper uppercase tracking-widest mb-4">
            Trade as Principal
          </p>
          <h2
            id="markets-cta-heading"
            className="font-display text-4xl sm:text-5xl font-semibold text-white mb-6"
          >
            One counterparty for every corridor.
            <br />
            <span className="text-copper">One commercial invoice per transaction.</span>
          </h2>
          <p className="font-body text-base text-white/70 max-w-xl mx-auto mb-10">
            Avelion contracts directly with buyers across all five corridors — issuing the
            commercial invoice as exporter of record on every transaction, regardless of
            how many product categories the order includes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 bg-copper text-graphite font-body font-semibold text-sm px-8 py-4 rounded hover:bg-copper-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Submit an RFQ
            </Link>
            <Link
              href="/factory-network"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-body font-medium text-sm px-8 py-4 rounded hover:border-white/60 hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              View Factory Network
            </Link>
          </div>

          {/* Corridor quick-links */}
          <div className="flex flex-wrap gap-3 justify-center mt-12">
            {[
              { label: "East Africa", id: "east-africa" },
              { label: "GCC",         id: "gcc" },
              { label: "Indian Ocean", id: "indian-ocean" },
              { label: "South Asia",   id: "south-asia" },
              { label: "Europe",       id: "europe" },
            ].map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                className="font-body text-xs font-medium text-white/50 border border-white/20 rounded-full px-4 py-1.5 hover:text-white hover:border-white/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
              >
                {label}
              </a>
            ))}
            <Link
              href="/get-a-quote"
              className="font-body text-xs font-semibold text-copper border border-copper/40 rounded-full px-4 py-1.5 hover:bg-copper/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            >
              Submit RFQ →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
