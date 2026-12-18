#!/usr/bin/env bash
# Check a prototype folder against CONTRACT.md next to this script (the parts a file check can prove).
# Usage: bash <this-skill-dir>/check.sh <prototype-folder>
# Exit 0 = no FAIL (WARN lines still need a look), 1 = at least one FAIL, 2 = bad usage.

dir="${1%/}"
[ -n "$dir" ] && [ -d "$dir" ] || { echo "usage: bash check.sh <prototype-folder>"; exit 2; }

fails=0
fail() { echo "FAIL  $*"; fails=$((fails + 1)); }
warn() { echo "WARN  $*"; }

# --- folder: exactly one .html at the root ---
htmls=$(find "$dir" -maxdepth 1 -type f -name '*.html')
count=$(printf '%s' "$htmls" | grep -c . || true)
if [ "$count" -ne 1 ]; then
  fail "folder must hold exactly one .html at its root (found $count)"
  [ "$count" -eq 0 ] && { echo "1 FAIL"; exit 1; }
  html=$(printf '%s\n' "$htmls" | head -n 1)
else
  html="$htmls"
fi
for f in "$dir"/* "$dir"/.[!.]*; do
  [ -e "$f" ] || continue
  case "$(basename "$f")" in
    *.html|assets|note|input.md|*.css|*.js) ;;
    *) warn "unexpected file at folder root: $(basename "$f")" ;;
  esac
done

# --- split the page: manifest / notes / code ---
block() { awk -v id="$1" 'index($0, "id=\"" id "\"") {on=1} on {print} on && /<\/script>/ {exit}' "$html"; }
manifest=$(block proto-manifest)
code=$(awk 'index($0, "id=\"proto-manifest\"") || index($0, "id=\"proto-notes\"") {skip=1}
            !skip {print}
            skip && /<\/script>/ {skip=0}' "$html")

# --- manifest + bridge ---
if [ -z "$manifest" ]; then
  fail "no <script id=\"proto-manifest\"> block"
else
  for key in title device scenarios; do
    printf '%s' "$manifest" | grep -q "\"$key\"" || fail "manifest has no \"$key\""
  done
fi
printf '%s' "$code" | grep -q "m.proto !== 'viewer'" || fail "Viewer bridge block missing or changed (copy it from starter/index.html)"
printf '%s' "$code" | grep -q "window.PROTO" || fail "no window.PROTO"

# ids per manifest section (one "id" per scenario / toggle object)
ids_in() {
  printf '%s\n' "$manifest" | awk -v want="$1" '
    /"scenarios"/ {sec="scenarios"} /"toggles"/ {sec="toggles"}
    sec == want { while (match($0, /"id"[ \t]*:[ \t]*"[^"]+"/)) {
      s = substr($0, RSTART, RLENGTH); sub(/^"id"[ \t]*:[ \t]*"/, "", s); sub(/"$/, "", s); print s
      $0 = substr($0, RSTART + RLENGTH) } }'
}
for id in $(ids_in scenarios); do
  printf '%s' "$code" | grep -qF "$id" ||
    warn "scenario $id never referenced in code: PROTO.go has no branch (OK only if it is the default start state)"
done
for id in $(ids_in toggles); do
  printf '%s' "$code" | grep -qF "$id" || fail "toggle $id is never read in code"
done

# --- asset paths ---
printf '%s' "$code" | grep -nE "assets/['\"\`][[:space:]]*\+|\+[[:space:]]*['\"\`]assets/|assets/[^\"'\`]*\\\$\{" |
  while IFS= read -r l; do echo "FAIL  path built by concatenation: line ${l%%:*}"; done
printf '%s' "$code" | grep -qE "assets/['\"\`][[:space:]]*\+|\+[[:space:]]*['\"\`]assets/|assets/[^\"'\`]*\\\$\{" && fails=$((fails + 1))
printf '%s' "$code" | grep -qE "['\"\`(]\.\./" && fail "path uses ../"
for p in $(printf '%s' "$code" | grep -oE "assets/[^\"'\`) ]+" | grep -v '\${' | sort -u); do
  [ -f "$dir/$p" ] || fail "missing file: $p"
done

# --- data-gp ---
gp_all=$(printf '%s' "$code" | grep -oE 'data-gp="[^"]*"' | sed 's/^data-gp="//; s/"$//')
printf '%s\n' "$gp_all" | grep -qE '\$\{|^$' && fail "data-gp built from a variable or empty"
gp=$(printf '%s\n' "$gp_all" | grep -vE '\$\{|^$|<')   # '<' = placeholder in a code comment
for d in $(printf '%s\n' "$gp" | sort | uniq -d); do
  warn "data-gp=\"$d\" written more than once (OK only if the same component in different branches)"
done
for s in $(printf '%s\n' "$gp" | grep -F . | cut -d. -f1 | sort -u); do
  printf '%s\n' "$gp" | grep -qx "$s" ||
    warn "no screen root data-gp=\"$s\" (OK only for components shared by all screens, e.g. a toast)"
done

# --- edit: nothing lost since the last commit ---
rel=$(git ls-files --full-name -- "$html" 2>/dev/null)
if [ -n "$rel" ] && old=$(git show "HEAD:$rel" 2>/dev/null); then
  for d in $(printf '%s' "$old" | grep -oE 'data-gp="[^"$<]*"' | sed 's/^data-gp="//; s/"$//' | sort -u); do
    printf '%s\n' "$gp" | grep -qxF "$d" || fail "data-gp=\"$d\" existed in HEAD and is gone (its notes get orphaned)"
  done
  printf '%s' "$old" | grep -q 'id="proto-notes"' && ! grep -q 'id="proto-notes"' "$html" &&
    fail "proto-notes block existed in HEAD and is gone"
fi

echo "$fails FAIL"
[ "$fails" -eq 0 ]
