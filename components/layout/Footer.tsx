import Link from "next/link";
import { CATEGORIES } from "@/types/index";

const MARKET_LINKS = [
  { label: "East Africa", href: "/markets#east-africa" },
  { label: "GCC (Gulf)", href: "/markets#gcc" },
  { label: "Indian Ocean", href: "/markets#indian-ocean" },
  { label: "South Asia", href: "/markets#south-asia" },
  { label: "Europe", href: "/markets#europe" },
];

const COMPANY_LINKS = [
  { label: "About Avelion", href: "/about" },
  { label: "Factory Network", href: "/factory-network" },
  { label: "Certifications", href: "/certifications" },
  { label: "Get a Quote", href: "/get-a-quote" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-graphite" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      {/* ── CTA strip ─────────────────────────────────────────────────────── */}
      <div className="border-b border-copper/20 bg-graphite-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row lg:px-12">
          <div>
            <p className="font-display text-xl font-semibold text-white">
              Ready to submit an RFQ?
            </p>
            <p className="mt-1 font-body text-sm text-white/60">
              Submit your RFQ — indicative quotation within 5 business days.
            </p>
          </div>
          <Link
            href="/get-a-quote"
            className="inline-flex min-h-[48px] flex-shrink-0 items-center justify-center rounded bg-copper px-8 font-body text-sm font-semibold text-graphite transition-colors hover:bg-copper-400 active:bg-copper-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-900"
          >
            Submit RFQ
          </Link>
        </div>
      </div>

      {/* ── Main footer grid ──────────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Column 1 — Company */}
          <div>
            <div className="mb-6 flex items-center gap-2">
              <span className="h-5 w-[3px] rounded-full bg-copper" aria-hidden="true" />
              <span className="font-display text-lg font-semibold text-white">Avelion</span>
            </div>
            <p className="font-body text-sm leading-relaxed text-white/50">
              International construction materials trading company. We trade as
              principal — one counterparty, one invoice, one inspection.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <a
                href="mailto:contact@avelion.mu"
                className="font-body text-sm text-copper/80 hover:text-copper focus-visible:outline-none focus-visible:underline"
              >
                contact@avelion.mu
              </a>
              <a
                href="https://wa.me/message/avelion"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-body text-sm text-copper/80 hover:text-copper focus-visible:outline-none focus-visible:underline"
                aria-label="Contact Avelion on WhatsApp"
              >
                {/* WhatsApp icon */}
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Column 2 — Categories (first 8) */}
          <div>
            <h3 className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-copper">
              Products
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="font-body text-sm text-white/60 transition-colors duration-200 hover:text-copper focus-visible:outline-none focus-visible:underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="font-body text-sm font-medium text-copper/80 hover:text-copper focus-visible:outline-none focus-visible:underline"
                >
                  All 15 categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Markets */}
          <div>
            <h3 className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-copper">
              Markets
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {MARKET_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/60 transition-colors duration-200 hover:text-copper focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mb-4 mt-8 font-body text-xs font-semibold uppercase tracking-widest text-copper">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5" role="list">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/60 transition-colors duration-200 hover:text-copper focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact & Trade info */}
          <div>
            <h3 className="mb-4 font-body text-xs font-semibold uppercase tracking-widest text-copper">
              Trade Information
            </h3>
            <ul className="flex flex-col gap-3" role="list">
              {[
                ["Incoterms", "FOB · CFR · CIF · DDP"],
                ["Payment", "LC at sight · TT advance"],
                ["Lead time", "8–14 weeks FOB"],
                ["Inspection", "SGS · Bureau Veritas"],
                ["Currency", "USD"],
                ["Jurisdiction", "Republic of Mauritius"],
              ].map(([label, value]) => (
                <li key={label}>
                  <span className="font-body text-xs font-semibold text-white/60">
                    {label}
                  </span>
                  <p className="font-body text-sm text-white/70">{value}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar — registration + legal ─────────────────────────────── */}
      <div className="border-t border-white/10 bg-graphite-900">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left lg:px-12">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <p className="font-body text-xs text-white/50">
              © {year} Avelion Construction Supply Ltd. All rights reserved.
            </p>
            <span className="hidden text-white/20 sm:inline" aria-hidden="true">·</span>
            <p className="font-body text-xs text-white/50">
              Incorporated in the Republic of Mauritius · Principal Trading Company
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p className="hidden font-body text-xs text-white/50 lg:block">
              All transactions governed by ICC Incoterms 2020. Products priced in USD.
            </p>
            <div className="flex items-center justify-center gap-4 text-xs text-white/50">
              <Link href="/privacy" className="hover:text-copper focus-visible:outline-none focus-visible:underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-copper focus-visible:outline-none focus-visible:underline">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
