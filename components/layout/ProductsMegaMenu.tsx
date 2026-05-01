"use client";

import Link from "next/link";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { CATEGORIES } from "@/types/index";

// Inline SVG icons — one per category.
function CategoryIcon({ slug }: { slug: string }) {
  const cls = "h-5 w-5 text-copper flex-shrink-0";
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
      <div
        className="fixed inset-0 z-40 bg-graphite/20 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        ref={menuRef}
        role="dialog"
        aria-label="Product categories"
        className="absolute left-0 right-0 top-full z-50 overflow-hidden border-t border-graphite/10 bg-white/95 shadow-2xl backdrop-blur-3xl"
      >
        <div className="mx-auto max-w-[1440px] p-12">
          
          {/* Header */}
          <div className="mb-8 flex items-baseline justify-between border-b border-graphite/10 pb-4">
            <h2 className="font-display text-3xl font-bold text-graphite">Product Categories</h2>
            <span className="font-body text-xs font-bold uppercase tracking-widest text-copper text-right block">
              15 Global Divisions
            </span>
          </div>

          {/* 3x5 Grid */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
            {CATEGORIES.map((cat, index) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                ref={(el) => { itemRefs.current[index] = el; }}
                onClick={onClose}
                onKeyDown={(e) => handleItemKeyDown(e, index)}
                className="group flex cursor-pointer flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
              >
                <div className="mb-2 flex items-center gap-3">
                  <CategoryIcon slug={cat.slug} />
                  <h3 className="font-body text-sm font-bold uppercase tracking-tight text-graphite transition-colors group-hover:text-copper">
                    {cat.name}
                  </h3>
                </div>
                <p className="font-body text-[11px] font-medium leading-relaxed text-[#45474C]">
                  {cat.tagline}
                </p>
              </Link>
            ))}
          </div>

          {/* Mega Menu Footer */}
          <div className="mt-12 flex items-center justify-between border-t border-graphite/10 pt-8">
            <div className="flex gap-12">
              <div className="flex flex-col">
                <span className="mb-1 font-body text-[10px] font-bold uppercase tracking-widest text-copper">
                  Stock Availability
                </span>
                <span className="font-body text-xs font-semibold text-graphite">
                  94.2% Real-time Inventory
                </span>
              </div>
              <div className="flex flex-col">
                <span className="mb-1 font-body text-[10px] font-bold uppercase tracking-widest text-copper">
                  Global Logistics
                </span>
                <span className="font-body text-xs font-semibold text-graphite">
                  Ports in 12 Nations
                </span>
              </div>
            </div>
            <Link
              href="/products"
              onClick={onClose}
              className="group flex items-center gap-2 font-body text-xs font-bold uppercase tracking-widest text-graphite transition-colors hover:text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2"
            >
              View Complete Catalog
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
