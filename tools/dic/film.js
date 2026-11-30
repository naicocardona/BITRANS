// TITÁN · «¿Diciembre es el mes del regalo en la bolsa?» · Short (sh) y TikTok (tk) · kit híbrido (tools/hd_lib.js) · línea A · dato curioso (1 dic 2026)
// DEC (inyectada por build.sh): retorno de cada diciembre del S&P 500, 1985–2025 (Yahoo Finance, cierres mensuales). 30 de 41 positivos (73 %), promedio +1,39 %; últimos 10: +0,05 %.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
function src(c, s, y = 1312) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const GRN = C.green, ND = DEC.length;
const f1 = v => (v > 0 ? '+' : '−') + Math.abs(v).toFixed(1).replace('.', ',') + ' %';

// ---------- piezas ----------
function gift(c, x, y, s, T, open, o = {}) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot ?? 0);
  shp(c, R4(-120, -100, 240, 200), o.col || C.red, { sharp: true, w: 5, lc: C.ink, seed: o.seed ?? 8000, hatch: shade(o.col || C.red, .6), hal: .2 });
  shp(c, R4(-20, -100, 40, 200), C.gold, { sharp: true, w: 4, lc: C.ink, seed: (o.seed ?? 8000) + 1 });
  c.save(); c.translate(0, -100 - 70 * open); c.rotate(-.5 * open); shp(c, R4(-135, -40, 270, 40), o.col || C.red, { sharp: true, w: 5, lc: C.ink, seed: (o.seed ?? 8000) + 2 });
  shp(c, R4(-20, -40, 40, 40), C.gold, { sharp: true, w: 4, lc: C.ink, seed: (o.seed ?? 8000) + 3 });
  for (const sd of [-1, 1]) shp(c, blob(sd * 40, -60, 40, 22, (o.seed ?? 8000) + 4 + sd, { n: 14 }), C.gold, { w: 4, lc: C.ink, seed: (o.seed ?? 8000) + 4 + sd }); c.restore();
  if (o.inside && open > .3) tx(c, o.inside, 0, -150 - 60 * open, { size: o.isz || 80, f: 'ui', col: o.icol || C.goldD, sh: null, sc: open });
  c.restore(); }
// barras de cada diciembre 1985–2025
const BX0 = 140, BX1 = 940, BY = 820, BK = 20;
const bxx = i => BX0 + (BX1 - BX0) * (i + .5) / ND;
function bars(c, T, t0, d, o = {}) { const n = Math.floor(ND * pr(T, t0, d, x => x)), bw = (BX1 - BX0) / ND * .72;
  ln(c, [[BX0 - 10, BY], [BX1 + 10, BY]], { w: 4, straight: true, seed: 8100 });
  for (let i = 0; i < n; i++) { const [yr, v] = DEC[i], h = v * BK, hi = o.hi && o.hi(yr), al = o.dim && !hi ? .25 : 1;
    c.save(); c.globalAlpha = al; c.fillStyle = v > 0 ? GRN : C.red; c.fillRect(bxx(i) - bw / 2, Math.min(BY, BY - h), bw, Math.abs(h)); c.restore(); }
  [1985, 1995, 2005, 2015, 2025].forEach(yr => tx(c, String(yr), bxx(DEC.findIndex(r => r[0] === yr)), BY + (yr === 2025 ? 210 : 210), { size: 20, f: 'ui', al: .7 })); }
function hipo(c, y = 330, k = 1) { tag(c, 'DATO HISTÓRICO · NO ES PREDICCIÓN', 540, y, { size: 24, bg: C.paper, sc: k }); }

// ================= escenas =================
// 1 · Gancho: el regalo de diciembre… ¿qué trae adentro?
if (has('gancho')) { const s = 'gancho', t_r = As(s, 'mes del regalo'), t_c = As(s, 'Hicimos la cuenta.');
  hit(.05, 8, 'stamp'); hit(t_r + .2, 12, 'impact'); hit(t_c + .1, 16, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 960], [t_c, 960], [t_c + .6, 930]]), key(T, [[0, 1.0], [t_c, 1.0], [t_c + .6, 1.05]]) + .01 * Math.sin(L * 1.3));
    tx(c, '¿DICIEMBRE', 540, 190, { size: 110, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }) });
    tx(c, 'ES UN REGALO?', 540, 305, { size: 96, col: C.goldD, sh: C.ink, sc: pb(T, .2) });
    // luces de navidad colgando
    for (let k = 0; k < 11; k++) { const x = 60 + k * 96, y = 400 + 26 * Math.sin(k * .9), on = (Math.floor(T * 3) + k) % 3 !== 0; c.save(); c.globalAlpha = on ? 1 : .35; c.fillStyle = [C.gold, C.red, GRN, C.lav][k % 4]; c.beginPath(); c.arc(x, y + 22, 13, 0, TAU); c.fill(); c.restore(); }
    ln(c, Array.from({ length: 12 }, (_, k) => [12 + k * 96, 400 + 26 * Math.sin(k * .9)]), { w: 3, seed: 8200 });
    gift(c, 540, 820, 1.6 * pb(T, .3), T, pr(T, t_c, .5, easeOutBack), { inside: '?', isz: 150, icol: C.vio });
    person(c, 200, 1430, .8, { seed: 4, shirt: C.gold, ...idle(T), look: 1, mouth: T > t_c ? 'o' : 'smile', brow: T > t_c ? 1 : 0 });
    person(c, 880, 1430, .8, { seed: 9, shirt: C.lav, flip: true, ...idle(T, 1), look: -1, mouth: T > t_c ? 'o' : 'smile' });
    stamp(c, 'HICIMOS LA CUENTA', 540, 1040, T, t_c + .1, { size: 50, col: C.navy, rot: -.03 });
  }); }

// 2 · El dato: 41 diciembres, 30 en verde (73 %), promedio +1,4 %
if (has('dato')) { const s = 'dato', t_d = As(s, 'mil novecientos ochenta'), t_30 = As(s, 'treinta de cuarenta'), t_73 = As(s, 'setenta y tres'), t_p = TK ? As(s, 'un promedio') : null;
  hit(t_d + .1, 8, 'ping'); hit(t_30 + .2, 14, 'impact'); hit(t_73 + .2, 16, 'stamp'); if (t_p) hit(t_p + .3, 10, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 930, key(T, [[0, 1.0], [t_73, 1.0], [t_73 + .6, 1.04]]) + .012 * Math.sin(L));
    tx(c, 'S&P 500 EN DICIEMBRE', 540, 200, { size: 80, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    hipo(c, 310, pb(T, sec(s).t0));
    bars(c, T, sec(s).t0 + .1, Math.max(1.2, t_30 - sec(s).t0));
    pill(c, '30 DE 41 AÑOS EN VERDE', 540, 420, { size: 46, f: 'ui', col: GRN, sc: pb(T, t_30 + .2) });
    stamp(c, '73 %', 800, 1085, T, t_73 + .2, { size: 80, col: GRN, rot: -.06 });
    if (t_p) pill(c, 'PROMEDIO: +1,4 %', 300, 1085, { size: 42, f: 'ui', col: C.gold, sc: pb(T, t_p + .3) });
    src(c, 'Cálculo propio · S&P 500, cierres mensuales 1985–2025 · Yahoo Finance', 1235);
    person(c, 940, 1460, .55, { seed: 8, shirt: C.vio, flip: true, ...idle(T), look: -1, mouth: T > t_73 ? 'grin' : 'flat' });
  }); }

// 3 · TikTok · El rally de Santa Claus
if (has('santa')) { const s = 'santa', t_n = As(s, 'tiene nombre'), t_r = As(s, 'rally de Santa'), t_d = As(s, 'alrededor de Navidad.');
  hit(t_n + .1, 8, 'ping'); hit(t_r + .2, 14, 'stamp'); hit(t_d + .1, 10, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, 1.0 + .012 * Math.sin(L));
    tx(c, 'TIENE NOMBRE', 540, 200, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    tag(c, 'EN WALL STREET', 540, 310, { size: 30, bg: C.paper, sc: pb(T, t_n) });
    // árbol de navidad genérico
    const g = pb(T, sec(s).t0 + .1); c.save(); c.translate(300, 900); c.scale(g, g);
    for (let k = 0; k < 3; k++) shp(c, [[0, -380 + k * 110], [170 - k * 30, -200 + k * 120], [-170 + k * 30, -200 + k * 120]], '#2E7D52', { w: 5, lc: C.ink, seed: 8300 + k });
    shp(c, R4(-30, 40, 60, 70), '#8C5E31', { sharp: true, w: 4, lc: C.ink, seed: 8310 });
    for (let k = 0; k < 9; k++) { const on = (Math.floor(T * 4) + k) % 2; c.fillStyle = on ? C.gold : C.red; c.beginPath(); c.arc(-90 + (k * 53) % 180, -280 + Math.floor(k / 3) * 110, 11, 0, TAU); c.fill(); }
    shp(c, [[0, -440], [16, -400], [-16, -400]], C.gold, { w: 3, lc: C.ink, seed: 8320 }); c.restore();
    stamp(c, 'RALLY DE SANTA CLAUS', 680, 640, T, t_r + .2, { size: 52, col: C.red, rot: -.05 });
    // calendario: días alrededor de Navidad
    const kd = pb(T, t_d); if (kd > 0) { c.save(); c.translate(720, 920); c.scale(kd, kd); [['24', C.paper], ['25', '#FFD3CB'], ['26', C.paper], ['31', C.paper], ['2 ENE', C.goldL]].forEach(([d_, col], k) => {
      shp(c, R4(-215 + k * 86, -50, 78, 100), col, { sharp: true, w: 3, lc: C.ink, seed: 8330 + k }); tx(c, d_, -176 + k * 86, 4, { size: d_.length > 2 ? 20 : 34, f: 'ui', col: C.ink, sh: null }); }); c.restore(); }
    tx(c, 'Días alrededor de Navidad y Año Nuevo', 720, 1010, { size: 22, f: 'ui', al: pr(T, t_d + .3) });
    person(c, 880, 1440, .7, { seed: 3, shirt: C.gold, flip: true, ...idle(T), look: -1, mouth: 'grin' });
  }); }

// 4 · Pero: los últimos 10 diciembres promedian casi cero (2018 −9,2 %, 2022 −5,9 %)
if (has('pero')) { const s = 'pero', t_u = As(s, 'últimos diez años'), t_c = As(s, 'casi cero.'), t_18 = As(s, 'dos mil dieciocho'), t_22 = TK ? As(s, 'dos mil veintidós,') : null;
  hit(t_u + .1, 10, 'impact'); hit(t_c + .1, 14, 'stamp'); hit(t_18 + .3, 16, 'impact'); if (t_22) hit(t_22 + .3, 12, 'impact');
  scene(s, TK ? 'news' : 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, key(T, [[0, 540], [t_u, 540], [t_u + .8, 680]]), key(T, [[0, 900], [t_u, 900], [t_u + .8, 820]]), key(T, [[0, 1.0], [t_u, 1.0], [t_u + .8, 1.2]]) + .01 * Math.sin(L));
    tx(c, 'PERO…', 540, 200, { size: 110, col: C.red, sh: C.ink, sc: pb(T, sec(s).t0 - .3) });
    bars(c, T, sec(s).t0 - 20, .1, { dim: T > t_u, hi: yr => yr >= 2016 });
    if (T > t_u) for (let i = ND - 10; i < ND; i++) { const [yr, v] = DEC[i]; tx(c, f1(v), bxx(i), v > 0 ? BY - v * BK - 26 : BY - v * BK + 26, { size: 18, f: 'ui', col: v > 0 ? '#2B7A55' : C.red, al: pr(T, t_u + .3 + (i - ND + 10) * .05) }); }
    if (T > t_u) tx(c, '2016–2025', 860, 1075, { size: 22, f: 'ui', col: C.ink });
    pill(c, 'PROMEDIO ÚLTIMOS 10: ≈ 0 %', 700, 520, { size: 28, f: 'ui', col: C.gold, sc: pb(T, t_c + .1) });
    stamp(c, '2018: −9,2 %', 640, 640, T, t_18 + .3, { size: 38, col: C.red, rot: -.05 });
    if (t_22) stamp(c, '2022: −5,9 %', 820, 1060, T, t_22 + .3, { size: 32, col: C.red, rot: .04 });
    src(c, 'Cálculo propio · S&P 500 · Yahoo Finance', 1130);
  }); }

// 5 · TikTok · Este noviembre: −8 % y luego +5 % en dos semanas
if (has('ojo')) { const s = 'ojo', t_n = As(s, 'este noviembre'), t_8 = As(s, 'caer ocho'), t_5 = As(s, 'subir cinco.');
  hit(t_n + .1, 8, 'ping'); hit(t_8 + .2, 14, 'impact'); hit(t_5 + .2, 14, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, 1.0 + .012 * Math.sin(L));
    tx(c, 'ESTE NOVIEMBRE', 540, 200, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    const y0 = 760, k = 34; ln(c, [[120, y0], [960, y0]], { w: 5, straight: true, seed: 8400 });
    const ga = pr(T, Math.min(t_8, sec(s).t0 + .4), .8, easeIO), gb = pr(T, t_5, .6, easeIO);
    if (ga > 0) shp(c, R4(220, y0, 220, 8.6 * k * ga), C.red, { sharp: true, w: 5, lc: C.ink, seed: 8401, hatch: shade(C.red, .6), hal: .25 });
    if (gb > 0) shp(c, R4(640, y0 - 5.6 * k * gb, 220, 5.6 * k * gb), GRN, { sharp: true, w: 5, lc: C.ink, seed: 8402, hatch: shade(GRN, .6), hal: .25 });
    pill(c, '−8,6 %', 330, y0 + 8.6 * k + 60, { size: 46, f: 'ui', col: '#FFB4A6', sc: pb(T, t_8 + .5) }); tx(c, '16–20 NOV', 330, y0 - 40, { size: 24, f: 'ui', al: pr(T, t_8) });
    pill(c, '+5,6 %', 750, y0 - 5.6 * k - 60, { size: 46, f: 'ui', col: C.gold, sc: pb(T, t_5 + .5) }); tx(c, '23–27 NOV', 750, y0 + 40, { size: 24, f: 'ui', al: pr(T, t_5) });
    src(c, 'S&P 500 · semanas del 16–20 y 23–27 nov. 2026 · Yahoo Finance', 1220);
    person(c, 950, 1460, .6, { seed: 6, shirt: C.navy, flip: true, ...idle(T), look: -1, mouth: 'o', brow: 1 });
  }); }

// 6 · TikTok · Lección: 7 de cada 10 → 3 de cada 10, no
if (has('leccion')) { const s = 'leccion', t_e = As(s, 'no es una promesa.'), t_7 = As(s, 'siete de cada'), t_3 = As(s, 'tres de cada');
  hit(t_e + .1, 12, 'stamp'); hit(t_7 + .2, 10, 'impact'); hit(t_3 + .2, 16, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_3, 1.0], [t_3 + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'NO ES UNA PROMESA', 540, 200, { size: 86, col: C.ink, sc: pb(T, t_e - .2), max: 1000 });
    for (let k = 0; k < 10; k++) { const x = 160 + (k % 5) * 190, y = 560 + Math.floor(k / 5) * 300, bad = k === 2 || k === 6 || k === 9;
      const op = pr(T, (bad ? t_3 : t_7) + .1 + k * .06, .4, easeOutBack);
      gift(c, x, y, .55 * pb(T, sec(s).t0 + k * .05), T, op, { col: bad ? '#8D93A8' : C.red, seed: 8500 + k * 10, inside: bad ? '✗' : '✓', isz: 90, icol: bad ? C.red : GRN }); }
    pill(c, '7 DE CADA 10', 540, 1120, { size: 44, f: 'ui', col: GRN, sc: pb(T, t_7 + .3) });
    stamp(c, '3 DE CADA 10, NO', 540, 1230, T, t_3 + .3, { size: 54, col: C.red, rot: -.03 });
  }); }

// 7 · Cierre (noche): plan de largo plazo · Short: también la lección 7/10
if (has('cierre')) { const s = 'cierre', t_a = TK ? As(s, 'largo plazo,') : As(s, 'no es una promesa:'), t_h = As(s, 'Haz tu cuenta.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_a + .1, 10, 'ping'); hit(t_h + .1, 14, 'stamp'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 420 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, TK ? 'UN MES NO CAMBIA' : 'UNA ESTADÍSTICA', 540, 290, { size: 70, col: C.chalk, sh: C.goldD, clipP: pr(T, t_a - .3, .6, easeIO), max: 1000 });
    tx(c, TK ? 'UN PLAN DE LARGO PLAZO' : 'NO ES UNA PROMESA', 540, 390, { size: 60, col: C.lav, sh: null, clipP: pr(T, t_a + .3, .6, easeIO), max: 1000 });
    // calendario de 12 meses con diciembre resaltado
    const MS = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']; for (let k = 0; k < 12; k++) { const g = pb(T, sec(s).t0 + .2 + k * .05); if (g <= 0) continue; const x = 230 + (k % 6) * 124, y = 640 + Math.floor(k / 6) * 130;
      c.save(); c.translate(x, y); c.scale(g, g); shp(c, R4(-50, -50, 100, 100), k === 11 ? C.gold : C.navy2, { sharp: true, w: 3, lc: C.chalk, seed: 8600 + k }); tx(c, MS[k], 0, 4, { size: 40, f: 'ui', col: k === 11 ? C.navy : C.chalk, sh: null }); c.restore(); }
    tx(c, 'HAZ TU CUENTA', 540, 1060, { size: 104, col: C.gold, sh: null, sc: pb(T, t_h) });
    const ke = pr(T, t_end + .15, .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1380, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); tx(c, 'TITÁN HOLDING', 540, 1450, { size: 50, col: C.gold, sh: null, al: ke }); }
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'dato'), t = As('dato', 'setenta y tres'); drawScene(c, SC[k], Math.min(t + 1.6, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('diciembre-bolsa', cover);
