#!/bin/bash
# Arma el film de «¿Cuántos negocios sobreviven?»: inyecta el contorno real de Colombia (GEO) y llama a hd_build.sh.
# Uso: build.sh <words.json> <carpeta_salida>
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); T=$(mktemp -d)
python3 -c "import json,sys; print('const GEO = '+json.dumps({'col':json.load(open(sys.argv[1]))})+';')" "$R/tools/geo/col_ring50.json" > $T/film.js
cat "$R/tools/neg/film.js" >> $T/film.js; bash "$R/tools/hd_build.sh" $T/film.js "$1" "$2"; rm -rf $T
