#!/bin/bash
# Arma «Murió Warren Buffett: quién fue»: inyecta GEO (contorno real de EE. UU., Natural Earth vía world-atlas, ISC) y llama a hd_build.sh.
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); SRC="$2.src.js"
python3 -c "import json,sys; print('const GEO = '+json.dumps({'usa':json.load(open(sys.argv[1]))})+';')" "$R/tools/geo/usa_ring.json" > "$SRC"
cat "$R/tools/wb/film.js" >> "$SRC"; bash "$R/tools/hd_build.sh" "$SRC" "$1" "$2"
