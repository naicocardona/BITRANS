// TITÁN · «El SOAT de tu moto subiría en enero» (jueves 24 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/soat_2027/guiones.py (PROYECTO de circular, no es definitivo)
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold, GRN = '#2E9E5B', RED2 = '#C8423A', PK = '#FFD3CB', MT = '#B8F0CF';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 24, f: 'ui', al: .8, max: 1000 }); }
function coin(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }
function box(c, x, y, w, h, col, sd, lc) { shp(c, R4(x, y, w, h), col, { sharp: true, w: 4, lc: lc || C.ink, seed: sd }); }
const shake = (T, t0, d = .45) => T > t0 && T < t0 + d ? .01 * Math.sin(T * 80) : 0;
// cierre nocturno: estrellas, monedas y tres personas
function closing(c, T, L, t0, t_cm, t_cc, t_end) {
  for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
  if (T > t_cm) tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 860, { size: 36, bg: C.gold, sc: pb(T, t_cm) });
  [[220, C.navy2, 1, 21], [540, YOU, 0, 5], [860, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1350, .8, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5 + .25 * Math.sin(T * 6)] : undefined }));
  const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1450, { size: 32, f: 'ui', col: C.chalk, al: ke, max: 980 });
  tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) }); }
const zk = z => 1 + (z - 1) * .5; // cámara suave: el título nunca toca la firma
const Z = (c, T, L, ks, x = 0) => camS(c, T, 540, 960, zk(key(T, ks)) + .012 * Math.sin(L * 1.1) + x);
function cal(c, x, y, s, top, num, sd, k = 1, col = RED2) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -120, -130, 240, 260, '#FFFFFF', sd); box(c, -120, -130, 240, 70, col, sd + 1); tx(c, top, 0, -93, { size: 40, f: 'ui', col: '#FFFFFF' }); tx(c, num, 0, 35, { size: 130, f: 'ui', col: C.ink }); c.restore(); }
function bubble(c, x, y, s, k, col, dir = -1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); const w = tw(c, s, { size: 50, f: 'ui' }) + 70; shp(c, [[dir * 30, 45], [dir * 70, 100], [dir * 80, 40]], col, { sharp: true, w: 4, lc: C.ink, seed: 7 }); box(c, -w / 2, -52, w, 104, col, 8); tx(c, s, 0, 4, { size: 50, f: 'ui', col: C.ink }); c.restore(); }
function wheel(c, x, y, r, a, sd) { ring(c, x, y, r, r, 1, { col: C.ink, w: 15, seed: sd }); for (let i = 0; i < 6; i++) { const q = a + i / 6 * TAU; ln(c, [[x, y], [x + Math.cos(q) * r * .85, y + Math.sin(q) * r * .85]], { w: 4, col: '#8D8A83', straight: true, seed: sd + i }); } c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill(); }
// moto genérica mirando a la derecha; y = suelo
function moto(c, x, y, s, T, o = {}) { c.save(); c.translate(x, y + 3 * Math.sin(T * 14)); c.scale(s, s); const a = T * 7;
  ln(c, [[130, -170], [185, -75]], { w: 15, col: C.ink, straight: true, taper: 0, seed: 1 }); wheel(c, -165, -75, 72, a, 12001); wheel(c, 185, -75, 72, a, 12011);
  shp(c, [[-190, -95], [-60, -110], [40, -70], [70, -100], [130, -175], [60, -195], [-60, -165], [-170, -160]], o.col || RED2, { w: 6, lc: C.ink, seed: 12020 }); box(c, -45, -125, 95, 75, '#8D8A83', 12021);
  shp(c, [[-10, -190], [100, -225], [140, -180], [30, -160]], o.col || RED2, { w: 6, lc: C.ink, seed: 12022 }); shp(c, [[-190, -190], [0, -195], [5, -165], [-170, -165]], C.ink, { w: 4, lc: C.ink, seed: 12023 });
  ln(c, [[130, -180], [110, -270], [70, -285]], { w: 11, col: C.ink, straight: true, taper: 0, seed: 2 }); shp(c, blob(155, -215, 24, 24, 3, { n: 16 }), '#FFE08A', { w: 5, lc: C.ink, seed: 12024 }); ln(c, [[-60, -55], [-215, -45]], { w: 15, col: '#8D8A83', straight: true, taper: 0, seed: 3 }); c.restore(); }
function car(c, x, y, s, T, col = C.lav) { c.save(); c.translate(x, y + 2 * Math.sin(T * 12)); c.scale(s, s); shp(c, [[-230, -60], [-230, -130], [-140, -145], [-80, -225], [70, -225], [140, -145], [225, -125], [230, -60]], col, { w: 6, lc: C.ink, seed: 12050 }); shp(c, [[-115, -148], [-70, -205], [-10, -205], [-10, -148]], '#DDF1FA', { sharp: true, w: 4, lc: C.ink, seed: 12051 }); shp(c, [[8, -148], [8, -205], [60, -205], [108, -148]], '#DDF1FA', { sharp: true, w: 4, lc: C.ink, seed: 12052 }); wheel(c, -130, -55, 52, T * 7, 12060); wheel(c, 135, -55, 52, T * 7, 12070); c.restore(); }
function road(c, y, T) { ln(c, [[30, y], [1050, y]], { w: 7, straight: true, seed: 12080 }); for (let i = 0; i < 7; i++) { const x = 1080 - ((T * 420 + i * 180) % 1260); ln(c, [[x, y + 28], [x + 80, y + 28]], { w: 6, col: C.gold, straight: true, seed: 12081 }); } }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_s = As(s, 'El SOAT'), t_c = As(s, 'de cien'), t_3 = As(s, 'trescientos cuarenta'), t_6 = As(s, 'trescientos sesenta');
  hit(.05, 16, 'stamp'); hit(t_s + .1, 14, 'whoosh'); hit(t_c + .1, 12, 'ping'); hit(t_3 + .2, 16, 'impact'); hit(t_6 + .4, 28, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [t_s, 1.0], [t_3, 1.0], [t_6, 1.0], [t_6 + .5, 1.09]], shake(T, t_6 + .3));
    tx(c, 'EL SOAT DE TU MOTO', 540, 200, { size: 92, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 1000 }); tx(c, 'SUBIRÍA EN ENERO', 540, 305, { size: 96, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_s, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    const p = pr(T, t_3 + .8, Math.max(.8, t_6 + .3 - t_3 - .8), easeIO); pill(c, T < t_3 ? '+6,3 %' : '$' + (Math.round(lerp(343300, 364800, p) / 100) * 100).toLocaleString('de-DE'), 540, 500, { size: T < t_3 ? 116 : 122, f: 'ui', col: p >= 1 || T < t_3 ? PK : C.gold, sc: (T < t_3 ? 1 + .03 * Math.sin(T * 5) : pb(T, t_3)) * (1 + settle(T, t_6 + .3, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 540, 500, T, t_6 + .3, { R: 520, col: RED2 });
    if (T > t_c) tag(c, T < t_3 ? 'MOTO DE 100 A 200 CC' : T < t_6 ? 'MOTO 100–200 CC · 2026' : 'MOTO 100–200 CC · PROPUESTA 2027', 540, 650, { size: 42, bg: T < t_6 ? C.goldL : PK, sc: pb(T, t_c) });
    if (T > t_6) arrow(c, [925, 960], [985, 740], pr(T, t_6, .4), { col: RED2, w: 13, bend: 0, seed: 12090 });
    road(c, 1130, T); const mx = lerp(-300, 520, pr(T, -.6, 1.2)); moto(c, mx + 14 * Math.sin(T * 1.6), 1130, 1.4, T); for (let i = 0; i < 3; i++) ln(c, [[mx - 470 - i * 30 - 30 * Math.sin(T * 9 + i), 880 + i * 70], [mx - 370, 880 + i * 70]], { w: 6, col: '#8D8A83', straight: true, seed: i });
    person(c, 170, 1430, .62, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_6 ? 'o' : 'flat', brow: 1, sweat: T > t_6 ? T : 0 }); person(c, 910, 1430, .62, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_6 ? 'o' : 'smile', armL: [2.4, .4 + .2 * Math.sin(T * 5)] });
    tx(c, 'Propuesta para 2027 · valor total aproximado', 540, 1330, { size: 28, f: 'ui', al: .85, max: 560 });
  }); }

// 2 · Es una propuesta
if (has('propuesta')) { const s = 'propuesta', t0 = sec(s).t0, t_p = As(s, 'una propuesta'), t_28 = As(s, 'veintiocho'), t_1 = As(s, 'primero de enero.');
  hit(t0 + .05, 16, 'stamp'); hit(t_p + .1, 24, 'stamp'); hit(t_28 + .1, 16, 'impact'); hit(t_1 + .1, 18, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.07], [t_p, 1.0], [t_p + .4, 1.07], [t_28, 1.0], [t_1 + .4, 1.05]], shake(T, t_p + .1));
    tx(c, 'OJO: NO ES OFICIAL AÚN', 540, 200, { size: 84, col: RED2, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    c.save(); c.translate(540, 560); c.rotate(-.02 + .008 * Math.sin(T * 2)); box(c, -330, -250, 660, 500, '#FFFFFF', 12100); tx(c, 'PROYECTO DE CIRCULAR', 0, -190, { size: 42, f: 'ui' }); tx(c, 'TARIFAS SOAT 2027', 0, -135, { size: 34, f: 'ui', col: C.goldD }); for (let i = 0; i < 7; i++) ln(c, [[-270, -75 + i * 44], [270 - (i % 3) * 60, -75 + i * 44]], { w: 5, col: '#C9C3B5', straight: true, seed: 12110 + i, p: pr(T, t0 + i * .1, .4) }); c.restore();
    if (T > t_p) stamp(c, 'PROPUESTA', 540, 600, T, t_p, { size: 112, col: RED2, rot: -.1 });
    cal(c, 290, 1010, .95, 'DIC', '28', 12120, pb(T, t0 + .4)); cal(c, 790, 1010, .95, 'ENE', '1', 12124, pb(T, t0 + .6), GRN); arrow(c, [430, 1010], [650, 1010], pr(T, t_28 + .3, .6), { w: 10, bend: 0, seed: 12130 });
    if (T > t_28) tag(c, 'COMENTARIOS HASTA', 290, 850, { size: 32, bg: C.goldL, sc: pb(T, t_28) }); if (T > t_1) tag(c, 'SI SE APRUEBA, RIGE', 790, 850, { size: 32, bg: MT, sc: pb(T, t_1) });
    person(c, 540, 1420, .74, { seed: 5, shirt: YOU, ...idle(T), look: T > t_1 ? 1 : -1, mouth: 'flat', armL: T < t_1 ? [2, .3] : undefined, armR: T > t_1 ? [2, .3] : undefined });
    src(c, 'Superintendencia Financiera, comentarios del 21 al 28 de diciembre de 2026 (Bloomberg Línea)', 1470);
  }); }

// 3 · Quiénes suben
if (has('quienes')) { const s = 'quienes', t0 = sec(s).t0, t_6 = As(s, 'seis coma'), t_c = As(s, 'Los carros'), t_3 = As(s, 'tres coma');
  hit(t0 + .05, 12, 'whoosh'); hit(t_6 + .3, 24, 'impact'); hit(t_c + .1, 14, 'whoosh'); hit(t_3 + .3, 20, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_6, 1.0], [t_6 + .5, 1.07], [t_c, 1.0], [t_3 + .5, 1.06]], shake(T, t_6 + .2));
    tx(c, '¿CUÁNTO SUBIRÍA?', 540, 200, { size: 100, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    road(c, 700, T); moto(c, 300 + 10 * Math.sin(T * 2), 700, 1.05, T); tag(c, 'MOTOS DE HASTA 200 CC', 300, 340, { size: 36, bg: C.goldL, sc: pb(T, t0 + .1) }); pill(c, T > t_6 ? '+6,3 %' : '¿?', 790, 510, { size: 100, f: 'ui', col: PK, sc: pb(T, T > t_6 ? t_6 : t0 + .2) * (1 + settle(T, t_6 + .2, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 800, 510, T, t_6 + .1, { R: 400, col: RED2 });
    road(c, 1150, T * .8); car(c, 315 + 10 * Math.sin(T * 1.7 + 1), 1150, 1.05, T); tag(c, 'CARROS PARTICULARES', 300, 830, { size: 36, bg: C.lav, sc: pb(T, t0 + .4) }); pill(c, T > t_3 ? '+3,45 %' : '¿?', 800, 980, { size: 88, f: 'ui', col: MT, sc: pb(T, T > t_3 ? t_3 : t0 + .5) * (1 + settle(T, t_3 + .2, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 800, 980, T, t_3 + .1, { R: 380, col: GRN }); if (T > t_3) tag(c, 'EN PROMEDIO', 800, 1085, { size: 32, bg: C.paper, sc: pb(T, t_3 + .3) });
    person(c, 540, 1430, .6, { seed: 5, shirt: YOU, ...idle(T), look: T > t_c ? 1 : -1, mouth: T > t_6 ? 'o' : 'flat', armR: [2.2, .4] });
    src(c, 'Propuesta 2027 · el 6,3 % también aplica a taxis y buses; el 3,45 % es el promedio de 23 categorías', 1475);
  }); }

// 4 · El dato: qué hay dentro del total
if (has('dato')) { const s = 'dato', t0 = sec(s).t0, t_3 = As(s, 'de esos'), t_1 = As(s, 'unos ciento'), t_n = As(s, 'no son'), t_a = As(s, 'un aporte');
  hit(t0 + .05, 14, 'ping'); hit(t_3 + .1, 14, 'whoosh'); hit(t_1 + .3, 26, 'impact'); hit(t_n + .1, 14, 'stamp'); hit(t_a + .1, 18, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_3, 1.0], [t_1 + .5, 1.08], [t_n, 1.0], [t_a + .4, 1.06]], shake(T, t_1 + .2));
    tx(c, '¿QUÉ PAGAS AHÍ?', 540, 200, { size: 106, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 }); pill(c, 'TOTAL ≈ $364.800', 540, 330, { size: 64, f: 'ui', sc: pb(T, t0 + .1) });
    const X = 330, Y0 = 440, H0 = 640, h1 = H0 * 238400 / 364768, h2 = H0 * 123968 / 364768, kk = pr(T, t0 - .4, .5, easeIO), sp = 46 * pr(T, t_1, .5, easeIO); // total partido a escala
    box(c, X - 190, Y0, 380, h1 * kk, C.goldL, 12200); tx(c, 'SEGURO', X, Y0 + h1 / 2 - 34, { size: 48, f: 'ui', al: kk }); tx(c, '$238.400', X, Y0 + h1 / 2 + 34, { size: 64, f: 'ui', al: kk });
    c.save(); c.translate(sp, sp * .4); box(c, X - 190, Y0 + h1 * kk, 380, (h2 + 10) * kk, T > t_1 ? PK : C.goldL, 12210); if (T > t_1) tx(c, '≈ $124.000', X, Y0 + h1 + h2 / 2 + 6, { size: 62, f: 'ui', col: RED2, max: 340 }); else tx(c, '¿Y ESTO?', X, Y0 + h1 + h2 / 2 + 6, { size: 60, f: 'ui', al: kk, sc: 1 + .04 * Math.sin(T * 6) }); c.restore(); burst(c, X, Y0 + h1 + h2 / 2, T, t_1 + .2, { R: 420, col: RED2 });
    if (T > t_n) stamp(c, 'NO ES EL SEGURO', 800, 850, T, t_n, { size: 44, col: RED2, rot: -.03 }); if (T > t_a) { arrow(c, [590, 990], [720, 990], pr(T, t_a - .1, .4), { w: 9, bend: 0, seed: 12220 }); c.save(); c.translate(845, 990); const hk = .66 * pb(T, t_a) * (1 + .05 * Math.sin(T * 7)); c.scale(hk, hk); box(c, -120, -110, 240, 220, '#FFFFFF', 12230); shp(c, [[-28, -80], [28, -80], [28, -28], [80, -28], [80, 28], [28, 28], [28, 80], [-28, 80], [-28, 28], [-80, 28], [-80, -28], [-28, -28]], GRN, { sharp: true, w: 5, lc: C.ink, seed: 12231 }); c.restore(); tag(c, 'APORTE A LA SALUD', 830, 1090, { size: 36, bg: MT, sc: pb(T, t_a + .1) }); }
    else { for (let i = 0; i < 3; i++) tx(c, '?', 720 + i * 110, 500 + 24 * Math.sin(T * 3 + i), { size: 110, col: C.goldD, sc: pb(T, t0 + .3 + i * .12), al: T > t_n ? 0 : 1 }); }
    person(c, 700, 1430, .74, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_1 ? 'o' : 'flat', brow: T > t_1 ? 1 : 0, armL: [2.3, .3] }); person(c, 200, 1430, .7, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: 1, mouth: 'flat' });
    src(c, 'Contribución a la ADRES: 52 % de la tarifa · más $2.400 del RUNT · moto de 100 a 200 cc, propuesta 2027', 1475);
  }); }

// 5 · La cuenta: ÷ 12
if (has('cuenta')) { const s = 'cuenta', t0 = sec(s).t0, t_n = As(s, 'no es un imprevisto.'), t_12 = As(s, 'Divídelo'), t_30 = As(s, 'treinta mil');
  hit(t0 + .05, 12, 'whoosh'); hit(t_n + .1, 20, 'stamp'); hit(t_12 + .1, 14, 'whoosh'); for (let i = 0; i < 4; i++) sfx(t_12 + .3 + i * .25, 'ping'); hit(t_30 + .3, 28, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_n + .3, 1.06], [t_12, 1.0], [t_30, 1.0], [t_30 + .5, 1.09]], shake(T, t_30 + .2));
    tx(c, 'LLEGA CADA AÑO', 540, 200, { size: 108, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    if (T > t_n) stamp(c, 'NO ES UN IMPREVISTO', 540, 330, T, t_n, { size: 62, col: RED2, rot: -.03 });
    'ENE FEB MAR ABR MAY JUN JUL AGO SEP OCT NOV DIC'.split(' ').forEach((m, i) => { const x = 180 + (i % 4) * 240, y = 520 + Math.floor(i / 4) * 200, k = pb(T, t0 - .4 + i * .04), on = T > t_12 + i * Math.max(.05, (t_30 - t_12) / 13); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k * (on ? 1.04 : 1), k); box(c, -105, -85, 210, 170, on ? MT : '#FFFFFF', 12300 + i); tx(c, m, 0, -48, { size: 38, f: 'ui' }); if (on) { coin(c, 0, 28 + 5 * Math.sin(T * 4 + i), 34, 1); tx(c, '$', 0, 30 + 5 * Math.sin(T * 4 + i), { size: 40, f: 'ui' }); } c.restore(); });
    if (T > t_30) { pill(c, '$30.400 AL MES', 540, 1095, { size: 82, f: 'ui', sc: pb(T, t_30) * (1 + settle(T, t_30 + .2, { amp: .15, freq: 4, decay: 5 })) }); burst(c, 540, 1130, T, t_30 + .1, { R: 520, col: GRN }); } else if (T > t_12) tag(c, '$364.800 ÷ 12', 540, 1095, { size: 58, bg: C.goldL, sc: pb(T, t_12) });
    person(c, 200, 1430, .6, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_30 ? 'grin' : 'flat', armR: [2.3, .3 + .15 * Math.sin(T * 5)] }); moto(c, 800, 1420, .72, T);
    src(c, 'Ejemplo con el valor propuesto para una moto de 100 a 200 cc', 1475);
  }); }

// 6 · El puente: el frasco del SOAT protege la inversión
if (has('puente')) { const s = 'puente', t0 = sec(s).t0, t_e = As(s, 'no te endeudas'), t_i = As(s, 'algo invertido,'), t_n = As(s, 'no lo tienes');
  hit(t0 + .05, 12, 'whoosh'); hit(t_e + .1, 20, 'stamp'); hit(t_i + .1, 14, 'ping'); hit(t_n + .2, 22, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_e, 1.0], [t_e + .4, 1.06], [t_i, 1.0], [t_n + .4, 1.07]]);
    tx(c, 'APÁRTALO DESDE YA', 540, 200, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    const kj = pb(T, t0 - .4); c.save(); c.translate(290, 750); c.scale(kj, kj); shp(c, R4(-180, -230, 360, 460), '#FFFFFF', { sharp: true, w: 7, lc: C.ink, seed: 12400 }); box(c, -198, -280, 396, 54, C.goldL, 12401); const n = Math.floor(30 * pr(T, t0 + .1, Math.max(1.5, t_i - t0), easeIO)); for (let i = 0; i < n; i++) coin(c, -130 + (i % 6) * 52, 190 - Math.floor(i / 6) * 56 + 2 * Math.sin(T * 3 + i), 25, 1); tx(c, 'SOAT', 0, -165, { size: 68, f: 'ui' }); c.restore();
    for (let q = 0; q < 3; q++) { const ph = (T * 1.1 + q / 3) % 1; coin(c, 290 + 30 * Math.sin(q * 2), 330 + ph * 130, 24, ph < .85 ? 1 : 0); }
    if (T > t_e) stamp(c, 'SIN DEUDA', 290, 1060, T, t_e, { size: 62, col: GRN, rot: -.05 });
    // planta de la inversión, protegida
    const kp = pb(T, t0 - .2), g = .55 + .45 * pr(T, t_i - .3, 1.6, easeIO); c.save(); c.translate(790, 980); c.scale(kp, kp); shp(c, [[-120, -150], [120, -150], [85, 0], [-85, 0]], '#D98B4A', { sharp: true, w: 6, lc: C.ink, seed: 12420 }); tx(c, 'INVERSIÓN', 0, -80, { size: 36, f: 'ui', max: 180 }); ln(c, [[0, -150], [8 * Math.sin(T * 2), -150 - 330 * g]], { w: 14, col: GRN, straight: true, taper: 0, seed: 4 }); for (let i = 0; i < 6; i++) { const y = -190 - i * 52 * g, d = i % 2 ? 1 : -1, r = 78 * g; shp(c, [[0, y], [d * r * .6, y - 46], [d * r * 1.25, y - 22], [d * r * .6, y + 10]], '#5FBF82', { w: 5, lc: C.ink, seed: 12430 + i }); } c.restore();
    if (T > t_n) { ring(c, 790, 740, 235, 320, pr(T, t_n, .7), { col: C.gold, w: 12, seed: 12440 }); tag(c, 'NO SE TOCA', 790, 1075, { size: 48, bg: C.gold, sc: pb(T, t_n + .2) }); burst(c, 790, 740, T, t_n + .2, { R: 420 }); }
    person(c, 540, 1430, .76, { seed: 5, shirt: YOU, ...idle(T), look: T > t_i ? 1 : -1, mouth: T > t_e ? 'grin' : 'smile', armL: T < t_i ? [2.3, .3] : undefined, armR: T > t_i ? [2.3, .3] : undefined });
    src(c, 'Ilustrativo: toda inversión puede subir o bajar', 1475);
  }); }

// 7 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_d = As(s, 'después,'), t_q = As(s, '¿Tienes carro'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 14, 'whoosh'); hit(t_d + .1, 12, 'ping'); hit(t_q + .1, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    if (T < t_q - .1) { tx(c, '1. LO QUE YA VIENE', 540, 200, { size: 92, col: C.chalk, sh: C.goldD, clipP: pr(T, t0 - .2, .5, easeIO), max: 1000 }); tx(c, '2. INVERTIR CON CALMA', 540, 310, { size: 92, col: C.gold, sh: C.goldD, clipP: pr(T, t_d - .1, .5, easeIO), max: 1000 }); }
    else { tx(c, '¿CARRO O MOTO?', 540, 200, { size: 104, col: C.chalk, sh: C.goldD, sc: pb(T, t_q - .1), max: 1000 }); tx(c, '¿CUÁNTO PAGASTE?', 540, 310, { size: 100, col: C.gold, sh: C.goldD, sc: pb(T, t_q), max: 1000 }); }
    [[270, MT], [810, C.lav]].forEach(([x, col], i) => { const on = T > t_q + .4 && Math.floor((T - t_q) * 1.5) % 2 === i, k = pb(T, t0 - .3 + i * .15) * (on ? 1.07 : 1); if (k <= 0) return; c.save(); c.translate(x, 580); c.scale(k, k); box(c, -225, -165, 450, 330, C.paper, 12500 + i, on ? C.gold : C.ink); INKC = C.ink; if (i) moto(c, 0, 115, .82, T); else car(c, 0, 110, .85, T, MT); INKC = C.chalk; c.restore(); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .15); resetT(c); INKC = C.ink; }
startFilm('soat_2027', cover);
