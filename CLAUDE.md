# CLAUDE.md — Avelion Construction Supply Ltd
# Project Memory · Website Production Build · Version 2.2.1 · April 2026
#
# ─────────────────────────────────────────────────────────────────────
# INSTRUCTIONS FOR EVERY SESSION
# ─────────────────────────────────────────────────────────────────────
# 1. READ THIS FILE IN FULL before writing a single line of code.
# 2. ALSO READ /docs/SESSIONS.md (session history, moved out of §23 in v2.2.0).
# 3. ALSO READ /avelion.config.json (machine-readable source of truth — see §29).
# 4. READ /docs/AVELION_BUILD.md at the start of every phase.
# 5. UPDATE /docs/SESSIONS.md at the end of every session with decisions made.
# 6. If a rule in this file conflicts with a user instruction, flag it.
# 7. If avelion.config.json conflicts with this file, the config wins —
#    fix this file, not the config.
# 8. Never commit buyer-facing copy without running the language audit.
# 9. The pre-commit hook (Phase 2.5) enforces brand law on every commit.
#    Bypass with --no-verify only for documented hotfixes — and log the
#    bypass in SESSIONS.md with reason.
# ─────────────────────────────────────────────────────────────────────

---

## 1. COMPANY IDENTITY

| Field              | Value                                                              |
|--------------------|--------------------------------------------------------------------|
| Legal name         | Avelion Construction Supply Ltd                                    |
| Jurisdiction       | Republic of Mauritius                                              |
| Identity           | International Construction Materials **Principal Trading Company** |
| Email              | contact@avelionconstruction.com                                    |
| WhatsApp           | +[number] — to be added when confirmed                             |
| Website (v2)       | www.avelionconstruction.com                                        |
| Website (v1)       | www.avelion.mu (redirect-only as of v2.1.0 cutover — see §26)      |
| Document date      | April 2026                                                         |
| Founder/Director   | Dr. Mohammad Suhayl Qadr Boodoo                                    |
| Build version      | 2.1 (graphite/copper, Trade Catalogue, security/consent layer)     |

---

## 2. THE NON-NEGOTIABLE POSITIONING RULE

This is the single most important rule in this file. It applies to every page,
every component, every string of buyer-facing copy, every CTA, every meta
description, every alt tag, every Open Graph title.

### ✅ APPROVED LANGUAGE

- **principal trader**
- **principal trading company**
- **exporter of record**
- **trading company**
- "Avelion contracts directly with buyers"
- "Avelion issues the commercial invoice"
- "Avelion manages the full supply transaction"
- "one counterparty"
- "one invoice, one inspection, one relationship"
- "structured enquiry" (for RFQ-led handoffs from Trade Catalogue)
- "RFQ Basket" / "Add to RFQ" / "Submit RFQ" / "Review RFQ Basket"
- "Trade Catalogue" / "Materials Catalogue" / "Browse materials"

### ❌ BANNED LANGUAGE — NEVER USE IN BUYER-FACING COPY

| Banned word/phrase     | Why                                                                 |
|------------------------|---------------------------------------------------------------------|
| supplier               | Implies stockholding or manufacturing — Avelion does neither        |
| broker                 | Implies Avelion is not the contracting party — it is               |
| agent                  | Implies Avelion acts on behalf of a factory — it does not          |
| sourcing intermediary  | Implies a middleman role — Avelion is the principal                 |
| we source for you      | Implies agency — use "we trade as principal"                        |
| we provide             | Vague — use "we supply as principal trader" or "we deliver"         |
| middleman              | Never. Avelion is the counterparty.                                 |
| marketplace            | Avelion is not a platform. See §28.                                 |
| seller / vendor        | Avelion does not "sell" — Avelion contracts and supplies. See §28.  |
| cart / checkout / shop | Avelion runs no e-commerce flow. See §28.                           |
| buy now / place an order | Same — RFQ-led only. See §28.                                     |

The full extended list of banned phrasings (introduced with the Trade Catalogue
in v2.1) lives in §28.

### Language audit command — CANONICAL via /scripts/audit-language.sh:

The audit script reads `$.canonicalBannedRegex` from `/avelion.config.json`
and runs the same regex everywhere — pre-commit hook, Phase 9 mechanical
audit, Phase 6.5 verification, §28 site-wide audit, the compliance playground
artifact. There is one source of truth: the config.

```bash
# Run the canonical audit:
bash /scripts/audit-language.sh ./app/ ./components/ ./content/

# Internally, the script does:
#   AVELION_BANNED_LANG=$(jq -r '.canonicalBannedRegex' avelion.config.json)
#   grep -rnEi "$AVELION_BANNED_LANG" "$@" \
#     --include="*.tsx" --include="*.ts" --include="*.md" --include="*.mdx" \
#     --exclude-dir=node_modules --exclude-dir=scripts --exclude-dir=tests
```

The pre-commit hook (Phase 2.5) calls `audit-language.sh` on staged files only.
If you are tempted to copy the regex inline anywhere, stop — extend the config
instead. See §29 for the full surface→config mapping.

The `\b…\b` word boundaries in `$.bannedLanguage[].regex` prevent false
positives on `User-Agent`, `agentic`, `Cartesian`, `descartes`, `Carthage`,
`purchasing` (legit procurement word), etc. Skip `/scripts/` and `/tests/`
directories — the script does this automatically.

---

## 3. BRAND STANDARDS — v2.0 GRAPHITE/COPPER SYSTEM

> **Authoritative source:** `/avelion.config.json#brand` (see §29).
> The colour hex values, font families, and banned tokens below are
> reproduced for human reading. If they diverge from the config, the
> config wins — update this section, not the config.

> **v2.0 brand transition (April 2026):** the navy/gold/stone-50 palette
> from v1.0 was retired. The institutional Graphite/Copper system below is
> the only allowed palette. Pre-commit hook (Phase 2.5) enforces this on
> every commit by reading `$.brand.bannedColorTokens` from the config.

### Colours — these six only. No others.

```css
--color-graphite:    #111418;   /* Primary — backgrounds, headings on light, nav */
--color-carbon:      #1B2027;   /* Deep panels, sidebars, basket frames */
--color-sand:        #E7DFD2;   /* Body text on graphite, secondary CTAs */
--color-ivory:       #F5F1EA;   /* Page bg on light sections, card bg */
--color-copper:      #B87333;   /* Accent — CTAs, italic emphasis, focus rings, headlines on graphite */
--color-steel:       #6F7A86;   /* Muted text, captions, borders */

/* Extended palette — derived states, not brand additions */
--color-graphite-900: #08090C;  /* deepest backgrounds, vertical gradient endings */
--color-copper-400:   #C8884A;  /* hover state for copper elements */
--color-copper-600:   #9D5F22;  /* pressed/active state */
--color-steel-700:    #4D5662;  /* darker borders on graphite, divider rules */
--color-steel-light:  #C9CDD2;  /* light borders on ivory cards */
```

### Banned colour tokens — pre-commit hook blocks these on staged files:

```
navy, gold, stone-50, slate-*, neutral-*
```

### Status colours (scoped, NOT brand) — `$.brand.statusColors`:

> **Introduced v2.2.1.** These are functional UI-feedback tokens, not
> brand colours. They exist for one reason: the audit playground needs
> a visible "fail" state and the phase tracker needs a visible "done"
> state. Forcing copper for "fail" would conflate the brand accent with
> error semantics and break the audit's visual contract.

```css
--color-success: #5A8E66;   /* audit-passed banners, phase-complete checkmarks */
--color-error:   #C44536;   /* audit-failed banners, validation errors, drift highlights */
```

**Hard rule — internal/admin tooling only.** Status colours are permitted
in `/artifacts/*` (compliance playground, phase tracker) and may appear
in eventual admin/audit views. They are **never** to be used on a
buyer-facing route, in a CTA, in a headline, on a card surface, or as
a hover/active state. The brand palette above is still "these six only"
for everything customers see.

If a buyer-facing component ever needs to communicate failure (e.g. an
RFQ form validation error), use **copper underline + copper text**, not
`--color-error`. Error red is reserved for internal tooling because the
buyer-facing brand has a single accent (copper) and we don't dilute it.

### Universal neutrals — `$.brand.universalNeutrals`:

```css
--color-white: #FFFFFF;   /* text on copper, error, graphite-900 backgrounds */
--color-black: #000000;   /* reserved fallback only */
```

These are not brand surfaces. `verify-canonical.sh` accepts them
alongside `$.brand.colors` and `$.brand.statusColors` when auditing
hex codes; 3-char shorthand (`#fff`, `#000`) is generated from these
automatically.

### CRITICAL colour rules:
- Copper `#B87333` on white = WCAG AA contrast 4.6:1 — passes for 18px+ text only.
  Use copper for **headings**, **CTAs**, **accents**. Not for body text on white.
- Copper on graphite `#111418` = WCAG AAA contrast 7.6:1 — passes for all text sizes.
- Sand on graphite = AA for body text. Use sand for body copy on dark sections.
- Steel `#6F7A86` is for **muted captions only** — not for primary content.

### Typography — these two only. No others.

| Role         | Font                  | Weights      | Usage                                     |
|--------------|-----------------------|--------------|-------------------------------------------|
| Display      | Cormorant Garamond    | 400, 600, 700| All section headlines, pull quotes, hero  |
| Body         | DM Sans               | 400, 500, 600| All body copy, labels, nav, buttons, forms|

Load via `next/font/google`. Never via `@import` or external `<link>` tags.
- Cormorant Garamond: `display: "optional"` — prevents LCP regression from font-swap time
- DM Sans: `display: "swap"` — body font, safe for swap

### Tailwind config tokens (tailwind.config.ts):
```ts
colors: {
  graphite: {
    DEFAULT: '#111418',
    900:     '#08090C',
  },
  carbon: '#1B2027',
  sand:   '#E7DFD2',
  ivory:  '#F5F1EA',
  copper: {
    DEFAULT: '#B87333',
    400:     '#C8884A',
    600:     '#9D5F22',
  },
  steel: {
    DEFAULT: '#6F7A86',
    700:     '#4D5662',
    light:   '#C9CDD2',
  },
},
fontFamily: {
  display: ['var(--font-display)'],
  body:    ['var(--font-body)'],
},
```

### Required CSS utilities (app/globals.css):
- `.grain` — data-URI noise overlay, 0.05 opacity, mix-blend-mode overlay.
- `.route-pulse` — 4s ease-in-out infinite (Mauritius hub dot in hero).
- `.route-arc` / `.route-arc-2` / `.route-arc-3` / `.route-arc-4` — `arc-draw` 5s ease-out forwards (homepage hero trade arcs).
- `.route-dot` / `.route-dot-2` / `.route-dot-3` — pulsing copper dots at corridor anchors.
- Copper `:focus-visible` ring — 2px outline, 2px offset.
- `prefers-reduced-motion` media query disabling all animations.

---

## 4. THE AVELION COMMERCIAL THESIS

> "China has the capacity. Our markets have the demand.
> Avelion is the organised, professional, accountable trading channel between them."

**Why this thesis is structurally sound:**
- Chinese manufacturing overcapacity is structural, not cyclical (real estate collapse 2021–)
- US and EU anti-dumping tariffs are redirecting Chinese supply to Africa and the Gulf
- Gulf (Vision 2030) and East Africa ($73B by 2028) are structurally import-dependent
- Mauritius provides FTA access, USD banking, and shipping connectivity
- No dominant organised multi-category trading company controls these corridors at scale

**Avelion's commercial position:**
- Contracts directly with buyers as principal
- Issues the commercial invoice as exporter of record on every transaction
- Manages factory selection, pre-shipment inspection, documentation, and logistics coordination
- Buyer deals with **one company, signs one contract, receives one invoice**
- Regardless of how many product categories the project requires

---

## 5. THE 15 PRODUCT CATEGORIES

> **Authoritative source:** `/avelion.config.json#categories` (see §29).
> Use slug, name, code, tier, and marginRange as defined there. Below is
> the human-readable summary.

```
Cat. 01  Steel & Structural         — anchor, 8–20% margin
Cat. 02  Aluminium & Facades        — premium, 15–30% margin
Cat. 03  Cement & Clinker           — anchor, 12–22% margin
Cat. 04  Architectural Glass        — premium, 20–35% margin
Cat. 05  Tiles & Surfaces           — anchor+premium, 25–50% margin
Cat. 06  Stone Marble & Exterior    — premium, 30–55% margin  ← highest margin
Cat. 07  Bathroom & Sanitary        — premium, 30–50% margin
Cat. 08  Plumbing Systems           — anchor, 18–30% margin
Cat. 09  Electrical Systems         — anchor, 20–30% margin
Cat. 10  Lighting Systems           — premium, 30–45% margin
Cat. 11  Waterproofing & Insulation — anchor, 20–35% margin
Cat. 12  Construction Chemicals     — premium/repeat, 22–40% margin
Cat. 13  Solar & Green Tech         — growth, 25–45% margin
Cat. 14  Doors Hardware & Joinery   — universal, 25–45% margin
Cat. 15  Wood Timber & Panels       — fit-out, 20–40% margin
```

**Category slugs for routing** (use these exactly — do not invent alternatives):
```
steel-structural
aluminium-facades
cement-clinker
architectural-glass
tiles-surfaces
stone-marble-exterior
bathroom-sanitary
plumbing-systems
electrical-systems
lighting-systems
waterproofing-insulation
construction-chemicals
solar-green-tech
doors-hardware-joinery
wood-timber-panels
```

**Anchor categories** (volume/infrastructure drivers):
Steel, Cement, Plumbing, Electrical, Waterproofing

**Premium categories** (margin/fit-out drivers):
Stone & Marble, Tiles, Bathroom, Lighting, Glass, Doors, Chemicals

---

## 6. THE 46 FACTORY PARTNERS

All 46 partners live in Sanity CMS (`factoryPartner` schema).
**Never hardcode factory partner names, cities, or ratings in JSX.**
Always fetch from Sanity. The list below is reference only for session context.

```
F01  China Baowu Steel Group        — Shanghai        — Cat. 01  ★★★★★
F02  HBIS Group (Hesteel)           — Shijiazhuang    — Cat. 01  ★★★★★
F03  Jiangsu Shagang Group          — Zhangjiagang    — Cat. 01  ★★★★★
F04  Ansteel Group                  — Anshan          — Cat. 01  ★★★★★
F05  Tianjin Xinyue Steel           — Tianjin         — Cat. 01  ★★★★
F06  CHALCO                         — Beijing         — Cat. 02  ★★★★★
F07  China Hongqiao Group           — Zouping         — Cat. 02  ★★★★
F08  Guangdong Xingfa Aluminium     — Foshan          — Cat. 02  ★★★★★
F09  Shandong Nanshan Aluminium     — Longkou         — Cat. 02  ★★★★★
F10  JMA Aluminium                  — Foshan          — Cat. 02  ★★★★★
F11  CNBM                           — Beijing         — Cat. 03  ★★★★★
F12  Anhui Conch Cement             — Wuhu            — Cat. 03  ★★★★★
F13  Huaxin Cement                  — Wuhan           — Cat. 03  ★★★★★
F14  Xinyi Glass Holdings           — Guangdong       — Cat. 04  ★★★★★
F15  CSG Holding Co.                — Shenzhen        — Cat. 04  ★★★★
F16  Luoyang Glass Company          — Luoyang         — Cat. 04  ★★★★
F17  Marco Polo (Wonderful Ceramics)— Dongguan        — Cat. 05  ★★★★★
F18  Dongpeng Holdings              — Foshan          — Cat. 05  ★★★★★
F19  NewPearl Ceramics Group        — Foshan          — Cat. 05  ★★★★★
F20  Monalisa Group                 — Foshan          — Cat. 05  ★★★★
F21  Eagle Brand                    — Foshan          — Cat. 05  ★★★
F43  Stone & Marble Factory Network — Fujian/Shandong — Cat. 06  ★★★★★
F22  SSWW (Royalking)               — Foshan          — Cat. 07  ★★★★★
F23  JOMOO Kitchen & Bath           — Nan'an          — Cat. 07  ★★★★★
F24  Arrow Home Group               — Foshan          — Cat. 07  ★★★★
F25  Zhejiang Weixing               — Zhejiang        — Cat. 08  ★★★★★
F26  Lesso Group                    — Foshan          — Cat. 08  ★★★★★
F27  Rifeng Enterprise Group        — Foshan          — Cat. 08  ★★★★
F28  Zhejiang Hualong Pipe          — Lishui          — Cat. 08  ★★★★★
F29  Goody Valve Co.                — Wenzhou         — Cat. 08  ★★★★★
F30  Chint Group                    — Wenzhou         — Cat. 09  ★★★★★
F31  Delixi Electric                — Wenzhou         — Cat. 09  ★★★★★
F32  Tongou Electrical              — Wenzhou         — Cat. 09  ★★★★
F33  Jiangsu Hengtong Group         — Suzhou          — Cat. 09  ★★★★★
F34  Zhejiang Yankon Group          — Zhejiang        — Cat. 10  ★★★★★
F35  NVC Lighting                   — Huizhou         — Cat. 10  ★★★★★
F36  Zhejiang Klite Lighting        — Jiujiang        — Cat. 10  ★★★★
F37  Oriental Yuhong                — Beijing         — Cat. 11  ★★★★★
F38  BNBM                           — Beijing         — Cat. 11  ★★★★★
F39  Sika China                     — Shanghai        — Cat. 12  ★★★★★
F40  BASF Construction Chemicals    — Shanghai        — Cat. 12  ★★★★★
F41  Mapei China                    — Guangzhou       — Cat. 12  ★★★★★
F42  Sobute New Materials           — Nanjing         — Cat. 12  ★★★★
F44  Solar Factory Network          — Jiangsu/Zhejiang— Cat. 13  ★★★★★
F45  Door & Hardware Network        — Guangdong/Zhejiang— Cat. 14 ★★★★★
F46  Wood & Panel Network           — Guangdong/Jiangsu/Shandong— Cat. 15 ★★★★★
```

---

## 7. TARGET CORRIDORS

> **Authoritative source:** `/avelion.config.json#corridors` (see §29).
> Below is the human-readable summary.

```
East Africa   — Kenya, Tanzania, Ethiopia, Mozambique, Angola, Rwanda, Uganda, Zambia
GCC           — Saudi Arabia, UAE, Qatar, Oman, Kuwait
Indian Ocean  — Mauritius, Seychelles, Maldives, Sri Lanka
South Asia    — Pakistan, India, Bangladesh
Europe        — Selected markets
```

**Corridor-product priority matrix:**
```
East Africa:    Cement, Steel, Tiles, Plumbing, Electrical, Waterproofing, Chemicals
GCC:            Aluminium, Glass, Tiles, Stone, Bathroom, Lighting, Doors, Solar
Indian Ocean:   Stone & Marble, Tiles, Bathroom, Lighting, Aluminium, Wood (highest margins)
South Asia:     Steel, Cement, Glass, Electrical, Solar, Plumbing
Europe:         Tiles, Stone, Glass, Solar, Wood & Panels
```

**Ideal Client Profiles (ICPs):**
```
Infrastructure Developer  — Multi-category bulk, East Africa corridor
MEP Contractor            — Electrical, Plumbing, CPVC fire-rated, GCC corridor
Hospitality Developer     — Tiles, Stone, Bathroom, Lighting, Facades, GCC + Indian Ocean
Government / Parastatal   — Certified materials, documentation, KEBS/SASO, East Africa + GCC
Distribution Partner      — Repeat volume, all corridors
```

---

## 8. CERTIFICATION STANDARDS

> **Authoritative source:** `/avelion.config.json#certifications` (see §29).
> The 10 codes below are the complete allowed set for the Trade Catalogue
> filter chips, RFQ form cert multi-select, and product-level cert badges.
> Adding a new cert means: (1) updating the config, (2) regenerating the
> consuming artifacts, (3) bumping config version. Do not add cert codes
> inline in any surface.

Always fetched from Sanity `certification` schema. Reference only:

```
SASO       — Saudi Arabia Standards Organisation      — Steel, Aluminium, Cement, Glass, Tiles, Sanitary, Electrical, Lighting, Plumbing
ESMA       — Emirates Authority for Standardisation  — UAE equivalent of SASO
KEBS       — Kenya Bureau of Standards               — East Africa
CE         — European Conformity                     — EU + GCC often accepts
IEC        — International Electrotechnical Commission— Electrical, Solar
GSO        — Gulf Standards Organisation             — GCC collective standard
ASTM       — American Society for Testing & Materials— Stone, Glass, Waterproofing
EN         — European Norm                           — Structural, Glass, Tiles
UL/FM      — Underwriters Lab / Factory Mutual       — Fire-rated doors, CPVC sprinkler pipe
BS 476     — British Standard fire resistance        — Fire doors, East Africa specs
```

**Pre-shipment inspection partners:** SGS · Bureau Veritas (specified per order)

---

## 9. RFQ FORM — THE COMMERCIAL CORE — LOCKED CONTRACT

> **Authoritative source:** `/avelion.config.json#rfq` (see §29).
> The 7 required fields, honeypot field spec, rate limit policy, and
> unit set are defined there.

> **The 7 required fields below are LOCKED.** No phase may add, remove, rename,
> or reorder them. Phase 6.5 (Trade Catalogue) hands off via a prefill panel
> rendered ABOVE step 1; it does not modify the field set. Phase 6.9 adds a
> hidden honeypot field positioned off-screen — that is the only permitted
> additional field.

### The 7 required fields — NEVER remove any:

```
1. categories        — multi-select, all 15 categories
2. quantity + unit   — text + unit select
                       (tonnes / m² / m³ / units / pieces / linear-m /
                        cartons / containers / other)
                       NEW v2.1.2: superset of the v1.0 set + Phase 6.5
                       Trade Catalogue units. Lossless basket → form
                       prefill on the unit field.
3. destinationPort   — text, placeholder "e.g. Mombasa, Jebel Ali, Port Louis"
4. certifications    — multi-select (SASO, ESMA, KEBS, CE, IEC, Other)
5. timeline          — select (Urgent <4wk, 4–8wk, 8–16wk, 6+ months)
6. incoterm          — select (FOB, CFR, CIF, DDP)
7. paymentPreference — select (LC at sight, TT advance, Open account, Other)
```

### Additional contact fields:
```
fullName     — required
company      — required
email        — required, validated
whatsapp     — optional, +country code format
country      — select
role         — select (Developer/Contractor/MEP/Distributor/Government/Other)
notes        — textarea, optional
fileUpload   — BOQ/spec file, .pdf .xlsx .docx, max 10MB
```

### Honeypot field (added in Phase 6.9, off-screen positioned):
```
website_url  — hidden, aria-hidden, tabIndex=-1, off-screen
              (NOT display:none — bots check that)
```

### Trade Catalogue prefill (added in Phase 6.5):
- On mount, RFQForm reads URL `?prefill=<base64>` first, then localStorage
  key `avelion_rfq_prefill_v1`.
- If prefill items present, hydrates `selectedCategories` from unique
  `categorySlugs` and renders a read-only "Pre-filled from Trade Catalogue"
  panel ABOVE step 1.
- Prefill panel includes "Edit basket" link → /trade-catalogue.
- On successful submit: clearBasket() AND clear prefill key.
- If prefill malformed/expired: show recoverable message with link to
  /trade-catalogue. Do not block manual submission.

### Submission routing — ALL THREE must fire on every submission:
```
1. Formspree     — FORMSPREE_ENDPOINT env var (fatal failure on error)
2. HubSpot       — HUBSPOT_API_KEY env var — creates Contact + Deal (logged failure)
3. Supabase      — SUPABASE_URL + SUPABASE_ANON_KEY — inserts to rfq_submissions table (logged failure)
```

### Rate limit (added in Phase 6.9):
- Sliding window: 5 requests per IP per hour AND 30 per IP per 24h.
- Implemented via Upstash Redis (or Vercel KV fallback).
- 429 response includes `Retry-After` header and JSON `{ error: 'rate_limited', retryAfter: seconds }`.
- Skipped when `process.env.NODE_ENV === 'development'`.

### Honeypot behaviour:
- If `website_url` field is non-empty in the submission body, the API returns
  HTTP 200 with a fake `submissionId` but does NOT write to Formspree, HubSpot,
  or Supabase. Logs a silent drop with IP.

### Response commitments displayed to buyer:
- Acknowledgement: within 24 hours
- Indicative quotation: within 5 business days for standard enquiries
- Standard lead time: 8–14 weeks FOB from order confirmation

---

## 10. TECH STACK

### Core:
```
Framework:    Next.js 14 App Router (TypeScript strict mode)
Styling:      Tailwind CSS with custom config (tokens defined in §3)
Components:   shadcn/ui (base components only — all styling overridden to Avelion brand)
CMS:          Sanity v2 (Sanity-native from Day 1 — no static content arrays in JSX)
Forms:        Formspree v2 (separate endpoints for RFQ and Contact)
Validation:   Zod (client-side + server-side on all form inputs)
Deployment:   Vercel
Pre-commit:   Husky + lint-staged (Phase 2.5 — palette/language/img/tsc gates)
```

### Integrations:
```
CRM:          HubSpot v2 (RFQ submissions create Contact + Deal in v2 pipeline)
Database:     Supabase v2/PostgreSQL (rfq_submissions table — permanent record)
Analytics:    Google Analytics 4 v2 (consent-gated via AnalyticsLoader — see §16)
Heatmaps:     Microsoft Clarity v2 (consent-gated via AnalyticsLoader)
Rate limit:   Upstash Redis (or Vercel KV fallback) — 5/h + 30/24h on /api/rfq
WhatsApp:     WhatsApp Business link (wa.me pre-filled message)
```

### Loading strategy:
```
Fonts:        next/font/google — subsets: ['latin'], preload: true
              Cormorant Garamond: display: 'optional' (LCP-safe)
              DM Sans: display: 'swap'
Images:       next/image only — zero raw <img> tags anywhere
Scripts:      next/script strategy='afterInteractive' for all third-party scripts
Analytics:    NEVER in app/layout.tsx <head> directly. Only via AnalyticsLoader
              (Phase 6.9) which gates on consent cookie.
```

### Environment variables (.env.local):
```bash
# Site
NEXT_PUBLIC_SITE_URL=https://www.avelionconstruction.com

# Sanity
SANITY_PROJECT_ID=XXXXXXXXXX
SANITY_DATASET=production
SANITY_API_TOKEN=XXXXXXXXXX
NEXT_PUBLIC_SANITY_PROJECT_ID=XXXXXXXXXX

# Forms
FORMSPREE_ENDPOINT=https://formspree.io/f/XXXXXXXX
NEXT_PUBLIC_CONTACT_FORMSPREE_ENDPOINT=https://formspree.io/f/XXXXXXXX

# CRM
HUBSPOT_API_KEY=pat-XXXXXXXXX

# Database
SUPABASE_URL=https://XXXXXXXXXX.supabase.co
SUPABASE_ANON_KEY=XXXXXXXXXX

# Analytics (consent-gated)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CLARITY_ID=XXXXXXXXXX

# Rate limit (Phase 6.9)
UPSTASH_REDIS_REST_URL=https://XXXXXXXXXX.upstash.io
UPSTASH_REDIS_REST_TOKEN=XXXXXXXXXX
```

---

## 11. SITE ARCHITECTURE

### Routes (v2.1 — 35 total including /trade-catalogue):
```
/                              — Homepage
/products                      — Products index (all 15 categories)
/products/[category]           — Category page (dynamic, 15 routes)
/products/[category]/[product] — Product page (dynamic)
/products/search               — Search results with filter sidebar
/trade-catalogue               — McMaster-Carr-style browsing with RFQ Basket (NEW v2.1)
/markets                       — Market corridors (5 tabs)
/certifications                — Standards and compliance
/factory-network               — 46 factory partners
/about                         — Company identity and thesis
/contact                       — Contact form
/get-a-quote                   — Multi-step RFQ form (primary conversion)
/thank-you                     — Post-submission confirmation
/privacy                       — Principal Trading Company privacy wording
/terms                         — Terms of trade
/sitemap.xml                   — auto-generated (Phase 7)
/robots.txt                    — auto-generated (Phase 7)
/api/rfq                       — RFQ submission (rate-limited, Phase 6.9)
/api/csp-report                — CSP violation report endpoint (Phase 6.9)
```

### Navigation (v2.1):
```
Primary nav (desktop): Products | Trade Catalogue | Markets | Certifications | Factory Network | About | Contact
Primary CTA:           Get a Quote → /get-a-quote → appears in nav, every page, mobile sticky bar
Secondary CTA:         Submit RFQ → same destination
Trust strip:           Below navbar on desktop → "Principal Trader · 15 Categories · 46 Factory Partners · One Invoice"
Mobile sticky CTA:     WhatsApp icon | Get a Quote (full width) | Phone icon
                       HIDDEN on /get-a-quote AND /trade-catalogue (basket drawer takes over)
```

### CTA minimum count per page type:
```
Homepage:         4 CTAs minimum (8 actual at v2.1)
Category pages:   4 CTAs minimum
Products index:   2 CTAs minimum
Trade Catalogue:  basket Submit RFQ + page-level CTABanner = 2 minimum
Markets:          6 CTAs minimum (one per corridor tab + page-level)
All other pages:  1 CTA minimum
/get-a-quote:     0 (user is already on the conversion page)
```

### Global minimum rule:
Every page must contain **at least 2 links to /get-a-quote**.
Site-wide: `grep -r 'get-a-quote' ./app/` should return **25+ occurrences**.

---

## 12. SANITY CMS SCHEMAS

All content lives in Sanity. Zero static data arrays in JSX components.

### Schemas defined in /sanity/schemas/ (must exist before Phase 2 seeding runs):

```
category.ts          — 15 categories with slug, name, tagline, description,
                       productTypes[], applications[], certifications[],
                       whyAvelion (2 paras), rfqHeadline, rfqSubtext,
                       marginRange, anchor, relatedSlugs[3]
product.ts           — products with category ref, name, description, MOQ,
                       leadTime, incoterms[], applications[], certifications[]
                       (NEW v2.1: MOQ + leadTime + incoterms + applications
                        are required for Trade Catalogue ProductCard)
factoryPartner.ts    — all 46 factory partners with code, name, city, province,
                       categoryId, rating, certifications[], keyProducts[],
                       exportMarkets[], priority
marketCorridor.ts    — 5 corridors with name, countries, headline, subheadline,
                       opportunity, marketSize, tradeRoute, buyerTypes[3],
                       priorityCategories[], certifications[], complianceNote,
                       whyAvelion, rfqHeadline
certification.ts     — 10+ certification standards with code, jurisdiction,
                       description, applicableCategories[], applicableCorridors[]
rfqSubmission.ts     — form submissions (backup record)
```

### Phase 2 deliverable (added in v2.1 review): explicit deploy step

After defining schemas, before running seed scripts, deploy to Sanity:
```bash
sanity deploy
```
This pushes the studio with all schema definitions live. Without it,
seed scripts will fail with "schema type not found" errors.

### TypeScript interfaces in /types/index.ts:
All interfaces mirror Sanity schemas exactly. This is the single source of truth.
Import types from here — never define inline types for content entities.

For Trade Catalogue (Phase 6.5), additional types live in /types/catalogue.ts:
- `RFQBasketItem` — { id, productSlug, productName, categorySlug, categoryName,
  quantity, unit, destinationPort, certifications[], notes, addedAt }
- `CatalogueFilters` — { search, category, certifications[], corridors[], productTypes[] }
- `SerialisedBasket` — { version: 1, items[], createdAt }

### Trade Catalogue queries (Phase 6.5, in /lib/sanity/queries.ts):
- `catalogueProductsQuery` — all products flattened for client-side filtering.
- `catalogueCategoriesWithCountsQuery` — 15 categories with productCount aggregated.

### Seeding scripts:
```
/scripts/seed-categories.ts     — 15 categories
/scripts/seed-products.ts       — initial 20 products
/scripts/seed-factories.ts      — all 46 factory partners
/scripts/seed-corridors.ts      — 5 corridors
/scripts/seed-certifications.ts — 10 certification standards
```

Run order matters: certifications → corridors → categories → products → factories.

---

## 13. COMPONENT ARCHITECTURE

### /components/ui/ — base primitives (no business logic):
```
primitives.tsx      — Button (primary copper / secondary-on-dark sand outline /
                      secondary-on-light graphite outline / ghost copper underline;
                      sizes sm/md/lg), Badge, SectionWrapper, Tag
CTABanner.tsx       — full-width CTA section, variants: 'graphite' | 'sand'
StickyMobileCTA.tsx — fixed bottom bar (mobile only)
                      HIDDEN on /get-a-quote AND /trade-catalogue (Phase 6.5)
Breadcrumb.tsx      — renders from { label, href }[] array, variants: dark/light
```

### /components/layout/:
```
Navbar.tsx             — sticky, transparent → graphite/95 on scroll, search,
                         mobile drawer; Trade Catalogue link between Products
                         and Markets (Phase 6.5)
ProductsMegaMenu.tsx   — 15 category cards from CATEGORIES constant, keyboard accessible
SearchOverlay.tsx      — full-screen graphite overlay, large SearchInput, suggested categories
Footer.tsx             — graphite bg, 4 columns, registration block, legal disclaimer
                         Trade Catalogue link in Products column (Phase 6.5)
                         "Cookie preferences" link in legal row (Phase 6.9)
```

### /components/home/:
```
HeroSection.tsx           — pure SVG hero with Mauritius hub + 4 trade arcs
CategoriesGrid.tsx        — 15 category cards, "View all" → /trade-catalogue (v2.1)
CorridorsSection.tsx      — 5 corridor cards
CertificationsStrip.tsx   — 5 cert icon cards
FinalCTABanner.tsx        — wraps CTABanner; secondary CTA → /trade-catalogue (v2.1)
```

### /components/catalogue/ (NEW v2.1, Phase 6.5):
```
CategoryTree.tsx          — hierarchical category nav (desktop) / chip strip (mobile)
CatalogueSearch.tsx       — 200ms debounced search, URL-synced
CatalogueFilters.tsx      — Certification/Corridor/Product Type/Category chip groups
ProductGrid.tsx           — 1/2/2 col responsive (basket takes col 3 on lg+)
ProductCard.tsx           — product card with Add to RFQ button + cert badges
RFQBasket.tsx             — desktop sticky sidebar
RFQBasketDrawer.tsx       — mobile bottom drawer with focus trap
RFQBasketItem.tsx         — editable basket item (qty, unit, port, certs, notes)
ClearBasketDialog.tsx     — confirmation dialog, never silent clear
```

### /components/consent/ (NEW v2.1, Phase 6.9):
```
ConsentBanner.tsx         — fixed bottom banner, default-denied analytics
ConsentModal.tsx          — granular preference modal (Analytics on/off, Clarity on/off)
```

### /components/analytics/ (refactored v2.1, Phase 6.9):
```
AnalyticsLoader.tsx       — client component, watches consent cookie,
                            dynamically injects GA4 + Clarity scripts when granted.
                            REPLACES @next/third-parties direct injection from v1.0.
TrackPageView.tsx         — zero-render client component for Server pages
                            (now wrapped in consent check)
```

### /components/products/:
```
FilterSidebar.tsx       — client-side filters: corridor, certification, product type
SearchInput.tsx         — debounced 300ms, ARIA combobox dropdown, compact/overlay sizes
```
Note: CategoryCard, ProductCard, SpecTable, CertificationBadges are NOT separate
component files for the Products section. Card and spec UI is implemented inline
in the relevant page components (products/page.tsx, [category]/page.tsx,
[product]/page.tsx). The `/components/catalogue/ProductCard.tsx` is a SEPARATE
component scoped to /trade-catalogue and includes the Add to RFQ button.

### /lib/:
```
analytics.ts        — typed GA4 event functions (11 in v2.1, gated on consent)
metadata.ts         — generatePageMetadata() factory function
schema.ts           — JSON-LD schema generators (5 in v2.1, +itemListSchema for Trade Catalogue)
search.ts           — client-side searchCategories(query, filters)
performance.ts      — IMAGE_SIZES, BLUR_PLACEHOLDER constants
rfqBasket.ts        — localStorage helpers for RFQ Basket (NEW v2.1, Phase 6.5)
rfqPrefill.ts       — URL + localStorage prefill helpers (NEW v2.1, Phase 6.5)
consent.ts          — consent cookie read/write helpers (NEW v2.1, Phase 6.9)
ratelimit.ts        — Upstash sliding window helpers (NEW v2.1, Phase 6.9)
sanity/queries.ts   — extended with catalogueProductsQuery + catalogueCategoriesWithCountsQuery
```

### Phase 5 → Phase 6.5 stub (added in v2.1 review):
The CategoriesGrid `View all` link and FinalCTABanner secondary CTA both point
to `/trade-catalogue` after Phase 5 completes. Phase 6.5 builds the real route.
In the interval (~2 working days between phases), Phase 5 must ship a stub
`app/trade-catalogue/page.tsx` returning a graphite page with the locked Phase 2
hero copy and a "Coming soon — full catalogue launching shortly" caption +
"Submit RFQ" button. Prevents broken-link demos to stakeholders during the gap.
Phase 6.5 replaces this stub with the full implementation.

> **For the stub implementation code, see AVELION_BUILD.md Phase 5 →
> "Phase 6.5 stub deliverable".** A `// TODO Phase 6.5: replace with full
> Trade Catalogue + RFQ Basket implementation.` comment must sit at the top
> of the stub file so Phase 6.5 doesn't accidentally preserve the stub
> page-level metadata or stub structure.

---

## 14. SEO STANDARDS

### Per-page metadata (enforced via /lib/metadata.ts):
```
title:       "{Page Title} | Avelion Construction Supply"
description: Max 155 characters, unique per page
canonical:   "https://www.avelionconstruction.com{path}"
og:image:    "/og/{route-slug}.png" — generated by Nano Banana 2 per §27
```

### JSON-LD schemas applied:
```
Homepage:           Organization
Category pages:     Product + BreadcrumbList + FAQPage (4 FAQs each)
Products index:     BreadcrumbList
Trade Catalogue:    BreadcrumbList + ItemList (top 20 products)        [NEW v2.1]
Markets:            BreadcrumbList
Certifications:     BreadcrumbList
Factory Network:    BreadcrumbList
About:              BreadcrumbList
```

### Sitemap priorities:
```
/                    priority: 1.0, changeFreq: weekly
/products/[category] priority: 0.9, changeFreq: monthly
/trade-catalogue     priority: 0.9, changeFreq: weekly                 [NEW v2.1]
/products            priority: 0.8, changeFreq: monthly
/markets             priority: 0.7, changeFreq: yearly
/certifications      priority: 0.7, changeFreq: yearly
/factory-network     priority: 0.7, changeFreq: yearly
/about               priority: 0.6, changeFreq: yearly
/contact             priority: 0.6, changeFreq: yearly
/get-a-quote         priority: 0.5, changeFreq: yearly
```

---

## 15. PERFORMANCE TARGETS

```
Lighthouse Performance:     95+ (homepage, category pages, /trade-catalogue, /get-a-quote)
Lighthouse Accessibility:   95+
Lighthouse Best Practices:  95+
Lighthouse SEO:             100
Core Web Vitals LCP:        < 2.5s
Core Web Vitals CLS:        < 0.1
Core Web Vitals FID/INP:    < 200ms
First Load JS (homepage):   < 120kB
First Load JS (catalogue):  < 180kB (justified by client-side filtering payload)
```

### Performance rules:
- Hero backgrounds: CSS gradients and noise textures — no raster hero images
- All images: `next/image` with explicit `width`, `height`, `alt`, and `priority` on above-fold
- Icons: inline SVG components — no icon libraries, no CDN icon requests
- Fonts: `subsets: ['latin']` only, weights as specified in §3
- Third-party scripts: `strategy='afterInteractive'` — never blocking
- Trade Catalogue filtering: client-side over initial Sanity payload —
  NO API round-trip per filter change

### Lighthouse baseline (v1.0 — record actual scores here after each audit):
```
v1.0 baseline (avelion.mu, navy/gold) — recorded 2026-03-27 (prod build, lighthouse 13.0.3, simulated 4G):

/  (Homepage):
  Performance: 99  Accessibility: 96  Best Practices: 100  SEO: 100  ✓ all targets
  FCP: 0.9s  LCP: 2.0s  TBT: 80ms  CLS: 0  Speed Index: 0.9s
  First Load JS: 99.7 kB

/products:
  Performance: 97  Accessibility: 96  Best Practices: 100  SEO: 100  ✓ all targets

/products/tiles-surfaces:
  Performance: 97  Accessibility: 96  Best Practices: 100  SEO: 100  ✓ all targets

/get-a-quote:
  Performance: 97  Accessibility: 96  Best Practices: 100  SEO: 100  ✓ all targets

v2.1 baseline (avelionconstruction.com, graphite/copper) — record after Phase 10.
```

### Fix history (preserved for reference):

**2026-03-27** — Cormorant Garamond font-display changed from "swap" to "optional".
Root cause: font-display:swap records LCP at font-swap time (~3.6s on simulated 4G).
With "optional", LCP is recorded at initial fallback-text render (~0.9s). The
adjustFontFallback (default true in next/font/google) generates a size-adjusted
fallback so cached visits show the web font, uncached visits show a size-matched
fallback with no layout shift. /products improved from 88 → 97. **Permanent.
Do not revert.**

**2026-03-28** — `experimental.optimizeCss` removed from next.config.mjs.
Root cause: causes 404 hydration errors in dev mode. Site passes all Lighthouse
targets without it. **Permanent. Do not re-introduce.**

---

## 15A. KNOWN FAILURE MODES (formerly embedded; promoted to dedicated subsection in v2.1)

These are documented patterns observed in v1.0 that the v2.0/v2.1 build must
not repeat. Pre-commit hooks (Phase 2.5) catch the first three at commit time.

| # | Failure mode | Recovery |
|---|-------------|----------|
| 1 | Stale palette token (`bg-navy`, `text-gold`, `bg-stone-50`) appears after refactor | Pre-commit hook blocks. If somehow shipped, run `grep -rn "navy\|gold\|stone-50" ./app ./components` and fix. |
| 2 | Banned positioning word slips into copy | Pre-commit hook blocks. Phase 9 mechanical audit catches escapees. |
| 3 | Raw `<img>` tag introduced instead of `next/image` | Pre-commit hook blocks. |
| 4 | Cormorant Garamond display:swap re-introduced | Phase 9 grep for `display:\s*['"]swap['"]` in font config. Caused LCP regression in v1.0. |
| 5 | `experimental.optimizeCss` re-introduced in next.config.mjs | Caused 404 hydration in v1.0. Phase 9 grep for `optimizeCss` in next.config. |
| 6 | Hardcoded factory partner names in JSX | Sanity-only enforcement. Phase 9 grep for known partner names in /app and /components. |
| 7 | RFQ form fields modified | Phase 9 git diff against locked §9 contract. Pre-commit hook does NOT catch this — must be reviewed manually. |
| 8 | Pre-commit hook bypassed without log entry (NEW v2.1) | Search git log for `--no-verify` usage; cross-reference against §23 entries. Any unlogged bypass is a violation of the §1 instructions. |
| 9 | Trade Catalogue basket lost on submit (NEW v2.1) | Check three things: URL prefill exceeded 1800 chars without localStorage fallback; RFQForm mount effect not reading both URL and localStorage; empty-prefill landing not surfacing recoverable message. |
| 10 | CSP enforcement breaks GA4 / Sanity / HubSpot (NEW v2.1) | Browser DevTools console logs CSP violations. Add missing domain to next.config.mjs CSP; redeploy. If urgent, temporarily revert to Report-Only — but flip back within 24h. |
| 11 | Rate limit too tight for legitimate traffic (NEW v2.1) | Check Vercel logs for 429 pattern. If sustained from one IP it's a bot — keep limit. If 6 attempts from a real buyer in an hour, raise per-hour limit from 5 to 8. Never remove the limit. |
| 12 | Analytics scripts loaded before consent (NEW v2.1) | Phase 9 grep: `grep -E "GoogleAnalytics\|gtag\|@next/third-parties" app/layout.tsx` MUST return 0. All analytics flows through AnalyticsLoader. |
| 13 | Honeypot field uses display:none (NEW v2.1) | Bots skip display:none. Honeypot must be `position:absolute; left:-9999px; opacity:0; height:0;`. Phase 9 inspect RFQForm.tsx for the honeypot field. |

---

## 16. ANALYTICS EVENTS

Typed functions in /lib/analytics.ts. All gated on consent — see Phase 6.9.

```typescript
// Original v1.0 events (8)
trackRFQStart(source: string)                              // user clicks Get a Quote
trackRFQStep(step: 1 | 2 | 3)                             // advances to next step
trackRFQSubmit(categories: string[], corridor: string)    // successful submission
trackCategoryView(categorySlug: string)                   // category page loaded
trackProductView(productSlug: string, category: string)   // product page loaded
trackCorridorView(corridor: string)                       // markets tab clicked
trackSearch(query: string, resultsCount: number)          // search executed

// NEW v2.1 — Trade Catalogue events (3)
trackCatalogueAdd(productSlug: string, categorySlug: string)     // Add to RFQ
trackCatalogueRemove(productSlug: string, categorySlug: string)  // Remove from basket
trackBasketSubmit(itemCount: number, categories: string[])       // Submit RFQ from basket
```

### Consent gating (Phase 6.9):
All event functions check `getConsent().analytics === true` before firing.
If consent is denied, the function returns silently. The GA4 script tag is
not injected into the page until `getConsent().analytics === true`.

The Microsoft Clarity script tag is gated separately on `getConsent().clarity`.

### GA4 Conversion goals (configure in GA4 Admin → Events → Mark as conversion):
```
rfq_submit         — primary conversion event     → Mark as conversion ✓
rfq_start          — micro-conversion             → Mark as conversion ✓
basket_submit      — Trade Catalogue conversion   → Mark as conversion ✓ (NEW v2.1)
category_view      — engagement event             → do NOT mark as conversion
corridor_view      — intent signal                → do NOT mark as conversion
search             — engagement event             → do NOT mark as conversion
catalogue_add      — engagement event             → do NOT mark as conversion (NEW v2.1)
catalogue_remove   — engagement event             → do NOT mark as conversion (NEW v2.1)
```

### Event parameter reference:
```
rfq_start          { source: string }                — page path or hostname of referrer
rfq_step           { step_number: 1 | 2 | 3 }        — step user is advancing TO
rfq_submit         { categories, corridor, category_count }
category_view      { category_slug: string }
product_view       { product_slug, category: string }
corridor_view      { corridor: string }              — fires on tab click AND initial mount
search             { search_term, results_count }
catalogue_add      { product_slug, category_slug, basket_count_after }
catalogue_remove   { product_slug, category_slug, basket_count_after }
basket_submit      { item_count, categories[], handoff_method: 'url' | 'localStorage' }
```

### Tracking wired in these files:
```
lib/analytics.ts                       — all 11 typed event functions (SSR-safe, consent-gated)
components/analytics/AnalyticsLoader.tsx — consent watcher, dynamic script injection (NEW v2.1)
components/analytics/TrackPageView.tsx   — zero-render client component, consent-gated
app/get-a-quote/RFQForm.tsx            — trackRFQStart, trackRFQStep, trackRFQSubmit
app/markets/MarketsClient.tsx          — trackCorridorView (tab + mount)
app/products/search/SearchClient.tsx   — trackSearch (form submit)
app/products/[category]/page.tsx       — <TrackPageView event="category" />
app/products/[category]/[product]/page.tsx — <TrackPageView event="product" />
app/trade-catalogue/TradeCatalogueClient.tsx — trackCatalogueAdd, trackCatalogueRemove,
                                                trackBasketSubmit (NEW v2.1)
```

### IMPORTANT — consent asymmetry:
After initial Accept, gtag remains loaded for the session even if the user
later changes consent to Reject. Same for Clarity. Toggling preferences
mid-session changes whether NEW events fire, but does not unload the script.
Document this clearly to the user in the consent modal.

---

## 17. ACCESSIBILITY STANDARDS

- WCAG 2.1 AA compliance minimum
- Zero axe-core critical violations at all times
- Focus indicators: visible copper ring (`outline: 2px solid #B87333; outline-offset: 2px`) on all interactive elements
- All form inputs: associated `<label>` elements (not just placeholders)
- Form errors: `aria-live="polite"` container, descriptive error messages
- Navigation: keyboard accessible, Escape closes mega-menu, arrow keys navigate
- Images: descriptive alt text on all non-decorative images; `alt=""` on decorative
- Heading hierarchy: `h1` (one per page) → `h2` → `h3` → `h4`, no skipping
- Touch targets: minimum 44×44px on mobile
- Body text on mobile: minimum 16px (prevents iOS auto-zoom)

### Trade Catalogue specific (NEW v2.1):
- CategoryTree: arrow-key navigation, Enter activates, Home/End jump.
  `role="tree"` desktop, `role="tablist"` mobile chip strip.
- Filter chips: `aria-pressed` state on each.
- "Add to RFQ" button: triggers `aria-live="polite"` announcement
  `"{productName} added to RFQ Basket. {N} items in basket."`
- RFQBasketDrawer: focus trap on open, body scroll locked, Esc closes.
- ClearBasketDialog: focus trap, Cancel default focus, Esc closes.

### Consent banner specific (NEW v2.1):
- Initial focus on Accept button when banner appears.
- Tab order: Accept → Reject → Cookie preferences link.
- Modal focus trap when preferences modal opens.
- Banner does not block any page content beyond the bottom strip;
  user can dismiss without choosing (consent state remains "not set").

---

## 18. PROCUREMENT CONTEXT (for copy accuracy)

### Incoterms supported (ICC 2020):
```
FOB  — Free On Board          — factory pays to port of loading; buyer arranges freight
CFR  — Cost and Freight       — Avelion pays freight to destination port
CIF  — Cost Insurance Freight — Avelion pays freight + insurance
DDP  — Delivered Duty Paid    — Avelion delivers to buyer's door, all duties paid
```

### Payment terms:
```
LC at sight     — Letter of Credit, payable on document presentation
TT advance      — Telegraphic Transfer, advance payment
Open account    — For established clients only, 30-day maximum
```

### Standard lead times:
```
Order confirmation → pre-shipment inspection: 2–4 weeks
Pre-shipment inspection → FOB loading: 1–2 weeks
FOB loading → destination port: varies by corridor
  China → Mombasa:     24–28 days
  China → Jebel Ali:   18–22 days
  China → Port Louis:  18–22 days
  China → Nhava Sheva: 14–18 days
Total FOB to delivery estimate: 8–14 weeks from order confirmation
```

### Container specifications:
```
20ft FCL: ~25–28 CBM usable / ~18–22T payload
40ft FCL: ~56–60 CBM usable / ~26–28T payload
40ft HC:  ~76 CBM usable / ~26–28T payload
```

### Key terminology in buyer communications:
```
RFQ    — Request for Quotation
BOQ    — Bill of Quantities
MTC    — Mill Test Certificate (steel)
COO    — Certificate of Origin
B/L    — Bill of Lading
LC     — Letter of Credit
MEP    — Mechanical, Electrical, Plumbing
ICP    — Ideal Client Profile
FCL    — Full Container Load
LCL    — Less than Container Load
```

---

## 19. THE MAURITIUS ADVANTAGE

Always accurate in copy — these are Avelion's stated advantages:

```
Mauritius-UAE CEPA        — Active July 2024. First African country. Preferential Gulf duty access.
COMESA FTA                — 20 African states including Kenya, Ethiopia. Reduced/zero tariffs on re-exports.
SADC FTA                  — 16 Southern African states. Zero-tariff gateway.
AfCFTA                    — 54 African countries, $3.4T GDP.
India-Mauritius CEPA      — Active 2025. Cross-border national currency transactions.
USD banking               — Trade finance, Letters of Credit, performance bonds available.
15% corporate tax         — No capital gains tax. No withholding on dividends.
Port Louis                — Regular shipping lines: Mombasa, Jeddah, Durban, Colombo.
UTC+4 timezone            — Overlaps China morning AND Gulf and East Africa business hours.
Freeport Zone             — Bonded warehouse, re-export without duty option.
#1 Africa stability 2025  — Lowest jurisdiction risk on the continent.
```

---

## 20. FINANCIAL CONTEXT (for copy accuracy — not for public pages)

```
Average FOB value per 40ft container: $35,000–$85,000
Blended gross margin (conservative):  25%
High-margin categories (tiles, stone, bathroom): 30–55%
Anchor categories (steel, cement, plumbing): 8–22%

Year 1 target revenue (conservative): $420K
Year 2 target revenue (base case):    $1.8M
Year 3 target revenue (base+):        $5.5M
```

Note: financial projections are **never published on public-facing pages**.
They are internal reference for copy tone calibration only.

---

## 21. V0 PROTOTYPE RULE (preserved from v1.0; superseded by v2.0 fresh build)

> **The v0-generated prototype is visual reference only.**
> Zero code is copied from it into the production codebase.
> The production build is built fresh from the design system in this file.

If something in the v0 prototype looks good — extract the visual observation,
encode it as a design principle in this file, and implement it cleanly from scratch.

**v2.0 superseding rule:** the v1.0 codebase (avelion.mu) is also visual
reference only for v2.0. The v2.0 fresh build is a from-scratch implementation
of the Graphite/Copper system. No code is copied across. See §26 cutover.

---

## 22. GIT CONVENTIONS

### Commit message prefixes:
```
feat:     new feature or page
style:    visual/CSS changes only
perf:     performance improvements
a11y:     accessibility fixes
fix:      bug fixes
chore:    config, tooling, scripts
content:  copy or content updates
refactor: code restructure, no behavior change
test:     test files, contract tests, e2e
docs:     CLAUDE.md, AVELION_BUILD.md, README updates
```

### Milestone tags:
```
v1.0.0-launch-ready          — v1.0 launch (avelion.mu, navy/gold) — March 2026
v2.0.5-trade-catalogue       — Trade Catalogue + RFQ Basket complete (Phase 6.5)
v2.1.0-launch-ready          — v2.0/v2.1 launch (avelionconstruction.com, graphite/copper)
v2.1.1-csp-enforcing         — CSP flipped from Report-Only to enforcing (launch + 7d)
v2.2.0-config-canonical      — avelion.config.json introduced as single source of truth
v2.2.1-status-colors-canonical — Status feedback colours canonicalised; pre-Phase-1 drift cleanup
```

### TypeScript / ESLint rules:
- `tsc --noEmit` clean before every commit (pre-commit hook enforces).
- ESLint: no-unused-vars (error), no-explicit-any (warn), react-hooks/exhaustive-deps (error).
- No raw `<img>` tags (caught by pre-commit hook + Phase 9 grep).
- All Server Components default; opt into Client Components only when interactive state required.

---

## 23. SESSION LOG — MOVED TO /docs/SESSIONS.md (v2.2.0)

> **Moved as of v2.2.0-config-canonical (2026-04-27).** The session log
> grew past 200 entries' worth of context that the agent doesn't need
> for current work. It now lives in `/docs/SESSIONS.md` to keep CLAUDE.md
> focused on active rules and reference.

**Read both files at session start.** The instructions at the top of this
file already require this.

When you finish a session that ships code, content, or configuration,
append a new entry to `/docs/SESSIONS.md` using the template at the
end of that file. Do not add session entries to this section.

If you bypass the pre-commit hook with `--no-verify`, log it in
`/docs/SESSIONS.md` with phase, reason, and commit hash. Per CLAUDE.md
§15A failure mode #8 — unaudited bypasses are a violation of the §1
instructions.

## 24. PRE-LAUNCH CHECKLIST STATUS

### v1.0.0-launch-ready (March 2026 — preserved for reference):
```
[✓] Every route loads without errors (32/32 SSG & Dynamic)
[✓] Zero positioning language violations
[✓] RFQ form verified end-to-end: Formspree + HubSpot + Supabase logic confirmed
[✓] Sitemap (app/sitemap.ts) and robots.txt (app/robots.ts) validated
[✓] Lighthouse 90+ across performance, a11y, best practices, and SEO
[✓] v1.0.0-launch-ready git tag successfully applied
```

### v2.1.0-launch-ready (target — to be filled at Phase 11):
```
[ ] avelionconstruction.com resolves over HTTPS; all 35 routes return HTTP 200
[ ] Stale palette token audit returns 0 (no navy/gold/stone-50)
[ ] Buyer-facing language audit returns 0 (no banned positioning words)
[ ] get-a-quote link count ≥ 25 site-wide
[ ] Raw <img> tag count = 0
[ ] Hero headline reads "Connecting construction demand to global material capacity."
[ ] /trade-catalogue route live; RFQ Basket persists; Submit RFQ hands off to /get-a-quote
[ ] RFQ form submits successfully end-to-end (Formspree + HubSpot + Supabase confirmed)
[ ] Pre-commit hooks active (palette + language + img + tsc on every commit)
[ ] Security headers live: CSP enforcing (after 7-day Report-Only window),
    HSTS, XFO, nosniff, referrer, permissions
[ ] Cookie consent banner gates GA4 + Clarity (denied by default)
[ ] Rate limit on /api/rfq active (5/h + 30/24h per IP)
[ ] Honeypot field silently drops bot submissions
[ ] Lighthouse Performance / A11y / Best Practices ≥ 95; SEO = 100
[ ] avelion.mu redirects in place per §26; Search Console Change of Address filed
[ ] CLAUDE.md §23 has v2.1.0 launch session entry with real numbers
[ ] v2.1.0-launch-ready git tag applied
```

---

## 25. OPEN DECISIONS

### v1.0 items (status):
```
[✓] WhatsApp number — confirmed during v1.0 build
[✓] Formspree endpoint URL — confirmed v1
[✓] HubSpot portal ID and API key — confirmed v1
[✓] Supabase project URL and anon key — confirmed v1
[✓] GA4 v1 Measurement ID — confirmed v1 (archived for v2)
[✓] Clarity project ID — confirmed v1
[✓] Sanity project ID — confirmed v1
[✓] Domain DNS — avelion.mu confirmed; will become redirect-only
[✓] Vercel project (v1) — confirmed
[✓] Company registration number — confirmed for Footer legal block
```

### v2.1 items (status — track resolution here):
```
[ ] avelionconstruction.com domain — registered? DNS configured?
[ ] Vercel project "avelion-construction-v2" — created?
[ ] contact@avelionconstruction.com mailbox — provisioned?
[ ] Sanity v2 project — created? API token generated?
[ ] Formspree v2 — RFQ form endpoint? Contact form endpoint?
[ ] HubSpot v2 pipeline "Avelion v2 RFQs" — created? API token?
[ ] Supabase v2 — project created? rfq_submissions table mirrored from v1?
[ ] GA4 v2 property — created against avelionconstruction.com?
[ ] Clarity v2 project — created?
[ ] Upstash Redis (or Vercel KV) — provisioned? REST URL + token captured?
[ ] All v2 env vars in Vercel project settings — populated? No XXXXXXXX left?
[ ] WhatsApp Business number — confirmed for v2 (likely same as v1)
[ ] CSP allowlist — any additional vendors planned? Add to next.config.mjs CSP.
```

---

## 26. v2 CUTOVER PROTOCOL — avelion.mu → avelionconstruction.com

> Phase 10 of the v2.1 build executes this protocol. Follow line by line.
> Some steps are irreversible — do not skip the verification at each step.

### Pre-cutover (Phase 1 → Phase 9):
- v2 codebase complete, all Phase 9 audits green.
- v2 deployed at preview URL on Vercel (e.g., avelion-construction-v2.vercel.app).
- All env vars in v2 Vercel project populated.
- v1 codebase frozen — no further commits to the avelion.mu Vercel project
  except the redirect rules in step 4 below.

### Cutover steps (Phase 10):

**Step 1 — Deploy v2 to production domain.**
```
- Push to main on avelion-construction-v2 repo.
- Vercel auto-deploys.
- Configure custom domain avelionconstruction.com on the v2 Vercel project.
- Verify DNS: A record (or AAAA) pointing apex to Vercel; CNAME on www.
- Smoke test all 35 routes return HTTP 200 over HTTPS.
- Smoke test real RFQ end-to-end (Formspree + HubSpot + Supabase confirmed).
- Smoke test Trade Catalogue basket-to-RFQ handoff.
```

**Step 2 — Verify v2 security headers.**
```
- curl -I https://www.avelionconstruction.com/ shows all 6 security headers.
- CSP starts in Content-Security-Policy-Report-Only mode (NOT enforcing).
- /api/csp-report endpoint returns 204 on POST.
- Consent banner renders for new visitors.
- GA4 not in window object before consent.
```

**Step 3 — Configure Search Console for v2 (BEFORE step 4).**
```
- In Search Console: add www.avelionconstruction.com as a new property
  (DNS or HTML file verification).
- Submit /sitemap.xml in the new property.
- Verify the sitemap is being crawled (check coverage report after 24h).
```

**Step 4 — Add redirects on avelion.mu.**
```
- In the avelion.mu Vercel project, modify next.config.mjs to add
  redirects() returning 301 for every public route to the equivalent
  path on avelionconstruction.com.
- Preserve query strings and hash fragments.
- Deploy avelion.mu redirects.
- Spot-check ≥10 URLs return 301 to the correct destination:
  curl -I https://www.avelion.mu/products/tiles-surfaces
- THIS STEP HAS IRREVERSIBLE EFFECTS ON SEO. Do not proceed unless steps
  1–3 are verified.
```

**Step 5 — File Change of Address in Search Console.**
```
- In the avelion.mu Search Console property: Settings → Change of Address.
- Point to www.avelionconstruction.com.
- Submit. Google will start consolidating signals over the following weeks.
- The Change of Address tool only works at property level (avelion.mu →
  avelionconstruction.com). Not per-URL.
```

**Step 6 — GA4 v2 conversions and verification.**
```
- In GA4 v2 property: mark rfq_submit, rfq_start, basket_submit as conversions.
- Confirm GA4 v2 receiving events (Realtime view) — only after Accept on banner.
- Confirm Clarity v2 recording sessions — only after Accept on banner.
```

**Step 7 — External profile updates.**
```
- Email signature: contact@avelionconstruction.com + new website URL.
- Social profiles (LinkedIn, WhatsApp Business, directory listings):
  update website URL.
- Business cards: update for next print run (no rush).
- Internal team brief: avelion.mu is now redirect-only.
```

### Post-cutover monitoring (Day 1 → Day 7):

**Day 1**: hourly check of GA4 Realtime + Vercel deployment logs +
Supabase rfq_submissions for malformed entries. Check /api/csp-report
logs for high-volume violations. Check rate-limit log frequency.

**Day 2–3**: daily check of HubSpot for inbound contacts; verify HubSpot
deal stages match RFQ flow. Search Console crawl stats — confirm
sitemap is being crawled, /trade-catalogue picked up.

**Day 4**: first Lighthouse CI re-run on production. Compare to launch baseline.

**Day 5**: avelion.mu redirect hit rate via Vercel analytics.

**Day 7**: full Lighthouse audit + axe-core a11y scan; compare to launch
baseline. **CSP ENFORCEMENT FLIP** — see below.

### CSP enforcement flip (launch + 7 days):

```
1. Review /api/csp-report logs for the first 7 days.
2. Identify and resolve any legitimate violations (usually missed
   connect-src or img-src entries).
3. Edit next.config.mjs: rename header from
   Content-Security-Policy-Report-Only to Content-Security-Policy.
4. Deploy. Monitor first 24 hours for breakage in browser console.
5. Document the flip date in §23 with the entry tag v2.1.1-csp-enforcing.
```

### CSP allowlist change protocol (NEW v2.1 — for any future change):

> Any future edit to the Content-Security-Policy directive in next.config.mjs
> (adding a new vendor, extending a wildcard, etc.) must follow this protocol.
> A bad CSP edit can silently break GA4, Sanity, HubSpot, or any third-party
> with no visible error other than "page broken".

```
1. Edit the CSP directive.
2. Temporarily revert from Content-Security-Policy to
   Content-Security-Policy-Report-Only for the new directive set.
3. Deploy.
4. Monitor /api/csp-report logs for 48 hours.
5. If no legitimate violations are reported, flip back to enforcing
   Content-Security-Policy.
6. Log the change in §23 with date, vendor added/changed, and the
   48-hour window dates.
7. If legitimate violations appear, refine the directive and repeat
   the 48-hour Report-Only window.
```

### Rollback protocol (if production breaks within 24h post-cutover):

```
1. In avelion.mu Vercel project: revert the next.config.mjs commit
   that added redirects.
2. Redeploy avelion.mu — old site serves again.
3. In avelionconstruction.com Vercel: keep deployment live, but treat
   it as a staging environment until issues fixed.
4. In Search Console: do NOT undo Change of Address — let it remain.
   Once forward fix is deployed, the redirects can resume.
5. Communicate to stakeholders. No silent rollback.
```

---

## 27. AI ASSET WORKFLOW — Nano Banana 2 + Veo 3.1

> AI image and video generation is scoped to specific roles. Use this
> checklist to brief Nano Banana 2 and Veo 3.1.

### Nano Banana 2 — Imagen-class image generation

**Use for:**
- ~35 OG cards (one per route): 1200×630, route-specific text overlay,
  graphite background, copper accent, brand wordmark bottom-right.
  Includes /trade-catalogue.
- 15 category texture plates: 1600×900 ambient hero textures evoking each
  material category (concrete, glass, tile, MEP, etc.). Used as bg-blend
  overlay on /products/[category] hero.
- Founder portrait: 800×1200, graphite background, copper rim light,
  business attire. Used on /about director statement panel.
- Favicon + app icon set: 16/32/180/192/512px, copper "A" mark on graphite.

**Brief template (per asset):**
```
Subject: [exact subject — e.g., "concrete pour with rebar visible, dust haze"]
Style: editorial, institutional, restrained palette
Palette: graphite #111418, carbon #1B2027, copper #B87333, sand #E7DFD2
Lighting: directional, single key, minimal fill
Composition: rule of thirds, copper accent off-centre top-right
Format: 1600×900 (texture plate) | 1200×630 (OG card) | 800×1200 (portrait)
Avoid: stock-photo aesthetic, lens flare, oversaturation, sky-blue tones,
       generic worker poses, anything resembling navy/gold v1.0 palette
Output: clean, no text overlay (text added in app), no signature

For OG cards specifically: leave the bottom-right 25% of the frame
visually quiet so the AVELION lockup overlays cleanly.
```

**Trade Catalogue OG card brief:**
```
Subject: stack of construction material samples — cement bag corner,
         glass plate edge, ceramic tile, steel rebar end — arranged
         flat on a graphite surface
Style: editorial, top-down, controlled lighting
Palette: graphite/carbon background, materials in natural tones, single
         copper light streak across upper-right quadrant
Lighting: cool key from upper-left, copper accent from upper-right
Composition: materials clustered left half, lower-right 25% quiet for
             AVELION lockup overlay
Format: 1200×630
Avoid: any visible packaging text, factory branding, supplier logos,
       retail aesthetic, "shopping" feel
Output: clean, no text
```

### Veo 3.1 — video generation

**Use for ONLY:**
- 5 corridor loop videos for /markets (one per corridor: GCC, East Africa,
  North Africa, Indian Ocean, Southern Africa). Each ≤2 seconds, muted,
  looping, lazy-loaded behind OpportunityHero panel.

**Brief template (per corridor):**
```
Subject: [corridor-appropriate trade scene — e.g., container ship at
         dawn / port crane silhouette / cargo at quayside]
Style: editorial documentary, restrained motion
Palette: graphite/carbon dominant, copper accent in 5–15% of frame
Camera: locked tripod, no pan/tilt/zoom; subtle parallax allowed
Lighting: golden hour or blue hour, never midday
Duration: 2.0 seconds, looped
Audio: NONE — strip audio track entirely; site mutes anyway
Format: H.264 MP4, 1920×1080, <2 MB target
Avoid: people's faces, branded vessels, branded vehicles, nationality flags,
       handheld camera shake, lens flare, anything dynamic enough to
       distract from the page text
Output: clean loop, first/last frame matched
```

**Veo fallback path (added in v2.1 review):**

If Veo 3.1 cannot produce a usable loop after 3 attempts (subject drift,
audio leak, unsuitable composition), fall back to a Nano Banana 2 still
image with a CSS Ken Burns effect on the OpportunityHero panel for that
corridor. Document the substitution in §23. Do not block /markets on
perfect video.

### Asset organisation:
```
./public/og/                            (~35 OG cards)
  ./public/og/home.png
  ./public/og/products.png
  ./public/og/trade-catalogue.png       (NEW v2.1)
  ./public/og/products-tiles-surfaces.png
  ./public/og/markets.png
  ./public/og/markets-gcc.png
  ./public/og/get-a-quote.png
  …

./public/textures/                      (15 category plates)
  ./public/textures/cement.jpg
  ./public/textures/tiles-surfaces.jpg
  …

./public/portraits/
  ./public/portraits/founder.jpg

./public/markets/                       (5 Veo loops + 5 fallback stills)
  ./public/markets/gcc.mp4
  ./public/markets/gcc-fallback.jpg
  ./public/markets/east-africa.mp4
  …

./public/icons/                         (favicon set)
  ./public/icons/favicon.ico
  ./public/icons/icon-192.png
  ./public/icons/icon-512.png
  ./public/icons/apple-touch-icon.png
```

---

## 28. EXTENDED BANNED PHRASINGS (v2.1 — Trade Catalogue + storefront language)

> The Trade Catalogue (Phase 6.5) introduces a UI surface that visually resembles
> a marketplace or storefront. To preserve principal-trader positioning, this
> section bans an extended list of phrasings beyond §2's banned-language table.
> Pre-commit hook (Phase 2.5) enforces these on staged files.

### Banned in any JSX, TypeScript, comment, or content string:

```
marketplace                Implies a platform connecting independent buyers and sellers.
                           Avelion is not a platform. Avelion contracts as principal.
seller                     Implies a counterparty other than Avelion. Banned.
vendor                     Same as seller.
buy now                    Implies single-click commerce. Avelion is RFQ-led.
checkout                   Implies cart → payment → order. Avelion has no checkout flow.
cart                       Use "RFQ Basket" only. Note: \bcart\b word-boundary
                           in audits (Cartesian, descartes, etc. are fine).
shop                       Implies retail. Avelion does not retail.
storefront                 Same as shop.
shopping                   Same.
place an order             Avelion does not take orders directly through the site.
                           Buyers submit a structured RFQ; Avelion responds with
                           a quotation; the order follows.
purchase (verb)            Implies single-click commerce. RFQ-led only.
sourcing intermediary      Already banned in §2 — repeated here for completeness.
add to cart                Use "Add to RFQ" only.
proceed to checkout        Use "Submit RFQ" only.
my orders / order history  Avelion does not run accounts. Banned.
sign up to buy             Avelion does not run accounts. Banned.
```

### Approved alternatives:

```
RFQ Basket                 Persistent localStorage container of items the buyer
                           is composing into a structured enquiry.
Add to RFQ                 The action of adding an item to the RFQ Basket.
Review RFQ Basket          The mobile drawer expand action.
Submit RFQ                 Hands off to /get-a-quote — does NOT post directly.
Continue Browsing          The action after adding an item.
Clear Basket               Requires ConfirmDialog. Never silent.
Trade Catalogue            The /trade-catalogue route name and label.
Materials Catalogue        Synonymous with Trade Catalogue; both acceptable.
Browse materials           Verb phrase.
structured enquiry         The deliverable from a Submit RFQ action.
indicative quotation       Avelion's response (within 5 business days).
```

### Site-wide audit (run before every Phase 9 audit):

> **Authoritative source:** `/avelion.config.json#bannedLanguage` — the full
> 25-rule list with regex, term, section, why, and approved alternative.
> The canonical concatenated regex string is `$.canonicalBannedRegex`.

```bash
# Same canonical script used by §2 audit:
bash /scripts/audit-language.sh ./app/ ./components/ ./content/
```

Expected output: zero matches in buyer-facing files.

If you need the rationale or alternative for a specific banned term, read
`avelion.config.json#bannedLanguage` directly or open the compliance
playground artifact (which renders the same data with explanations).

---

## 29. CONFIGURATION — SINGLE SOURCE OF TRUTH

> **Introduced in v2.2.0-config-canonical (2026-04-27).** Closes the
> drift problem identified in the v2.1.2 review: brand colours, category
> slugs, certification codes, banned phrasings, and unit lists were
> previously duplicated across CLAUDE.md, the build doc, the pre-commit
> hook, the Phase 9 audit, the Phase 6.5 verification grep, the
> compliance playground, the Trade Catalogue prototype, and the phase
> tracker. Editing any one risked drift across the others. This section
> documents the single-source architecture that replaces it.

### The file

`/avelion.config.json` is the canonical machine-readable encoding of
every piece of project data that appears in more than one surface:

```
$.company                  Identity, domains
$.brand                    Colors, fonts, banned tokens, contrast notes,
                           statusColors (v2.2.1), universalNeutrals (v2.2.1)
$.categories               15 product categories (slug, name, code, tier, margin)
$.corridors                5 target corridors (id, name, countries)
$.certifications           10 certification standards (code, jurisdiction, scope)
$.rfq                      RFQ form locked contract — 7 required fields, honeypot, rate limit
$.units                    9 quantity units (the v1 + v2.1 superset)
$.incoterms                4 incoterms with descriptions
$.approvedLanguage         Allowed positioning vocabulary
$.bannedLanguage           25 banned phrasings with regex, section, why, alt
$.canonicalBannedRegex     The concatenated regex string for grep audits
$.ctaMinimums              Per-page CTA count rules
$.phases                   16 phases with sub-tasks where applicable
$.milestoneTags            6 git milestone tags with descriptions
$.consumers                Manifest of which surfaces read which sections
```

### Consumers (per `$.consumers` in the config itself)

| Surface | Sections consumed | Method |
|---|---|---|
| `/CLAUDE.md` | §3, §5, §7, §8, §9, §22, §28, §29 | Human-readable cross-reference |
| `/docs/AVELION_BUILD.md` | Cover, Phase 1.1, 2.5, 6.5, 9, Appendix B | Human-readable cross-reference |
| `/scripts/audit-language.sh` | `$.canonicalBannedRegex` | jq + bash |
| `/scripts/verify-canonical.sh` | All data sections | jq + bash audit |
| `.husky/pre-commit` | `$.canonicalBannedRegex`, `$.brand.bannedColorTokens` | Calls audit-language.sh |
| Compliance playground (artifact) | `$.bannedLanguage`, `$.brand.bannedColorTokens` | Embedded snapshot |
| Trade Catalogue prototype (artifact) | `$.categories`, `$.certifications`, `$.units` | Embedded snapshot |
| Phase tracker (artifact) | `$.phases` | Embedded snapshot |

### How to make changes

**To add a new banned phrasing:**
1. Add an entry to `$.bannedLanguage` with regex, term, section, why, alt.
2. Update `$.canonicalBannedRegex` (concatenate `term` or `regex`).
3. Bump `$.version`.
4. Re-export the embedded snapshot in the compliance playground artifact.
5. Run `bash /scripts/verify-canonical.sh` — must pass.
6. Log the change in `/docs/SESSIONS.md`.

**To add a new product category:**
1. Add an entry to `$.categories` with slug, name, code, tier, margin.
2. Bump `$.version`.
3. Re-export the embedded snapshot in the Trade Catalogue prototype.
4. Update Sanity `category` schema seed script if needed.
5. Update CLAUDE.md §5 reference list.
6. Run `bash /scripts/verify-canonical.sh` — must pass.
7. Log the change in `/docs/SESSIONS.md`.

**To add a new certification:**
1. Add an entry to `$.certifications` with code, jurisdiction, scope.
2. Bump `$.version`.
3. Re-export the Trade Catalogue prototype snapshot.
4. Update Sanity `certification` seed script.
5. Update CLAUDE.md §8 reference list.
6. Run `bash /scripts/verify-canonical.sh` — must pass.
7. Log the change.

**To change a brand colour:**
> Don't, without explicit founder/director sign-off. The Graphite/Copper
> system is locked. If you must, edit `$.brand.colors`, regenerate every
> consuming surface (CSS variables, artifact inline styles, Tailwind
> config), and document in `/docs/SESSIONS.md` with the rationale.

### Verification

`/scripts/verify-canonical.sh` runs as part of the Phase 9 mechanical audit
and any time `avelion.config.json` is edited. It fails the build if:

- A hex code appears in CLAUDE.md, the build doc, or any artifact source
  that isn't in `$.brand.colors`, `$.brand.statusColors`, or
  `$.brand.universalNeutrals`.
- A category slug is referenced anywhere that isn't in `$.categories[].slug`.
- A certification code is referenced anywhere that isn't in
  `$.certifications[].code`.
- A banned phrasing exists in any consuming surface that isn't in
  `$.bannedLanguage`.

Run manually:
```bash
bash /scripts/verify-canonical.sh
```

Expected output: `All canonical references match. 0 drift detected.`

If it reports drift, the failing surface is wrong. The config is right.
Update the surface to match, never the other way around.

### Why this exists

Without a config file, the v2.1 system had:

- 5 places listing banned phrasings (CLAUDE.md §2, §28, build doc Phase 2.5
  hook, Phase 9 audit, Phase 6.5 verification, compliance playground)
- 4 places listing brand colours (CLAUDE.md §3, build doc Appendix B,
  3 artifacts inline)
- 3 places listing the phase set (CLAUDE.md §22, build doc cover/contents,
  phase tracker)
- 2 places listing the unit set (CLAUDE.md §9, Trade Catalogue prototype)

Every edit to any of these was a maintenance hazard. The v2.1.2 review
explicitly rated maintainability 7.5/10 because of this. v2.2.0 closes
the gap by making the config the only place data lives, and treating every
other surface as a derived view.

---

*Avelion Construction Supply Ltd · Principal Trading Company · Republic of Mauritius*
*CLAUDE.md v2.2.1 · April 2026 · Read alongside /docs/SESSIONS.md and /avelion.config.json*
