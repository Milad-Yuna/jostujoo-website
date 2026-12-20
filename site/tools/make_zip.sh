#!/usr/bin/env bash
# The website in one zip: ready-to-upload/ (the built site) and source/ (what builds it, with the two brand files the
# build reads and the publishing workflow). START-HERE.txt in the zip says how to use it and what is still a placeholder.
#     bash site/tools/make_zip.sh [out.zip]      (needs node and zip; default: ./jostujoo-website.zip)
set -euo pipefail
R="$(cd "$(dirname "$0")/../.." && pwd)"; OUT="$(realpath -m "${1:-jostujoo-website.zip}")"
T="$(mktemp -d)"; K="$T/jostujoo-website"; mkdir -p "$K/source/site" "$K/source/brand/source" "$K/source/brand/logo" "$K/source/.github/workflows"
node "$R/site/build.mjs" > /dev/null
cp "$R/site/START-HERE.txt" "$K/"; cp -r "$R/site/dist" "$K/ready-to-upload"
(cd "$R/site" && cp -r README.md build.mjs serve.mjs package.json src tools media fonts "$K/source/site/")
cp "$R/brand/source/marks.json" "$K/source/brand/source/"; cp "$R/brand/logo/favicon.svg" "$K/source/brand/logo/"
cp "$R/.github/workflows/publish.yml" "$K/source/.github/workflows/"
find "$K" -name '__pycache__' -prune -exec rm -rf {} +
rm -f "$OUT"; (cd "$T" && zip -q -r -X "$OUT" jostujoo-website)
echo "$OUT · $(unzip -l "$OUT" | tail -1 | awk '{print $2}') files · $(( $(stat -c %s "$OUT") / 1048576 )) MB"; rm -rf "$T"
