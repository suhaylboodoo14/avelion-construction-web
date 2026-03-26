"use client";

import Link from "next/link";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { CATEGORIES } from "@/types/index";

// Inline SVG icons — one per category. No icon library, no CDN requests.
function CategoryIcon({ slug }: { slug: string }) {
  const cls = "h-5 w-5 text-gold flex-shrink-0";
  switch (slug) {
    case "steel-structural":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h18M3 12h18M3 17h18M6 4v16M18 4v16" />
        </svg>
      );
    case "aluminium-facades":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="0.5" />
          <rect x="13" y="3" width="8" height="8" rx="0.5" />
          <rect x="3" y="13" width="8" height="8" rx="0.5" />
          <rect x="13" y="13" width="8" height="8" rx="0.5" />
        </svg>
      );
    case "cement-clinker":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7H4l1 13h14l1-13z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V5a4 4 0 018 0v2" />
        </svg>
      );
    case "architectural-glass":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <path strokeLinecap="round" d="M3 9h18M9 3v18" />
        </svg>
      );
    case "tiles-surfaces":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="0.5" />
          <rect x="14" y="3" width="7" height="7" rx="0.5" />
          <rect x="3" y="14" width="7" height="7" rx="0.5" />
          <rect x="14" y="14" width="7" height="7" rx="0.5" />
        </svg>
      );
    case "stone-marble-exterior":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l9 7-9 11L3 10l9-7z" />
        </svg>
      );
    case "bathroom-sanitary":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 14h16a2 2 0 010 4H4a2 2 0 010-4z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 14V8a2 2 0 012-2h1" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 20v1M16 20v1" />
        </svg>
      );
    case "plumbing-systems":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v6a3 3 0 003 3h6a3 3 0 013 3v6" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h6M15 18h6" />
        </svg>
      );
    case "electrical-systems":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" />
        </svg>
      );
    case "lighting-systems":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a7 7 0 015 11.95V17H7v-3.05A7 7 0 0112 2z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v1a3 3 0 006 0v-1" />
        </svg>
      );
    case "waterproofing-insulation":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c0 0-7 6.5-7 11a7 7 0 0014 0c0-4.5-7-11-7-11z" />
        </svg>
      );
    case "construction-chemicals":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6v5l3 4v7a1 1 0 01-1 1H7a1 1 0 01-1-1v-7l3-4V3z" />
        </svg>
      );
    case "solar-green-tech":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      );
    case "doors-hardware-joinery":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <rect x="4" y="2" width="16" height="20" rx="1" />
          <circle cx="15" cy="12" r="1.5" fill="currentColor" />
          <path strokeLinecap="round" d="M4 7h16" />
        </svg>
      );
    case "wood-timber-panels":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 10h18M3 14h18M3 18h18" />
          <path strokeLinecap="round" d="M7 6v12M12 6v12M17 6v12" />
        </svg>
      );
    default:
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </svg>
      );
  }
}

interface ProductsMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductsMegaMenu({ isOpen, onClose }: ProductsMegaMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Trap focus within menu when open
  useEffect(() => {
    if (isOpen) {
      itemRefs.current[0]?.focus();
    }
  }, [isOpen]);

  function handleItemKeyDown(e: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const total = CATEGORIES.length;
    const cols = 5;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      itemRefs.current[(index + 1) % total]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      itemRefs.current[(index - 1 + total) % total]?.focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      itemRefs.current[Math.min(index + cols, total - 1)]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      itemRefs.current[Math.max(index - cols, 0)]?.focus();
    } else if (e.key === "Tab") {
      onClose();
    }
  }

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        ref={menuRef}
        role="dialog"
        aria-label="Product categories"
        className="absolute left-0 right-0 top-full z-50 border-t border-gold/20 bg-navy shadow-2xl"
      >
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-12">
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-gold/60">
            All 15 Categories
          </p>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((cat, index) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                ref={(el) => { itemRefs.current[index] = el; }}
                onClick={onClose}
                onKeyDown={(e) => handleItemKeyDown(e, index)}
                className="group flex flex-col gap-2 rounded-lg border border-white/5 bg-white/5 p-4 transition-all hover:border-gold/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
              >
                <div className="flex items-center gap-2">
                  <CategoryIcon slug={cat.slug} />
                  <span className="text-[10px] font-semibold text-gold/50">
                    {cat.id}
                  </span>
                </div>
                <span className="font-body text-sm font-medium leading-tight text-white group-hover:text-gold">
                  {cat.name}
                </span>
                <span className="font-body text-xs text-white/50 leading-tight">
                  {cat.tagline}
                </span>
                <span className="mt-auto font-body text-xs text-gold/70 group-hover:text-gold">
                  Explore →
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
            <p className="font-body text-xs text-white/40">
              All categories traded as principal — one invoice, one inspection, one relationship.
            </p>
            <Link
              href="/products"
              onClick={onClose}
              className="font-body text-xs font-semibold text-gold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              View all products →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
