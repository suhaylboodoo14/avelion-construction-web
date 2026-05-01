import Link from "next/link";

interface CTAItem {
  text: string;
  href: string;
}

interface CTABannerProps {
  headline: string;
  subheadline?: string;
  primaryCTA: CTAItem;
  secondaryCTA?: CTAItem;
  /** "graphite" — graphite bg, white headline, copper subtext, copper button (default)
   *  "copper" — copper/10 bg, graphite headline, dark body, graphite button */
  variant?: "graphite" | "copper";
  /** Optional response commitment row beneath CTAs */
  showCommitments?: boolean;
}

const COMMITMENTS = [
  { label: "Acknowledgement",     value: "Within 24 hours" },
  { label: "Indicative quotation", value: "Within 5 business days" },
  { label: "Standard lead time",   value: "8–14 weeks FOB" },
] as const;

export default function CTABanner({
  headline,
  subheadline,
  primaryCTA,
  secondaryCTA,
  variant = "graphite",
  showCommitments = false,
}: CTABannerProps) {
  const isNavy = variant === "graphite";

  return (
    <section
      className={[
        "relative py-20",
        isNavy ? "bg-graphite" : "bg-copper/10",
      ].join(" ")}
      aria-labelledby="cta-banner-heading"
    >
      {/* Copper top border on graphite variant */}
      {isNavy && (
        <div className="absolute inset-x-0 top-0 h-[3px] bg-copper" aria-hidden="true" />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2
          id="cta-banner-heading"
          className={[
            "font-display text-4xl sm:text-5xl font-semibold mb-4 leading-tight",
            isNavy ? "text-white" : "text-graphite",
          ].join(" ")}
        >
          {headline}
        </h2>

        {/* Subheadline */}
        {subheadline && (
          <p
            className={[
              "font-body text-base max-w-xl mx-auto mb-10 leading-relaxed",
              isNavy ? "text-copper" : "text-steel",
            ].join(" ")}
          >
            {subheadline}
          </p>
        )}

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={primaryCTA.href}
            className={[
              "inline-flex items-center gap-2 font-body font-semibold text-sm px-8 py-4 rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2",
              isNavy
                ? "bg-copper text-graphite hover:bg-copper-400 focus-visible:ring-white"
                : "bg-graphite text-white hover:bg-graphite-900 focus-visible:ring-graphite",
            ].join(" ")}
          >
            {primaryCTA.text}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>

          {secondaryCTA && (
            <Link
              href={secondaryCTA.href}
              className={[
                "inline-flex items-center gap-2 font-body font-medium text-sm px-8 py-4 rounded border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2",
                isNavy
                  ? "border-white/30 text-white hover:border-white/60 hover:bg-white/5 focus-visible:ring-copper"
                  : "border-graphite/30 text-graphite hover:border-graphite hover:bg-graphite/5 focus-visible:ring-graphite",
              ].join(" ")}
            >
              {secondaryCTA.text}
            </Link>
          )}
        </div>

        {/* Response commitments */}
        {showCommitments && (
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-14 pt-10 border-t max-w-2xl mx-auto"
            style={{ borderColor: isNavy ? "rgba(255,255,255,0.1)" : "rgba(10,22,40,0.1)" }}
          >
            {COMMITMENTS.map(({ label, value }) => (
              <div key={label} className="text-center">
                <dt className={`font-body text-xs uppercase tracking-wider ${isNavy ? "text-white/60" : "text-steel"}`}>
                  {label}
                </dt>
                <dd className={`font-body text-sm font-semibold mt-1 ${isNavy ? "text-white" : "text-graphite"}`}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
