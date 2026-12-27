#!/bin/bash
set -e

ROOT=$(osascript -e 'text returned of (display dialog "Masukkan kode akar QAC, misalnya smw:" default answer "")' 2>/dev/null) || exit 0
ROOT=$(printf '%s' "$ROOT" | tr -d '[:space:]')
[ -n "$ROOT" ] || exit 0

QUERY="path:\"03 Al-Quran/Akar Kata/Referensi\" [qac_root:$ROOT]"
ENCODED_QUERY=$(python3 -c 'import sys, urllib.parse; print(urllib.parse.quote(sys.argv[1], safe=""))' "$QUERY")
open "obsidian://search?query=$ENCODED_QUERY"
