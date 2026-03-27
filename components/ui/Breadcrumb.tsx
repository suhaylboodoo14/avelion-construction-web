import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string; // undefined = current page (no link)
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** "light" = white text on dark bg (default); "dark" = navy text on light bg */
  variant?: "light" | "dark";
}

/**
 * Accessible breadcrumb navigation.
 * Renders structured JSON-LD-friendly markup with aria-label and aria-current.
 */
export default function Breadcrumb({ items, variant = "light" }: BreadcrumbProps) {
  const baseText  = variant === "dark" ? "text-dark"         : "text-white/40";
  const linkText  = variant === "dark" ? "text-navy hover:text-gold" : "text-white/60 hover:text-white";
  const sepText   = variant === "dark" ? "text-mid"          : "text-white/20";
  const activeText = variant === "dark" ? "text-navy"        : "text-white/80";

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className={`flex flex-wrap items-center gap-1.5 font-body text-xs ${baseText}`} role="list">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {idx > 0 && (
                <span className={sepText} aria-hidden="true">/</span>
              )}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className={`font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded ${linkText}`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={`font-semibold ${isLast ? activeText : linkText}`}
                  aria-current={isLast ? "page" : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
