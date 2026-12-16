// TITÁN · Noticia «Bitcoin se desplomó hasta 41.800» · Short (sh) y TikTok (tk) · kit híbrido
// BTC (inyectada por build.sh, Yahoo Finance BTC-USD): h = cierres horarios desde el 2 dic 2026 (con el mínimo 41.825 como mecha), lowI = índice del mínimo;
// d = cierres diarios desde el 1 ene 2025; ath 126.198 (6 oct 2025); prev = cierre 2 dic 58.868. Causas: AP/Yahoo y Crypto Briefing, 4 dic 2026.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const fmt = v => Math.round(v).toLocaleString('es-CO');
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function bubble(c, s, x, y, k, o = {}) { if (k <= 0) return; const w = tw(c, s, { size: o.size || 44, f: 'hand' }) + 70, h = (o.size || 44) * 1.9;
  c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, [[(o.tail ?? 0) - 18, h / 2 - 6], [(o.tail ?? 0) + 18, h / 2 - 6], [(o.tail ?? 0) * 1.4, h / 2 + 46]], o.bg || C.paper, { w: 4, lc: C.ink, seed: 9101 });
  shp(c, blob(0, 0, w / 2, h / 2, o.seed ?? 9102, { n: 30, amp: .03 }), o.bg || C.paper, { w: 4, lc: C.ink, seed: o.seed ?? 9102 });
  tx(c, s, 0, 3, { size: o.size || 44, f: 'hand', col: o.col || C.ink, sh: null }); c.restore(); }
// moneda de Bitcoin genérica (círculo dorado con «₿»)
function btcCoin(c, x, y, r, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); shp(c, blob(0, 0, r, r, 9110, { n: 30, amp: .02 }), C.gold, { w: 5, lc: C.ink, seed: 9110 });
  ring(c, 0, 0, r * .78, r * .78, 1, { col: C.goldD, w: 4, seed: 9111 }); tx(c, '₿', 0, 4, { size: r * 1.05, f: 'ui', col: C.ink }); c.restore(); }
// gráfica horaria (2–4 dic)
const HX0 = 150, HX1 = 870, HZ = 1180, HT = 560, HMIN = 40000, HMAX = 61000, NH = BTC.h.length;
const hx = i => HX0 + (HX1 - HX0) * i / (NH - 1), hy = v => HZ - (HZ - HT) * (v - HMIN) / (HMAX - HMIN);
function hourChart(c, T, t0, t1, o = {}) { const p = pr(T, t0, Math.max(.5, t1 - t0), easeIO), k = Math.round(p * (NH - 1));
  ln(c, [[HX0 - 20, HZ + 20], [HX1 + 20, HZ + 20]], { w: 5, straight: true, seed: 9200 });
  [[60000, '60.000'], [50000, '50.000'], [42000, '42.000']].forEach(([v, s]) => { c.save(); c.setLineDash([8, 8]); c.strokeStyle = C.ink; c.globalAlpha = .25; c.lineWidth = 2; c.beginPath(); c.moveTo(HX0, hy(v)); c.lineTo(HX1, hy(v)); c.stroke(); c.restore();
    tx(c, s, HX0 - 75, hy(v) - 18, { size: 20, f: 'ui', al: .6 }); });
  [['2 DIC', 0], ['3 DIC', 24], ['4 DIC', 48]].forEach(([s, i]) => tx(c, s, hx(i) + 60, HZ + 56, { size: 24, f: 'ui', al: .75 }));
  if (k > 0) ln(c, BTC.h.slice(0, k + 1).map((v, i) => [hx(i), hy(v)]), { w: 7, col: C.red, straight: true, seed: 9210 });
  if (k > 0) { const v = BTC.h[k]; c.fillStyle = C.red; c.beginPath(); c.arc(hx(k), hy(v), 12, 0, TAU); c.fill(); if (!o.noPrice) pill(c, fmt(v) + ' US$', Math.min(hx(k) + 40, 820), hy(v) - 70, { size: 34, f: 'ui', col: '#FFB4A6' }); }
  return k; }
// gráfica diaria 2025–2026
const DX0 = 120, DX1 = 960, DZ = 1180, DT = 560, ND = BTC.d.length, DMAX = 130000, DMIN = 30000;
const dxx = i => DX0 + (DX1 - DX0) * i / (ND - 1), dyy = v => DZ - (DZ - DT) * (v - DMIN) / (DMAX - DMIN);
const DATH = BTC.d.reduce((b, v, i) => v > BTC.d[b] ? i : b, 0);
function lock(c, x, y, s, open = 0, col = C.gold) { c.save(); c.translate(x, y); c.scale(s, s);
  ln(c, [[-55, -40], [-55, -100 - open * 20], [0, -150 - open * 20], [55, -100 - open * 20], [55, -40 - open * 60]], { w: 16, col: C.ink, seed: 9300 });
  shp(c, R4(-90, -50, 180, 150), col, { sharp: true, w: 5, lc: C.ink, seed: 9301 }); c.fillStyle = C.ink; c.beginPath(); c.arc(0, 15, 16, 0, TAU); c.fill(); shp(c, R4(-7, 15, 14, 45), C.ink, { sharp: true, line: false }); c.restore(); }
function atom(c, x, y, s, T) { c.save(); c.translate(x, y); c.scale(s, s); for (let k = 0; k < 3; k++) { c.save(); c.rotate(k * Math.PI / 3 + T * .4); c.strokeStyle = C.vio; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 110, 38, 0, 0, TAU); c.stroke();
  const a = T * 3 + k * 2; c.fillStyle = C.lav; c.beginPath(); c.arc(Math.cos(a) * 110, Math.sin(a) * 38, 12, 0, TAU); c.fill(); c.restore(); } c.fillStyle = C.vio; c.beginPath(); c.arc(0, 0, 22, 0, TAU); c.fill(); c.restore(); }
function chip(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); for (let k = -2; k <= 2; k++) { ln(c, [[k * 30, -95], [k * 30, -70]], { w: 6, straight: true, seed: 9310 + k }); ln(c, [[k * 30, 70], [k * 30, 95]], { w: 6, straight: true, seed: 9320 + k }); ln(c, [[-95, k * 30], [-70, k * 30]], { w: 6, straight: true, seed: 9330 + k }); ln(c, [[70, k * 30], [95, k * 30]], { w: 6, straight: true, seed: 9340 + k }); }
  shp(c, R4(-70, -70, 140, 140), C.navy, { sharp: true, w: 5, lc: C.ink, seed: 9350 }); tx(c, 'IA', 0, 4, { size: 56, f: 'ui', col: C.gold }); c.restore(); }
function domino(c, x, y, ang, seed, label) { c.save(); c.translate(x, y); c.rotate(ang); shp(c, R4(-30, -170, 60, 170), C.paper, { sharp: true, w: 5, lc: C.ink, seed });
  ln(c, [[-30, -85], [30, -85]], { w: 3, straight: true, seed: seed + 1 }); c.fillStyle = C.ink; [[-12, -130], [12, -110], [0, -50]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 6, 0, TAU); c.fill(); }); c.restore(); }
function lessonCard(c, n, s, x, y, k, T) { card(c, x, y, 800, 130, { sc: k, rot: n % 2 ? .012 : -.012, seed: 9400 + n, draw: (cc) => {
  shp(cc, blob(-330, 0, 42, 42, 9410 + n, { n: 20, amp: .05 }), C.navy, { w: 4, lc: C.ink, seed: 9410 + n }); tx(cc, String(n), -330, 3, { size: 50, col: C.gold, sh: null });
  tx(cc, s, 40, 3, { size: 36, f: 'ui', col: C.ink, max: 600 }); } }); }

// ================= escenas =================
// 1 · Gancho: casi −30 % en dos días, de casi 59.000 a 41.800
if (has('gancho')) { const s = 'gancho', t_d = As(s, 'se desplomó'), t_t = As(s, 'treinta por ciento'), t_c = As(s, 'cuarenta y un mil ochocientos dólares.'), t_q = As(s, 'por qué.');
  hit(.05, 10, 'stamp'); hit(t_d + .1, 14, 'impact'); hit(t_t + .2, 16, 'impact'); hit(t_c + .4, 18, 'stamp'); hit(t_q + .1, 10, 'ping');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L * 1.3));
    tx(c, 'BITCOIN SE DESPLOMÓ', 540, 170, { size: 80, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    btcCoin(c, 150 + 6 * Math.sin(T * 3), 330 + pr(T, t_d, 1.2, easeIn) * 90, 70, -pr(T, t_d, 1.2) * 1.2);
    const k = hourChart(c, T, .2, t_c + .3, { noPrice: true });
    const v = Math.min(...BTC.h.slice(0, k + 1)); pill(c, fmt(v) + ' US$', 760, 330, { size: 50, f: 'ui', col: k >= BTC.lowI ? '#FFB4A6' : C.gold, top: k >= BTC.lowI ? 'MÍNIMO · 4 DIC.' : 'PRECIO', topc: C.ink });
    stamp(c, '−29 % EN 2 DÍAS', 600, 470, T, t_t + .2, { size: 60, col: C.red, rot: -.04 });
    if (k >= BTC.lowI) burst(c, hx(BTC.lowI), hy(BTC.low), T, t_c + .3, { R: 160, col: C.red });
    person(c, 975, 1330, .5, { seed: 5, shirt: YOU, flip: true, ...idle(T), look: -1, mouth: T > t_t ? 'o' : 'flat', brow: T > t_t ? 1 : 0, sweat: T > t_c ? T : 0 });
    if (T > t_q) tx(c, '¿POR QUÉ?', 300, 1300, { size: 76, col: C.vio, sh: C.ink, sc: pb(T, t_q), rot: -.04 });
    src(c, 'Yahoo Finance · BTC-USD por hora · cierre 2 dic. 58.868 · mínimo 4 dic. 41.825', 1400);
  }); }

// 2 · TikTok · Contexto: 126.000 en oct. 2025, −67 % en el mínimo, lo más bajo desde ene. 2024
if (has('maximo')) { const s = 'maximo', t_o = As(s, 'octubre del año pasado'), t_c = As(s, 'ciento veintiséis mil dólares.'), t_s = As(s, 'sesenta y siete por ciento'), t_e = As(s, 'enero de dos mil veinticuatro.');
  hit(t_o + .1, 8, 'ping'); hit(t_c + .1, 14, 'impact'); hit(t_s + .2, 18, 'stamp'); hit(t_e + .1, 10, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_s, 1.0], [t_s + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'DESDE SU MÁXIMO', 540, 200, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    ln(c, [[DX0 - 20, DZ + 20], [DX1 + 20, DZ + 20]], { w: 5, straight: true, seed: 9500 }); [['2025', 0], ['2026', 365]].forEach(([w, i]) => tx(c, w, dxx(i) + 40, DZ + 56, { size: 26, f: 'ui', al: .75 }));
    const p = pr(T, sec(s).t0 - .5, Math.max(1, t_s - sec(s).t0 + .5), x => x), k = Math.round(p * (ND - 1));
    if (k > 0) ln(c, BTC.d.slice(0, k + 1).map((v, i) => [dxx(i), dyy(v)]), { w: 6, col: k > DATH ? C.red : C.green, straight: true, seed: 9510 });
    if (k >= DATH) { pill(c, '126.198 US$', dxx(DATH), dyy(BTC.ath) - 70, { size: 38, f: 'ui', sc: pb(T, t_c), top: 'MÁXIMO · 6 OCT. 2025', topc: C.ink }); }
    if (T > t_s) { const yl = dyy(BTC.low); arrow(c, [dxx(DATH) + 30, dyy(BTC.ath) + 30], [dxx(ND - 2) - 10, yl - 20], pr(T, t_s, .6), { col: C.red, bend: -60, w: 8 }); stamp(c, '−67 %', 760, 620, T, t_s + .2, { size: 110, col: C.red, rot: -.05 }); }
    tag(c, 'LO MÁS BAJO DESDE ENERO DE 2024', 540, 1290, { size: 32, bg: '#FFD3CB', sc: pb(T, t_e) });
    src(c, 'Yahoo Finance · BTC-USD diario · máximo 126.198 (6 oct. 2025) · mínimo 41.825 (4 dic. 2026)', 1400);
  }); }

// 3 · La NSA: IA + computación cuántica podrían amenazar la criptografía (Short: agencias de seguridad, sin ataque demostrado)
if (has('nsa')) { const s = 'nsa', t_a = TK ? As(s, 'Agencia de Seguridad Nacional') : As(s, 'agencias de seguridad'), t_i = As(s, 'inteligencia artificial'), t_q = As(s, 'computación cuántica'), t_k = As(s, 'amenazar la criptografía.'), t_x = TK ? As(s, 'depende de ella.') : As(s, 'ningún ataque demostrado,'), t_m = TK ? null : As(s, 'el miedo bastó.');
  hit(t_a + .1, 12, 'stamp'); hit(t_i + .1, 10, 'impact'); hit(t_q + .1, 10, 'impact'); hit(t_k + .1, 16, 'impact'); hit(t_x + .1, 10, TK ? 'impact' : 'ping'); if (t_m) hit(t_m + .1, 14, 'stamp');
  scene(s, TK ? 'whip' : 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_k, 1.0], [t_k + .4, 1.06], [t_k + 1.2, 1.0]]) + .012 * Math.sin(L));
    tx(c, '¿QUÉ PASÓ?', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    card(c, 540, 380, 820, 150, { sc: pb(T, t_a - .2), band: C.navy, seed: 9600, draw: (cc) => { tx(cc, 'AVISO OFICIAL · EE. UU.', 0, -40, { size: 30, f: 'ui', col: C.chalk }); tx(cc, TK ? 'Agencia de Seguridad Nacional (NSA)' : 'Agencias de seguridad (NSA, CISA)', 0, 30, { size: 40, f: 'hand', col: C.ink, sh: null, max: 760 }); } });
    const kk = pr(T, t_k, .6), sh = T > t_k && T < t_k + .8 ? Math.sin(T * 60) * 6 : 0;
    lock(c, 540 + sh, 860, 1.1, kk * .5, T > t_k ? '#E8C58A' : C.gold); tx(c, 'CRIPTOGRAFÍA', 540, 1010, { size: 34, f: 'ui', col: C.ink });
    if (T > t_i) chip(c, 220, 760 + 10 * Math.sin(T * 2), .9 * pb(T, t_i)); if (T > t_q) atom(c, 860, 760, .9 * pb(T, t_q), T);
    if (T > t_k) { ln(c, [[310, 770], [450, 820]], { w: 6, col: C.red, p: pr(T, t_k, .4), seed: 9610 }); ln(c, [[770, 770], [630, 820]], { w: 6, col: C.red, p: pr(T, t_k, .4), seed: 9611 }); }
    if (TK && T > t_x) { btcCoin(c, 540, 1180, 60 * pb(T, t_x)); tag(c, 'BITCOIN DEPENDE DE ELLA', 540, 1290, { size: 30, bg: C.goldL, sc: pb(T, t_x + .2) }); }
    if (!TK && T > t_x) { stamp(c, 'SIN ATAQUE DEMOSTRADO', 540, 1180, T, t_x + .1, { size: 46, col: C.green, rot: -.03 }); }
    if (t_m && T > t_m) tag(c, 'PERO EL MIEDO BASTÓ', 540, 1300, { size: 34, bg: '#FFD3CB', sc: pb(T, t_m) });
    src(c, 'AP / Yahoo Finance, 4 dic. 2026: NSA, Oficina del Director Nacional Cibernético y CISA · CoinShares: no hay ataque demostrado', 1400);
  }); }

// 4 · TikTok · No es amenaza inmediata, no hay ataque demostrado: el miedo llegó antes que el peligro
if (has('calma')) { const s = 'calma', t_i = As(s, 'amenaza inmediata,'), t_a = As(s, 'ataque demostrado.'), t_m = As(s, 'El miedo llegó');
  hit(t_i + .1, 10, 'impact'); hit(t_a + .1, 14, 'stamp'); hit(t_m + .1, 12, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'PERO…', 540, 200, { size: 110, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    tag(c, 'NO ES UNA AMENAZA INMEDIATA', 540, 360, { size: 38, bg: C.goldL, sc: pb(T, t_i) });
    stamp(c, 'NO HAY ATAQUE DEMOSTRADO', 540, 500, T, t_a + .1, { size: 50, col: C.green, rot: -.03 });
    lock(c, 540, 860, .9, 0); tx(c, 'SIGUE CERRADO', 540, 990, { size: 30, f: 'ui', col: C.green, al: pb(T, t_a) });
    // la multitud asustada que corre mientras el candado sigue intacto
    if (T > t_m) for (let k = 0; k < 5; k++) { const u = pr(T, t_m + k * .2, 2.2, x => x); if (u >= 1) continue; c.save(); c.globalAlpha = u > .85 ? (1 - u) / .15 : 1;
      person(c, lerp(-80, 1160, u), 1330, .6, { seed: 30 + k, shirt: [C.lav, C.vio, '#3B4466', C.navy, C.lav][k], walk: T * 12 + k, look: 1, mouth: 'o', brow: 1, sweat: T }); c.restore(); }
    tag(c, 'EL MIEDO LLEGÓ ANTES QUE EL PELIGRO', 540, 1180, { size: 30, bg: '#FFD3CB', sc: pb(T, t_m + .3) });
  }); }

// 5 · TikTok · Fondos de Bitcoin en la bolsa de EE. UU.: mayor salida mensual desde que existen (noviembre)
if (has('fondos')) { const s = 'fondos', t_f = As(s, 'los fondos de Bitcoin'), t_n = As(s, 'en noviembre'), t_m = As(s, 'mayor salida de plata');
  hit(t_f + .1, 10, 'impact'); hit(t_n + .1, 8, 'ping'); hit(t_m + .1, 16, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_m, 1.0], [t_m + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'Y LOS FONDOS…', 540, 200, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    // edificio del fondo (ETF) con monedas que salen por la puerta
    c.save(); c.translate(540, 1150); shp(c, R4(-260, -520, 520, 520), C.navy, { sharp: true, w: 5, lc: C.ink, seed: 9700 }); shp(c, R4(-70, -200, 140, 200), '#A8743F', { sharp: true, w: 5, lc: C.ink, seed: 9701 });
    for (let k = 0; k < 6; k++) shp(c, R4(-220 + (k % 3) * 160, -470 + Math.floor(k / 3) * 140, 100, 90), '#DCEFF5', { sharp: true, w: 4, lc: C.ink, seed: 9702 + k });
    tx(c, 'FONDO BITCOIN', 0, -560, { size: 34, f: 'ui', col: C.ink }); c.restore();
    for (let k = 0; k < 10; k++) { const u = ((T - t_f) * .8 + k / 10) % 1; if (T < t_f) break; btcCoin(c, lerp(560, 1100, u) + Math.sin(k) * 20, 1080 - Math.sin(u * Math.PI) * 220 + k * 6, 26, u * 6); }
    tag(c, 'NOVIEMBRE', 280, 470, { size: 34, bg: C.goldL, sc: pb(T, t_n), rot: -.04 });
    stamp(c, 'RÉCORD DE SALIDAS', 540, 360, T, t_m + .1, { size: 64, col: C.red, rot: -.03 });
    src(c, 'Coinbase (nota citada por AP, 4 dic. 2026): mayor salida neta mensual de los ETF spot de bitcoin desde su lanzamiento', 1400);
  }); }

// 6 · Efecto dominó: > 1.000 millones liquidados en 24 h de gente con plata prestada
if (has('prestada')) { const s = 'prestada', t_v = As(s, 'veinticuatro horas'), t_m = As(s, 'mil millones de dólares'), t_p = As(s, 'plata prestada.'), t_f = TK ? As(s, 'a la fuerza,') : As(s, 'lo hundió más.');
  hit(t_v + .1, 10, 'impact'); hit(t_m + .1, 16, 'stamp'); hit(t_p + .1, 12, 'impact'); hit(t_f + .1, 14, 'impact');
  scene(s, TK ? 'iris' : 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'EFECTO DOMINÓ', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    pill(c, '+1.000 MILLONES US$', 540, 340, { size: 52, f: 'ui', sc: pb(T, t_m), top: 'LIQUIDADOS EN 24 HORAS', topc: C.ink });
    const fall = pr(T, t_p - .3, Math.max(1.2, t_f - t_p + 1), x => x);
    for (let k = 0; k < 9; k++) { const x = 140 + k * 95, a = Math.min(1.25, Math.max(0, (fall * 11 - k) * .6)); domino(c, x, 1020, a, 9800 + k * 3); }
    for (let k = 0; k < 3; k++) { const x = 220 + k * 320; person(c, x, 1330, .62, { seed: 40 + k, shirt: [C.vio, '#3B4466', C.lav][k], ...idle(T, k), look: 0, mouth: T > t_f ? 'o' : 'flat', brow: T > t_f ? 1 : 0, sweat: T > t_f ? T : 0,
      prop: (cc, hL, hR) => { shp(cc, blob(hR[0] + 20, hR[1] + 20, 34, 40, 9850 + k, { n: 20, amp: .06 }), '#C9A86A', { w: 4, lc: C.ink, seed: 9850 + k }); tx(cc, 'PRESTADO', hR[0] + 20, hR[1] - 40, { size: 16, f: 'ui', col: C.red }); } }); }
    if (T > t_f) stamp(c, TK ? 'VENTA A LA FUERZA' : 'LO HUNDIÓ MÁS', 540, 560, T, t_f + .1, { size: 58, col: C.red, rot: -.04 });
    tag(c, 'INVIRTIERON CON PLATA PRESTADA', 540, 700, { size: 30, bg: '#FFD3CB', sc: pb(T, t_p) });
    src(c, 'Crypto Briefing, 4 dic. 2026: liquidaciones de más de 1.000 millones de dólares en 24 horas en el mercado cripto', 1400);
  }); }

// 7 · TikTok · La lección: no adivinar el rebote; tamaño pequeño, sin plata prestada, diversificado
if (has('leccion')) { const s = 'leccion', t_a = As(s, 'adivinar si rebota.'), t_1 = As(s, 'tamaño pequeño,'), t_2 = As(s, 'nada de plata prestada'), t_3 = As(s, 'portafolio diversificado.');
  hit(t_a + .1, 12, 'stamp'); hit(t_1 + .1, 10, 'impact'); hit(t_2 + .1, 10, 'impact'); hit(t_3 + .1, 12, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'LA LECCIÓN', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    c.save(); tx(c, '¿REBOTA?', 540, 330, { size: 60, col: C.vio, sh: null, al: pb(T, sec(s).t0) }); if (T > t_a) { const g = pr(T, t_a, .3); ln(c, [[380, 340], [380 + 320 * g, 320]], { w: 10, col: C.red, straight: true, seed: 9900 }); } c.restore();
    lessonCard(c, 1, 'TAMAÑO PEQUEÑO', 540, 480, pb(T, t_1 - .3), T);
    lessonCard(c, 2, 'NADA DE PLATA PRESTADA', 540, 640, pb(T, t_2 - .3), T);
    lessonCard(c, 3, 'PORTAFOLIO DIVERSIFICADO', 540, 800, pb(T, t_3 - .3), T);
    // portafolio: torta con una tajada pequeña de cripto
    const kp = pb(T, t_3); if (kp > 0) { c.save(); c.translate(780, 1150); c.scale(kp, kp); const SL = [[.55, C.navy], [.25, C.lav], [.13, C.vio], [.07, C.gold]]; let a0 = -Math.PI / 2;
      SL.forEach(([f, col], i) => { const a1 = a0 + f * TAU, P = [[0, 0]]; for (let j = 0; j <= 16; j++) P.push([Math.cos(a0 + (a1 - a0) * j / 16) * 150, Math.sin(a0 + (a1 - a0) * j / 16) * 150]); shp(c, P, col, { w: 4, lc: C.ink, seed: 9910 + i }); a0 = a1; });
      tag(c, 'EJEMPLO HIPOTÉTICO', 0, 200, { size: 22, bg: C.paper }); c.restore(); }
    person(c, 300, 1330, .9, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'smile', armR: T > t_3 ? [1.5, .8] : undefined });
  }); }

// 8 · Cierre (noche): nadie sabe qué hará mañana · pregunta (Short: con la lección)
if (has('cierre')) { const s = 'cierre', t_n = TK ? As(s, 'Nadie sabe') : As(s, 'adivinar el rebote:'), t_q = As(s, 'compraste,'), t_c = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  const t_1 = TK ? null : As(s, 'tamaño pequeño,'), t_2 = TK ? null : As(s, 'sin plata prestada'), t_3 = TK ? null : As(s, 'y diversificado.');
  hit(t_n + .1, 10, 'impact'); hit(t_q + .1, 14, 'stamp'); if (!TK) { hit(t_1 + .1, 8, 'ping'); hit(t_2 + .1, 8, 'ping'); hit(t_3 + .1, 8, 'ping'); } sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (TK) { tx(c, 'NADIE SABE', 540, 230, { size: 86, col: C.chalk, sh: C.goldD, clipP: pr(T, t_n - .3, .6, easeIO) }); tx(c, 'QUÉ HARÁ MAÑANA', 540, 330, { size: 70, col: C.gold, sh: null, clipP: pr(T, t_n + .2, .6, easeIO), max: 1000 }); }
    else { tx(c, 'NO ADIVINES EL REBOTE', 540, 220, { size: 70, col: C.chalk, sh: C.goldD, clipP: pr(T, t_n - .3, .6, easeIO), max: 1000 });
      [['PEQUEÑO', t_1, 200], ['SIN DEUDA', t_2, 540], ['DIVERSIFICADO', t_3, 880]].forEach(([w, t, x]) => tag(c, w, x, 330, { size: 30, bg: C.goldL, sc: pb(T, t) })); }
    btcCoin(c, 540, 1060 + 14 * Math.sin(T * 2), 80, Math.sin(T) * .2);
    [[260, 'COMPRÉ', C.green], [540, 'VENDÍ', C.red], [820, 'NADA', C.lav]].forEach(([x, w, col], i) => { const k = pb(T, t_q + i * .25); if (k <= 0) return;
      person(c, x, 1340, .55, { seed: 60 + i, shirt: [YOU, C.vio, C.lav][i], ...idle(T, i), look: 0, mouth: i === 1 ? 'o' : 'smile' }); tag(c, w, x, 1170, { size: 28, bg: col, sc: k }); });
    const kq = pb(T, t_q - .3); if (kq > 0) card(c, 540, 640 + 8 * Math.sin(T * 1.7), 900, 300, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 9950, draw: (cc) => { tx(cc, 'CUÉNTAME EN LOS COMENTARIOS', 0, -115, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Compraste, vendiste', 0, -10, { size: 62, f: 'hand', col: C.ink, sh: null }); tx(cc, 'o no hiciste nada?', 0, 70, { size: 62, f: 'hand', col: C.goldD, sh: null }); } });
    const ke = pr(T, Math.max(t_c, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'por qué.'); drawScene(c, SC[k], Math.min(t + .6, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('btc-desplome', cover);
