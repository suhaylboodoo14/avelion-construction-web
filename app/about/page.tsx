import Link from "next/link";
import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/performance";
import Breadcrumb from "@/components/ui/Breadcrumb";
import HowItWorks from "@/components/home/HowItWorks";

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = generatePageMetadata(
  "About Avelion",
  "Avelion Construction Supply Ltd is an international construction materials trading company registered in Mauritius. We trade as principal — one counterparty, one invoice, one inspection.",
  "/about"
);

// ─── Principal trader definition items ───────────────────────────────────────

const PRINCIPAL_TRADER_ITEMS = [
  {
    number: "01",
    title: "Avelion contracts directly with the buyer",
    description:
      "The commercial agreement is between Avelion and the buyer. Not between the buyer and a factory. Not between the buyer and a network of undisclosed principals. Avelion is the counterparty.",
  },
  {
    number: "02",
    title: "Avelion issues the commercial invoice",
    description:
      "Every transaction produces one commercial invoice — issued by Avelion Construction Supply Ltd as exporter of record. The invoice is the instrument for Letters of Credit, trade finance, and customs clearance.",
  },
  {
    number: "03",
    title: "Avelion manages the full supply transaction",
    description:
      "Factory selection, pre-production certification coordination, SGS or Bureau Veritas pre-shipment inspection, shipping documentation, and Bill of Lading management — all under Avelion's responsibility.",
  },
  {
    number: "04",
    title: "One counterparty regardless of category count",
    description:
      "Whether the project requires one product category or fifteen, the buyer deals with Avelion alone. One RFQ, one contract, one inspection, one set of documentation, one delivery relationship.",
  },
];

// ─── Mauritius advantages ─────────────────────────────────────────────────────

const MAURITIUS_ADVANTAGES = [
  {
    title: "Mauritius-UAE CEPA",
    detail: "Active July 2024",
    description:
      "The first bilateral trade agreement between the UAE and any African country — providing Avelion with preferential access to the world's most active construction procurement corridor.",
  },
  {
    title: "COMESA & AfCFTA",
    detail: "54+ African markets",
    description:
      "COMESA FTA membership covers 20 African states; AfCFTA participation covers 54 countries. East Africa and Southern Africa corridor orders benefit from preferential tariff treatment routed through Mauritius.",
  },
  {
    title: "India-Mauritius CEPA",
    detail: "Active 2025",
    description:
      "Enables cross-border national currency transactions between India and Mauritius — reducing FX friction and LC overhead on South Asia corridor orders.",
  },
  {
    title: "USD Banking & Freeport",
    detail: "Letters of Credit from tier-1 banks",
    description:
      "Full USD trade finance capability — Letters of Credit, performance bonds, and telegraphic transfers — from Mauritius-based tier-1 banks. Freeport Zone bonded warehouse and re-export capability.",
  },
  {
    title: "UTC+4 Time Zone",
    detail: "China AM + Gulf and East Africa business hours",
    description:
      "Mauritius overlaps Chinese morning hours and Gulf and East African business hours in the same working day — enabling same-day coordination across the full supply chain.",
  },
  {
    title: "15% Corporate Tax",
    detail: "No capital gains. No dividend withholding.",
    description:
      "The lowest corporate tax rate in Africa. No capital gains tax. No withholding tax on dividends. Ranked the most stable jurisdiction on the continent — World Bank Doing Business 2025.",
  },
];

// ─── Leadership ──────────────────────────────────────────────────────────────

const DIRECTOR = {
  name: "Dr. Mohammad Suhayl Qadr Boodoo",
  title: "Founder & Director",
  bio: "Avelion was founded with a specific commercial thesis: that there exists a structural gap between China's surplus manufacturing capacity and the demand of fast-growing construction markets in East Africa, the Gulf, and the Indian Ocean — and that a professionally organised, Mauritius-based principal trading company is the right instrument to bridge that gap. The Republic of Mauritius offers the jurisdiction, the treaty framework, and the financial infrastructure to operate this model at scale.",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      {/* ── 1. Hero ────────────────────────────────────────────────────── */}
      <section
        className="relative bg-navy overflow-hidden py-24 lg:py-32"
        aria-labelledby="about-hero-heading"
      >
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
            items={[{ label: "Home", href: "/" }, { label: "About" }]}
            variant="light"
          />

          <div className="w-12 h-0.5 bg-gold mb-8" aria-hidden="true" />

          {/* Company identity block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <p className="font-body text-xs font-semibold text-gold/80 uppercase tracking-widest mb-4">
                Avelion Construction Supply Ltd
              </p>
              <h1
                id="about-hero-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight"
              >
                International Construction Materials{" "}
                <span className="text-gold">Trading Company</span>
              </h1>
              <p className="font-body text-base sm:text-lg text-white/70 mt-6 leading-relaxed">
                Registered in the Republic of Mauritius. Operating across East Africa,
                the GCC, the Indian Ocean, South Asia, and Europe. Trading as principal
                on every transaction.
              </p>
            </div>

            {/* Identity panel */}
            <div className="bg-navy-800 border border-gold/20 rounded-lg p-6">
              <dl className="flex flex-col gap-4">
                {[
                  { label: "Legal name",   value: "Avelion Construction Supply Ltd" },
                  { label: "Identity",     value: "International Construction Materials Trading Company" },
                  { label: "Jurisdiction", value: "Republic of Mauritius" },
                  { label: "Director",     value: DIRECTOR.name },
                  { label: "Contact",      value: "contact@avelion.mu" },
                  { label: "Website",      value: "www.avelion.mu" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex gap-4">
                    <dt className="font-body text-xs font-semibold text-white/40 uppercase tracking-wider w-24 flex-shrink-0 pt-0.5">
                      {label}
                    </dt>
                    <dd className="font-body text-sm text-white/80">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Commercial thesis pull-quote ──────────────────────────── */}
      <section
        className="bg-navy-800 border-y border-gold/20 py-20 lg:py-28"
        aria-labelledby="thesis-heading"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-body text-xs font-semibold text-gold uppercase tracking-widest mb-10">
            The Commercial Thesis
          </p>

          {/* Pull-quote */}
          <blockquote aria-labelledby="thesis-heading">
            <p
              id="thesis-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight"
            >
              &ldquo;China has the capacity.
              <br className="hidden sm:block" />
              Our markets have the demand.
              <br className="hidden sm:block" />
              <span className="text-gold">
                Avelion is the organised, professional,
                <br className="hidden lg:block" />
                accountable trading channel between them.&rdquo;
              </span>
            </p>
          </blockquote>

          <div className="mt-12 max-w-3xl mx-auto flex flex-col gap-6 text-left">
            <p className="font-body text-base text-white/70 leading-relaxed">
              Chinese manufacturing overcapacity is a structural condition, not a cyclical
              one — the result of a domestic real estate collapse that has permanently
              redirected production capacity toward export markets. US and EU anti-dumping
              tariffs are accelerating this redirection toward Africa and the Gulf, where
              construction demand is growing fastest.
            </p>
            <p className="font-body text-base text-white/70 leading-relaxed">
              Gulf Vision 2030 programmes and East Africa&apos;s $73 billion infrastructure
              pipeline represent the largest demand concentration in the world for exactly
              the categories where Chinese manufacturing has achieved global price
              leadership. The structural gap between this capacity and this demand — and
              the absence of a dominant, organised, multi-category trading company to
              bridge it — is the commercial foundation of Avelion.
            </p>
            <p className="font-body text-base text-white/70 leading-relaxed">
              Mauritius provides the financial infrastructure, treaty framework, and
              jurisdiction to operate this model at scale: UAE CEPA, COMESA, AfCFTA,
              India CEPA, USD banking, and the lowest corporate tax rate in Africa —
              all from a single, stable jurisdiction.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. Principal trader definition ───────────────────────────── */}
      <section
        className="bg-stone-50 py-20"
        aria-labelledby="principal-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left — definition header */}
            <div className="lg:col-span-2">
              <p className="font-body text-xs font-semibold text-gold uppercase tracking-widest mb-4">
                What &ldquo;Principal Trader&rdquo; Means
              </p>
              <h2
                id="principal-heading"
                className="font-display text-3xl sm:text-4xl font-semibold text-navy leading-tight"
              >
                Avelion is not a trading desk.
                <br />
                Not a sourcing platform.
                <br />
                <span className="text-gold">The counterparty.</span>
              </h2>
              <p className="font-body text-base text-dark mt-6 leading-relaxed">
                The distinction matters commercially. When Avelion issues the commercial
                invoice, the buyer has one entity to negotiate with, one entity on the
                Letter of Credit, one entity responsible for delivery — and one entity
                to hold accountable.
              </p>
              <div className="mt-8">
                <Link
                  href="/get-a-quote"
                  className="inline-flex items-center gap-2 bg-navy text-white font-body font-semibold text-sm px-6 py-3 rounded hover:bg-navy-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  Submit an RFQ
                </Link>
              </div>
            </div>

            {/* Right — numbered items */}
            <div className="lg:col-span-3">
              <ol className="flex flex-col gap-0" role="list">
                {PRINCIPAL_TRADER_ITEMS.map((item, index) => (
                  <li
                    key={item.number}
                    className={[
                      "flex gap-5 py-6",
                      index < PRINCIPAL_TRADER_ITEMS.length - 1
                        ? "border-b border-mid"
                        : "",
                    ].join(" ")}
                  >
                    <span
                      className="font-display text-3xl font-semibold text-gold/30 leading-none flex-shrink-0 w-10"
                      aria-hidden="true"
                    >
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-body text-sm font-semibold text-navy mb-2">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-dark leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Director statement ─────────────────────────────────────── */}
      <section className="bg-white py-20 border-t border-mid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-body text-xs font-semibold text-gold uppercase tracking-widest mb-6">
              Founder&apos;s Note
            </p>
            <blockquote>
              <p className="font-display text-xl sm:text-2xl font-semibold text-navy leading-relaxed italic mb-6">
                &ldquo;{DIRECTOR.bio}&rdquo;
              </p>
              <footer>
                <p className="font-body text-sm font-semibold text-navy">{DIRECTOR.name}</p>
                <p className="font-body text-xs text-dark mt-0.5">{DIRECTOR.title}, Avelion Construction Supply Ltd</p>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── 5. Mauritius advantage ────────────────────────────────────── */}
      <section
        className="bg-white py-20 border-t border-mid"
        aria-labelledby="mauritius-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="font-body text-xs font-semibold text-gold uppercase tracking-widest mb-3">
              The Mauritius Advantage
            </p>
            <h2
              id="mauritius-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-navy"
            >
              Why Mauritius. Why it matters.
            </h2>
            <p className="font-body text-base text-dark mt-4 max-w-2xl">
              Avelion is incorporated in the Republic of Mauritius — not as a tax
              convenience, but because Mauritius provides the only jurisdiction that
              simultaneously holds treaty access to the GCC, East Africa, South Asia,
              and Europe from a single USD-banking hub.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {MAURITIUS_ADVANTAGES.map((adv) => (
              <div
                key={adv.title}
                className="bg-stone-50 border border-mid rounded-lg p-6 flex flex-col gap-3 hover:border-gold/40 transition-colors"
              >
                <div>
                  <h3 className="font-body text-sm font-semibold text-navy">{adv.title}</h3>
                  <p className="font-body text-xs font-medium text-gold mt-0.5">{adv.detail}</p>
                </div>
                <p className="font-body text-xs text-dark leading-relaxed">{adv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. How it works (reused from homepage) ───────────────────── */}
      <HowItWorks />

      {/* ── 7. Closing CTA banner ─────────────────────────────────────── */}
      <section
        className="bg-navy py-20 border-t-2 border-gold"
        aria-labelledby="about-cta-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-body text-xs font-semibold text-gold uppercase tracking-widest mb-4">
            Ready to Trade
          </p>
          <h2
            id="about-cta-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-white mb-6"
          >
            One invoice.
            <br />
            <span className="text-gold">One relationship. Regardless of category count.</span>
          </h2>
          <p className="font-body text-base text-white/70 max-w-xl mx-auto mb-10">
            Submit an RFQ and Avelion will respond with an indicative quotation within
            5 business days — covering every product category your project requires,
            on one commercial invoice issued as principal trader.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 bg-gold text-navy font-body font-semibold text-sm px-8 py-4 rounded hover:bg-gold-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Submit an RFQ
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-body font-medium text-sm px-8 py-4 rounded hover:border-white/60 hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              Browse 15 Categories
            </Link>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 pt-10 border-t border-white/10 max-w-2xl mx-auto">
            {[
              { label: "Acknowledgement",     value: "Within 24 hours" },
              { label: "Indicative quotation", value: "Within 5 business days" },
              { label: "Standard lead time",  value: "8–14 weeks FOB" },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <dt className="font-body text-xs text-white/40 uppercase tracking-wider">{label}</dt>
                <dd className="font-body text-sm font-semibold text-white mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
