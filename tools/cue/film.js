// TITÁN · Línea B · «La cuesta de enero empieza el 16 de diciembre» · Short (sh) y TikTok (tk) · kit híbrido
// Novenas: 16 al 24 de diciembre (9 noches). Cifras de gasto: EJEMPLO HIPOTÉTICO (9 × 30.000 = 270.000; + 300.000 + 250.000 + 300.000 = 1.120.000).
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); shp(c, blob(0, 0, r, r, 1700, { n: 22, amp: .03 }), C.gold, { w: 4, lc: C.ink, seed: 1700 }); tx(c, '$', 0, 3, { size: r * 1.1, col: C.ink, sh: null }); c.restore(); }
// hoja de calendario de taco
function calPage(c, x, y, k, mon, day, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, R4(-150, -170, 300, 340), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 5001 + (o.seed ?? 0) });
  shp(c, R4(-150, -170, 300, 80), o.band || C.red, { sharp: true, w: 5, lc: C.ink, seed: 5002 + (o.seed ?? 0) });
  tx(c, mon, 0, -128, { size: 40, f: 'ui', col: C.paper }); tx(c, day, 0, 50, { size: 150, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function hill(c, p) { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([40 + u * 1000, 1180 - u * 420 + Math.sin(u * 9) * 10]); } ln(c, pts, { w: 9, p, seed: 5010 });
  if (p >= 1) shp(c, pts.concat([[1040, 1220], [40, 1220]]), 'rgba(200,164,93,.25)', { line: false }); }
function candle(c, x, y, lit, T, i) { shp(c, R4(x - 14, y - 90, 28, 90), [C.lav, C.gold, C.paper][i % 3], { sharp: true, w: 3, lc: C.ink, seed: 5020 + i });
  if (lit > 0) { c.save(); c.translate(x, y - 104); c.scale(lit, lit * (1 + .12 * Math.sin(T * 14 + i))); shp(c, blob(0, 0, 11, 20, 5040 + i, { n: 14, amp: .08 }), '#F2B33D', { w: 2, lc: C.red, seed: 5040 + i }); c.restore(); } }
function icon(c, kind, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'bunuelo') { for (let k = 0; k < 3; k++) shp(c, blob(-40 + k * 40, k === 1 ? -26 : 6, 34, 34, 5101 + k, { n: 20, amp: .06 }), '#D79A3E', { w: 4, lc: C.ink, seed: 5101 + k }); }
  else if (kind === 'natilla') { shp(c, R4(-70, -30, 140, 70), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 5111 }); for (let k = 0; k < 4; k++) shp(c, R4(-60 + (k % 2) * 62, -22 + Math.floor(k / 2) * 30, 56, 26), '#B98A4E', { sharp: true, w: 2, lc: C.ink, seed: 5112 + k }); }
  else if (kind === 'regalo' || kind === 'aguinaldo') { const col = kind === 'regalo' ? C.red : C.lav; shp(c, R4(-55, -40, 110, 90), col, { sharp: true, w: 4, lc: C.ink, seed: 5121 }); shp(c, R4(-62, -60, 124, 26), col, { sharp: true, w: 4, lc: C.ink, seed: 5122 }); ln(c, [[0, -60], [0, 50]], { w: 8, col: C.gold, straight: true, seed: 5123 }); shp(c, blob(-16, -72, 16, 12, 5124), C.gold, { w: 3, lc: C.ink, seed: 5124 }); shp(c, blob(16, -72, 16, 12, 5125), C.gold, { w: 3, lc: C.ink, seed: 5125 }); }
  else if (kind === 'vaca') { shp(c, [[-70, 30], [70, 30], [44, -40], [-44, -40]], C.navy, { w: 4, lc: C.ink, seed: 5131 }); tx(c, 'VACA', 0, -2, { size: 28, f: 'ui', col: C.gold }); for (let k = 0; k < 3; k++) coin(c, -36 + k * 36, -58 - (k % 2) * 14, 18, k); }
  else if (kind === 'cambio') { shp(c, R4(-80, -30, 60, 60), C.red, { sharp: true, w: 4, lc: C.ink, seed: 5141 }); shp(c, R4(20, -30, 60, 60), C.green, { sharp: true, w: 4, lc: C.ink, seed: 5142 }); ln(c, [[-30, -50], [0, -70], [30, -50]], { w: 5, seed: 5143 }); ln(c, [[30, 50], [0, 70], [-30, 50]], { w: 5, seed: 5144 }); }
  else if (kind === 'ropa') { shp(c, [[-30, -60], [-80, -30], [-60, 0], [-40, -12], [-40, 60], [40, 60], [40, -12], [60, 0], [80, -30], [30, -60], [0, -44]], C.vio, { w: 4, lc: C.ink, seed: 5151 }); }
  else { shp(c, R4(-56, -40, 112, 100), C.gold, { sharp: true, w: 4, lc: C.ink, seed: 5161 }); ln(c, [[-24, -40], [-24, -70], [24, -70], [24, -40]], { w: 5, seed: 5162 }); tx(c, '$', 0, 12, { size: 56, col: C.ink, sh: null }); }
  c.restore(); }
function jar(c, x, y, s, fill, label, col) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-90, -230, 180, 230), 'rgba(220,239,245,.55)', { sharp: true, w: 5, lc: C.ink, seed: 1950 });
  if (fill > 0) shp(c, R4(-84, -6 - 216 * fill, 168, 216 * fill), col || C.gold, { sharp: true, line: false }); ln(c, [[-100, -230], [100, -230]], { w: 8, straight: true, seed: 1955 }); c.restore(); if (label) tag(c, label, x, y + 40 * s, { size: 26, bg: C.goldL }); }
const MES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
// tira de 12 cuotas (ene → dic del año siguiente)
function cuotas(c, x, y, w, T, t0, tJun) { const cw = w / 12; for (let i = 0; i < 12; i++) { const k = pb(T, t0 + i * .07); if (k <= 0) continue; const xx = x - w / 2 + i * cw + cw / 2, hl = i === 5 && T > tJun;
    c.save(); c.translate(xx, y); c.scale(k * (hl ? 1.25 + settle(T, tJun, { amp: .1, freq: 4, decay: 5 }) : 1), k * (hl ? 1.25 : 1)); shp(c, R4(-cw / 2 + 4, -50, cw - 8, 100), hl ? '#FFD3CB' : C.paper, { sharp: true, w: 3, lc: hl ? C.red : C.ink, seed: 5200 + i });
    tx(c, MES[i], 0, -18, { size: 20, f: 'ui', col: C.ink }); tx(c, (i + 1) + '/12', 0, 22, { size: 20, f: 'ui', col: hl ? C.red : C.goldD }); c.restore(); } }

// ================= escenas =================
// 1 · Gancho: la cuesta de enero empieza el 16 de diciembre
if (has('gancho')) { const s = 'gancho', t_n = As(s, 'no empieza en enero.'), t_16 = As(s, 'dieciséis de diciembre,'), t_p = As(s, 'primera novena.');
  hit(.05, 10, 'stamp'); hit(t_n + .1, 12, 'impact'); hit(t_16 + .1, 18, 'stamp'); hit(t_p + .1, 10, 'ping');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_16, 1.0], [t_16 + .5, 1.05]]) + .012 * Math.sin(L * 1.2));
    tx(c, 'LA CUESTA DE ENERO', 540, 165, { size: 84, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'EMPIEZA ANTES', 540, 255, { size: 64, col: C.red, sh: null, clipP: pr(T, .1, .6, easeIO), max: 1000 });
    hill(c, pr(T, 0, .8, easeIO));
    // persona empujando una bola de gastos cuesta arriba
    const u = .15 + .25 * pr(T, 0, Math.max(1, t_p), x => x), hx = 40 + u * 1000, hy = 1180 - u * 420;
    shp(c, blob(hx + 110, hy - 90, 80, 80, 5301, { n: 26, amp: .04 }), C.red, { w: 5, lc: C.ink, seed: 5301 }); tx(c, '$$$', hx + 110, hy - 88, { size: 46, col: C.paper, sh: null });
    person(c, hx, hy + 10, .42, { seed: 5, shirt: YOU, ...idle(T), look: 1, lean: .25, mouth: 'flat', brow: 1, sweat: T, walk: T * 6 });
    // la hoja de ENERO sale volando y aparece 16 DIC
    const fl = pr(T, t_n + .2, .8, easeIn); if (fl < 1) calPage(c, 760 + fl * 500, 520 - fl * 300, 1, 'ENERO', '1', { rot: fl * 1.2, band: C.navy });
    if (T > t_n + .5) { calPage(c, 760, 520, pb(T, t_16 - .1), 'DICIEMBRE', '16', { seed: 1 }); if (T > t_16) ring(c, 760, 570, 120, 100, pr(T, t_16 + .1, .5), { col: C.red, w: 8 }); }
    if (T > t_p) { for (let i = 0; i < 3; i++) candle(c, 200 + i * 60, 560, pb(T, t_p + i * .12), T, i); tag(c, '1.ª NOVENA', 260, 610, { size: 30, bg: C.goldL, sc: pb(T, t_p + .2) }); }
  }); }

// 2 · TikTok · Nueve noches seguidas
if (has('novenas')) { const s = 'novenas', t_9 = As(s, 'nueve noches'), K = [['buñuelos,', 'bunuelo', 'BUÑUELOS'], ['natilla,', 'natilla', 'NATILLA'], ['aguinaldo', 'aguinaldo', 'AGUINALDO'], ['vaca', 'vaca', 'LA VACA']], tk = K.map(([w]) => As(s, w));
  hit(t_9 + .1, 14, 'stamp'); tk.forEach((t, i) => hit(t + .05, 10, 'impact'));
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '9 NOCHES SEGUIDAS', 540, 190, { size: 84, col: C.ink, sc: pb(T, t_9 - .2), max: 1000 });
    for (let i = 0; i < 9; i++) candle(c, 140 + i * 100, 430, pb(T, t_9 + i * .12), T, i);
    tag(c, '16 → 24 DE DICIEMBRE', 540, 490, { size: 30, bg: C.goldL, sc: pb(T, t_9 + 1.1) });
    K.forEach(([, ic, lab], i) => { const k = pb(T, tk[i] - .1); if (k <= 0) return; const x = 290 + (i % 2) * 500, y = 700 + Math.floor(i / 2) * 290; c.save(); c.translate(x, y); c.scale(k, k);
      shp(c, blob(0, 0, 130, 110, 5400 + i, { n: 26, amp: .05 }), C.paper, { w: 4, lc: C.ink, seed: 5400 + i }); icon(c, ic, 0, 0, 1); c.restore(); tag(c, lab, x, y + 130, { size: 26, bg: C.paper, sc: k, seed: 5410 + i });
      const u = pr(T, tk[i] + .2, 1.0, x => x); if (u > 0 && u < 1) { c.save(); c.globalAlpha = 1 - u; tx(c, '−$', x + 110, y - 70 - u * 80, { size: 44, col: C.red, sh: null }); c.restore(); } });
    person(c, 540, 1345, .4, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > tk[3] ? 'o' : 'smile' });
  }); }

// 3 · Lo que viene después: intercambio, regalos, estrenos, «ya que es diciembre»
if (has('lista')) { const s = 'lista', K0 = TK ? [] : [['buñuelos', 'bunuelo', 'NOVENAS']], K = K0.concat([['intercambio,', 'cambio', 'INTERCAMBIO'], ['regalos,', 'regalo', 'REGALOS'], ['estrenar', 'ropa', 'ESTRENOS'], ['ya que es diciembre.', 'bolsa', '«YA QUE ES DICIEMBRE»']]);
  const tk = K.map(([w]) => As(s, w)), t_24 = TK ? As(s, 'veinticuatro') : null; tk.forEach((t, i) => hit(t + .05, i === K.length - 1 ? 18 : 10, i === K.length - 1 ? 'stamp' : 'impact')); if (t_24) hit(t_24 + .1, 8, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, TK ? 'Y DESPUÉS…' : 'Y SE SUMA…', 540, 190, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    const n = K.length - 1; K.slice(0, n).forEach(([, ic, lab], i) => { const k = pb(T, tk[i] - .1); if (k <= 0) return; const x = n === 3 ? 200 + i * 340 : 160 + i * 253, y = 470; c.save(); c.translate(x, y); c.scale(k * (n === 3 ? 1 : .85), k * (n === 3 ? 1 : .85));
      shp(c, blob(0, 0, 130, 120, 5500 + i, { n: 26, amp: .05 }), C.paper, { w: 4, lc: C.ink, seed: 5500 + i }); icon(c, ic, 0, -6, 1); c.restore(); tag(c, lab, x, y + 140, { size: 24, bg: C.paper, sc: k, seed: 5510 + i }); });
    if (t_24 && T > t_24) { tag(c, '24 DIC', 380, 700, { size: 32, bg: '#FFD3CB', sc: pb(T, t_24), rot: -.05 }); tag(c, '31 DIC', 700, 700, { size: 32, bg: '#FFD3CB', sc: pb(T, t_24 + .4), rot: .05 }); }
    const tl = tk[n]; if (T > tl) { stamp(c, '«YA QUE ES DICIEMBRE»', 540, 870, T, tl + .1, { size: 54, col: C.red, rot: -.04 }); for (let k = 0; k < 7; k++) { const u = pr(T, tl + k * .07, 1.1, x => x); if (u > 0 && u < 1) coin(c, 540 + Math.cos(k * 2.3) * 420 * u, 870 + Math.sin(k * 2.3) * 260 * u + 280 * u * u, 26, u * 8); } }
    // persona cargando bolsas que crecen
    const nb = tk.filter(t => T > t).length; person(c, 540, 1345, .48, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: nb >= K.length ? 'o' : 'smile', brow: nb >= 3 ? 1 : 0, sweat: nb >= K.length ? T : 0,
      prop: (cc, hL, hR) => { for (let k = 0; k < Math.min(nb, 4); k++) { icon(cc, k % 2 ? 'regalo' : 'bolsa', (k % 2 ? hR[0] + 30 : hL[0] - 30), (k % 2 ? hR[1] : hL[1]) + 30 - Math.floor(k / 2) * 70, .55); } } });
  }); }

// 4 · La cuenta de ejemplo: más de 1.100.000 pesos en un mes
if (has('cuenta')) { const s = 'cuenta', t_e = TK ? As(s, 'cuenta de ejemplo:') : As(s, 'Ejemplo:'), t_30 = As(s, 'treinta mil pesos');
  const t_27 = TK ? As(s, 'doscientos setenta mil.') : null, t_r = TK ? As(s, 'trescientos mil en regalos,') : As(s, 'regalos,'), t_es = TK ? As(s, 'doscientos cincuenta mil') : As(s, 'estrenos'), t_sa = TK ? As(s, 'trescientos mil en salidas.') : As(s, 'salidas,'), t_m = As(s, 'un millón cien mil');
  hit(t_e + .1, 8, 'ping'); hit(t_30 + .1, 10, 'impact'); if (t_27) hit(t_27 + .1, 10, 'impact'); hit(t_r + .1, 10, 'impact'); hit(t_es + .1, 10, 'impact'); hit(t_sa + .1, 10, 'impact'); hit(t_m + .1, 20, 'stamp');
  const rows = [['NOVENAS · 9 × $30.000', '$270.000', TK ? t_27 : t_30 + .4], ['REGALOS', '$300.000', t_r], ['ESTRENOS', '$250.000', t_es], ['SALIDAS', '$300.000', t_sa]];
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_m, 1.0], [t_m + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'HAGAMOS LA CUENTA', 540, 190, { size: 84, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'EJEMPLO HIPOTÉTICO', 540, 290, { size: 30, bg: '#FFD3CB', sc: pb(T, t_e) });
    // recibo largo que se imprime
    const kr = pb(T, t_30 - .2); if (kr > 0) { const nOn = rows.filter(r => T > r[2] - .1).length, h = 120 + 100 * nOn + (T > t_m ? 120 : 0); c.save(); c.translate(540, 360); c.scale(kr, kr);
      shp(c, R4(-380, 0, 760, h), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 5601 }); tx(c, 'DICIEMBRE', 0, 55, { size: 34, f: 'ui', col: C.goldD });
      rows.forEach(([a, b, t], i) => { if (T < t - .1) return; const k = pb(T, t - .1), y = 140 + i * 100; c.save(); c.globalAlpha = Math.min(1, k); tx(c, a, -350, y, { size: 32, f: 'ui', col: C.ink, al: 1, align: 'left' }); tx(c, b, 340, y, { size: 42, f: 'ui', col: C.red, align: 'right' }); c.restore(); ln(c, [[-350, y + 45], [350, y + 45]], { w: 2, col: '#C9C2B0', straight: true, seed: 5610 + i }); });
      if (T > t_m) { ln(c, [[-350, 140 + nOn * 100 - 20], [350, 140 + nOn * 100 - 20]], { w: 5, straight: true, seed: 5620 }); tx(c, 'TOTAL  $1.120.000', 0, 140 + nOn * 100 + 40, { size: 52, f: 'ui', col: C.ink, sc: pb(T, t_m) }); } c.restore(); }
    if (T > t_m) { stamp(c, '+ DE $1.100.000 EN UN MES', 540, 1150, T, t_m + .15, { size: 50, col: C.red, rot: -.03 }); burst(c, 540, 1150, T, t_m + .15, { R: 280, col: C.red }); }
    person(c, 960, 1345, .4, { seed: 7, shirt: C.vio, ...idle(T), look: -1, mouth: T > t_m ? 'o' : 'smile', brow: T > t_m ? 1 : 0 });
    src(c, 'Cifras de ejemplo, no son un promedio medido · 270.000 + 300.000 + 250.000 + 300.000 = 1.120.000', 1400);
  }); }

// 5 · TikTok · A la tarjeta a 12 cuotas: en junio sigues pagando la natilla
if (has('tarjeta')) { const s = 'tarjeta', t_t = As(s, 'tarjeta'), t_12 = As(s, 'doce cuotas,'), t_j = As(s, 'junio'), t_n = As(s, 'natilla de diciembre.');
  hit(t_t + .1, 10, 'impact'); hit(t_12 + .1, 12, 'impact'); hit(t_j + .1, 16, 'stamp'); hit(t_n + .1, 12, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'Y SI VA A LA TARJETA…', 540, 190, { size: 72, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const kc = pb(T, t_t - .1); if (kc > 0) { c.save(); c.translate(540, 400); c.rotate(-.05 + .03 * Math.sin(T * 2)); c.scale(kc, kc); shp(c, R4(-220, -130, 440, 260), C.navy, { sharp: true, w: 5, lc: C.ink, seed: 5701 }); shp(c, R4(-170, -60, 80, 60), C.gold, { sharp: true, w: 3, lc: C.ink, seed: 5702 }); tx(c, '**** **** ****', 0, 60, { size: 34, f: 'ui', col: C.chalk }); c.restore(); }
    cuotas(c, 540, 700, 1000, T, t_12, t_j); if (T > t_12) tag(c, '12 CUOTAS', 540, 590, { size: 32, bg: C.goldL, sc: pb(T, t_12 + .2) });
    if (T > t_j) { arrow(c, [540, 1000], [300, 770], pr(T, t_j, .5), { col: C.red, bend: 40, w: 7 }); icon(c, 'natilla', 580, 1010, 1.3 * pb(T, t_n - .1)); tag(c, 'LA NATILLA DE DICIEMBRE', 580, 1110, { size: 30, bg: '#FFD3CB', sc: pb(T, t_n) }); }
    person(c, 900, 1345, .42, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_j ? 'o' : 'flat', brow: T > t_j ? 1 : 0, sweat: T > t_n ? T : 0 });
    src(c, 'Ejemplo: compras de diciembre diferidas a 12 cuotas; la cuota 6 cae en junio, más los intereses de la tarjeta', 1400);
  }); }

// 6 · TikTok · Ponle un número a diciembre: topes y lo que no cabe no se compra
if (has('leccion')) { const s = 'leccion', t_c = As(s, 'no celebrar.'), t_n = As(s, 'ponerle un número'), t_r = As(s, 'tope para regalos,'), t_s = As(s, 'otro para salidas,'), t_nc = As(s, 'no cabe,');
  hit(t_c + .1, 8, 'ping'); hit(t_n + .1, 14, 'stamp'); hit(t_r + .1, 10, 'impact'); hit(t_s + .1, 10, 'impact'); hit(t_nc + .1, 14, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'CELEBRAR SÍ', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    if (T > t_n) stamp(c, 'PONLE UN NÚMERO', 540, 320, T, t_n + .1, { size: 64, col: C.goldD, rot: -.03 });
    const fr = .2 + .5 * pr(T, t_r, 1.5), fs = .2 + .5 * pr(T, t_s, 1.5);
    jar(c, 320, 980, 1.25, fr, 'REGALOS', C.red); jar(c, 760, 980, 1.25, fs, 'SALIDAS', C.lav);
    [[320, t_r], [760, t_s]].forEach(([x, t], i) => { if (T > t) { ln(c, [[x - 125, 980 - 288 * .72], [x + 125, 980 - 288 * .72]], { w: 6, col: C.red, p: pr(T, t, .4), straight: true, seed: 5801 + i }); tag(c, 'TOPE', x + 150, 980 - 288 * .72, { size: 26, bg: '#FFD3CB', sc: pb(T, t + .1) }); } });
    // una bolsa que intenta entrar y rebota
    if (T > t_nc - .4) { const u = pr(T, t_nc - .4, 1.2, x => x), bx = lerp(1100, 560, Math.min(1, u * 2)) + (u > .5 ? (u - .5) * 900 : 0), by = 560 - Math.sin(Math.min(1, u * 2) * Math.PI) * 120 - (u > .5 ? Math.sin((u - .5) * 2 * Math.PI) * 160 : 0);
      icon(c, 'bolsa', bx, by, 1); if (u > .5) tag(c, 'NO CABE, NO SE COMPRA', 540, 620, { size: 32, bg: C.goldL, sc: pb(T, t_nc + .2) }); }
    person(c, 540, 1345, .42, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_nc ? 'grin' : 'smile', nod: T > t_nc ? T : 0 });
  }); }

// 7 · Cierre (noche): ¿cuánto llevas gastado este diciembre?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Cuánto llevas'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  const t_t = TK ? null : As(s, 'tarjeta'), t_j = TK ? null : As(s, 'junio'), t_n = TK ? null : As(s, 'Ponle un número');
  hit(t_q + .1, 14, 'stamp'); if (!TK) { hit(t_t + .1, 10, 'impact'); hit(t_j + .1, 14, 'impact'); hit(t_n + .1, 12, 'impact'); } sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    // guirnalda de luces
    const gl = []; for (let i = 0; i <= 20; i++) { const u = i / 20; gl.push([20 + u * 1040, 90 + Math.sin(u * Math.PI) * 70]); } ln(c, gl, { w: 3, col: C.chalk, seed: 5901 });
    for (let k = 0; k < 14; k++) { const u = (k + .5) / 14, a = .4 + .6 * Math.abs(Math.sin(T * 2.4 + k)); c.save(); c.globalAlpha = a; c.fillStyle = [C.gold, C.red, C.lav, C.green][k % 4]; c.beginPath(); c.arc(20 + u * 1040, 104 + Math.sin(u * Math.PI) * 70, 12, 0, TAU); c.fill(); c.restore(); }
    if (!TK) { cuotas(c, 540, 300, 1000, T, t_t, t_j); if (T > t_n) tag(c, 'PONLE UN NÚMERO A DICIEMBRE', 540, 410, { size: 32, bg: C.goldL, sc: pb(T, t_n) }); }
    else tx(c, 'TU TURNO', 540, 260, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO) });
    [[260, YOU, 1], [540, C.lav, 0], [820, C.vio, -1]].forEach(([x, sh, lk], i) => person(c, x, 1170, .42, { seed: 70 + i, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile' }));
    const kq = pb(T, t_q - .3); if (kq > 0) card(c, 540, 680 + 8 * Math.sin(T * 1.7), 900, 290, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 5950, draw: (cc) => { tx(cc, 'CUÉNTAME EN LOS COMENTARIOS', 0, -110, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Cuánto llevas gastado', 0, -10, { size: 60, f: 'hand', col: C.ink, sh: null }); tx(cc, 'este diciembre?', 0, 68, { size: 60, f: 'hand', col: C.goldD, sh: null }); } });
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'cuenta'), t = As('cuenta', 'un millón cien mil'); drawScene(c, SC[k], Math.min(t + 1.0, SC[k].t1 - .05)); resetT(c); INKC = C.ink;
  shp(c, R4(40, 40, 1000, 150), C.navy, { sharp: true, w: 5, lc: C.ink, seed: 9901 }); tx(c, 'LA CUESTA DE ENERO', 540, 95, { size: 56, col: C.gold, sh: null }); tx(c, 'EMPIEZA EL 16 DE DICIEMBRE', 540, 155, { size: 36, f: 'ui', col: C.chalk }); }
startFilm('cuesta-enero', cover);
