#!/usr/bin/env bash
# audit-language.sh — Avelion Construction Supply
# Runs the canonical $.canonicalBannedRegex from /avelion.config.json
# against the supplied paths. Used by:
#   - .husky/pre-commit (on staged files)
#   - Phase 9 mechanical audit (on full repo)
#   - CLAUDE.md §2 manual audit
#   - CLAUDE.md §28 site-wide audit
#   - Phase 6.5 verification grep
#
# Usage:
#   bash /scripts/audit-language.sh ./app/ ./components/ ./content/
#   bash /scripts/audit-language.sh --staged   # for pre-commit hook

set -euo pipefail

CONFIG="${CONFIG_PATH:-./avelion.config.json}"

if [[ ! -f "$CONFIG" ]]; then
  echo "FAIL  Config file not found: $CONFIG" >&2
  exit 1
fi

if ! command -v jq &>/dev/null; then
  echo "FAIL  jq is required (brew install jq / apt install jq)" >&2
  exit 1
fi

REGEX=$(jq -r '.canonicalBannedRegex' "$CONFIG")

if [[ "${1:-}" == "--staged" ]]; then
  # Pre-commit mode: only check staged files
  FILES=$(git diff --cached --name-only --diff-filter=ACM \
    | grep -E '\.(ts|tsx|md|mdx)$' \
    | grep -vE '^(scripts|tests)/' || true)

  [[ -z "$FILES" ]] && exit 0

  HITS=$(echo "$FILES" | xargs -r grep -nEi "$REGEX" 2>/dev/null || true)
  if [[ -n "$HITS" ]]; then
    echo "BLOCKED: banned language detected in staged files:"
    echo "$HITS"
    echo ""
    echo "See \$.bannedLanguage in $CONFIG for rationale + approved alternatives."
    exit 1
  fi
  exit 0
fi

# Standard mode: audit supplied paths
if [[ $# -eq 0 ]]; then
  echo "Usage: $0 [path...] | --staged" >&2
  exit 1
fi

HITS=$(grep -rnEi "$REGEX" "$@" \
  --include="*.tsx" --include="*.ts" --include="*.md" --include="*.mdx" \
  --exclude-dir=node_modules --exclude-dir=scripts --exclude-dir=tests \
  2>/dev/null || true)

if [[ -n "$HITS" ]]; then
  COUNT=$(echo "$HITS" | wc -l | tr -d ' ')
  echo "FAIL  $COUNT banned-language match(es):"
  echo "$HITS"
  echo ""
  echo "See \$.bannedLanguage in $CONFIG for rationale + approved alternatives."
  exit 1
fi

echo "PASS  Zero banned-language matches in supplied paths."
exit 0
