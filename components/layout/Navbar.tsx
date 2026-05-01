"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { NAV_LINKS, TRUST_STRIP_ITEMS } from "@/types/index";
import ProductsMegaMenu from "./ProductsMegaMenu";
import SearchOverlay from "./SearchOverlay";

// ─── SVG Icons for Drawer Navigation ──────────────────────────────────────────

function DrawerIcon({ label }: { label: string }) {
  const cls = "h-5 w-5 flex-shrink-0";
  switch (label) {
    case "Products":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      );
    case "Markets":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
           <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.91 0-5.642.74-8.03 2.054" />
        </svg>
      );
    case "Certifications":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
           <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      );
    case "About":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "Contact":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
           <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      );
    default:
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

export default function Navbar() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!megaOpen) return;
    function handleClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [megaOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMega = useCallback(() => setMegaOpen(false), []);

  return (
    <nav ref={navRef} className="sticky top-0 z-50 flex w-full flex-col">
      {/* ── Main Shell ──────────────────────────────────────────────────────── */}
      <div className="flex h-20 w-full items-center justify-between bg-graphite px-6 border-b-4 border-copper lg:border-none lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center">
          <Link
            href="/"
            className="font-display text-2xl font-bold uppercase tracking-widest text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
            aria-label="Avelion Construction Supply — home"
          >
            Avelion
          </Link>
        </div>

        {/* Mobile: Search + Hamburger */}
        <div className="flex items-center gap-1 lg:hidden">
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2.5 text-white/70 hover:text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            aria-label="Open search"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </button>
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 text-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            aria-label="Open mobile menu"
          >
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => {
            if (link.label === "Products") {
              return (
                <button
                  key={link.label}
                  onClick={() => setMegaOpen((o) => !o)}
                  aria-expanded={megaOpen}
                  aria-haspopup="dialog"
                  className={`group flex h-full items-center gap-1 border-b-4 pt-1 font-display font-bold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite ${
                    megaOpen
                      ? "border-copper text-copper"
                      : "border-transparent text-white/90 hover:text-copper"
                  }`}
                >
                  Products
                  <svg
                    className={`h-4 w-4 transition-transform ${megaOpen ? "rotate-180 text-copper" : "text-white/60 group-hover:text-copper"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              );
            }
            return (
              <Link
                key={link.label}
                href={link.href}
                className="font-display font-bold tracking-tight text-white/90 transition-colors hover:text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Trailing Action */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Search icon */}
          <button
            onClick={() => setSearchOpen(true)}
            className="p-3 text-white/60 hover:text-copper transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded"
            aria-label="Search products"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </button>
          <Link
            href="/get-a-quote"
            className="bg-copper px-8 py-3 font-body text-xs font-bold uppercase tracking-widest text-graphite transition-all duration-150 hover:opacity-90 active:scale-[0.99] active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
          >
            Get a Quote
          </Link>
        </div>
      </div>

      {/* ── Metric Bar (Desktop Only) ───────────────────────────────────────── */}
      <div className="hidden h-8 w-full items-center justify-center bg-copper lg:flex">
        <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-graphite">
          {TRUST_STRIP_ITEMS.join(" · ")}
        </p>
      </div>

      {/* ── Mega Menu (Desktop Only) ────────────────────────────────────────── */}
      <div className="hidden lg:block">
        <ProductsMegaMenu isOpen={megaOpen} onClose={closeMega} />
      </div>

      {/* ── Search Overlay (all breakpoints) ──────────────────────────────── */}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}

      {/* ── Drawer Overlay (Mobile Only) ────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[55] bg-graphite/60 backdrop-blur-md lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* ── Drawer Menu (Mobile Only) ───────────────────────────────────────── */}
      <div
        className={`fixed bottom-0 right-0 top-0 z-[60] flex w-80 flex-col border-l border-copper/20 bg-graphite p-8 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-copper uppercase tracking-widest">
              Avelion
            </h2>
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
              Construction Supply Ltd.
            </p>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 text-copper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded"
            aria-label="Close menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = link.label === "Products";
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center gap-4 px-4 py-4 font-body text-xs font-bold uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper ${
                  isActive
                    ? "border-r-4 border-copper bg-graphite-900 text-copper"
                    : "text-white/70 hover:bg-graphite-900 hover:text-copper"
                }`}
              >
                <DrawerIcon label={link.label} />
                <span>{link.label}</span>
              </Link>
            )
          })}
        </div>

        <div className="mt-auto">
          <Link
            href="/get-a-quote"
            className="flex w-full items-center justify-center border border-copper bg-gradient-to-br from-graphite-900 to-black py-4 font-body text-xs font-bold uppercase tracking-[0.2em] text-copper hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper"
            onClick={() => setMobileOpen(false)}
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </nav>
  );
}
