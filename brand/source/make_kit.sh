#!/usr/bin/env bash
# One zip with the whole brand, to hand to someone or upload elsewhere: the bible (HTML and PDF), the logo (SVG and
# PNG), the social kit, the three fonts with their licences, the pictures and the generators. START-HERE.txt in the
# zip says what is where. The website and the archive of earlier identities are left out.
#     bash brand/source/make_kit.sh [out.zip]      (needs zip and curl; default: ./jostujoo-brand-kit.zip)
set -euo pipefail
B="$(cd "$(dirname "$0")/.." && pwd)"; OUT="$(realpath -m "${1:-jostujoo-brand-kit.zip}")"
T="$(mktemp -d)"; K="$T/jostujoo-brand-kit"; mkdir -p "$K/source" "$K/fonts"
(cd "$B" && cp -r START-HERE.txt README.md brand-bible.html tokens.css tokens.json pdf logo frames locations casting mock social fonts "$K/")
(cd "$B/source" && cp -r bible ./*.py ./*.cjs ./*.sh ./*.json "$K/source/")
cp "$B/../.agents/brand-context.md" "$K/"
for spec in Alexandria:300 Alexandria:400 Vazirmatn:400 Vazirmatn:500 Inter:400 Inter:500; do
  fam="${spec%%:*}"; w="${spec##*:}"
  url=$(curl -sS "https://fonts.googleapis.com/css2?family=${fam}:wght@${w}" | grep -o 'https://[^)]*\.ttf' | head -1)
  curl -sSfo "$K/fonts/${fam}-${w}.ttf" "$url"
done
for fam in alexandria vazirmatn inter; do
  curl -sSfo "$K/fonts/OFL-${fam}.txt" "https://raw.githubusercontent.com/google/fonts/main/ofl/${fam}/OFL.txt"
done
find "$K" -name '__pycache__' -prune -exec rm -rf {} +
rm -f "$OUT"; (cd "$T" && zip -q -r -X "$OUT" jostujoo-brand-kit)
echo "$OUT · $(unzip -l "$OUT" | tail -1 | awk '{print $2}') files · $(( $(stat -c %s "$OUT") / 1048576 )) MB"; rm -rf "$T"
