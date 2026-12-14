# NAS100 EDGE LAB · REPORTE #16 (30 nov – 11 dic 2026, actualizado el 14 dic) · TRES semanas seguidas SIN trades («las condiciones no se juntaron») · TikTok y Shorts 1080×1920
# Sin capturas de trades (no hubo operaciones): gráficos propios del Nasdaq 100 (índice, referencia del NAS100) con datos de Yahoo Finance. Nunca dinero ni lotes.
import os, sys, json, shutil
import numpy as np, soundfile as sf, datetime as dt
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from nas_common import KIT, POSES, OVER, GLOW, envelope, lab_svg, align_parts
SCR = os.environ.get("BITRANS_WORK", "/home/user/bitrans_work"); W = f"{SCR}/s16"; TTS = f"{W}/tts"
sys.path.insert(0, f"{H}/s16"); from script import TK, SH
RED, TQ, VI, GR, AM = "#FF6474", "#3FD0C9", "#A779F2", "#64E087", "#FFB020"
DAT = f"{H}/../entregas/nas100edgelab/semana16/datos"
# ---------- datos: velas de 5 min del 30 nov al 9 dic (hora de Nueva York) ----------
d = json.load(open(f"{DAT}/NDX_1mo_5m_hasta14dic.json"))["chart"]["result"][0]; q = d["indicators"]["quote"][0]
ALL = [((dt.datetime.fromtimestamp(t, dt.UTC) - dt.timedelta(hours=5)), c, l, h) for t, c, l, h in zip(d["timestamp"], q["close"], q["low"], q["high"]) if c]
DAYS = [dt.date(2026, 11, 30), dt.date(2026, 12, 1), dt.date(2026, 12, 2), dt.date(2026, 12, 3), dt.date(2026, 12, 4), dt.date(2026, 12, 7), dt.date(2026, 12, 8), dt.date(2026, 12, 9), dt.date(2026, 12, 10), dt.date(2026, 12, 11)]
LAB = ["LUN 30", "MAR 1", "MIÉ 2", "JUE 3", "VIE 4", "LUN 7", "MAR 8", "MIÉ 9", "JUE 10", "VIE 11"]
# cifras diarias oficiales (Yahoo, serie diaria): ver entregas/nas100edgelab/semana16/datos/NDX_3m.json
PREV, HI, LO, LAST = 26726.39, 27747.08, 25946.64, 26312.85   # serie diaria: NDX_1mo_1d_hasta14dic.json
def series(days):
    rows = [r for r in ALL if r[0].date() in days]; xs, k, last = [], 0, None; seps = {}
    for r in rows:
        dd = r[0].date()
        if last is not None and dd != last: k += 4 + (14 if (dd.weekday() == 0) else 0)
        if dd not in seps: seps[dd] = k
        xs.append(k); k += 1; last = dd
    return rows, xs, seps, k
def chart_svg(w, h, y0, y1, ids, days=DAYS, hiDay=None, pad=(100, 20, 30, 50), fs=20):
    rows, xs, seps, NX = series(days); L, R_, T_, B = pad
    px = lambda i: L + (w - L - R_) * i / (NX - 1); py = lambda v: T_ + (h - T_ - B) * (1 - (v - y0) / (y1 - y0))
    pts = [(px(x), py(r[1])) for x, r in zip(xs, rows)]; segs, cur = [], [pts[0]]
    for i in range(1, len(pts)):
        if xs[i] - xs[i - 1] > 1: segs.append(cur); cur = []
        cur.append(pts[i])
    segs.append(cur); path = " ".join("M" + " L".join(f"{a:.1f},{b:.1f}" for a, b in s_) for s_ in segs)
    g = ""
    for v in range(int(y0 // 500 * 500 + 500), int(y1), 500):
        g += f'<line x1="{L}" x2="{w - R_}" y1="{py(v):.1f}" y2="{py(v):.1f}" stroke="rgba(255,255,255,.08)" stroke-width="2"/><text x="{L - 10}" y="{py(v) + 7:.1f}" fill="#8C90A3" font-size="20" font-weight="800" text-anchor="end">{v:,}</text>'.replace(",", ".")
    for dd, xi in seps.items():
        g += f'<text x="{px(xi) + 4:.1f}" y="{h - 14}" fill="#C9CBD6" font-size="{fs}" font-weight="900">{LAB[DAYS.index(dd)]}</text><line x1="{px(xi) - 3:.1f}" x2="{px(xi) - 3:.1f}" y1="{T_}" y2="{h - B}" stroke="rgba(255,255,255,.12)" stroke-width="2"/>'
    if hiDay:
        for dd, col in hiDay:
            a, b = px(seps[dd] - 2), px(seps[dd] + 79)
            g += f'<rect class="{ids}h" x="{a:.1f}" y="{T_}" width="{b - a:.1f}" height="{h - T_ - B}" fill="{col}" opacity="0" />'
    yp = py(PREV); g += f'<line x1="{L}" x2="{w - R_}" y1="{yp:.1f}" y2="{yp:.1f}" stroke="#C9CBD6" stroke-dasharray="10 8" stroke-width="2" opacity=".6"/><text x="{L + 8}" y="{yp + 26:.1f}" fill="#C9CBD6" font-size="18" font-weight="800" text-anchor="start">CIERRE VIE 27 NOV</text>'
    ih = max(range(len(rows)), key=lambda i: rows[i][3]); il = min(range(len(rows)), key=lambda i: rows[i][2])
    g += f'<circle id="{ids}hi" cx="{px(xs[ih]):.1f}" cy="{py(rows[ih][3]):.1f}" r="11" fill="{GR}" opacity="0"/><circle id="{ids}lo" cx="{px(xs[il]):.1f}" cy="{py(rows[il][2]):.1f}" r="11" fill="{RED}" opacity="0"/>'
    g += f'<path id="{ids}L" d="{path}" fill="none" stroke="{VI}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position:absolute;left:0;top:0;overflow:visible">{g}</svg>', (px(xs[ih]), py(rows[ih][3])), (px(xs[il]), py(rows[il][2]))
def fed_svg(w, h, y0=26300, y1=26950, pad=(100, 20, 30, 50)):
    L, R_, T_, B = pad; wr = [r for r in ALL if r[0].date() == dt.date(2026, 12, 9)]; n = len(wr)
    px = lambda i: L + (w - L - R_) * i / (n - 1); py = lambda v: T_ + (h - T_ - B) * (1 - (v - y0) / (y1 - y0))
    i0 = next(i for i, r in enumerate(wr) if r[0].hour == 13 and r[0].minute == 55)
    il = min(range(i0, n), key=lambda i: wr[i][2])
    g = ""
    for v in (26400, 26600, 26800): g += f'<line x1="{L}" x2="{w - R_}" y1="{py(v):.1f}" y2="{py(v):.1f}" stroke="rgba(255,255,255,.08)" stroke-width="2"/><text x="{L - 10}" y="{py(v) + 7:.1f}" fill="#8C90A3" font-size="20" font-weight="800" text-anchor="end">{v:,}</text>'.replace(",", ".")
    for s_, i, an in [("9:30 AM", 0, "start"), ("12:00", 30, "middle"), ("4:00 PM", n - 1, "end")]: g += f'<text x="{px(i):.1f}" y="{h - 14}" fill="#C9CBD6" font-size="22" font-weight="900" text-anchor="{an}">{s_}</text>'
    xf = px(i0 + 1); g += f'<line id="fLine" x1="{xf:.1f}" x2="{xf:.1f}" y1="{T_}" y2="{h - B}" stroke="{AM}" stroke-dasharray="8 6" stroke-width="3" opacity="0"/><text id="fTxt" x="{xf - 10:.1f}" y="{T_ + 28}" fill="{AM}" font-size="22" font-weight="900" text-anchor="end" opacity="0">FED · 2:00 PM</text>'
    mk = lambda a, b: "M" + " L".join(f"{px(i):.1f},{py(wr[i][1] if i != il else wr[i][2]):.1f}" for i in range(a, b + 1))
    g += f'<path id="fA" d="{mk(0, i0)}" fill="none" stroke="{VI}" stroke-width="5" stroke-linejoin="round"/><path id="fB" d="{mk(i0, il)}" fill="none" stroke="{RED}" stroke-width="6" stroke-linejoin="round"/><path id="fC" d="{mk(il, n - 1)}" fill="none" stroke="{GR}" stroke-width="6" stroke-linejoin="round"/>'
    g += f'<circle id="fLow" cx="{px(il):.1f}" cy="{py(wr[il][2]):.1f}" r="12" fill="{RED}" opacity="0"/>'
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position:absolute;left:0;top:0;overflow:visible">{g}</svg>', (px(il), py(wr[il][2])), (px(n - 1), py(wr[-1][1])), (wr[i0][1], wr[il][2], wr[-1][1])
CSS = open(f"{KIT}/nas.css").read() + '''
.panel { position:absolute; left:0; width:900px; border-radius:26px; overflow:hidden; background:#0E1018; border:3px solid rgba(167,121,242,.65); box-shadow:0 0 0 8px rgba(167,121,242,.08), 0 30px 80px rgba(0,0,0,.55), 0 0 60px rgba(167,121,242,.25); }
.pnote { position:absolute; right:12px; top:10px; padding:6px 12px; border-radius:10px; background:rgba(9,11,16,.9); color:#C9CBD6; font-size:18px; font-weight:800; }
.tag3 { position:absolute; padding:8px 18px; border-radius:12px; font-size:30px; font-weight:900; letter-spacing:.06em; background:rgba(9,11,16,.92); white-space:nowrap; border:3px solid; }
.kpi { position:absolute; left:0; width:900px; text-align:center; font-weight:900; letter-spacing:-.02em; }
.clipH { position:absolute; left:0; top:0; width:900px; font-size:92px; font-weight:900; line-height:1.0; letter-spacing:-.02em; text-transform:uppercase; }
.flash { position:absolute; left:0; top:0; width:1080px; height:1920px; background:#fff; opacity:0; pointer-events:none; }
.box2 { position:absolute; left:0; width:900px; border-radius:22px; padding:22px 26px; background:rgba(9,11,16,.94); box-sizing:border-box; }
.day { position:absolute; width:430px; height:330px; border-radius:24px; background:rgba(9,11,16,.94); box-sizing:border-box; padding:26px; text-align:center; border:4px solid; }
.day .a { font-size:40px; font-weight:900; letter-spacing:.06em; } .day .b { font-size:58px; font-weight:900; color:#F4F5F9; line-height:1.05; margin-top:22px; } .day .c { font-size:26px; font-weight:800; color:#C9CBD6; margin-top:16px; }
.big { position:absolute; padding:10px 24px; border-radius:18px; background:rgba(9,11,16,.94); font-weight:900; white-space:nowrap; border:4px solid; }
'''
JSH = open(f"{H}/t027.js").read().split("// ===== guion por versión")[0]
JS = JSH + open(f"{H}/s16.js").read()

def body(V, DUR, caps):
    tk = V == "tiktok"
    ch = ["GANCHO", "HACE 2 SEMANAS", "SEMANA PASADA", "LA FED", "BALANCE", "APRENDIZAJE 1", "APRENDIZAJE 2", "APRENDIZAJE 3", "CIERRE"]
    k = [10]
    def TI(): k[0] += 1; return k[0]
    C = lambda i, inner: f'<div id="{i}" class="clip scene fx" data-start="0" data-duration="{DUR}" data-track-index="{TI()}">{inner}</div>'
    imgs = "".join(f'<img id="av_{p}" class="pose" src="assets/avatar/{p}.webp" alt="" />' for p in POSES)
    imgs += "".join(f'<img id="av_{p}" class="ov" src="assets/avatar/{p}.webp" alt="" />' for p in OVER)
    imgs += "".join(f'<img id="gl_{p}" class="gl" src="assets/avatar/gl_{p}.webp" alt="" />' for p in GLOW)
    sv1, _, _ = chart_svg(900, 330, 25800, 27900, "g", fs=15)
    sG = C("sG", f'''<div class="clipH fx" id="g_1"><span style="color:{RED}">0 TRADES</span></div>
<div class="tag3 fx" id="g_2" style="left:0;top:112px;color:{AM};border-color:{AM}">3 SEMANAS · LAS CONDICIONES NO SE JUNTARON</div>
<div class="panel fx" id="gP" style="top:200px;height:330px">{sv1}<div class="pnote">Nasdaq 100 · Yahoo Finance</div></div>
<div class="big fx" id="g_3" style="left:110px;top:560px;font-size:44px;color:{VI};border-color:{VI}">DESDE EL REPORTE #15…</div>''')
    sv2, (hx, hy), _ = chart_svg(900, 470, 26600, 27900, "a", days=DAYS[:5], hiDay=[(DAYS[4], RED)])
    sA = C("sA", f'''<div class="dpill fx" id="a_d" style="border-color:rgba(167,121,242,.7)">HACE 2 SEMANAS · 30 NOV – 4 DIC</div>
<div class="panel fx" id="aP" style="top:80px;height:470px">{sv2}<div class="pnote" style="top:auto;bottom:60px">Cada 5 min · Yahoo Finance</div></div>
<div class="tag3 fx" id="a_h" style="left:{max(0, hx - 330):.0f}px;top:{80 + hy - 70:.0f}px;font-size:26px;color:{GR};border-color:{GR}">JUE 3 · MÁX. 27.747</div>
<div class="big fx" id="a_p" style="left:0;top:575px;font-size:56px;color:{RED};border-color:{RED}">VIERNES 4: −2,6 %</div>''')
    sA2 = C("sA2", f'''<div class="ttl"><div class="n">SEMANA PASADA</div><div class="h" style="font-size:50px">SUBE, BAJA…<br/>Y NO ARRANCA</div></div>
<div class="day fx" id="d_1" style="left:0;top:170px;border-color:{RED}"><div class="a" style="color:{RED}">LUN 7</div><div class="b">−1,6 %</div><div class="c">Cierre 26.454,18</div></div>
<div class="day fx" id="d_2" style="left:470px;top:170px;border-color:{GR}"><div class="a" style="color:{GR}">MAR 8</div><div class="b">+0,9 %</div><div class="c">Cierre 26.691,38</div></div>
<div class="note fx" id="d_n" style="left:0;top:540px;width:900px;font-size:24px;text-align:center">Nasdaq 100 · Yahoo Finance</div>''') if tk else ""
    sv3, (xl, yl), (xc, yc), (p0, pl, pc) = fed_svg(900, 470)
    sB = C("sB", f'''<div class="dpill fx" id="b_d" style="border-color:rgba(255,176,32,.8)">MIÉRCOLES 9 DIC · DÍA DE LA FED</div>
<div class="panel fx" id="bP" style="top:80px;height:470px">{sv3}<div class="pnote" style="top:auto;bottom:60px">Cada 5 min · hora de Nueva York</div></div>
<div class="tag3 fx" id="b_l" style="left:0;top:560px;font-size:28px;color:{RED};border-color:{RED}">−{p0 - pl:.0f} PTS EN 85 MIN</div>
<div class="tag3 fx" id="b_c" style="left:430px;top:560px;font-size:28px;color:{GR};border-color:{GR}">+{pc - pl:.0f} PTS EN 40 MIN</div>
<div class="big fx" id="b_r" style="left:190px;top:620px;font-size:36px;color:{GR};border-color:{GR}">CIERRE: +0,6 % EN EL DÍA</div>''')
    sB2 = C("sB2", f'''<div class="dpill fx" id="e_d" style="border-color:rgba(255,100,116,.8)">DESPUÉS DE LA FED</div>
<div class="day fx" id="e_1" style="left:{0 if tk else 235}px;top:170px;border-color:{RED}"><div class="a" style="color:{RED}">JUE 10</div><div class="b">−3,2 %</div><div class="c">Cierre 25.980,12</div></div>
''' + (f'''<div class="day fx" id="e_2" style="left:470px;top:170px;border-color:{GR}"><div class="a" style="color:{GR}">VIE 11</div><div class="b">+1,3 %</div><div class="c">Cierre 26.312,85</div></div>
''' if tk else "") + '''<div class="note fx" id="e_n" style="left:0;top:540px;width:900px;font-size:24px;text-align:center">Nasdaq 100 · Yahoo Finance · serie diaria</div>''')
    sT = C("sT", f'''<div class="kpi fx" id="tK" style="top:20px;font-size:40px;color:#C9CBD6">NASDAQ 100 · 30 NOV – 11 DIC</div>
<div class="kpi fx" id="tR" style="top:85px;font-size:36px;color:{AM}">RECORRIDO: 1.800 PTS</div>
<div class="kpi fx" id="tN" style="top:140px;font-size:170px;color:{RED};text-shadow:0 0 60px rgba(255,100,116,.5)">−1,5 %</div>
<div class="kpi fx" id="tS" style="top:345px;font-size:26px;color:var(--mu)">26.726,39 (vie 27 nov) → 26.312,85 (vie 11 dic)</div>
<div class="big fx" id="tZ" style="left:115px;top:420px;font-size:50px;color:{RED};border-color:{RED}">0 TRADES EN LA BITÁCORA</div>
<div class="kpi fx" id="tU" style="top:550px;font-size:26px;color:{VI}">Máx. 27.747,08 (jue 3) · mín. 25.946,64 (jue 10)</div>''')
    sC1 = C("sC1", f'''<div class="ttl"><div class="n">APRENDIZAJE 1</div><div class="h" style="font-size:52px">SIN CONDICIONES,<br/>NO HAY TRADE</div></div>
<div class="kpi fx" id="l1a" style="top:230px;font-size:120px;color:#F4F5F9">ESPERAR</div>
<div class="stampV fx" id="l1s" style="left:110px;top:430px">TAMBIÉN ES DECIDIR</div>''')
    sC2 = C("sC2", f'''<div class="ttl"><div class="n">APRENDIZAJE 2</div><div class="h" style="font-size:52px">EL RIESGO SE MIDE<br/>ANTES DE ENTRAR</div></div>
<div class="big fx" id="l2a" style="left:0;top:200px;font-size:40px;color:{RED};border-color:{RED}">MIÉ 9: −{p0 - pl:.0f} PTS TRAS LA FED</div>
<div class="big fx" id="l2b" style="left:0;top:310px;font-size:40px;color:{GR};border-color:{GR}">MISMA TARDE: +{pc - pl:.0f} PTS</div>
<div class="stampV fx" id="l2s" style="left:160px;top:470px">ANTES, NO DESPUÉS</div>''') if tk else ""
    sC3 = C("sC3", f'''<div class="ttl"><div class="n">{"APRENDIZAJE 3" if tk else "BITÁCORA"}</div><div class="h" style="font-size:52px">SIN OPERACIONES:<br/>NI SUMA NI RESTA</div></div>
<div class="kpi fx" id="l3k" style="top:220px;font-size:140px;color:#F4F5F9">0 PTS</div>
<div class="box2 fx" id="l3a" style="top:430px;border:2px solid rgba(167,121,242,.6);text-align:center;font-size:32px;font-weight:900;color:#F4F5F9">La bitácora sigue en el trade #033</div>''')
    sEnd = f'''<div id="sEnd" class="clip fx" data-start="0" data-duration="{DUR}" data-track-index="{TI()}" style="position:absolute;left:90px;top:300px;width:900px;height:720px">
  <div class="kpi fx" id="eK" style="top:0;font-size:62px;color:{AM};white-space:nowrap">0 TRADES EN 3 SEMANAS</div>
  <div class="H" style="position:absolute;top:150px;font-size:50px"><span>Es mejor esperar que forzar una entrada.</span><br/><span class="v">Buscamos ventaja estadística.</span></div>
  <div class="endpill fx" id="eL" style="left:150px;top:420px">NAS100 EDGE LAB · REPORTE #16</div>
  <div class="note fx" id="eM" style="left:0;top:540px;width:900px;font-size:22px;color:var(--mu)">Datos del Nasdaq 100 (índice) como referencia del NAS100 · Yahoo Finance.</div>
</div>'''
    chs = "".join(f'<span class="ch" id="ch{i}">{x}</span>' for i, x in enumerate(ch))
    cps = "".join(f'<div class="cp" id="cp{i}">{x[2]}</div>' for i, x in enumerate(caps))
    return f'''<div id="lab" class="clip" data-start="0" data-duration="{DUR}" data-track-index="1">{lab_svg()}</div>
<div id="grid"></div>
<div id="hdr" class="clip" data-start="0" data-duration="{DUR}" data-track-index="2">
  <div class="lg" data-layout-allow-overflow><img src="assets/img/logo.png" alt="" /></div>
  <div class="hl"><span class="nm">NAS100 EDGE LAB</span><span class="tr">REPORTE #16 · 30 NOV – 11 DIC 2026</span></div>
  <div id="chs">{chs}</div>
</div>
<div id="pbw" class="clip" data-start="0" data-duration="{DUR}" data-track-index="3"><div id="pb"></div></div>
{sG}{sA}{sA2}{sB}{sB2}{sT}{sC1}{sC2}{sC3}
{sEnd}
<div id="caps" class="clip" data-start="0" data-duration="{DUR}" data-track-index="{TI()}">{cps}</div>
<div id="av" class="clip" data-layout-allow-overflow data-start="0" data-duration="{DUR}" data-track-index="{TI()}"><div id="avGlow"></div><div id="avIn">{imgs}</div></div>
<div id="disc" class="clip fx" data-start="0" data-duration="{DUR}" data-track-index="{TI()}">Contenido educativo · No es asesoría financiera · Operar implica riesgo de pérdida</div>
<div id="flash" class="clip flash" data-start="0" data-duration="{DUR}" data-track-index="{TI()}"></div>'''

for V, L in [("tiktok", TK), ("shorts", SH)]:
    st = json.load(open(f"{TTS}/{V}_times.json")); T = {nm: [s, round(s + d_, 3)] for nm, s, d_ in st}
    DUR = round(st[-1][1] + st[-1][2] + (4.2 if V == "tiktok" else 3.4), 1)
    dd = f"{SCR}/s16-{V}"
    for sub in ["img", "avatar", "audio"]: os.makedirs(f"{dd}/assets/{sub}", exist_ok=True)
    for sub in ["fonts", "vendor", "avatar"]: shutil.copytree(f"{KIT}/assets/{sub}", f"{dd}/assets/{sub}", dirs_exist_ok=True)
    shutil.copy(f"{KIT}/assets/img/logo.png", f"{dd}/assets/img/"); shutil.copy(f"{KIT}/hyperframes.json", dd)
    json.dump({"name": f"s16-{V}", "private": True, "type": "module"}, open(dd + "/package.json", "w")); json.dump({"id": f"s16-{V}", "name": f"s16-{V}"}, open(dd + "/meta.json", "w"))
    capm = {i: c for i, _, c in L}; vozm = {i: v for i, v, _ in L}; caps = []
    for n_, s, du in st:
        parts = capm[n_].split("|"); x, sr = sf.read(f"{TTS}/{n_}.wav"); nz = np.where(np.abs(x) > 0.004)[0]; x = x[max(0, nz[0] - 240):nz[-1] + 480]
        sf.write(f"{TTS}/_frase.wav", x, sr)
        for p, (a0, b0) in zip(parts, align_parts(f"{TTS}/_frase.wav", vozm[n_], parts) if len(parts) > 1 else [(0, du)]): caps.append([round(s + a0, 2), round(s + b0, 2), p])
    for q_ in range(len(caps) - 1): caps[q_][1] = round(min(caps[q_ + 1][0], caps[q_][1] + 0.5), 2)
    caps[-1][1] = round(caps[-1][1] + 0.6, 2)
    ENV = envelope(f"{TTS}/{V}_narr.wav", DUR)
    html = f'''<!doctype html><html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=1080, height=1920" />
<title>NAS100 EDGE LAB · Reporte #16 · {V}</title><script src="assets/vendor/gsap.min.js"></script>
<style>{CSS}</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{DUR}" data-width="1080" data-height="1920">
{body(V, DUR, caps)}
<audio id="vo" src="assets/audio/mix.wav" data-start="0" data-duration="{DUR}" data-track-index="40" data-volume="1"></audio>
</div>
<script>
const V = "{V}", T = {json.dumps(T)}, CAPS = {json.dumps([x[:2] for x in caps])}, DUR = {DUR};
const ENV = {json.dumps(ENV)};
{JS}
</script></body></html>'''
    open(dd + "/index.html", "w").write(html)
    json.dump({"version": V, "duracion": DUR, "frases": st, "subtitulos": caps}, open(dd + "/tiempos.json", "w"), ensure_ascii=False, indent=1)
    print(V, DUR, len(caps), "subtítulos")
