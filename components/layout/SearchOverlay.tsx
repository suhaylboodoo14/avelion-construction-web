"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import SearchInput from "@/components/products/SearchInput";
import { SUGGESTED_CATEGORIES } from "@/lib/search";
import CategoryIcon from "@/components/icons/CategoryIcon";

interface SearchOverlayProps {
  onClose: () => void;
}

export default function SearchOverlay({ onClose }: SearchOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  // Trap focus and close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[80] flex flex-col bg-graphite"
      role="dialog"
      aria-modal="true"
      aria-label="Product search"
    >
      {/* ── Header bar ──────────────────────────────────────────────────── */}
      <div className="flex h-20 flex-shrink-0 items-center justify-between border-b border-copper/20 px-6 lg:px-12">
        <Link
          href="/"
          onClick={onClose}
          className="font-display text-2xl font-bold uppercase tracking-widest text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
        >
          Avelion
        </Link>
        <button
          onClick={onClose}
          className="flex items-center gap-2 font-body text-sm text-white/50 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded"
          aria-label="Close search"
        >
          <span className="hidden sm:inline">Close</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* ── Search input ────────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-3xl px-6 pt-10 pb-6">
        <SearchInput
          size="overlay"
          autoFocus
          placeholder="Search categories, products, certifications…"
        />
      </div>

      {/* ── Content ─────────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-6 pb-12">

          {/* Suggested categories */}
          <div>
            <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-copper/60 mb-4">
              Suggested Categories
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SUGGESTED_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products/${cat.slug}`}
                  onClick={onClose}
                  className="flex flex-col gap-2 rounded-lg border border-white/10 p-3 hover:border-copper/30 hover:bg-white/5 transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  <span className="w-7 h-7 rounded-full bg-copper/10 flex items-center justify-center text-copper group-hover:bg-copper/20 transition-colors">
                    <CategoryIcon slug={cat.slug} className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-body text-xs font-medium text-white/80 group-hover:text-white leading-snug">
                    {cat.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="my-8 border-t border-white/10" />

          {/* Quick links */}
          <div>
            <p className="font-body text-[10px] font-semibold uppercase tracking-widest text-copper/60 mb-4">
              Quick Links
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "All 15 Categories", href: "/products" },
                { label: "Get a Quote",        href: "/get-a-quote" },
                { label: "East Africa",        href: "/markets#east-africa" },
                { label: "GCC",                href: "/markets#gcc" },
                { label: "Certifications",     href: "/certifications" },
                { label: "Factory Network",    href: "/factory-network" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={onClose}
                  className="font-body text-xs font-medium text-white/50 border border-white/15 rounded-full px-3 py-1.5 hover:text-white hover:border-white/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
