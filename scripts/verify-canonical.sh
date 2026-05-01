#!/usr/bin/env bash
# verify-canonical.sh — Avelion Construction Supply
# Audits all surfaces against /avelion.config.json. Run as part of Phase 9.
#
# Usage:  bash /scripts/verify-canonical.sh
# Exit 0 if all surfaces match the config. Exit 1 on any drift.

set -euo pipefail

CONFIG="${CONFIG_PATH:-./avelion.config.json}"
EXIT_CODE=0

if [[ ! -f "$CONFIG" ]]; then
  echo "FAIL  Config file not found: $CONFIG" >&2
  exit 1
fi

if ! command -v jq &>/dev/null; then
  echo "FAIL  jq is required (brew install jq / apt install jq)" >&2
  exit 1
fi

# Surfaces that consume the config — adjust as repo evolves
SURFACES_MD=(
  "./CLAUDE.md"
  "./docs/SESSIONS.md"
  "./docs/AVELION_BUILD.md"
)
SURFACES_CODE=(
  "./app"
  "./components"
  "./content"
)
SURFACES_ARTIFACTS=(
  "./artifacts/avelion_compliance_playground.jsx"
  "./artifacts/avelion_trade_catalogue_prototype.jsx"
  "./artifacts/avelion_phase_tracker.jsx"
)

# Existing files to actually check
EXISTING_MD=()
for f in "${SURFACES_MD[@]}"; do [[ -f "$f" ]] && EXISTING_MD+=("$f"); done
EXISTING_ARTIFACTS=()
for f in "${SURFACES_ARTIFACTS[@]}"; do [[ -f "$f" ]] && EXISTING_ARTIFACTS+=("$f"); done

# Existing dirs (for code surfaces)
EXISTING_CODE=()
for d in "${SURFACES_CODE[@]}"; do [[ -d "$d" ]] && EXISTING_CODE+=("$d"); done

CONFIG_VERSION=$(jq -r '.version' "$CONFIG")
echo "================================================================"
echo "  verify-canonical.sh — Avelion config v$CONFIG_VERSION"
echo "================================================================"

# ────────────────────────────────────────────────────────────────────
# Check 1: Hex colors in CLAUDE.md / build doc / artifacts must be in
#          $.brand.colors[*].hex  OR  $.brand.statusColors[*].hex
#          OR  $.brand.universalNeutrals[*].hex (the canonical greylist).
# ────────────────────────────────────────────────────────────────────
echo ""
echo "[1/5] Brand colour hex audit"

ALLOWED_HEX=$(jq -r '
  [(.brand.colors            // {} | to_entries[] | .value.hex),
   (.brand.statusColors      // {} | to_entries[] | .value.hex),
   (.brand.universalNeutrals // {} | to_entries[] | .value.hex)] | .[]
' "$CONFIG" | tr '[:upper:]' '[:lower:]' | sort -u)
ALLOWED_HEX_FILE=$(mktemp)
echo "$ALLOWED_HEX" > "$ALLOWED_HEX_FILE"

# 3-char shorthand equivalents for any 6-char allowed value with the
# pattern #aabbcc (e.g. #ffffff -> #fff). Generated, not hardcoded.
while IFS= read -r h; do
  if [[ ${#h} -eq 7 ]] \
     && [[ ${h:1:1} == "${h:2:1}" ]] \
     && [[ ${h:3:1} == "${h:4:1}" ]] \
     && [[ ${h:5:1} == "${h:6:1}" ]]; then
    echo "#${h:1:1}${h:3:1}${h:5:1}" >> "$ALLOWED_HEX_FILE"
  fi
done < "$ALLOWED_HEX_FILE"

ALL_FILES=("${EXISTING_MD[@]}" "${EXISTING_ARTIFACTS[@]}")
HEX_DRIFT=0
for f in "${ALL_FILES[@]}"; do
  # Extract all hex codes (3 or 6 char)
  while IFS=: read -r line_no hex; do
    hex_lower=$(echo "$hex" | tr '[:upper:]' '[:lower:]')
    if ! grep -qFx "$hex_lower" "$ALLOWED_HEX_FILE"; then
      echo "  DRIFT  $f:$line_no  unknown hex $hex (not in \$.brand.colors / \$.brand.statusColors / \$.brand.universalNeutrals)"
      HEX_DRIFT=$((HEX_DRIFT + 1))
    fi
  done < <(grep -nEoi '#[0-9a-f]{3,6}\b' "$f" 2>/dev/null || true)
done

if [[ $HEX_DRIFT -eq 0 ]]; then
  echo "  PASS  All hex codes match \$.brand.colors / .statusColors / .universalNeutrals"
else
  echo "  FAIL  $HEX_DRIFT hex code(s) drift from config"
  EXIT_CODE=1
fi
rm -f "$ALLOWED_HEX_FILE"

# ────────────────────────────────────────────────────────────────────
# Check 2: Category slugs must be in $.categories[].slug
# ────────────────────────────────────────────────────────────────────
echo ""
echo "[2/5] Category slug audit"

ALLOWED_SLUGS_FILE=$(mktemp)
jq -r '.categories[].slug' "$CONFIG" > "$ALLOWED_SLUGS_FILE"

SLUG_DRIFT=0
# Pattern: slugs are kebab-case, appear in /products/<slug> or as string literals
for f in "${ALL_FILES[@]}"; do
  # Grep for /products/<something> patterns
  while IFS= read -r match; do
    [[ -z "$match" ]] && continue
    slug=$(echo "$match" | sed -E 's|.*/products/([a-z0-9-]+).*|\1|' | head -1)
    [[ -z "$slug" || "$slug" == "[category]" || "$slug" == "search" ]] && continue
    if ! grep -qFx "$slug" "$ALLOWED_SLUGS_FILE"; then
      echo "  DRIFT  $f  unknown category slug: $slug"
      SLUG_DRIFT=$((SLUG_DRIFT + 1))
    fi
  done < <(grep -oE '/products/[a-z0-9-]+' "$f" 2>/dev/null | sort -u || true)
done

if [[ $SLUG_DRIFT -eq 0 ]]; then
  echo "  PASS  All /products/<slug> references match \$.categories[].slug"
else
  echo "  FAIL  $SLUG_DRIFT slug(s) drift from config"
  EXIT_CODE=1
fi
rm -f "$ALLOWED_SLUGS_FILE"

# ────────────────────────────────────────────────────────────────────
# Check 3: Banned-language regex consistency
# ────────────────────────────────────────────────────────────────────
echo ""
echo "[3/5] Banned-language regex consistency"

CANONICAL_REGEX=$(jq -r '.canonicalBannedRegex' "$CONFIG")
REGEX_DRIFT=0

# Look for hardcoded regex in artifact source files; flag if it differs
for f in "${EXISTING_ARTIFACTS[@]}"; do
  # Check for the marker string we expect
  if ! grep -q "DERIVED FROM avelion.config.json" "$f" 2>/dev/null; then
    echo "  WARN   $f  missing 'DERIVED FROM avelion.config.json' marker"
    REGEX_DRIFT=$((REGEX_DRIFT + 1))
  fi
done

# Look for hardcoded regex in CLAUDE.md / build doc
for f in "${EXISTING_MD[@]}"; do
  # If a regex string starting with "marketplace|seller|" appears, check it matches canonical
  while IFS= read -r found_regex; do
    [[ -z "$found_regex" ]] && continue
    # Strip surrounding quotes/escaping
    cleaned=$(echo "$found_regex" | sed 's/^["'\'']//; s/["'\'']$//')
    if [[ "$cleaned" != "$CANONICAL_REGEX" ]] && [[ "$cleaned" != *"canonicalBannedRegex"* ]]; then
      echo "  WARN   $f  hardcoded regex differs from \$.canonicalBannedRegex"
      REGEX_DRIFT=$((REGEX_DRIFT + 1))
    fi
  done < <(grep -oE '"marketplace\|seller\|[^"]{20,}"' "$f" 2>/dev/null || true)
done

if [[ $REGEX_DRIFT -eq 0 ]]; then
  echo "  PASS  No regex drift detected; all artifacts marked as derived"
else
  echo "  WARN  $REGEX_DRIFT regex consistency issue(s) — review and fix"
fi

# ────────────────────────────────────────────────────────────────────
# Check 4: Banned language audit on code surfaces (the actual content audit)
# ────────────────────────────────────────────────────────────────────
echo ""
echo "[4/5] Banned-language content audit"

if [[ ${#EXISTING_CODE[@]} -eq 0 ]]; then
  echo "  SKIP  No code surfaces present (./app ./components ./content) — run after Phase 3+"
else
  # `grep | wc -l` returns 1 under pipefail when grep matches nothing;
  # wrap to keep an empty result from aborting the script.
  LANG_VIOLATIONS=$( { grep -rnEi "$CANONICAL_REGEX" "${EXISTING_CODE[@]}" \
    --include="*.tsx" --include="*.ts" --include="*.md" --include="*.mdx" \
    --exclude-dir=node_modules --exclude-dir=scripts --exclude-dir=tests \
    2>/dev/null || true; } | wc -l | tr -d ' ')

  if [[ $LANG_VIOLATIONS -eq 0 ]]; then
    echo "  PASS  Zero banned-language matches in code surfaces"
  else
    echo "  FAIL  $LANG_VIOLATIONS banned-language match(es) in code surfaces"
    grep -rnEi "$CANONICAL_REGEX" "${EXISTING_CODE[@]}" \
      --include="*.tsx" --include="*.ts" --include="*.md" --include="*.mdx" \
      --exclude-dir=node_modules --exclude-dir=scripts --exclude-dir=tests \
      2>/dev/null | head -10 | sed 's/^/    /'
    [[ $LANG_VIOLATIONS -gt 10 ]] && echo "    ... ($((LANG_VIOLATIONS - 10)) more)"
    EXIT_CODE=1
  fi
fi

# ────────────────────────────────────────────────────────────────────
# Check 5: Banned colour tokens (navy/gold/stone-50) on code surfaces
# ────────────────────────────────────────────────────────────────────
echo ""
echo "[5/5] Banned colour token audit"

BANNED_COLORS=$(jq -r '.brand.bannedColorTokens[]' "$CONFIG" | tr '\n' '|' | sed 's/|$//; s/\*/[a-zA-Z0-9-]*/g')
# Word-boundary-anchor each alternative so e.g. 'slate-*' does not match
# inside '-translate-y-X' Tailwind utilities.
BANNED_COLORS="\\b(${BANNED_COLORS})\\b"

if [[ ${#EXISTING_CODE[@]} -eq 0 ]]; then
  echo "  SKIP  No code surfaces present — run after Phase 3+"
else
  # Same pipefail guard as Check 4.
  COLOR_VIOLATIONS=$( { grep -rnEi "$BANNED_COLORS" "${EXISTING_CODE[@]}" \
    --include="*.tsx" --include="*.ts" \
    --exclude-dir=node_modules --exclude-dir=scripts --exclude-dir=tests \
    2>/dev/null || true; } | wc -l | tr -d ' ')

  if [[ $COLOR_VIOLATIONS -eq 0 ]]; then
    echo "  PASS  Zero banned colour tokens in code surfaces"
  else
    echo "  FAIL  $COLOR_VIOLATIONS banned colour token match(es)"
    EXIT_CODE=1
  fi
fi

# ────────────────────────────────────────────────────────────────────
# Summary
# ────────────────────────────────────────────────────────────────────
echo ""
echo "================================================================"
if [[ $EXIT_CODE -eq 0 ]]; then
  echo "  All canonical references match. 0 drift detected."
  echo "  Config v$CONFIG_VERSION is honoured by all consuming surfaces."
else
  echo "  Drift detected. The config is the source of truth — update"
  echo "  the failing surface(s) to match, not the other way around."
  echo ""
  echo "  See \$.consumers in $CONFIG for the surface→config map."
fi
echo "================================================================"

exit $EXIT_CODE
