import Link from "next/link";

const CERTIFICATIONS = [
  { code: "SASO", name: "Saudi Arabia Standards Organisation", region: "GCC" },
  { code: "ESMA", name: "Emirates Authority for Standardisation", region: "UAE" },
  { code: "KEBS", name: "Kenya Bureau of Standards", region: "East Africa" },
  { code: "CE", name: "European Conformity", region: "EU · GCC" },
  { code: "IEC", name: "International Electrotechnical Commission", region: "Global" },
  { code: "GSO", name: "Gulf Standards Organisation", region: "GCC collective" },
  { code: "ASTM", name: "American Society for Testing & Materials", region: "Global" },
  { code: "EN", name: "European Norm", region: "EU" },
  { code: "UL/FM", name: "Underwriters Lab / Factory Mutual", region: "Fire-rated" },
  { code: "BS 476", name: "British Standard fire resistance", region: "East Africa" },
];

export default function CertificationsStrip() {
  return (
    <section
      className="bg-white py-24 lg:py-32"
      aria-labelledby="certs-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header row */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-copper">
              Certification Standards
            </p>
            <h2
              id="certs-heading"
              className="font-display text-3xl font-bold text-graphite lg:text-4xl"
            >
              Your destination. Our documentation.
            </h2>
          </div>
          <Link
            href="/certifications"
            className="flex-shrink-0 font-body text-sm font-semibold text-copper underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            Full standards guide →
          </Link>
        </div>

        {/* Certification badges */}
        <div className="flex flex-wrap gap-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.code}
              className="flex flex-col rounded-lg border border-copper/20 bg-ivory px-5 py-3"
            >
              <span className="font-body text-base font-bold text-graphite">
                {cert.code}
              </span>
              <span className="mt-0.5 font-body text-[10px] text-steel">
                {cert.region}
              </span>
            </div>
          ))}
        </div>

        {/* Description + CTA */}
        <div className="mt-10 flex flex-col gap-6 rounded-lg border border-copper/15 bg-ivory p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl font-body text-sm leading-relaxed text-steel">
            Avelion coordinates compliance documentation — SASO for Saudi Arabia,
            ESMA for UAE, KEBS for East Africa — as part of the standard order
            process. Specification compliance is confirmed before production begins.
          </p>
          <Link
            href="/get-a-quote"
            className="flex-shrink-0 inline-flex min-h-[44px] items-center justify-center rounded bg-copper px-6 font-body text-sm font-bold uppercase tracking-widest text-graphite transition-colors duration-200 hover:bg-copper-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
          >
            Include in RFQ
          </Link>
        </div>
      </div>
    </section>
  );
}
