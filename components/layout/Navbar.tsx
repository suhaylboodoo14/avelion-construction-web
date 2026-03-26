"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { NAV_LINKS, TRUST_STRIP_ITEMS } from "@/types/index";
import ProductsMegaMenu from "./ProductsMegaMenu";

// ─── Logo ─────────────────────────────────────────────────────────────────────

function AvelionLogo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
      aria-label="Avelion Construction Supply — home"
    >
      {/* Wordmark with gold accent bar */}
      <span className="flex items-center gap-1.5">
        <span
          className="h-5 w-[3px] rounded-full bg-gold"
          aria-hidden="true"
        />
        <span className="font-display text-xl font-semibold tracking-wide text-white">
          Avelion
        </span>
      </span>
    </Link>
  );
}

// ─── Hamburger icon ───────────────────────────────────────────────────────────

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      {isOpen ? (
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      ) : (
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
      )}
    </svg>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Scroll detection
  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mega-menu on outside click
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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const closeMega = useCallback(() => setMegaOpen(false), []);

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full bg-navy transition-shadow duration-200 ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      {/* ── Main nav bar ──────────────────────────────────────────────────── */}
      <div
        className={`border-b transition-colors duration-200 ${
          scrolled ? "border-gold/20 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <AvelionLogo />

          {/* Desktop nav links */}
          <ul className="hidden items-center gap-1 lg:flex" role="list">
            {NAV_LINKS.map((link) => {
              if (link.label === "Products") {
                return (
                  <li key={link.label}>
                    <button
                      onClick={() => setMegaOpen((o) => !o)}
                      aria-expanded={megaOpen}
                      aria-haspopup="dialog"
                      aria-controls="products-mega-menu"
                      className={`flex items-center gap-1 rounded px-3 py-2 font-body text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy ${
                        megaOpen
                          ? "text-gold"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      Products
                      <svg
                        className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </li>
                );
              }
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="rounded px-3 py-2 font-body text-sm font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/get-a-quote"
              className="inline-flex min-h-[40px] items-center justify-center rounded bg-gold px-5 py-2 font-body text-sm font-semibold text-navy transition-colors hover:bg-gold-400 active:bg-gold-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-10 w-10 items-center justify-center rounded text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:hidden"
          >
            <HamburgerIcon isOpen={mobileOpen} />
          </button>
        </nav>
      </div>

      {/* ── Mega-menu ─────────────────────────────────────────────────────── */}
      <div id="products-mega-menu" className="relative">
        <ProductsMegaMenu isOpen={megaOpen} onClose={closeMega} />
      </div>

      {/* ── Trust strip — desktop only ─────────────────────────────────────── */}
      <div className="hidden border-b border-gold/10 bg-navy-800 lg:block">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-1.5 lg:px-12">
          {TRUST_STRIP_ITEMS.map((item, i) => (
            <span key={item} className="flex items-center gap-6">
              <span className="font-body text-[11px] font-medium uppercase tracking-widest text-gold/70">
                {item}
              </span>
              {i < TRUST_STRIP_ITEMS.length - 1 && (
                <span className="text-gold/30" aria-hidden="true">·</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* ── Mobile nav overlay ────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-40 overflow-y-auto bg-navy lg:hidden">
          <nav className="flex flex-col px-6 pb-32 pt-4" aria-label="Mobile navigation">
            <ul className="flex flex-col divide-y divide-white/10" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center py-4 font-body text-base font-medium text-white hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile CTA block */}
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/get-a-quote"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[52px] items-center justify-center rounded bg-gold font-body text-base font-semibold text-navy hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                Get a Quote
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[52px] items-center justify-center rounded border-2 border-gold font-body text-base font-semibold text-gold hover:bg-gold hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile trust strip */}
            <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
              {TRUST_STRIP_ITEMS.map((item) => (
                <span
                  key={item}
                  className="font-body text-xs font-medium uppercase tracking-wider text-gold/50"
                >
                  {item}
                </span>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
