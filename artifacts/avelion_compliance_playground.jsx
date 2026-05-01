import React, { useState, useMemo, useEffect } from 'react';
import { AlertCircle, Check, Copy, FileText, Code2, ChevronDown, ChevronUp } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════════
// DERIVED FROM avelion.config.json v2.2.1
// ═══════════════════════════════════════════════════════════════════════
// The BANNED array and CANONICAL_REGEX below mirror $.bannedLanguage and
// $.canonicalBannedRegex in the config file. Status feedback colours
// (success/error) are sourced from $.brand.statusColors.
// To update: edit avelion.config.json, then regenerate this section.
// /scripts/verify-canonical.sh checks that this snapshot matches the
// config and fails the build if drift is detected.
// ═══════════════════════════════════════════════════════════════════════

// ─── Brand tokens ───────────────────────────────────────────────────────
const C = {
  // Brand palette (from $.brand.colors)
  graphite: '#111418',
  graphite900: '#08090C',
  carbon: '#1B2027',
  sand: '#E7DFD2',
  sand75: 'rgba(231, 223, 210, 0.75)',
  sand60: 'rgba(231, 223, 210, 0.6)',
  ivory: '#F5F1EA',
  copper: '#B87333',
  copper400: '#C8884A',
  steel: '#6F7A86',
  steel700: '#4D5662',
  steelLight: '#C9CDD2',
  // Universal neutrals (from $.brand.universalNeutrals)
  white: '#FFFFFF',
  // Status feedback (from $.brand.statusColors) — internal/admin tooling only
  error:   '#C44536',
  errorBg: 'rgba(196, 69, 54, 0.08)',
  success:   '#5A8E66',
  successBg: 'rgba(90, 142, 102, 0.1)',
  amberBg: 'rgba(184, 115, 51, 0.08)',
};

const fontDisplay = '"Cormorant Garamond", Garamond, "Times New Roman", serif';
const fontBody = '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const fontMono = 'ui-monospace, "SF Mono", Consolas, "Liberation Mono", monospace';

// ─── The canonical banned-language map ──────────────────────────────────
// Source of truth. Mirrors CLAUDE.md §2 + §3 + §28.
const BANNED = [
  // §2 — v1.0 positioning words
  { pattern: /\bsuppliers?\b/gi, term: 'supplier', section: '§2', why: 'Implies stockholding or manufacturing — Avelion does neither.', alt: 'principal trader' },
  { pattern: /\bbrokers?\b/gi, term: 'broker', section: '§2', why: 'Implies Avelion is not the contracting party — it is.', alt: 'principal trader' },
  { pattern: /\bagent\b/gi, term: 'agent', section: '§2', why: 'Implies agency relationship — Avelion is the principal counterparty. Note: "User-Agent" and "agentic" are excluded by word boundaries.', alt: 'principal trader' },
  { pattern: /\bsourcing intermediar(y|ies)\b/gi, term: 'sourcing intermediary', section: '§2', why: 'Implies a middleman role — Avelion is the principal.', alt: 'principal trader' },
  { pattern: /\bmiddlem(a|e)n\b/gi, term: 'middleman', section: '§2', why: 'Avelion is the counterparty, never a middleman.', alt: 'principal trader' },
  { pattern: /we\s+source\s+for\s+you/gi, term: 'we source for you', section: '§2', why: 'Implies agency.', alt: 'we trade as principal' },

  // §3 — banned colour tokens (v1.0 brand retired)
  { pattern: /\bnavy\b/gi, term: 'navy', section: '§3', why: 'v1.0 token retired in v2.0 brand transition.', alt: 'graphite #111418' },
  { pattern: /\bgold\b/gi, term: 'gold', section: '§3', why: 'v1.0 token retired in v2.0 brand transition.', alt: 'copper #B87333' },
  { pattern: /stone-50/gi, term: 'stone-50', section: '§3', why: 'v1.0 token retired in v2.0 brand transition.', alt: 'ivory #F5F1EA' },

  // §28 — Trade Catalogue / storefront language
  { pattern: /\bmarketplace\b/gi, term: 'marketplace', section: '§28', why: 'Implies a platform model. Avelion is not a platform — it contracts as principal.', alt: '(refactor — describe what Avelion actually does)' },
  { pattern: /\bsellers?\b/gi, term: 'seller', section: '§28', why: 'Implies a counterparty other than Avelion.', alt: 'Avelion' },
  { pattern: /\bvendors?\b/gi, term: 'vendor', section: '§28', why: 'Same as seller.', alt: 'Avelion' },
  { pattern: /\bbuy\s+now\b/gi, term: 'buy now', section: '§28', why: 'Implies single-click commerce. Avelion is RFQ-led.', alt: 'Submit RFQ' },
  { pattern: /\bcheckouts?\b/gi, term: 'checkout', section: '§28', why: 'Avelion has no checkout flow.', alt: 'Submit RFQ' },
  { pattern: /\bcart\b/gi, term: 'cart', section: '§28', why: 'Avelion has no cart. Note: "Cartesian", "descartes" excluded by word boundary.', alt: 'RFQ Basket' },
  { pattern: /\bshop\b/gi, term: 'shop', section: '§28', why: 'Implies retail. Avelion does not retail.', alt: 'Trade Catalogue / browse materials' },
  { pattern: /\bstorefronts?\b/gi, term: 'storefront', section: '§28', why: 'Same as shop.', alt: '(refactor)' },
  { pattern: /\bshopping\b/gi, term: 'shopping', section: '§28', why: 'Same as shop.', alt: '(refactor)' },
  { pattern: /\bplace\s+an?\s+orders?\b/gi, term: 'place an order', section: '§28', why: 'Avelion does not take orders through the site. Buyers submit a structured RFQ.', alt: 'submit a structured enquiry' },
  { pattern: /\bpurchase\b/gi, term: 'purchase', section: '§28', why: 'Implies single-click commerce. RFQ-led only. Note: "purchasing department" is allowed (different word).', alt: 'structured enquiry' },
  { pattern: /\badd\s+to\s+cart\b/gi, term: 'add to cart', section: '§28', why: 'Use approved phrasing.', alt: 'Add to RFQ' },
  { pattern: /\bproceed\s+to\s+checkout\b/gi, term: 'proceed to checkout', section: '§28', why: 'Use approved phrasing.', alt: 'Submit RFQ' },
  { pattern: /\bmy\s+orders?\b/gi, term: 'my orders', section: '§28', why: 'Avelion does not run accounts.', alt: '(refactor)' },
  { pattern: /\border\s+history\b/gi, term: 'order history', section: '§28', why: 'Avelion does not run accounts.', alt: '(refactor)' },
  { pattern: /\bsign\s+up\s+to\s+buy\b/gi, term: 'sign up to buy', section: '§28', why: 'Avelion does not run accounts.', alt: 'Submit RFQ' },
];

const CANONICAL_REGEX = `marketplace|seller|vendor|buy now|checkout|\\bcart\\b|\\bshop\\b|storefront|shopping|place an order|\\bpurchase\\b|add to cart|proceed to checkout|my orders|order history|sign up to buy|supplier|broker|\\bagent\\b|sourcing intermediary|middleman|we source for you`;

const SAMPLE_TEXT = `// Marketing email draft v3
Subject: Your construction project — let our suppliers handle it

Dear partner,

Avelion is the leading marketplace for construction materials sourcing in
Mauritius and the GCC. As your trusted broker, we work with vendors across
China to find the best deals for you.

Browse our shop, add items to your cart, and proceed to checkout. Our
agents will handle the rest.

For repeat customers, sign up to buy at bulk rates and view your order
history in your account.

CTA: Buy Now → /checkout
Secondary CTA: View My Orders`;

// ─── Audit ──────────────────────────────────────────────────────────────
function audit(text) {
  if (!text) return [];
  const lines = text.split('\n');
  const violations = [];
  lines.forEach((line, lineIdx) => {
    BANNED.forEach(rule => {
      const re = new RegExp(rule.pattern.source, rule.pattern.flags);
      let match;
      while ((match = re.exec(line)) !== null) {
        violations.push({
          line: lineIdx + 1,
          col: match.index + 1,
          length: match[0].length,
          matched: match[0],
          lineText: line,
          rule,
          id: `${lineIdx}-${match.index}-${rule.term}`,
        });
        if (match[0].length === 0) re.lastIndex++;
      }
    });
  });
  return violations.sort((a, b) => a.line - b.line || a.col - b.col);
}

function bySection(violations) {
  const groups = { '§2': [], '§3': [], '§28': [] };
  violations.forEach(v => groups[v.rule.section].push(v));
  return groups;
}

// ─── Subcomponents ──────────────────────────────────────────────────────

function HighlightedLine({ line, col, length }) {
  const before = line.slice(0, col - 1);
  const matched = line.slice(col - 1, col - 1 + length);
  const after = line.slice(col - 1 + length);
  return (
    <code style={{ fontFamily: fontMono, color: C.sand, fontSize: '0.85rem' }} className="block">
      <span>{before}</span>
      <span style={{ background: C.error, color: C.white, padding: '0 4px', borderRadius: 2, fontWeight: 600 }}>
        {matched}
      </span>
      <span>{after}</span>
    </code>
  );
}

function ViolationCard({ v }) {
  return (
    <div style={{ background: C.carbon, border: `1px solid ${C.steel700}`, borderLeft: `3px solid ${C.error}` }}
         className="rounded-sm p-4 mb-3">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span style={{ color: C.copper, fontFamily: fontBody }} className="text-xs uppercase tracking-wider font-medium">
            {v.rule.section}
          </span>
          <span style={{ color: C.steel }} className="text-xs">·</span>
          <span style={{ color: C.sand75, fontFamily: fontBody }} className="text-xs">
            Line {v.line}, col {v.col}
          </span>
        </div>
        <span style={{ background: C.errorBg, color: C.error, fontFamily: fontMono, fontWeight: 600 }}
              className="px-2 py-0.5 text-xs rounded-sm">
          {v.rule.term}
        </span>
      </div>
      <div style={{ background: C.graphite900, border: `1px solid ${C.steel700}` }}
           className="rounded-sm p-3 mb-3 overflow-x-auto">
        <HighlightedLine line={v.lineText} col={v.col} length={v.length} />
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <div style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider mb-1">Why banned</div>
          <p style={{ color: C.sand75, fontFamily: fontBody }} className="text-sm leading-relaxed">{v.rule.why}</p>
        </div>
        <div>
          <div style={{ color: C.copper, fontFamily: fontBody }} className="text-xs uppercase tracking-wider mb-1">Approved alternative</div>
          <p style={{ color: C.sand, fontFamily: fontBody, fontWeight: 500 }} className="text-sm leading-relaxed">{v.rule.alt}</p>
        </div>
      </div>
    </div>
  );
}

function StatusBanner({ violations, hasInput }) {
  if (!hasInput) {
    return (
      <div style={{ background: C.carbon, border: `1px solid ${C.steel700}`, color: C.sand75, fontFamily: fontBody }}
           className="rounded-sm p-4 text-sm">
        Paste copy or code above to audit against CLAUDE.md §2 (positioning), §3 (brand tokens), and §28 (storefront language).
      </div>
    );
  }
  if (violations.length === 0) {
    return (
      <div style={{ background: C.successBg, border: `1px solid ${C.success}`, color: C.success, fontFamily: fontBody }}
           className="rounded-sm p-4 flex items-center gap-3">
        <Check size={20} />
        <div>
          <div className="text-sm font-medium">Audit passed</div>
          <div className="text-xs opacity-80">Zero violations across §2 + §3 + §28. Safe to commit.</div>
        </div>
      </div>
    );
  }
  const grouped = bySection(violations);
  return (
    <div style={{ background: C.errorBg, border: `1px solid ${C.error}`, color: C.error, fontFamily: fontBody }}
         className="rounded-sm p-4 flex items-start gap-3">
      <AlertCircle size={20} className="mt-0.5" />
      <div className="flex-1">
        <div className="text-sm font-medium mb-1">{violations.length} violation{violations.length === 1 ? '' : 's'} found</div>
        <div className="text-xs opacity-90 flex flex-wrap gap-3">
          {grouped['§2'].length > 0 && <span>§2 positioning: {grouped['§2'].length}</span>}
          {grouped['§3'].length > 0 && <span>§3 brand: {grouped['§3'].length}</span>}
          {grouped['§28'].length > 0 && <span>§28 storefront: {grouped['§28'].length}</span>}
        </div>
      </div>
    </div>
  );
}

function CanonicalRegexPanel() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CANONICAL_REGEX);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {}
  };
  return (
    <div style={{ background: C.carbon, border: `1px solid ${C.steel700}` }} className="rounded-sm">
      <button
        onClick={() => setOpen(!open)}
        style={{ color: C.sand, fontFamily: fontBody }}
        className="w-full px-4 py-3 flex items-center justify-between text-sm hover:opacity-90 transition-opacity"
      >
        <span className="flex items-center gap-2">
          <Code2 size={16} style={{ color: C.copper }} />
          Canonical AVELION_BANNED_LANG regex
        </span>
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && (
        <div style={{ borderTop: `1px solid ${C.steel700}` }} className="p-4">
          <p style={{ color: C.sand60, fontFamily: fontBody }} className="text-xs mb-3">
            This is the single source of truth. Same regex runs in CLAUDE.md §2 audit, Phase 2.5 pre-commit hook, Phase 9 mechanical audit, Phase 6.5 verification, and CLAUDE.md §28 site-wide audit.
          </p>
          <div style={{ background: C.graphite900, border: `1px solid ${C.steel700}`, position: 'relative' }}
               className="rounded-sm p-3">
            <button
              onClick={copy}
              style={{ background: C.copper, color: C.white, fontFamily: fontBody, position: 'absolute', top: 8, right: 8 }}
              className="px-2 py-1 text-xs uppercase tracking-wider rounded-sm hover:opacity-90 flex items-center gap-1"
            >
              {copied ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
            </button>
            <pre style={{ color: C.sand, fontFamily: fontMono, fontSize: '0.7rem', whiteSpace: 'pre-wrap', wordBreak: 'break-all', paddingRight: 70 }}>
              {CANONICAL_REGEX}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main ───────────────────────────────────────────────────────────────

export default function ComplianceAudit() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch (e) {} };
  }, []);

  const [text, setText] = useState('');
  const violations = useMemo(() => audit(text), [text]);

  return (
    <div style={{ background: C.graphite, minHeight: '100vh', fontFamily: fontBody, color: C.sand }}>
      {/* Header */}
      <header style={{ background: C.graphite900, borderBottom: `1px solid ${C.steel700}` }}
              className="px-6 py-5">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span style={{ width: 32, height: 1, background: C.copper, display: 'inline-block' }} />
            <span style={{ color: C.copper, letterSpacing: '0.22em' }} className="text-xs uppercase font-medium">
              Avelion · Compliance audit
            </span>
          </div>
          <h1 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500, lineHeight: 1.1 }}
              className="text-3xl md:text-4xl">
            Brand-language playground
          </h1>
          <p style={{ color: C.sand75 }} className="mt-2 text-sm max-w-2xl">
            Paste any copy or code. Audited against CLAUDE.md <span style={{ color: C.copper }}>§2 (positioning)</span>,{' '}
            <span style={{ color: C.copper }}>§3 (brand tokens)</span>, and{' '}
            <span style={{ color: C.copper }}>§28 (Trade Catalogue / storefront language)</span>.
          </p>
          <p style={{ color: C.sand60 }} className="mt-2 text-xs max-w-2xl flex items-center gap-1.5">
            <Code2 size={12} style={{ color: C.copper }} />
            Rules derived from <code style={{ background: C.graphite900, color: C.copper, padding: '1px 4px', borderRadius: 2, fontFamily: fontMono }}>avelion.config.json#bannedLanguage v2.2.0</code> \u2014 single source of truth.
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-6">
        {/* Input */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <label style={{ color: C.copper }} className="text-xs uppercase tracking-wider font-medium flex items-center gap-2">
              <FileText size={14} /> Input
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setText(SAMPLE_TEXT)}
                style={{ color: C.sand75, fontFamily: fontBody }}
                className="text-xs underline hover:text-white transition-colors"
              >
                Load failing sample
              </button>
              {text && (
                <button
                  onClick={() => setText('')}
                  style={{ color: C.sand75, fontFamily: fontBody }}
                  className="text-xs underline hover:text-white transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your copy, JSX, comments, or markdown here…"
            rows={12}
            style={{
              background: C.carbon,
              border: `1px solid ${C.steel700}`,
              color: C.sand,
              fontFamily: fontMono,
              fontSize: '0.875rem',
              lineHeight: 1.6,
            }}
            className="w-full p-4 rounded-sm focus:outline-none transition-colors resize-y"
            onFocus={(e) => e.target.style.borderColor = C.copper}
            onBlur={(e) => e.target.style.borderColor = C.steel700}
          />
          {text && (
            <div className="mt-1 text-xs" style={{ color: C.steel }}>
              {text.split('\n').length} lines · {text.length} chars
            </div>
          )}
        </section>

        {/* Status */}
        <section>
          <StatusBanner violations={violations} hasInput={text.length > 0} />
        </section>

        {/* Violations */}
        {violations.length > 0 && (
          <section>
            <h2 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500 }}
                className="text-xl mb-4">
              Violations
            </h2>
            <div>
              {violations.map(v => <ViolationCard key={v.id} v={v} />)}
            </div>
          </section>
        )}

        {/* Canonical regex */}
        <section>
          <CanonicalRegexPanel />
        </section>

        {/* Footer */}
        <footer style={{ color: C.sand60, borderTop: `1px solid ${C.steel700}` }} className="pt-6 text-xs">
          Audit rules mirror CLAUDE.md §2 + §3 + §28. The regex shown above runs in the Phase 2.5 pre-commit hook,
          the Phase 9 mechanical audit, the Phase 6.5 verification grep, and the §28 site-wide audit.
          Any divergence between this playground and those locations is a bug — fix the divergent location, not this tool.
        </footer>
      </div>
    </div>
  );
}
