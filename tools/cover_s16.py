# Portada Reporte #16 NAS100: «0 TRADES» / «3 SEMANAS · LAS CONDICIONES NO SE JUNTARON» / «1.800 PTS DE RECORRIDO» / «REPORTE #16» con la semana dibujada y el Explorador. Sin dinero ni lotes.
import os, sys, subprocess
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from nas_common import KIT, lab_svg
import build_s16 as B   # reutiliza chart_svg (al importarse vuelve a escribir los index.html, sin cambios)
D = os.environ.get("BITRANS_WORK", "/home/user/bitrans_work") + "/s16-tiktok"
css = open(f"{KIT}/nas.css").read()
sv, _, _ = B.chart_svg(940, 420, 25800, 27900, "c", fs=16)
html = f'''<!doctype html><html><head><meta charset="utf-8"><style>{css}
body{{margin:0;width:1080px;height:1920px;overflow:hidden;background:#090B10}} .panel{{position:absolute;border-radius:26px;overflow:hidden;background:#0E1018;border:4px solid rgba(167,121,242,.7)}}
.panel path{{stroke-width:6}} .c h25{{}}</style></head><body>
<div id="root" style="position:absolute;left:0;top:0;width:1080px;height:1920px">
<div style="position:absolute;inset:0">{lab_svg()}</div>
<div style="position:absolute;left:70px;top:140px;display:flex;align-items:center;gap:16px"><div class="lg" style="width:70px;height:70px"><img src="assets/img/logo.png"></div>
<div style="font-size:34px;font-weight:900;letter-spacing:.08em;color:#F4F5F9">NAS100 EDGE LAB</div></div>
<div style="position:absolute;left:70px;top:250px;font-size:150px;font-weight:900;line-height:.98;letter-spacing:-.03em;color:#FF6474">0 TRADES</div>
<div style="position:absolute;left:70px;top:420px;padding:10px 22px;border-radius:14px;border:4px solid #FFB020;color:#FFB020;font-size:34px;font-weight:900;letter-spacing:.03em;background:rgba(9,11,16,.9)">3 SEMANAS · LAS CONDICIONES NO SE JUNTARON</div>
<div style="position:absolute;left:70px;top:525px;font-size:72px;font-weight:900;color:#FFB020;letter-spacing:-.02em;text-shadow:0 0 50px rgba(255,176,32,.4)">1.800 PTS DE RECORRIDO</div>
<div class="panel" style="left:70px;top:660px;width:940px;height:420px">{sv}</div>
<img src="assets/avatar/pensativo.webp" style="position:absolute;left:340px;top:1150px;width:400px;height:400px">
<div style="position:absolute;left:0;top:1600px;width:1080px;text-align:center"><span style="display:inline-block;padding:14px 34px;border-radius:16px;border:4px solid #A779F2;color:#A779F2;font-size:54px;font-weight:900;letter-spacing:.1em;background:rgba(9,11,16,.9)">REPORTE #16</span></div>
</div></body></html>'''
open(f"{D}/cover.html", "w").write(html)
js = f"const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1920}}}});await p.goto('file://{D}/cover.html');await p.waitForTimeout(900);await p.screenshot({{path:'{D}/cover.png'}});await b.close();}})();"
open(f"{D}/cover.cjs", "w").write(js); subprocess.run(["node", f"{D}/cover.cjs"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{D}/cover.png", "-q:v", "2", f"{D}/cover.jpg"], check=True); print("ok")
