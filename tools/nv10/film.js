// TITÁN · «Mil dólares en Nvidia hace 10 años… y en Kraft Heinz» · Short (sh) y TikTok (tk) · kit híbrido · línea A · cierra con pregunta
// SER (inyectada por build.sh): valor de USD 1.000 invertidos al cierre de dic. 2016, mes a mes hasta nov. 2026 (Yahoo Finance, cierres ajustados).
// NVDA → USD 58.168 · KHC → USD 460 · S&P 500 (índice, solo precio) → USD 3.281. Sin logos reales: solo nombres.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
function src(c, s, y = 1312) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const NM = SER.nv.length, fmt = v => Math.round(v).toLocaleString('es-CO').replace(/,/g, '.');
const GX0 = 150, GX1 = 930, GZ = 1120;
const gxx = i => GX0 + (GX1 - GX0) * i / (NM - 1);
// eje logarítmico para que quepan USD 460 y USD 58.168 en el mismo gráfico
const LMIN = Math.log10(300), LMAX = Math.log10(80000), GH = 620;
const gyy = v => GZ - GH * (Math.log10(v) - LMIN) / (LMAX - LMIN);

// ---------- piezas ----------
function chart(c, T, show, o = {}) {
  ln(c, [[GX0 - 20, GZ + 20], [GX1 + 20, GZ + 20]], { w: 5, straight: true, seed: 6000 });
  [1000, 10000, 50000].forEach(v => { const y = gyy(v); c.save(); c.setLineDash([8, 8]); c.strokeStyle = C.ink; c.globalAlpha = .2; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0, y); c.lineTo(GX1, y); c.stroke(); c.restore();
    tx(c, 'USD ' + fmt(v), GX0 - 20, y, { size: 20, f: 'ui', align: 'right', al: .6 }); });
  [['2016', 0], ['2021', Math.round((NM - 1) / 2)], ['2026', NM - 1]].forEach(([s, i]) => tx(c, s, gxx(i), GZ + 56, { size: 22, f: 'ui', al: .75 }));
  for (const [k, col, t0, d] of show) { const g = pr(T, t0, d, easeIO), m = Math.max(1, Math.round(g * (NM - 1))); if (g <= 0) continue;
    ln(c, SER[k].slice(0, m + 1).map((v, i) => [gxx(i), gyy(v)]), { w: k === 'nv' ? 9 : 7, col, straight: true, seed: 6010 + k.length }); } }
function bottle(c, x, y, s, T, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); c.rotate(.06 * Math.sin(T * 2));
  shp(c, [[-55, 140], [55, 140], [60, -40], [25, -90], [25, -150], [-25, -150], [-25, -90], [-60, -40]], C.red, { w: 5, lc: C.ink, seed: 6100 });
  shp(c, R4(-30, -175, 60, 30), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 6101 }); shp(c, R4(-45, -10, 90, 70), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 6102 });
  tx(c, 'KÉTCHUP', 0, 25, { size: 18, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function chipBox(c, x, y, s, T, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); c.rotate(.05 * Math.sin(T * 2));
  for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) { ln(c, [[-80 + i * 40, sd * 95], [-80 + i * 40, sd * 125]], { w: 6, straight: true, seed: 6200 + i + sd }); ln(c, [[sd * 95, -80 + i * 40], [sd * 125, -80 + i * 40]], { w: 6, straight: true, seed: 6210 + i + sd }); }
  shp(c, R4(-100, -100, 200, 200), '#2B2F45', { sharp: true, w: 5, lc: C.ink, seed: 6220 }); shp(c, R4(-60, -60, 120, 120), C.green, { sharp: true, w: 4, lc: C.ink, seed: 6221 });
  tx(c, 'CHIP', 0, 4, { size: 36, f: 'ui', col: C.navy, sh: null }); c.restore(); }
function doorBox(c, x, y, s, label, col, k, open = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  shp(c, R4(-150, -200, 300, 400), C.navy, { sharp: true, w: 5, lc: C.ink, seed: 6300 + label.length });
  shp(c, [[-150, -200], [-150 + 300 * (1 - open * .7), -180], [-150 + 300 * (1 - open * .7), 220], [-150, 200]], col, { w: 5, lc: C.ink, seed: 6310 + label.length });
  tx(c, label, -150 + 150 * (1 - open * .7), 0, { size: label.length > 3 ? 40 : 110, f: 'ui', col: C.ink, sh: null, max: 260 }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: USD 1.000 en Nvidia (fines de 2016) → USD 58.168
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'mil dólares'), t_e = As(s, 'Envidia,'), t_5 = As(s, 'cincuenta y ocho');
  hit(.05, 8, 'stamp'); hit(t_e + .2, 10, 'impact'); hit(t_5 + .3, 18, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 940], [t_5, 940], [t_5 + .6, 900]]), key(T, [[0, 1.0], [t_5, 1.0], [t_5 + .6, 1.06]]) + .01 * Math.sin(L * 1.3));
    tx(c, 'USD 1.000 EN 2016', 540, 180, { size: 88, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'EN NVIDIA…', 540, 290, { size: 84, col: C.green, sh: C.ink, sc: pb(T, t_e), max: 1000 });
    chart(c, T, [['nv', C.green, t_e, Math.max(1, t_5 - t_e + .2)]]);
    if (T > t_5 + .2) { pill(c, 'USD 58.168', 700, 430, { size: 76, f: 'ui', col: C.gold, sc: pb(T, t_5 + .2) }); burst(c, gxx(NM - 1), gyy(SER.nv[NM - 1]), T, t_5 + .3, { R: 220 }); }
    person(c, 930, 1495, .58, { seed: 4, shirt: C.gold, flip: true, ...idle(T), look: -1, mouth: T > t_5 ? 'o' : 'smile', brow: T > t_5 ? 1 : 0, jump: T > t_5 + .3 && T < t_5 + 1 ? 30 * Math.sin((T - t_5 - .3) / .7 * Math.PI) : 0 });
    src(c, 'Yahoo Finance · cierres mensuales ajustados (dividendos y splits) · dic. 2016 → 30 nov. 2026 · eje logarítmico', 1218);
  }); }

// 2 · TikTok · 58 veces tu plata · «suena fácil, ¿cierto?»
if (has('dato')) { const s = 'dato', t_5 = As(s, 'Cincuenta y ocho veces'), t_f = As(s, 'Suena fácil,');
  hit(t_5 + .1, 16, 'stamp'); hit(t_f + .1, 10, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_5, 1.0], [t_5 + .5, 1.06]]) + .012 * Math.sin(L));
    stamp(c, '×58', 540, 520, T, t_5 + .1, { size: 240, col: C.green, rot: -.05 });
    tx(c, 'EN CASI 10 AÑOS', 540, 760, { size: 70, col: C.ink, sc: pb(T, t_5 + .6) });
    chipBox(c, 540, 1000, .9, T, pb(T, t_5 + .4));
    if (T > t_f) { tx(c, '¿SUENA FÁCIL?', 540, 220, { size: 96, col: C.goldD, sh: C.ink, sc: pb(T, t_f) }); }
    person(c, 160, 1470, .7, { seed: 9, shirt: C.lav, ...idle(T), look: 1, mouth: 'grin', armR: [2.6, .3] });
  }); }

// 3 · Kraft Heinz: USD 1.000 → USD 460 · perdiste más de la mitad
if (has('otra')) { const s = 'otra', t_k = As(s, 'Craft Jáinz,'), t_4 = As(s, 'cuatrocientos sesenta.'), t_p = As(s, 'Perdiste más');
  hit(t_k + .2, 12, 'impact'); hit(t_4 + .3, 18, 'impact'); hit(t_p + .1, 14, 'stamp');
  scene(s, TK ? 'drop' : 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_4, 1.0], [t_4 + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'PERO EN KRAFT HEINZ…', 540, 190, { size: 76, col: C.red, sh: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'LA DEL KÉTCHUP', 540, 290, { size: 30, bg: C.paper, sc: pb(T, t_k + .3) });
    chart(c, T, [['nv', 'rgba(63,175,122,.35)', sec(s).t0 - 30, .1], ['kh', C.red, t_k, Math.max(1, t_4 - t_k + .2)]]);
    if (T > t_4 + .2) { pill(c, 'USD 460', gxx(NM - 1) - 90, gyy(SER.kh[NM - 1]) + 80, { size: 60, f: 'ui', col: '#FFB4A6', sc: pb(T, t_4 + .2) }); }
    stamp(c, '−54 %', 330, 560, T, t_p + .1, { size: 90, col: C.red, rot: -.05 });
    bottle(c, 160, 1400, .75, T, pb(T, t_k));
    person(c, 920, 1470, .65, { seed: 8, shirt: C.vio, flip: true, ...idle(T), look: -1, mouth: T > t_4 ? 'o' : 'flat', brow: 1, sweat: T > t_p ? T : 0 });
  }); }

// 4 · TikTok · El S&P 500 (las 500 grandes): unos USD 3.281, sin dividendos
if (has('indice')) { const s = 'indice', t_s = As(s, 'ese ene pe'), t_q = As(s, 'quinientas grandes'), t_3 = As(s, 'tres mil doscientos');
  hit(t_s + .1, 10, 'impact'); hit(t_q + .1, 8, 'ping'); hit(t_3 + .3, 14, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, 1.0 + .012 * Math.sin(L));
    tx(c, 'Y EN EL S&P 500', 540, 190, { size: 88, col: C.vio, sh: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'LAS 500 GRANDES DE EE. UU.', 540, 290, { size: 30, bg: C.paper, sc: pb(T, t_q) });
    chart(c, T, [['nv', 'rgba(63,175,122,.35)', sec(s).t0 - 30, .1], ['kh', 'rgba(217,96,79,.35)', sec(s).t0 - 30, .1], ['sp', C.vio, t_s, Math.max(1, t_3 - t_s + .2)]]);
    if (T > t_3 + .2) { pill(c, 'USD 3.281', 700, gyy(SER.sp[NM - 1]) - 80, { size: 60, f: 'ui', col: C.gold, sc: pb(T, t_3 + .2) }); tag(c, 'SOLO PRECIO, SIN DIVIDENDOS', 700, gyy(SER.sp[NM - 1]) - 170, { size: 24, bg: C.paper, sc: pb(T, t_3 + .8) }); }
    person(c, 130, 1495, .55, { seed: 3, shirt: C.gold, ...idle(T), look: 1, mouth: 'smile' });
    src(c, 'Yahoo Finance · S&P 500 (índice): 2.238,83 (dic. 2016) → 7.344,73 (30 nov. 2026)', 1218);
  }); }

// 5 · El truco: hoy sabemos cuál ganó; en 2016 eran dos puertas iguales
if (has('sesgo')) { const s = 'sesgo', t_h = As(s, 'Hoy sabemos'), t_16 = As(s, 'En dos mil dieciséis,'), t_g = As(s, 'grandes y conocidas.');
  hit(t_h + .1, 12, 'stamp'); hit(t_16 + .1, 10, 'impact'); hit(t_g + .1, 10, 'ping');
  scene(s, TK ? 'news' : 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_16, 1.0], [t_16 + .5, 1.04]]) + .012 * Math.sin(L));
    tx(c, T < t_16 ? 'HOY SABEMOS CUÁL GANÓ' : 'EN 2016, NADIE LO SABÍA', 540, 200, { size: 74, col: C.ink, sc: pb(T, T < t_16 ? t_h - .2 : t_16), max: 1000 });
    // dos puertas cerradas e iguales: A y B (rebobinar)
    const rw = pr(T, t_16 - .3, .8, easeIO); doorBox(c, 300, 720, .95, '?', C.goldL, pb(T, sec(s).t0 + .1), .0); doorBox(c, 780, 720, .95, '?', C.goldL, pb(T, sec(s).t0 + .3), .0);
    if (rw > 0 && rw < 1) { c.save(); c.globalAlpha = Math.sin(rw * Math.PI) * .7; speedLines(c, 540, 720, Math.PI, 3, 12, .8, C.ink); c.restore(); }
    tx(c, 'EMPRESA A', 300, 980, { size: 30, f: 'ui', al: pr(T, t_16) }); tx(c, 'EMPRESA B', 780, 980, { size: 30, f: 'ui', al: pr(T, t_16) });
    tag(c, 'LAS DOS: GRANDES Y CONOCIDAS', 540, 1080, { size: 32, bg: C.goldL, sc: pb(T, t_g) });
    if (!TK) { const t_p = As(s, 'no apuesta todo'); tag(c, 'NO TODO A UNA SOLA', 540, 1180, { size: 34, bg: '#CFE8D5', sc: pb(T, t_p) }); }
    person(c, 540, 1480, .6, { seed: 6, shirt: C.lav, ...idle(T), look: Math.sin(T * 2) > 0 ? 1 : -1, mouth: 'flat', brow: 1 });
  }); }

// 6 · TikTok · Lección: diversificar no da el premio mayor, pero protege del peor caso
if (has('leccion')) { const s = 'leccion', t_d = As(s, 'diversificar'), t_p = As(s, 'premio mayor,'), t_w = As(s, 'peor caso.');
  hit(t_d + .1, 12, 'stamp'); hit(t_p + .1, 8, 'ping'); hit(t_w + .1, 14, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_w, 1.0], [t_w + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'NO TODO A UNA SOLA', 540, 200, { size: 86, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // canasta con muchas monedas de colores vs. una sola moneda
    const g = pb(T, t_d - .2); c.save(); c.translate(320, 760); c.scale(g, g); shp(c, [[-170, -40], [170, -40], [130, 140], [-130, 140]], '#A8743F', { w: 5, lc: C.ink, seed: 6400 });
    for (let k = 0; k < 12; k++) { c.fillStyle = [C.green, C.red, C.gold, C.lav][k % 4]; c.beginPath(); c.arc(-120 + (k % 6) * 48, -60 - Math.floor(k / 6) * 34, 22, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 3; c.stroke(); } c.restore();
    tx(c, 'DIVERSIFICADO', 320, 960, { size: 32, f: 'ui', col: C.green, al: pr(T, t_d) });
    const g2 = pb(T, t_d + .3); c.save(); c.translate(780, 760); c.scale(g2, g2); c.fillStyle = C.red; c.beginPath(); c.arc(0, 0, 70, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke(); c.restore();
    tx(c, 'UNA SOLA', 780, 960, { size: 32, f: 'ui', col: C.red, al: pr(T, t_d + .3) });
    tag(c, 'NO DA EL PREMIO MAYOR', 540, 1080, { size: 32, bg: C.paper, sc: pb(T, t_p) });
    stamp(c, 'PROTEGE DEL PEOR CASO', 540, 1190, T, t_w + .1, { size: 50, col: C.goldD, rot: -.03 });
  }); }

// 7 · Cierre (noche): ¿cuál habrías escogido? (pregunta para comentarios)
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'escoger una sola,'), t_c = As(s, 'cuál habrías'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .1, 10, 'ping'); hit(t_c + .1, 16, 'stamp'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 420 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, 'EN 2016, CON UNA SOLA…', 540, 300, { size: 60, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .3, .6, easeIO), max: 1000 });
    tx(c, '¿CUÁL HABRÍAS ESCOGIDO?', 540, 420, { size: 76, col: C.gold, sh: null, sc: pb(T, t_c), max: 1000 });
    [['NVIDIA', C.green, 300], ['KRAFT HEINZ', C.red, 780]].forEach(([w, col, x], k) => { const g = pb(T, t_c + .3 + k * .2); if (g <= 0) return; c.save(); c.translate(x, 680); c.scale(g, g);
      shp(c, R4(-180, -65, 360, 130), col, { w: 5, lc: C.chalk, seed: 6500 + k }); tx(c, w, 0, 4, { size: 44, f: 'ui', col: C.paper, sh: null, max: 360 }); c.restore(); });
    tx(c, 'CUÉNTALO EN LOS COMENTARIOS', 540, 860, { size: 40, col: C.lav, sh: null, clipP: pr(T, t_c + 1.0, .6, easeIO), max: 1000 });
    const ke = pr(T, t_end + .15, .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1380, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); tx(c, 'TITÁN HOLDING', 540, 1450, { size: 50, col: C.gold, sh: null, al: ke }); }
  }, true); }

// ================= portada =================
function cover(c) { const t = As('gancho', 'cincuenta y ocho'); drawScene(c, SC[0], Math.min(t + 1.8, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('nvidia-10-anos', cover);
