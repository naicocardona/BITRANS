// TITÁN · «Murió Warren Buffett: quién fue» · Short (sh) y TikTok (tk) · kit híbrido · línea A · noticia del 1 dic 2026 · cierra con pregunta
// NUNCA se dibuja a Buffett (regla: nada de personas reales): mapa real de EE. UU. (GEO, inyectado por build.sh) con pin en Omaha, periódicos, contadores y personas genéricas.
// Cifras: carta de Berkshire 2024 (1965–2024: +5.502.284 % vs. S&P 500 con dividendos +39.054 %; 19,9 % vs. 10,4 % anual). Carta 2013: 90 % S&P 500 indexado de bajo costo / 10 % bonos de corto plazo.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
function src(c, s, y = 1312) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => Math.round(v).toLocaleString('es-CO').replace(/,/g, '.');
const OMAHA = [-95.94, 41.26];

// ---------- piezas ----------
function projP(ring, gx, gy, s, lat0) { const k = Math.cos(lat0 * Math.PI / 180); let mx = 0, my = 0; ring.forEach(p => { mx += p[0]; my += p[1]; }); mx /= ring.length; my /= ring.length;
  return { pts: ring.map(p => [gx + (p[0] - mx) * k * s, gy - (p[1] - my) * s]), at: (lon, lat) => [gx + (lon - mx) * k * s, gy - (lat - my) * s] }; }
function usa(c, gx, gy, s, fill, k = 1) { if (k <= 0) return null; const P = projP(GEO.usa, gx, gy, s * k, 38); c.save(); c.save(); c.translate(8, 10); c.fillStyle = 'rgba(13,16,32,.15)'; c.fill(polyPath(P.pts, true)); c.restore();
  shp(c, P.pts, fill, { sharp: true, w: 5, lc: C.ink, seed: 8800 }); c.restore(); return P; }
function pinAt(c, x, y, k, label) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); shp(c, [[0, 0], [-22, -40], [0, -70], [22, -40]], C.red, { w: 4, lc: C.ink, seed: 8810 });
  c.fillStyle = C.paper; c.beginPath(); c.arc(0, -45, 10, 0, TAU); c.fill(); c.restore(); if (label) tag(c, label, x, y - 110 * k, { size: 30, bg: C.paper, sc: k }); }
function candle(c, x, y, s, T) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-30, -120, 60, 160), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 8820 });
  const f = 1 + .15 * Math.sin(T * 9) + .08 * Math.sin(T * 23); c.save(); c.translate(0, -130); c.scale(f, 1 / f);
  shp(c, [[0, -60], [22, -15], [0, 10], [-22, -15]], C.gold, { w: 3, lc: C.goldD, seed: 8821 }); c.restore(); c.restore(); }
function headline(c, x, y, w, h, rot, k, t1, t2) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shp(c, R4(-w / 2, -h / 2, w, h), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 8830 }); tx(c, 'EL DIARIO', 0, -h / 2 + 34, { size: 26, f: 'ui', col: C.ink, sh: null });
  ln(c, [[-w / 2 + 20, -h / 2 + 60], [w / 2 - 20, -h / 2 + 60]], { w: 3, straight: true, seed: 8831 });
  tx(c, t1, 0, -h / 2 + 110, { size: 44, f: 'ui', col: C.ink, sh: null, max: w - 40 }); tx(c, t2, 0, -h / 2 + 165, { size: 30, f: 'ui', col: C.red, sh: null, max: w - 40 });
  for (let i = 0; i < 4; i++) ln(c, [[-w / 2 + 30, -h / 2 + 215 + i * 30], [w / 2 - 30 - (i % 2) * 60, -h / 2 + 215 + i * 30]], { w: 3, col: C.ink, al: .4, straight: true, seed: 8832 + i }); c.restore(); }
function factory(c, x, y, s, T, k = 1, grow = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  if (grow < 1) { c.save(); c.globalAlpha = 1 - grow; shp(c, R4(-200, -120, 400, 160), '#A8743F', { sharp: true, w: 5, lc: C.ink, seed: 8840 });
    for (let i = 0; i < 4; i++) shp(c, [[-200 + i * 100, -120], [-150 + i * 100, -180], [-100 + i * 100, -120]], '#8C5E31', { w: 4, lc: C.ink, seed: 8841 + i });
    shp(c, R4(130, -260, 40, 140), '#6B5A4A', { sharp: true, w: 4, lc: C.ink, seed: 8846 }); tx(c, 'TEXTILES', 0, -40, { size: 40, f: 'ui', col: C.paper, sh: null }); c.restore(); }
  if (grow > 0) { const hh = 520 * grow; shp(c, R4(-120, 40 - hh, 240, hh), C.navy, { sharp: true, w: 5, lc: C.ink, seed: 8850 });
    for (let r = 0; r < Math.floor(hh / 60); r++) for (let q = 0; q < 3; q++) { c.fillStyle = (r + q + Math.floor(T * 2)) % 3 ? C.goldL : C.gold; c.fillRect(-90 + q * 65, 10 - (r + 1) * 60, 45, 36); } }
  c.restore(); }
// curvas de crecimiento compuesto (19,9 % vs. 10,4 % anual, 1965–2024), eje logarítmico
const CX0 = 160, CX1 = 920, CZ = 1120, CH = 640, L0 = Math.log10(1000), L1 = Math.log10(6e7);
const cxx = y => CX0 + (CX1 - CX0) * (y - 1965) / (2024 - 1965), cyy = v => CZ - CH * (Math.log10(v) - L0) / (L1 - L0);
function curves(c, T, t0, t1) { ln(c, [[CX0 - 20, CZ + 20], [CX1 + 20, CZ + 20]], { w: 5, straight: true, seed: 8860 });
  [['1965', 1965], ['1995', 1995], ['2024', 2024]].forEach(([s, y]) => tx(c, s, cxx(y), CZ + 56, { size: 22, f: 'ui', al: .75 }));
  [[1e3, 'USD 1.000'], [1e5, 'USD 100.000'], [1e7, 'USD 10 M']].forEach(([v, s]) => tx(c, s, CX0 - 16, cyy(v), { size: 18, f: 'ui', align: 'right', al: .55 }));
  for (const [r, col, end, seed] of [[1.104, C.vio, 391540, 8861], [1.199, C.gold, 55023840, 8862]]) { const g = pr(T, t0, Math.max(.8, t1 - t0), easeIO), n = Math.max(1, Math.round(59 * g));
    const k = Math.pow(end / 1000, 1 / 59); ln(c, Array.from({ length: n + 1 }, (_, i) => [cxx(1965 + i), cyy(1000 * Math.pow(k, i))]), { w: col === C.gold ? 9 : 7, col, straight: true, seed }); } }
function pie(c, x, y, r, T, k, g) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); const a = -Math.PI / 2, a90 = a + TAU * .9 * g;
  c.fillStyle = C.vio; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a, a90); c.closePath(); c.fill();
  if (g >= 1) { c.fillStyle = C.goldL; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a90, a + TAU); c.closePath(); c.fill(); }
  c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); tx(c, '90 %', -20, 30, { size: 64, f: 'ui', col: C.paper, sh: null, al: g });
  if (g >= 1) tx(c, '10 %', r * .3, -r * .72, { size: 34, f: 'ui', col: C.ink, sh: null }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: murió a los 96 · USD 1.000 en 1965 → USD 55 millones (2024)
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'Murió Warren'), t_9 = As(s, 'noventa y seis'), t_1 = As(s, 'mil dólares,'), t_5 = As(s, 'cincuenta y cinco');
  hit(.05, 10, 'stamp'); hit(t_9 + .2, 12, 'impact'); hit(t_1 + .1, 8, 'ping'); hit(t_5 + .3, 18, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 960], [t_5, 960], [t_5 + .6, 930]]), key(T, [[0, 1.0], [t_5, 1.0], [t_5 + .6, 1.06]]) + .01 * Math.sin(L * 1.3));
    // periódicos que vuelan al entrar
    for (let k = 0; k < 4; k++) { const u = pr(T, .05 + k * .12, .7, easeIO); if (u >= 1) continue; newspaper(c, lerp(1300, 200 + k * 200, u), 300 + k * 180, 300, 200, (k % 2 ? .3 : -.3) * (1 - u), { seed: 8870 + k }); }
    headline(c, 540, 560, 760, 360, -.03, pb(T, .3), 'MURIÓ WARREN BUFFETT', 'EL «ORÁCULO DE OMAHA» · 96 AÑOS');
    candle(c, 900, 950, .9, T);
    if (T > t_1 - .2) { const g = pr(T, t_1, Math.max(.8, t_5 - t_1 + .3), easeIn), v = 1000 * Math.pow(55023.84, g);
      pill(c, 'USD ' + fmt(v >= 54900000 ? 55000000 : v), 470, 1010, { size: 66, f: 'ui', col: C.gold, sc: pb(T, t_1 - .2) });
      tag(c, '1965 → 2024', 470, 1110, { size: 30, bg: C.paper, sc: pb(T, t_1) }); }
    if (T > t_5 + .3) burst(c, 470, 1010, T, t_5 + .3, { R: 230 });
    person(c, 150, 1480, .6, { seed: 9, shirt: C.lav, ...idle(T), look: 1, mouth: 'o', brow: 1 });
    src(c, 'Berkshire Hathaway (1 dic. 2026) · carta anual 2024: +5.502.284 % (1965–2024)', 1230);
  }); }

// 2 · TikTok · Inicio: Omaha, 1930 · a los 11 años, sus primeras acciones
if (has('inicio')) { const s = 'inicio', t_o = As(s, 'Omaha,'), t_3 = As(s, 'mil novecientos treinta.'), t_1 = As(s, 'once años');
  hit(t_o + .1, 12, 'stamp'); hit(t_3 + .1, 8, 'ping'); hit(t_1 + .2, 14, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); const z = key(T, [[sec(s).t0, 1.0], [t_o, 1.0], [t_o + .9, 1.5], [t_1 - .2, 1.5], [t_1 + .4, 1.0]]);
    const P0 = projP(GEO.usa, 540, 640, 12, 38), [ox, oy] = P0.at(...OMAHA); camS(c, T, lerp(540, ox, (z - 1) / .5), lerp(900, oy + 200, (z - 1) / .5), z);
    tx(c, 'QUIÉN FUE', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    usa(c, 540, 640, 12, C.goldL, pb(T, sec(s).t0 + .1)); pinAt(c, ox, oy, pb(T, t_o), 'OMAHA · 1930');
    // niño genérico con alcancía: a los 11 años
    if (T > t_1 - .2) { person(c, 300, 1430, .55 * pb(T, t_1 - .2), { seed: 15, shirt: C.gold, ...idle(T), look: 1, mouth: 'grin', armR: [1.4, .9] });
      pill(c, '11 AÑOS: SUS PRIMERAS ACCIONES', 620, 1080, { size: 38, f: 'ui', col: C.gold, sc: pb(T, t_1 + .2) }); }
    src(c, 'Mapa: Natural Earth · Biography.com, Wikipedia', 1230);
  }); }

// 3 · TikTok · Su maestro: Benjamin Graham · comprar buenas empresas por menos de lo que valen
if (has('maestro')) { const s = 'maestro', t_g = As(s, 'Gréiam,'), t_v = As(s, 'inversión en valor:'), t_m = As(s, 'por menos');
  hit(t_g + .1, 10, 'impact'); hit(t_v + .1, 12, 'stamp'); hit(t_m + .2, 14, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_m, 1.0], [t_m + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'SU MAESTRO', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    tag(c, 'BENJAMIN GRAHAM', 540, 300, { size: 34, bg: C.paper, sc: pb(T, t_g) });
    // tablero de clase
    const kb = pb(T, sec(s).t0 + .1); if (kb > 0) { c.save(); c.translate(540, 620); c.scale(kb, kb); shp(c, R4(-380, -190, 760, 380), '#2E4A3A', { sharp: true, w: 6, lc: '#8C5E31', seed: 8880 });
      tx(c, 'INVERSIÓN EN VALOR', 0, -120, { size: 48, f: 'hand', col: C.chalk, sh: null, clipP: pr(T, t_v - .2, .8, easeIO) });
      if (T > t_v + .4) { tx(c, 'VALE', -180, -20, { size: 34, f: 'hand', col: C.chalk, sh: null }); tx(c, '$100', -180, 40, { size: 70, f: 'hand', col: C.goldL, sh: null });
        tx(c, 'PRECIO', 180, -20, { size: 34, f: 'hand', col: C.chalk, sh: null, al: pr(T, t_m - .3) }); tx(c, '$60', 180, 40, { size: 70, f: 'hand', col: '#9FE0B4', sh: null, al: pr(T, t_m - .3) }); }
      c.restore(); }
    stamp(c, 'COMPRAR POR MENOS DE LO QUE VALE', 540, 900, T, t_m + .3, { size: 40, col: C.goldD, rot: -.03 });
    tag(c, 'EJEMPLO ILUSTRATIVO', 540, 990, { size: 24, bg: C.paper, sc: pb(T, t_m + .5) });
    person(c, 160, 1470, .6, { seed: 12, shirt: C.navy, ...idle(T), look: 1, mouth: 'smile', armR: [2.4, .4] });
    person(c, 920, 1470, .6, { seed: 3, shirt: C.lav, flip: true, ...idle(T, 1), look: -1, mouth: T > t_m ? 'grin' : 'flat' });
  }); }

// 4 · Berkshire: 1965, una fábrica textil que iba mal → un gigante (Short: también los 11 años)
if (has('berkshire')) { const s = 'berkshire', t_6 = As(s, 'mil novecientos sesenta'), t_b = As(s, 'Bérkshir'), t_g = TK ? As(s, 'más grandes') : As(s, 'un gigante.'), t_1 = TK ? null : As(s, 'once años');
  hit(t_6 + .1, 10, 'stamp'); hit(t_b + .1, 10, 'impact'); hit(t_g + .2, 16, 'impact'); if (t_1) hit(t_1 + .1, 10, 'ping');
  scene(s, TK ? 'drop' : 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 940], [t_g, 940], [t_g + .8, 880]]), key(T, [[0, 1.0], [t_g, 1.0], [t_g + .8, 1.06]]) + .012 * Math.sin(L));
    if (t_1 && T < t_6 - .2) { tx(c, '11 AÑOS', 540, 260, { size: 120, col: C.gold, sh: C.ink, sc: pb(T, t_1) }); tag(c, 'SUS PRIMERAS ACCIONES', 540, 380, { size: 34, bg: C.paper, sc: pb(T, t_1 + .3) });
      person(c, 540, 1300, .8, { seed: 15, shirt: C.gold, ...idle(T), mouth: 'grin', armR: [1.4, .9] }); }
    else {
      tx(c, '1965', 540, 190, { size: 110, col: C.ink, sc: pb(T, t_6 - .2) }); tag(c, 'BERKSHIRE HATHAWAY', 540, 300, { size: 36, bg: C.paper, sc: pb(T, t_b) });
      factory(c, 540, 1050, 1.1, T, pb(T, t_6), pr(T, t_g - .6, 1.2, easeIO));
      if (T < t_g) tag(c, 'UNA FÁBRICA TEXTIL QUE IBA MAL', 540, 1160, { size: 30, bg: '#FFD3CB', sc: pb(T, t_b + .4) });
      else stamp(c, TK ? 'UNA DE LAS MÁS GRANDES DEL MUNDO' : 'UN GIGANTE', 540, 1160, T, t_g + .2, { size: TK ? 40 : 64, col: C.goldD, rot: -.03 });
      person(c, 150, 1480, .55, { seed: 8, shirt: C.vio, ...idle(T), look: 1, mouth: T > t_g ? 'o' : 'flat' });
    }
  }); }

// 5 · TikTok · Los números: +5.502.284 % vs. S&P 500 +39.054 %
if (has('numeros')) { const s = 'numeros', t_c = As(s, 'cinco millones'), t_s = As(s, 'ese ene pe'), t_3 = As(s, 'treinta y nueve');
  hit(t_c + .3, 18, 'impact'); hit(t_s + .1, 8, 'ping'); hit(t_3 + .2, 12, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_c, 1.0], [t_c + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, '1965 → 2024', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) }); tag(c, 'USD 1.000 · ESCALA LOGARÍTMICA', 540, 300, { size: 26, bg: C.paper, sc: pb(T, sec(s).t0) });
    curves(c, T, sec(s).t0 + .2, t_c);
    pill(c, 'BERKSHIRE: +5.502.284 %', 560, 420, { size: 46, f: 'ui', col: C.gold, sc: pb(T, t_c + .3) });
    pill(c, 'S&P 500: +39.054 %', 640, 820, { size: 40, f: 'ui', col: C.lav, sc: pb(T, t_3 + .2) });
    src(c, 'Carta anual de Berkshire 2024 · valor de mercado por acción vs. S&P 500 con dividendos', 1230);
    person(c, 950, 1490, .55, { seed: 6, shirt: C.gold, flip: true, ...idle(T), look: -1, mouth: T > t_c ? 'o' : 'flat', brow: 1 });
  }); }

// 6 · TikTok · Humilde: vivió en Omaha · comprometió el 99 % de su fortuna
if (has('humilde')) { const s = 'humilde', t_o = As(s, 'en Omaha,'), t_9 = As(s, 'noventa y nueve');
  hit(t_o + .1, 10, 'ping'); hit(t_9 + .2, 16, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, 1.0 + .012 * Math.sin(L));
    tx(c, 'Y AUN ASÍ…', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    const P = usa(c, 540, 560, 9, C.goldL, pb(T, sec(s).t0 + .1)); if (P) { const [ox, oy] = P.at(...OMAHA); pinAt(c, ox, oy, pb(T, t_o), 'TODA LA VIDA EN OMAHA'); }
    const kh = pb(T, t_9); if (kh > 0) { c.save(); c.translate(540, 980); c.scale(kh, kh); shp(c, [[0, 70], [-110, -20], [-60, -90], [0, -50], [60, -90], [110, -20]], C.red, { w: 5, lc: C.ink, seed: 8890 });
      tx(c, '99 %', 0, -10, { size: 64, f: 'ui', col: C.paper, sh: null }); c.restore(); }
    tag(c, 'SE COMPROMETIÓ A DONAR EL 99 % DE SU FORTUNA', 540, 1120, { size: 28, bg: C.paper, sc: pb(T, t_9 + .4) });
    src(c, 'Giving Pledge (2010) · Biography.com, Wikipedia', 1230);
  }); }

// 7 · Su consejo: 90 % fondo indexado del S&P 500 de bajo costo + 10 % bonos de corto plazo (carta 2013)
if (has('consejo')) { const s = 'consejo', t_c = As(s, TK ? 'carta de' : 'consejo para'), t_i = As(s, 'fondo indexado'), t_b = TK ? As(s, 'bonos del gobierno') : As(s, 'herencia de');
  hit(t_c + .1, 10, 'stamp'); hit(t_i + .2, 14, 'impact'); hit(t_b + .2, 10, 'ping');
  scene(s, TK ? 'iris' : 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_i, 1.0], [t_i + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'SU CONSEJO', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) }); tag(c, 'CARTA A LOS ACCIONISTAS · 2013', 540, 300, { size: 28, bg: C.paper, sc: pb(T, t_c) });
    pie(c, 330, 660, 200, T, pb(T, t_i - .3), pr(T, t_i, TK ? Math.max(.8, t_b - t_i) : 1.0, easeIO));
    tag(c, 'S&P 500 INDEXADO · BAJO COSTO', 760, 560, { size: 26, bg: C.lav, sc: pb(T, t_i + .3), rot: .03 });
    tag(c, 'BONOS CORTO PLAZO', 760, 660, { size: 26, bg: C.goldL, sc: pb(T, TK ? t_b : t_i + 1.0), rot: -.03 });
    stamp(c, 'PARA LA HERENCIA DE SU ESPOSA', 540, 960, T, (TK ? t_c : t_b) + .4, { size: 40, col: C.vio, rot: -.03 });
    person(c, 900, 1490, .55, { seed: 3, shirt: C.gold, flip: true, ...idle(T), look: -1, mouth: 'smile' });
    src(c, 'Carta de Berkshire 2013: 90 % fondo indexado del S&P 500 de muy bajo costo, 10 % bonos del gobierno de corto plazo', 1230);
  }); }

// 8 · Cierre (noche): ¿tú habrías tenido la paciencia de esperar 60 años?
if (has('cierre')) { const s = 'cierre', t_p = As(s, TK ? 'paciencia, interés' : 'Paciencia,'), t_q = As(s, 'Tú habrías'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_p + .1, 10, 'ping'); hit(t_q + .1, 16, 'stamp'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 420 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    ['PACIENCIA', 'INTERÉS COMPUESTO', 'NO VENDER POR MIEDO'].forEach((w, k) => tag(c, w, 540, 260 + k * 80, { size: 34, bg: [C.goldL, C.lav, '#CFE8D5'][k], sc: pb(T, t_p + k * .4), rot: (k - 1) * .02 }));
    tx(c, '¿TÚ HABRÍAS TENIDO', 540, 560, { size: 64, col: C.gold, sh: null, sc: pb(T, t_q), max: 1000 });
    tx(c, 'LA PACIENCIA DE ESPERAR', 540, 650, { size: 58, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q + .3, .6, easeIO), max: 1000 });
    tx(c, '60 AÑOS?', 540, 760, { size: 110, col: C.gold, sh: null, sc: pb(T, t_q + .9) });
    candle(c, 540, 1080, .7, T);
    const ke = pr(T, t_end + .15, .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1380, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); tx(c, 'TITÁN HOLDING', 540, 1450, { size: 50, col: C.gold, sh: null, al: ke }); }
  }, true); }

// ================= portada =================
function cover(c) { const t = As('gancho', 'cincuenta y cinco'); drawScene(c, SC[0], Math.min(t + 1.6, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('warren-buffett', cover);
