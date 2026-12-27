#!/bin/bash
# Arma «¿Diciembre es el mes del regalo en la bolsa?»: inyecta DEC (retorno de cada diciembre del S&P 500 1985–2025, cierres mensuales de Yahoo Finance) y llama a hd_build.sh.
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); SRC="$2.src.js"; E="$R/entregas/titan/diciembre_bolsa/datos"
python3 -W ignore - "$E" > "$SRC" <<'PY'
import json, sys, datetime as dt
d = json.load(open(sys.argv[1] + "/GSPC_mensual.json"))["chart"]["result"][0]; q = d["indicators"]["quote"][0]["close"]
r = [(dt.datetime(1970, 1, 1) + dt.timedelta(seconds=a), c) for a, c in zip(d["timestamp"], q) if c]
dec = [[r[i][0].year, round((r[i][1] / r[i - 1][1] - 1) * 100, 2)] for i in range(1, len(r)) if r[i][0].month == 12 and r[i][0].year <= 2025]
print("const DEC = " + json.dumps(dec) + ";")
PY
cat "$R/tools/dic/film.js" >> "$SRC"; bash "$R/tools/hd_build.sh" "$SRC" "$1" "$2"
