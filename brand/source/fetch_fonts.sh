#!/usr/bin/env bash
# The font the wordmarks are drawn from: Alexandria Light (SIL Open Font License), via Google Fonts.
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p fonts
url=$(curl -sS "https://fonts.googleapis.com/css2?family=Alexandria:wght@300" | grep -o 'https://[^)]*\.ttf' | head -1)
curl -sSfo fonts/Alexandria-300.ttf "$url"; echo "saved fonts/Alexandria-300.ttf"
