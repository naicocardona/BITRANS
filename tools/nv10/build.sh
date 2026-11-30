#!/bin/bash
# Arma «Mil dólares en Nvidia hace 10 años… y en Kraft Heinz»: inyecta SER (USD 1.000 desde el cierre de dic. 2016, cierres mensuales ajustados de Yahoo Finance) y llama a hd_build.sh.
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); SRC="$2.src.js"; E="$R/entregas/titan/nvidia_10_anos/datos"
python3 -W ignore - "$E" > "$SRC" <<'PY'
import json, sys, datetime as dt
E = sys.argv[1]; out = {}
for s, k in [("NVDA", "nv"), ("KHC", "kh"), ("GSPC", "sp")]:
    d = json.load(open(f"{E}/{s}_11y.json"))["chart"]["result"][0]; a = d["indicators"]["adjclose"][0]["adjclose"]
    r = [(dt.datetime(1970, 1, 1) + dt.timedelta(seconds=t), v) for t, v in zip(d["timestamp"], a) if v]
    i0 = [i for i, x in enumerate(r) if x[0].year == 2016 and x[0].month == 12][0]; b = r[i0][1]
    out[k] = [round(1000 * v / b, 1) for _, v in r[i0:]]
print("const SER = " + json.dumps(out) + ";")
PY
cat "$R/tools/nv10/film.js" >> "$SRC"; bash "$R/tools/hd_build.sh" "$SRC" "$1" "$2"
