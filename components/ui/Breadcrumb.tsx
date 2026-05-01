import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string; // undefined = current page (no link)
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  /** "light" = white text on dark bg (default); "dark" = graphite text on light bg */
  variant?: "light" | "dark";
}

/**
 * Accessible breadcrumb navigation.
 * Renders structured JSON-LD-friendly markup with aria-label and aria-current.
 */
export default function Breadcrumb({ items, variant = "light" }: BreadcrumbProps) {
  const baseText  = variant === "dark" ? "text-steel"         : "text-white/60";
  const linkText  = variant === "dark" ? "text-graphite hover:text-copper" : "text-white/70 hover:text-white";
  const sepText   = variant === "dark" ? "text-steel-light"          : "text-white/30";
  const activeText = variant === "dark" ? "text-graphite"        : "text-white/80";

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
                  className={`font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded ${linkText}`}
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
