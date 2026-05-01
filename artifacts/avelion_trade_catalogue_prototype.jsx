import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, X, Trash2, Filter, AlertCircle, Check, ChevronRight, Package } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════════
// DERIVED FROM avelion.config.json v2.2.1
// ═══════════════════════════════════════════════════════════════════════
// The CATEGORIES, CERTIFICATIONS, and UNITS arrays below are a snapshot
// of $.categories, $.certifications, and $.units in the config file.
// To update: edit avelion.config.json, then regenerate this section.
// /scripts/verify-canonical.sh checks that this snapshot matches the
// config and fails the build if drift is detected.
// ═══════════════════════════════════════════════════════════════════════

// ─── Brand tokens (from $.brand.colors) ─────────────────────────────────
const C = {
  graphite: '#111418',
  graphite900: '#08090C',
  carbon: '#1B2027',
  sand: '#E7DFD2',
  sand60: 'rgba(231, 223, 210, 0.6)',
  sand75: 'rgba(231, 223, 210, 0.75)',
  sand85: 'rgba(231, 223, 210, 0.85)',
  ivory: '#F5F1EA',
  copper: '#B87333',
  copper400: '#C8884A',
  copper600: '#9D5F22',
  steel: '#6F7A86',
  steel700: '#4D5662',
  steelLight: '#C9CDD2',
  white: '#FFFFFF',
};

// Locked Phase 2 hero copy
const HERO = {
  eyebrow: 'Trade Catalogue',
  headline: 'Browse construction material categories and build your RFQ.',
  subhead: 'Explore Avelion\u2019s construction material categories, review common specifications, add relevant items to your RFQ Basket, and submit a structured enquiry for commercial review.',
};

// CATEGORIES from CLAUDE.md §5 (15 total)
const CATEGORIES = [
  { slug: 'steel-structural', name: 'Steel & Structural', code: '01' },
  { slug: 'aluminium-facades', name: 'Aluminium & Facades', code: '02' },
  { slug: 'cement-clinker', name: 'Cement & Clinker', code: '03' },
  { slug: 'architectural-glass', name: 'Architectural Glass', code: '04' },
  { slug: 'tiles-surfaces', name: 'Tiles & Surfaces', code: '05' },
  { slug: 'stone-marble-exterior', name: 'Stone, Marble & Exterior', code: '06' },
  { slug: 'bathroom-sanitary', name: 'Bathroom & Sanitary', code: '07' },
  { slug: 'plumbing-systems', name: 'Plumbing Systems', code: '08' },
  { slug: 'electrical-systems', name: 'Electrical Systems', code: '09' },
  { slug: 'lighting-systems', name: 'Lighting Systems', code: '10' },
  { slug: 'waterproofing-insulation', name: 'Waterproofing & Insulation', code: '11' },
  { slug: 'construction-chemicals', name: 'Construction Chemicals', code: '12' },
  { slug: 'solar-green-tech', name: 'Solar & Green Tech', code: '13' },
  { slug: 'doors-hardware-joinery', name: 'Doors, Hardware & Joinery', code: '14' },
  { slug: 'wood-timber-panels', name: 'Wood, Timber & Panels', code: '15' },
];

// Sample products across 4 categories \u2014 certs ONLY from $.certifications
// (SASO, ESMA, KEBS, CE, IEC, GSO, ASTM, EN, UL/FM, BS 476)
const PRODUCTS = [
  { slug: 'porcelain-floor-600x600', name: 'Porcelain Floor Tiles 600\u00d7600', category: 'tiles-surfaces', moq: '1\u00d740ft FCL', leadTime: '6\u20138 weeks', incoterms: ['FOB', 'CFR'], certs: ['CE', 'EN'] },
  { slug: 'polished-glazed-800x800', name: 'Polished Glazed Tiles 800\u00d7800', category: 'tiles-surfaces', moq: '1\u00d740ft FCL', leadTime: '6\u20138 weeks', incoterms: ['FOB', 'CFR'], certs: ['CE'] },
  { slug: 'rectified-wall-300x600', name: 'Rectified Wall Tiles 300\u00d7600', category: 'tiles-surfaces', moq: '600 m\u00b2', leadTime: '4\u20136 weeks', incoterms: ['FOB'], certs: ['CE'] },
  { slug: 'opc-42-5n-bulk', name: 'OPC 42.5N Bulk Cement', category: 'cement-clinker', moq: '5,000 tonnes', leadTime: '3\u20135 weeks', incoterms: ['FOB', 'CIF'], certs: ['EN', 'KEBS'] },
  { slug: 'opc-53-bagged', name: 'OPC 53 Grade \u2014 Bagged 50kg', category: 'cement-clinker', moq: '10,000 bags', leadTime: '4\u20136 weeks', incoterms: ['FOB', 'CFR'], certs: ['KEBS', 'SASO'] },
  { slug: 'tmt-rebar-fe500', name: 'TMT Rebar Fe500 \u2014 8/10/12/16/20mm', category: 'steel-structural', moq: '500 tonnes', leadTime: '4\u20136 weeks', incoterms: ['FOB', 'CFR'], certs: ['BS 476', 'KEBS'] },
  { slug: 'hot-rolled-h-beams', name: 'Hot-Rolled H-Beams (HEA/HEB)', category: 'steel-structural', moq: '200 tonnes', leadTime: '6\u20138 weeks', incoterms: ['FOB'], certs: ['EN', 'ASTM'] },
  { slug: 'vitreous-china-wc', name: 'Vitreous China WC Suite (Two-Piece)', category: 'bathroom-sanitary', moq: '500 sets', leadTime: '6\u20138 weeks', incoterms: ['FOB', 'CFR'], certs: ['CE', 'SASO'] },
];

// From $.certifications[].code \u2014 the complete allowed cert set
const CERTIFICATIONS = ['SASO', 'ESMA', 'KEBS', 'CE', 'IEC', 'GSO', 'ASTM', 'EN', 'UL/FM', 'BS 476'];
// From $.units \u2014 the canonical 9-unit superset
const UNITS = ['Tonnes', 'm\u00b2', 'm\u00b3', 'Units', 'Pieces', 'Linear m', 'Cartons', 'Containers', 'Other'];
const STORAGE_KEY = 'avelion_rfq_basket_v1';

const fontDisplay = '"Cormorant Garamond", Garamond, "Times New Roman", serif';
const fontBody = '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

// ─── Hooks ──────────────────────────────────────────────────────────────
function useFonts() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:wght@400;500;600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch(e){} };
  }, []);
}

function useBasket() {
  const [basket, setBasket] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(STORAGE_KEY);
        if (r && r.value) {
          const parsed = JSON.parse(r.value);
          if (parsed.version === 1 && Array.isArray(parsed.items)) setBasket(parsed.items);
        }
      } catch (e) { /* no prior basket */ }
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      try {
        await window.storage.set(STORAGE_KEY, JSON.stringify({ version: 1, items: basket, createdAt: new Date().toISOString() }));
      } catch (e) { /* storage unavailable */ }
    })();
  }, [basket, loaded]);

  const addItem = (product) => {
    setBasket(prev => {
      if (prev.some(i => i.productSlug === product.slug)) return prev;
      const cat = CATEGORIES.find(c => c.slug === product.category);
      return [...prev, {
        id: crypto.randomUUID(),
        productSlug: product.slug,
        productName: product.name,
        categorySlug: product.category,
        categoryName: cat ? cat.name : product.category,
        quantity: null,
        unit: null,
        destinationPort: '',
        certifications: [],
        notes: '',
        addedAt: new Date().toISOString(),
      }];
    });
  };

  const removeItem = (id) => setBasket(prev => prev.filter(i => i.id !== id));
  const updateItem = (id, patch) => setBasket(prev => prev.map(i => i.id === id ? { ...i, ...patch } : i));
  const clearBasket = () => setBasket([]);

  return { basket, loaded, addItem, removeItem, updateItem, clearBasket };
}

// ─── Subcomponents ──────────────────────────────────────────────────────

function PrototypeBanner() {
  return (
    <div style={{ background: C.copper, color: C.white, fontFamily: fontBody }}
         className="px-4 py-2 text-xs text-center tracking-wider uppercase">
      Prototype \u00b7 Phase 6.5 stakeholder preview \u00b7 Not production code
    </div>
  );
}

function Hero() {
  return (
    <section style={{ background: C.graphite, position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 80% 20%, rgba(184,115,51,0.08), transparent 60%)',
        pointerEvents: 'none',
      }} />
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20 relative">
        <div className="flex items-center gap-3 mb-5">
          <span style={{ width: 32, height: 1, background: C.copper, display: 'inline-block' }} />
          <span style={{ color: C.copper, fontFamily: fontBody, letterSpacing: '0.22em' }}
                className="text-xs uppercase font-medium">{HERO.eyebrow}</span>
        </div>
        <h1 style={{ fontFamily: fontDisplay, color: C.white, lineHeight: 1.05, fontWeight: 500 }}
            className="text-4xl md:text-5xl lg:text-6xl mb-6 max-w-4xl">
          {HERO.headline}
        </h1>
        <p style={{ color: C.sand85, fontFamily: fontBody, lineHeight: 1.6 }}
           className="text-base md:text-lg max-w-3xl">
          {HERO.subhead}
        </p>
      </div>
    </section>
  );
}

function CategoryTree({ activeCategory, setActiveCategory, productCounts }) {
  return (
    <nav aria-label="Material categories"
         style={{ background: C.carbon, fontFamily: fontBody }}
         className="rounded-sm">
      <div style={{ borderBottom: `1px solid ${C.steel700}`, color: C.copper }}
           className="px-5 py-4 text-xs uppercase tracking-wider font-medium">
        Categories
      </div>
      <ul className="py-2">
        <li>
          <button
            onClick={() => setActiveCategory(null)}
            style={{
              color: activeCategory === null ? C.copper : C.sand75,
              borderLeft: activeCategory === null ? `2px solid ${C.copper}` : '2px solid transparent',
              background: activeCategory === null ? 'rgba(27, 32, 39, 0.6)' : 'transparent',
              fontFamily: fontBody,
            }}
            className="w-full text-left px-5 py-2.5 text-sm transition-all hover:text-white"
          >
            All categories <span style={{ color: C.steel }} className="text-xs">({PRODUCTS.length})</span>
          </button>
        </li>
        {CATEGORIES.map(cat => {
          const count = productCounts[cat.slug] || 0;
          const active = activeCategory === cat.slug;
          return (
            <li key={cat.slug}>
              <button
                onClick={() => setActiveCategory(cat.slug)}
                style={{
                  color: active ? C.copper : (count === 0 ? C.steel : C.sand75),
                  borderLeft: active ? `2px solid ${C.copper}` : '2px solid transparent',
                  background: active ? 'rgba(27, 32, 39, 0.6)' : 'transparent',
                  fontFamily: fontBody,
                }}
                className="w-full text-left px-5 py-2.5 text-sm transition-all hover:text-white flex items-center justify-between gap-2"
              >
                <span><span style={{ color: C.steel }} className="text-xs mr-2">{cat.code}</span>{cat.name}</span>
                {count > 0 && <span style={{ color: active ? C.copper : C.steel }} className="text-xs">({count})</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function CatalogueSearch({ value, onChange }) {
  return (
    <div className="relative">
      <Search size={18} style={{ color: C.copper, position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)' }} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search materials, specs, certifications\u2026"
        aria-label="Search materials catalogue"
        style={{
          background: C.carbon,
          border: `1px solid ${C.steel700}`,
          color: C.sand,
          fontFamily: fontDisplay,
          fontSize: '1.1rem',
        }}
        className="w-full pl-12 pr-4 py-3 rounded-sm focus:outline-none transition-colors"
        onFocus={e => e.target.style.borderColor = C.copper}
        onBlur={e => e.target.style.borderColor = C.steel700}
      />
    </div>
  );
}

function FilterChips({ certFilters, setCertFilters }) {
  const toggle = (cert) => {
    setCertFilters(prev => prev.includes(cert) ? prev.filter(c => c !== cert) : [...prev, cert]);
  };
  return (
    <div className="flex flex-wrap items-center gap-2" style={{ fontFamily: fontBody }}>
      <Filter size={14} style={{ color: C.steel }} className="mr-1" />
      <span style={{ color: C.steel }} className="text-xs uppercase tracking-wider mr-2">Cert</span>
      {CERTIFICATIONS.map(cert => {
        const active = certFilters.includes(cert);
        return (
          <button
            key={cert}
            onClick={() => toggle(cert)}
            aria-pressed={active}
            style={{
              background: active ? C.copper : 'transparent',
              border: `1px solid ${active ? C.copper : C.steelLight}`,
              color: active ? C.white : C.graphite,
              fontFamily: fontBody,
            }}
            className="px-3 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all"
          >
            {cert}
          </button>
        );
      })}
      {certFilters.length > 0 && (
        <button onClick={() => setCertFilters([])}
                style={{ color: C.copper, fontFamily: fontBody }}
                className="text-xs underline ml-2">Clear</button>
      )}
    </div>
  );
}

function ProductCard({ product, inBasket, onAdd, onRemove }) {
  const cat = CATEGORIES.find(c => c.slug === product.category);
  return (
    <article
      style={{ background: C.carbon, border: `1px solid ${C.steel700}`, fontFamily: fontBody }}
      className="rounded-sm p-5 transition-all hover:border-opacity-100 group"
      onMouseEnter={e => e.currentTarget.style.borderColor = C.copper}
      onMouseLeave={e => e.currentTarget.style.borderColor = C.steel700}
    >
      <div style={{ color: C.copper }} className="text-xs uppercase tracking-wider mb-2">
        {cat ? cat.name : product.category}
      </div>
      <h3 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500, lineHeight: 1.3 }}
          className="text-lg mb-4">
        {product.name}
      </h3>
      <dl style={{ color: C.sand75 }} className="text-sm space-y-1.5 mb-4">
        <div className="flex justify-between gap-4">
          <dt style={{ color: C.steel }} className="text-xs uppercase tracking-wider self-center">MOQ</dt>
          <dd className="text-right">{product.moq}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt style={{ color: C.steel }} className="text-xs uppercase tracking-wider self-center">Lead</dt>
          <dd className="text-right">{product.leadTime}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt style={{ color: C.steel }} className="text-xs uppercase tracking-wider self-center">Incoterms</dt>
          <dd className="text-right">{product.incoterms.join(', ')}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-1 mb-4">
        {product.certs.map(cert => (
          <span key={cert}
                style={{ background: 'rgba(184,115,51,0.12)', color: C.copper, fontFamily: fontBody }}
                className="px-2 py-0.5 text-xs uppercase tracking-wider rounded-sm">
            {cert}
          </span>
        ))}
      </div>
      {inBasket ? (
        <button
          onClick={() => onRemove(product)}
          style={{ background: 'transparent', border: `1px solid ${C.copper}`, color: C.copper, fontFamily: fontBody }}
          className="w-full px-4 py-2 text-xs uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-all"
        >
          <Check size={14} /> In RFQ Basket
        </button>
      ) : (
        <button
          onClick={() => onAdd(product)}
          style={{ background: C.copper, color: C.white, fontFamily: fontBody }}
          className="w-full px-4 py-2 text-xs uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-all hover:opacity-90"
        >
          <Plus size={14} /> Add to RFQ
        </button>
      )}
    </article>
  );
}

function BasketItem({ item, onUpdate, onRemove }) {
  return (
    <div style={{ borderBottom: `1px solid ${C.steel700}`, fontFamily: fontBody }} className="py-4 first:pt-0 last:border-0">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <div style={{ color: C.copper }} className="text-xs uppercase tracking-wider mb-1">
            {item.categoryName}
          </div>
          <h4 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500, lineHeight: 1.3 }}
              className="text-base">
            {item.productName}
          </h4>
        </div>
        <button
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.productName}`}
          style={{ color: C.steel }}
          className="hover:text-white transition-colors p-1 -mt-1 -mr-1"
        >
          <X size={16} />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider block mb-1">Qty</label>
          <input
            type="number"
            min="0"
            value={item.quantity || ''}
            onChange={(e) => onUpdate(item.id, { quantity: e.target.value ? Number(e.target.value) : null })}
            style={{ background: C.graphite, border: `1px solid ${C.steel700}`, color: C.sand, fontFamily: fontBody }}
            className="w-full px-2 py-1.5 text-sm rounded-sm focus:outline-none"
            onFocus={e => e.target.style.borderColor = C.copper}
            onBlur={e => e.target.style.borderColor = C.steel700}
          />
        </div>
        <div>
          <label style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider block mb-1">Unit</label>
          <select
            value={item.unit || ''}
            onChange={(e) => onUpdate(item.id, { unit: e.target.value || null })}
            style={{ background: C.graphite, border: `1px solid ${C.steel700}`, color: C.sand, fontFamily: fontBody }}
            className="w-full px-2 py-1.5 text-sm rounded-sm focus:outline-none"
          >
            <option value="">\u2014</option>
            {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-2">
        <label style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider block mb-1">Destination port</label>
        <input
          type="text"
          value={item.destinationPort}
          onChange={(e) => onUpdate(item.id, { destinationPort: e.target.value })}
          placeholder="e.g. Mombasa, Jebel Ali"
          style={{ background: C.graphite, border: `1px solid ${C.steel700}`, color: C.sand, fontFamily: fontBody }}
          className="w-full px-2 py-1.5 text-sm rounded-sm focus:outline-none"
        />
      </div>
      <div className="mt-2">
        <label style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider block mb-1">Notes</label>
        <textarea
          value={item.notes}
          onChange={(e) => onUpdate(item.id, { notes: e.target.value })}
          rows={2}
          placeholder="Spec details, packaging, timing\u2026"
          style={{ background: C.graphite, border: `1px solid ${C.steel700}`, color: C.sand, fontFamily: fontBody }}
          className="w-full px-2 py-1.5 text-sm rounded-sm focus:outline-none resize-none"
        />
      </div>
    </div>
  );
}

function RFQBasket({ basket, updateItem, removeItem, onSubmit, onClear }) {
  return (
    <aside style={{ background: C.graphite, border: `1px solid ${C.steel700}`, fontFamily: fontBody }}
           className="rounded-sm">
      <div style={{ borderBottom: `1px solid ${C.steel700}` }}
           className="px-5 py-4 flex items-center justify-between">
        <h2 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500 }} className="text-lg">RFQ Basket</h2>
        {basket.length > 0 && (
          <span style={{ background: C.copper, color: C.white, fontFamily: fontBody }}
                className="px-2 py-0.5 rounded-full text-xs font-medium">
            {basket.length}
          </span>
        )}
      </div>
      <div className="px-5 py-4 max-h-[60vh] overflow-y-auto">
        {basket.length === 0 ? (
          <div className="text-center py-8">
            <Package size={32} style={{ color: C.steel }} className="mx-auto mb-3 opacity-50" />
            <p style={{ color: C.sand60, fontFamily: fontBody }} className="text-sm">
              Add materials to start your RFQ.
            </p>
          </div>
        ) : (
          basket.map(item => (
            <BasketItem key={item.id} item={item} onUpdate={updateItem} onRemove={removeItem} />
          ))
        )}
      </div>
      {basket.length > 0 && (
        <div style={{ borderTop: `1px solid ${C.steel700}` }} className="px-5 py-4">
          <button
            onClick={onSubmit}
            style={{ background: C.copper, color: C.white, fontFamily: fontBody }}
            className="w-full px-4 py-3 text-sm uppercase tracking-wider rounded-sm hover:opacity-90 transition-all mb-2"
          >
            Submit RFQ
          </button>
          <button
            onClick={onClear}
            style={{ color: C.sand75, fontFamily: fontBody }}
            className="w-full text-xs underline hover:text-white transition-colors"
          >
            Clear Basket
          </button>
        </div>
      )}
    </aside>
  );
}

function ClearDialog({ open, onCancel, onConfirm, count }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background: 'rgba(8, 9, 12, 0.8)', fontFamily: fontBody }}>
      <div style={{ background: C.graphite, border: `1px solid ${C.steel700}` }}
           className="rounded-sm max-w-sm w-full p-6">
        <h3 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500 }} className="text-xl mb-3">
          Clear RFQ Basket?
        </h3>
        <p style={{ color: C.sand75 }} className="text-sm mb-6">
          This removes all {count} item{count === 1 ? '' : 's'}. You can\u2019t undo.
        </p>
        <div className="flex gap-3 justify-end">
          <button onClick={onCancel}
                  style={{ background: 'transparent', border: `1px solid ${C.sand60}`, color: C.sand }}
                  className="px-4 py-2 text-xs uppercase tracking-wider rounded-sm">
            Cancel
          </button>
          <button onClick={onConfirm}
                  style={{ background: C.copper, color: C.white }}
                  className="px-4 py-2 text-xs uppercase tracking-wider rounded-sm">
            Clear Basket
          </button>
        </div>
      </div>
    </div>
  );
}

function SubmitDialog({ open, onClose, basket }) {
  if (!open) return null;
  const payload = {
    source: 'catalogue',
    items: basket.map(i => ({
      productSlug: i.productSlug, productName: i.productName,
      categorySlug: i.categorySlug, quantity: i.quantity, unit: i.unit,
      destinationPort: i.destinationPort, certifications: i.certifications, notes: i.notes,
    })),
    selectedCategoriesForStep1: [...new Set(basket.map(i => i.categorySlug))],
  };
  const payloadStr = JSON.stringify(payload, null, 2);
  const urlEncoded = btoa(JSON.stringify(payload));
  const wouldUseLocalStorage = urlEncoded.length > 1800;
  const fullUrl = wouldUseLocalStorage
    ? '/get-a-quote?source=catalogue'
    : `/get-a-quote?source=catalogue&prefill=${urlEncoded}`;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
         style={{ background: 'rgba(8, 9, 12, 0.85)', fontFamily: fontBody }}>
      <div style={{ background: C.graphite, border: `1px solid ${C.steel700}` }}
           className="rounded-sm max-w-2xl w-full p-6 my-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 style={{ fontFamily: fontDisplay, color: C.white, fontWeight: 500 }} className="text-2xl mb-1">
              Hand off to /get-a-quote
            </h3>
            <p style={{ color: C.sand75 }} className="text-sm">
              In production, this would navigate to the URL below and pre-fill step 1 above the locked \u00a79 fields.
            </p>
          </div>
          <button onClick={onClose} style={{ color: C.sand75 }} className="hover:text-white p-1">
            <X size={20} />
          </button>
        </div>
        <div style={{ background: C.carbon, border: `1px solid ${C.steel700}` }} className="rounded-sm p-4 mb-4">
          <div className="flex items-center gap-2 mb-2">
            {wouldUseLocalStorage ? (
              <><AlertCircle size={14} style={{ color: C.copper }} /><span style={{ color: C.copper }} className="text-xs uppercase tracking-wider">Handoff method: localStorage prefill</span></>
            ) : (
              <><Check size={14} style={{ color: C.copper }} /><span style={{ color: C.copper }} className="text-xs uppercase tracking-wider">Handoff method: URL prefill</span></>
            )}
          </div>
          <p style={{ color: C.sand75 }} className="text-xs">
            URL-encoded payload: {urlEncoded.length} chars{wouldUseLocalStorage ? ' (>1800 \u2014 falls back to localStorage avelion_rfq_prefill_v1)' : ' (\u22641800 \u2014 fits in URL)'}
          </p>
        </div>
        <div style={{ background: C.carbon, border: `1px solid ${C.steel700}` }} className="rounded-sm p-4 mb-4">
          <div style={{ color: C.copper }} className="text-xs uppercase tracking-wider mb-2">
            Actual URL the browser would navigate to
          </div>
          <pre style={{ color: C.sand, fontFamily: 'ui-monospace, "SF Mono", Consolas, monospace', fontSize: '0.7rem', lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}
               className="overflow-auto max-h-32">
            {fullUrl}
          </pre>
        </div>
        <div style={{ background: C.carbon, border: `1px solid ${C.steel700}` }} className="rounded-sm p-4">
          <div style={{ color: C.copper }} className="text-xs uppercase tracking-wider mb-2">
            Decoded prefill payload (what step 1 will hydrate from)
          </div>
          <pre style={{ color: C.sand, fontFamily: 'ui-monospace, "SF Mono", Consolas, monospace', fontSize: '0.75rem', lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
               className="overflow-auto max-h-60">
            {payloadStr}
          </pre>
        </div>
        <button onClick={onClose}
                style={{ background: C.copper, color: C.white, fontFamily: fontBody }}
                className="w-full mt-4 px-4 py-3 text-xs uppercase tracking-wider rounded-sm hover:opacity-90">
          Close
        </button>
      </div>
    </div>
  );
}

// ─── Main ───────────────────────────────────────────────────────────────

export default function AvelionTradeCatalogue() {
  useFonts();
  const { basket, addItem, removeItem, updateItem, clearBasket } = useBasket();
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState('');
  const [certFilters, setCertFilters] = useState([]);
  const [clearOpen, setClearOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);

  const productCounts = useMemo(() => {
    const counts = {};
    PRODUCTS.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (activeCategory && p.category !== activeCategory) return false;
      if (search) {
        const q = search.toLowerCase();
        const inName = p.name.toLowerCase().includes(q);
        const inCerts = p.certs.some(c => c.toLowerCase().includes(q));
        if (!inName && !inCerts) return false;
      }
      if (certFilters.length > 0) {
        const hasAny = certFilters.some(cf => p.certs.some(c => c.includes(cf)));
        if (!hasAny) return false;
      }
      return true;
    });
  }, [activeCategory, search, certFilters]);

  const basketSlugs = new Set(basket.map(i => i.productSlug));
  const removeProductFromBasket = (product) => {
    const item = basket.find(i => i.productSlug === product.slug);
    if (item) removeItem(item.id);
  };

  return (
    <div style={{ background: C.ivory, minHeight: '100vh', fontFamily: fontBody }}>
      <PrototypeBanner />
      <Hero />

      {/* Body */}
      <section className="max-w-7xl mx-auto px-4 lg:px-6 py-8 lg:py-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-6">

          {/* Left: Category tree */}
          <aside className="lg:col-span-3 mb-6 lg:mb-0">
            <div className="lg:sticky lg:top-4">
              <CategoryTree
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                productCounts={productCounts}
              />
            </div>
          </aside>

          {/* Middle: Search + filters + grid */}
          <main className="lg:col-span-6 mb-6 lg:mb-0">
            <div className="space-y-4 mb-6">
              <CatalogueSearch value={search} onChange={setSearch} />
              <FilterChips certFilters={certFilters} setCertFilters={setCertFilters} />
            </div>

            <div className="flex items-center justify-between mb-4">
              <p style={{ color: C.steel, fontFamily: fontBody }} className="text-xs uppercase tracking-wider">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'material' : 'materials'}
                {activeCategory && ` \u00b7 ${CATEGORIES.find(c => c.slug === activeCategory)?.name}`}
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div style={{ background: C.white, border: `1px solid ${C.steelLight}` }}
                   className="rounded-sm p-12 text-center">
                <p style={{ color: C.graphite, fontFamily: fontDisplay }} className="text-xl mb-2">
                  No materials match these filters.
                </p>
                <button
                  onClick={() => { setSearch(''); setCertFilters([]); setActiveCategory(null); }}
                  style={{ color: C.copper, fontFamily: fontBody }}
                  className="text-sm underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredProducts.map(p => (
                  <ProductCard
                    key={p.slug}
                    product={p}
                    inBasket={basketSlugs.has(p.slug)}
                    onAdd={addItem}
                    onRemove={removeProductFromBasket}
                  />
                ))}
              </div>
            )}
          </main>

          {/* Right: RFQ Basket */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-4">
              <RFQBasket
                basket={basket}
                updateItem={updateItem}
                removeItem={removeItem}
                onSubmit={() => setSubmitOpen(true)}
                onClear={() => setClearOpen(true)}
              />
            </div>
          </aside>
        </div>
      </section>

      {/* Footer cue */}
      <footer style={{ background: C.graphite, color: C.sand60, fontFamily: fontBody }}
              className="px-6 py-8 text-center text-xs">
        Avelion Construction Supply \u00b7 Trade Catalogue prototype \u00b7 Phase 6.5 preview
        \u00b7 All language per CLAUDE.md \u00a72 + \u00a728 (RFQ Basket, not cart \u00b7 Submit RFQ, not checkout)
      </footer>

      <ClearDialog
        open={clearOpen}
        count={basket.length}
        onCancel={() => setClearOpen(false)}
        onConfirm={() => { clearBasket(); setClearOpen(false); }}
      />
      <SubmitDialog
        open={submitOpen}
        basket={basket}
        onClose={() => setSubmitOpen(false)}
      />
    </div>
  );
}
