"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { searchCategories, EMPTY_FILTERS } from "@/lib/search";
import type { SearchResult } from "@/lib/search";

interface SearchInputProps {
  /** Initial query value */
  defaultValue?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Called when the input value changes (optional — parent can track) */
  onQueryChange?: (q: string) => void;
  /** "overlay" — large prominent input; "compact" — standard nav input */
  size?: "overlay" | "compact";
  /** Auto-focus on mount */
  autoFocus?: boolean;
}

export default function SearchInput({
  defaultValue = "",
  placeholder = "Search categories, products…",
  onQueryChange,
  size = "compact",
  autoFocus = false,
}: SearchInputProps) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-focus
  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  // Debounced search
  const runSearch = useCallback((q: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      if (!q.trim()) {
        setResults([]);
        setOpen(false);
        return;
      }
      const res = searchCategories(q, EMPTY_FILTERS).slice(0, 5);
      setResults(res);
      setOpen(res.length > 0);
      setActiveIdx(-1);
    }, 300);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setQuery(val);
    onQueryChange?.(val);
    runSearch(val);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIdx >= 0 && results[activeIdx]) {
        router.push(`/products/${results[activeIdx].category.slug}`);
        setOpen(false);
      } else if (query.trim()) {
        router.push(`/products/search?q=${encodeURIComponent(query.trim())}`);
        setOpen(false);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIdx(-1);
    }
  }

  function handleBlur() {
    // Delay so clicks on dropdown items register
    setTimeout(() => setOpen(false), 150);
  }

  const isOverlay = size === "overlay";

  return (
    <div className="relative w-full">
      <label htmlFor="product-search" className="sr-only">
        Search product categories
      </label>

      <div className="relative flex items-center">
        {/* Search icon */}
        <svg
          className={`pointer-events-none absolute left-4 ${isOverlay ? "h-6 w-6 text-copper" : "h-4 w-4 text-white/40"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>

        <input
          ref={inputRef}
          id="product-search"
          type="search"
          role="combobox"
          aria-expanded={open}
          aria-controls="search-listbox"
          aria-activedescendant={activeIdx >= 0 ? `search-option-${activeIdx}` : undefined}
          aria-label="Search product categories"
          autoComplete="off"
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => query.trim() && results.length > 0 && setOpen(true)}
          onBlur={handleBlur}
          placeholder={placeholder}
          className={[
            "w-full rounded-lg border bg-transparent font-body transition-colors",
            "focus:outline-none focus:ring-2 focus:ring-copper/50",
            isOverlay
              ? "border-white/20 py-4 pl-14 pr-4 text-lg text-white placeholder-white/30 bg-white/5 focus:border-copper/40"
              : "border-white/20 py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/30 focus:border-copper/30",
          ].join(" ")}
        />

        {/* Clear button */}
        {query && (
          <button
            type="button"
            onClick={() => { setQuery(""); setResults([]); setOpen(false); onQueryChange?.(""); inputRef.current?.focus(); }}
            className="absolute right-2 p-2 text-white/50 hover:text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-copper rounded"
            aria-label="Clear search"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Dropdown results */}
      {open && results.length > 0 && (
        <ul
          ref={listRef}
          id="search-listbox"
          role="listbox"
          aria-label="Search results"
          className={[
            "absolute z-50 mt-2 w-full overflow-hidden rounded-lg border border-white/10 bg-graphite shadow-2xl",
            isOverlay ? "top-full" : "top-full",
          ].join(" ")}
        >
          {results.map((result, idx) => (
            <li
              key={result.category.slug}
              id={`search-option-${idx}`}
              role="option"
              aria-selected={idx === activeIdx}
            >
              <Link
                href={`/products/${result.category.slug}`}
                className={[
                  "flex items-center gap-3 px-4 py-3 font-body text-sm transition-colors",
                  idx === activeIdx
                    ? "bg-copper/10 text-white"
                    : "text-white/80 hover:bg-white/5 hover:text-white",
                ].join(" ")}
                onClick={() => setOpen(false)}
              >
                {/* Match type badge */}
                <span className="w-2 h-2 rounded-full bg-copper flex-shrink-0" aria-hidden="true" />
                <span className="flex-1 font-medium">{result.category.name}</span>
                <span className="text-xs text-white/60">{result.category.tagline}</span>
              </Link>
            </li>
          ))}

          {/* Full results link */}
          <li role="option" aria-selected={false}>
            <Link
              href={`/products/search?q=${encodeURIComponent(query)}`}
              className="flex items-center gap-2 border-t border-white/10 px-4 py-3 font-body text-xs text-copper/70 hover:text-copper transition-colors"
              onClick={() => setOpen(false)}
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              See all results for &ldquo;{query}&rdquo;
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}
