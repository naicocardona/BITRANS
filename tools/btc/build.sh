#!/bin/bash
# Arma «Bitcoin se desplomó»: inyecta BTC (Yahoo Finance BTC-USD: horario 5 días y diario 2 años, en entregas/titan/btc_desplome/datos) y llama a hd_build.sh.
set -e; R=$(cd "$(dirname "$0")/../.." && pwd); SRC="$2.src.js"; E="$R/entregas/titan/btc_desplome/datos"
python3 -W ignore - "$E" > "$SRC" <<'PY'
import json, sys, datetime as dt
h = json.load(open(sys.argv[1] + "/BTC_5d_1h.json"))["chart"]["result"][0]; d = json.load(open(sys.argv[1] + "/BTC_2y_1d.json"))["chart"]["result"][0]
t0 = dt.datetime(2026, 12, 2, tzinfo=dt.timezone.utc).timestamp()
q = h["indicators"]["quote"][0]; rows = [(c, l) for t, c, l in zip(h["timestamp"], q["close"], q["low"]) if c and t >= t0]
k = min(range(len(rows)), key=lambda i: rows[i][1]); lo = rows[k][1]
hr = [round(c) for c, _ in rows[:k]] + [round(lo)] + [round(c) for c, _ in rows[k:]]   # el mínimo (mecha) va antes del cierre de esa hora
dy = [round(c) for t, c in zip(d["timestamp"], d["indicators"]["quote"][0]["close"]) if c and t >= dt.datetime(2025, 1, 1, tzinfo=dt.timezone.utc).timestamp()]
print("const BTC = " + json.dumps({"h": hr, "lowI": k, "d": dy[:-1] + [round(lo), dy[-1]], "ath": 126198, "low": round(lo), "prev": 58868}) + ";")
PY
cat "$R/tools/btc/film.js" >> "$SRC"; bash "$R/tools/hd_build.sh" "$SRC" "$1" "$2"
