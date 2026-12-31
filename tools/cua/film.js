// TITÁN · «Cuarto año seguido subiendo. ¿Y el quinto?» (jueves 31 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/cuarto_anio_bolsa/guiones.py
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
function poly(c, pts, p, col, w = 12) { const u = p * (pts.length - 1), k = Math.floor(u), q = pts.slice(0, k + 1); if (k < pts.length - 1) q.push([lerp(pts[k][0], pts[k + 1][0], u - k), lerp(pts[k][1], pts[k + 1][1], u - k)]); if (q.length > 1) ln(c, q, { w, col, straight: true, seed: 12 }); return q[q.length - 1]; }


// gráfico: P = puntos 0..1 (x, y hacia abajo); p = progreso
function chart(c, x, y, w, h, P, p, col, sd, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); box(c, -w / 2, -h / 2, w, h, '#FFFFFF', sd); if (p > 0) ln(c, P.map(([a, b]) => [-w / 2 + 50 + a * (w - 100), -h / 2 + 50 + b * (h - 100)]), { w: 11, col, straight: true, p, seed: sd + 1 }); c.restore(); }


const peso = v => '$' + Math.round(v).toLocaleString('de-DE');

function flecha(c, x, y, s, d, col, sd) { const p = [[-14, 80], [14, 80], [14, -10], [46, -10], [0, -80], [-46, -10], [-14, -10]]; shp(c, p.map(([a, b]) => [x + a * s, y + b * s * d]), col, { sharp: true, w: 5, lc: C.ink, seed: sd }); }
const clq = v => Math.max(0, Math.min(1, v));
const UP = [[0, .92], [.14, .8], [.26, .86], [.4, .62], [.52, .68], [.66, .42], [.78, .47], [.9, .18], [1, .1]];
const Y4 = [['2023', '+24 %', 24.2], ['2024', '+23 %', 23.3], ['2025', '+16 %', 16.4], ['2026', '+7 %*', 7.1]];
const Q5 = [['1946', -12], ['1953', -7], ['1986', 14.6], ['1999', 19.5], ['2007', 3.5]];
// barras hacia arriba o abajo desde y0
function barra(c, x, y0, w, v, col, sd) { const a = Math.abs(v); if (a < 4) return; box(c, x - w / 2, v > 0 ? y0 - a : y0, w, a, col, sd); }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_4 = As(s, 'cuarto año'), t_o = As(s, 'qué pasó'), t_5 = As(s, 'en el quinto');
  hit(.05, 20, 'impact'); [0, 1, 2, 3].forEach(i => hit(.25 + i * (t_4 - .1) / 4, 14, 'ping')); hit(t_4 + .1, 28, 'impact'); hit(t_o + .1, 14, 'whoosh'); hit(t_5 + .1, 28, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_4, 1.0], [t_4 + .3, 1.07], [t_o, 1.0], [t_5 + .4, 1.08]], shake(T, t_4) + shake(T, t_5));
    tx(c, '4 AÑOS SUBIENDO', 540, 200, { size: 100, col: GRN, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }) + settle(T, t_4, { amp: .1, freq: 3, decay: 5 }), max: 960 }); tx(c, '¿Y EL QUINTO?', 540, 315, { size: 112, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_5, { amp: .14, freq: 3, decay: 5 }), max: 960 });
    box(c, 70, 410, 940, 560, '#FFFFFF', 21000); ln(c, [[105, 885], [975, 885]], { w: 7, straight: true, seed: 21001 });
    Y4.forEach(([a, l, v], i) => { const x = 190 + i * 175, p = pr(T, -.35 + i * (t_4 - .1) / 4, .5, easeIO); barra(c, x, 881, 118, v * 13 * Math.max(.08, p), i === 3 ? '#5FBF82' : MT, 21010 + i); tx(c, a, x, 925, { size: 38, f: 'ui' }); if (p > .5) tx(c, l, x, 881 - v * 13 - 36, { size: 42, f: 'ui', col: GRN }); });
    const j = T > t_5 ? 8 * Math.sin(T * 9) : 0; ln(c, [[832, 560], [948, 560], [948, 878], [832, 878], [832, 560]], { w: 6, col: C.goldD, straight: true, seed: 21030 }); tx(c, '¿?', 890 + j, 715, { size: 100, f: 'ui', col: RED2, sc: 1 + .07 * Math.sin(T * 6) }); tx(c, '2027', 890, 925, { size: 38, f: 'ui' }); burst(c, 890, 715, T, t_5 + .05, { R: 420, col: RED2 });
    person(c, 260, 1430, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_o ? 'o' : 'grin', armL: T < t_o ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, jump: T > t_4 && T < t_o ? 16 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 820, 1430, .8, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_5 ? 'flat' : 'smile', armL: T > t_o ? [1.9, 1.7] : undefined });
    tag(c, 'BOLSA DE EE. UU.', 540, 1030, { size: 42, bg: C.goldL }); src(c, 'S&P 500, sin dividendos · *2026 al cierre del 30 de diciembre', 1475);
  }); }

// 2 · La cuenta
if (has('cuenta')) { const s = 'cuenta', t0 = sec(s).t0, t_m = As(s, 'un millón de'), t_23 = As(s, 'dos mil veintitrés'), t_19 = As(s, 'un millón novecientos');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .1, 18, 'ping'); hit(t_23 + .1, 14, 'stamp'); hit(t_19 + .3, 30, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_m, 1.0], [t_19, 1.0], [t_19 + .5, 1.09]], shake(T, t_19 + .2));
    tx(c, 'LA CUENTA', 540, 205, { size: 118, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    chart(c, 540, 560, 900, 500, UP, lerp(.12, 1, pr(T, t0, Math.max(1, t_19 + .3 - t0), easeIO)), GRN, 21100, pb(T, t0 - .35)); tag(c, 'ENERO 2023', 240, 375, { size: 40, bg: C.goldL, sc: pb(T, t0 - .15) * (1 + settle(T, t_23, { amp: .16, freq: 4, decay: 5 })) }); if (T > t_19) tag(c, 'HOY', 880, 735, { size: 44, bg: MT, sc: pb(T, t_19) });
    const p = pr(T, t_19 - .2, .35, easeIO); pill(c, (p > 0 ? '≈ ' : '') + peso(lerp(1e6, 1.909e6, p)), 540, 940, { size: p > 0 ? 108 : 88, f: 'ui', col: p > 0 ? MT : C.gold, sc: (p > 0 ? pb(T, t_19 - .15) : pb(T, t0 - .1)) * (1 + settle(T, t_m, { amp: .1, freq: 4, decay: 5 })) }); burst(c, 540, 940, T, t_19 + .25, { R: 560, col: GRN });
    person(c, 540, 1435, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_19 ? 'grin' : 'smile', armL: T > t_19 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, armR: T > t_19 ? [2.7, .4 + .2 * Math.cos(T * 7)] : undefined, jump: T > t_19 ? 20 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Ejemplo hipotético, sin dividendos, comisiones, impuestos ni cambio del dólar', 1490);
  }); }

// 3 · Es rara
if (has('rara')) { const s = 'rara', t0 = sec(s).t0, t_r = As(s, 'es rara.'), t_28 = As(s, 'Desde mil'), t_5 = As(s, 'solo se había');
  hit(t0 + .05, 14, 'whoosh'); hit(t_r + .1, 24, 'stamp'); [0, 1, 2, 3, 4].forEach(i => hit(t_28 + .2 + i * .25, 14, 'ping')); hit(t_5 + .1, 28, 'impact');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.06], [t_r + .3, 1.05], [t_28, 1.0], [t_5, 1.0], [t_5 + .4, 1.09]], shake(T, t_5));
    tx(c, 'UNA RACHA RARA', 540, 205, { size: 106, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4) * (1 + settle(T, t_r, { amp: .1, freq: 3, decay: 5 })), max: 960 });
    INKC = C.ink; const k = pb(T, t0 - .3); c.save(); c.translate(540, 575); c.scale(k, k); box(c, -460, -240, 920, 480, '#FFFFFF', 21200); const seen = [18, 25, 58, 71, 79]; for (let i = 0; i < 98; i++) { const x = -402 + (i % 14) * 62, y = -186 + Math.floor(i / 14) * 62, h = seen.indexOf(i), on = h >= 0 && T > t_28 + .2 + h * .25; c.fillStyle = on ? C.gold : '#DAD7CE'; c.beginPath(); c.arc(x, y, on ? 23 + 3 * Math.sin(T * 6 + h) : 13 + 1.5 * Math.sin(T * 3 + i), 0, TAU); c.fill(); if (on) { c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke(); } } c.restore(); INKC = C.chalk;
    pill(c, T > t_5 ? 'SOLO 5 VECES' : 'DESDE 1928', 540, 930, { size: T > t_5 ? 110 : 70, f: 'ui', col: C.gold, sc: T > t_5 ? pb(T, t_5) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 930, T, t_5 + .1, { R: 560 });
    person(c, 540, 1435, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_r ? 'o' : 'smile', armR: T > t_28 ? [2.4, .3 + .2 * Math.sin(T * 5)] : [1.9, 1.7] });
    src(c, 'Cada punto es un año del S&P 500 (1928–2025); en dorado, el quinto año de cada racha', 1490);
  }, true); }

// 4 · El quinto año
if (has('quinto')) { const s = 'quinto', t0 = sec(s).t0, t_u = As(s, 'Tres veces'), t_d = As(s, 'dos veces'), t_12 = As(s, 'doce por'), t_7 = As(s, 'siete por') - .2;
  hit(t0 + .05, 14, 'whoosh'); [0, 1, 2].forEach(i => hit(t_u + .1 + i * .25, 18, 'ping')); hit(t_d + .1, 18, 'whoosh'); hit(t_12 + .1, 28, 'impact'); hit(t_7 + .1, 26, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_u, 1.0], [t_u + .5, 1.05], [t_12, 1.0], [t_12 + .3, 1.07], [t_7, 1.02], [t_7 + .3, 1.07]], shake(T, t_12) + shake(T, t_7));
    tx(c, '¿Y EL QUINTO AÑO?', 540, 205, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    const k = pb(T, t0 - .3); c.save(); c.translate(540, 600); c.scale(k, k); c.translate(-540, -600); box(c, 70, 300, 940, 600, '#FFFFFF', 21300); ln(c, [[105, 640], [975, 640]], { w: 7, straight: true, seed: 21301 });
    Q5.forEach(([a, v], i) => { const neg = v < 0, x = 185 + i * 178, t = neg ? (i ? t_7 : t_12) : t_u + .1 + (i - 2) * .25, p = pr(T, t, .4, easeIO); barra(c, x, 640, 120, (v > 0 ? 1 : -1) * Math.max(6, Math.abs(v) * 12.5 * p), neg ? '#E8897F' : '#5FBF82', 21310 + i); tx(c, a, x, neg ? 596 : 684, { size: 40, f: 'ui' }); if (p > .4) tx(c, (neg ? '−' : '+') + String(Math.abs(v)).replace('.', ',') + ' %', x, 640 - v * 12.5 + (neg ? 42 : -36), { size: 44, f: 'ui', col: neg ? RED2 : GRN }); }); c.restore();
    pill(c, T > t_d ? 'SUBIÓ 3 · CAYÓ 2' : '¿SUBIÓ O CAYÓ?', 540, 1000, { size: 70, f: 'ui', col: T > t_d ? C.gold : C.gold, sc: T > t_d ? pb(T, t_d) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 280, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_12 ? 'o' : T > t_u ? 'grin' : 'o', armL: T > t_u && T < t_d ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, sweat: T > t_12 ? T : 0 }); person(c, 800, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_d ? 'flat' : 'smile', armL: T > t_12 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'S&P 500 en el quinto año de cada racha · Yahoo Finance, 29 de diciembre de 2026', 1490);
  }); }

// 5 · La última vez
if (has('ultima')) { const s = 'ultima', t0 = sec(s).t0, t_7 = As(s, 'dos mil siete.'), t_3 = As(s, 'tres y medio'), t_s = As(s, 'Y al siguiente,'), t_d = As(s, 'se desplomó'), t_38 = As(s, 'se desplomó') + .35;
  hit(t0 + .05, 14, 'whoosh'); hit(t_7 + .1, 18, 'stamp'); hit(t_3 + .1, 18, 'ping'); hit(t_s + .1, 14, 'whoosh'); hit(t_d + .3, 26, 'impact'); hit(t_38 + .1, 32, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.06], [t_3, 1.0], [t_3 + .3, 1.05], [t_s, 1.0], [t_38, 1.0], [t_38 + .4, 1.1]], shake(T, t_d) + shake(T, t_38));
    tx(c, 'LA ÚLTIMA VEZ', 540, 205, { size: 110, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4), max: 960 });
    INKC = C.ink; chart(c, 540, 580, 920, 560, [[0, .3], [.1, .24], [.2, .3], [.32, .16], [.42, .2], [.52, .1], [.62, .3], [.7, .26], [.8, .62], [.88, .58], [1, .94]], T < t_s ? lerp(.08, .52, pr(T, t0, Math.max(1, t_3 + .3 - t0), easeIO)) : lerp(.52, 1, pr(T, t_s, Math.max(.6, t_38 + .1 - t_s), easeIO)), T < t_s ? GRN : RED2, 21400, pb(T, t0 - .3));
    tag(c, '2007', 230, 770, { size: 48, bg: MT, sc: pb(T, t0 - .1) * (1 + settle(T, t_7, { amp: .16, freq: 4, decay: 5 })) }); if (T > t_3) tag(c, '+3,5 %', 230, 690, { size: 48, bg: MT, sc: pb(T, t_3) }); if (T > t_s) tag(c, '2008', 860, 390, { size: 48, bg: PK, sc: pb(T, t_s) }); INKC = C.chalk;
    pill(c, T > t_38 ? '−38 %' : T > t_s ? 'Y AL AÑO SIGUIENTE…' : 'QUINTO AÑO SUBIENDO', 540, 965, { size: T > t_38 ? 132 : 60, f: 'ui', col: T > t_s ? PK : C.gold, sc: T > t_38 ? pb(T, t_38) : T > t_s ? pb(T, t_s) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 965, T, t_38 + .1, { R: 600, col: RED2 });
    person(c, 540, 1440, .78, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_s ? 'o' : 'grin', brow: T > t_s ? 1 : 0, sweat: T > t_d ? T : 0, armL: T > t_38 ? [2.7, .5 + .2 * Math.sin(T * 9)] : undefined, armR: T > t_38 ? [2.7, .5 + .2 * Math.cos(T * 9)] : T < t_s ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'S&P 500, sin dividendos · línea ilustrativa', 1490);
  }, true); }

// 6 · Nadie lo sabe
if (has('nadie')) { const s = 'nadie', t0 = sec(s).t0, t_c = As(s, 'se cae?'), t_n = As(s, 'Nadie'), t_5 = As(s, 'Cinco casos'), t_p = As(s, 'muy poquitos');
  hit(t0 + .05, 14, 'whoosh'); hit(t_n + .1, 30, 'stamp'); hit(t_5 + .1, 14, 'ping'); hit(t_p + .1, 20, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_c, 1.0], [t_n + .3, 1.08], [t_5, 1.0], [t_p + .3, 1.06]], shake(T, t_n));
    tx(c, '¿SE CAE EN 2027?', 540, 205, { size: 104, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    cal(c, 540, 510, 1.35, '2027', '¿?', 21500, pb(T, t0 - .35) * (1 + settle(T, t_n, { amp: .1, freq: 4, decay: 5 }))); const b = 12 * Math.sin(T * 5); const k = pb(T, t0 - .2); c.save(); c.translate(200, 510 + b); c.scale(k, k); flecha(c, 0, 0, 1.4, 1, '#5FBF82', 21510); c.restore(); c.save(); c.translate(880, 510 - b); c.scale(k, k); flecha(c, 0, 0, 1.4, -1, '#E8897F', 21511); c.restore();
    if (T > t_n) stamp(c, 'NADIE LO SABE', 540, 790, T, t_n, { size: 104, col: RED2, rot: -.04 }); else pill(c, '¿SUBE O BAJA?', 540, 790, { size: 70, f: 'ui', sc: pb(T, t0 - .1) * (1 + .04 * Math.sin(T * 6)) }); burst(c, 540, 790, T, t_n + .1, { R: 580, col: RED2 });
    [0, 1, 2, 3, 4].forEach(i => coin(c, 340 + i * 100, 935 + 8 * Math.sin(T * 3 + i), 34, pb(T, t0 + i * .05) * (1 + settle(T, t_5 + i * .08, { amp: .3, freq: 4, decay: 5 })))); tag(c, T > t_p ? '5 CASOS: MUY POQUITOS' : '5 CASOS', 540, 1030, { size: 46, bg: T > t_p ? PK : C.goldL, sc: T > t_p ? pb(T, t_p) : pb(T, t0) });
    person(c, 280, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_n ? 'flat' : 'o', armR: [1.9, 1.7] }); person(c, 800, 1440, .8, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_n ? 'smile' : 'o', armL: T > t_n ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'El pasado no garantiza lo que viene', 1490);
  }); }

// 7 · Lo que sí decides
if (has('decide')) { const s = 'decide', t0 = sec(s).t0, t_1 = As(s, 'poco a poco,'), t_2 = As(s, 'repartiendo'), t_3 = As(s, 'y sin meter');
  hit(t0 + .05, 14, 'whoosh'); hit(t_1 + .1, 22, 'stamp'); hit(t_2 + .1, 22, 'stamp'); hit(t_3 + .1, 24, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_1, 1.0], [t_1 + .3, 1.05], [t_2, 1.0], [t_2 + .3, 1.05], [t_3, 1.0], [t_3 + .4, 1.07]]);
    tx(c, 'LO QUE SÍ DECIDES', 540, 205, { size: 100, col: GRN, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['POCO A POCO', C.goldL, t_1], ['REPARTIENDO', C.lav, t_2], ['SIN LA PLATA QUE NECESITAS', MT, t_3]].forEach(([l, col, t], i) => { const y = 410 + i * 200, on = T > t, k = pb(T, t0 - .35 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })); c.save(); c.translate(540 + 5 * Math.sin(T * 2 + i), y); c.scale(k, k); box(c, -440, -84, 880, 168, on ? col : '#FFFFFF', 21600 + i * 4); c.fillStyle = C.navy; c.beginPath(); c.arc(-355, 0, 52, 0, TAU); c.fill(); tx(c, on ? '✓' : String(i + 1), -355, 3, { size: 62, f: 'ui', col: C.gold }); tx(c, l, 55, 3, { size: 66, f: 'ui', col: on ? C.ink : '#A9A79F', max: 640 }); c.restore(); if (on && i < 2) for (let j = 0; j < 5; j++) { const u = clq((T - t - j * .12) * 2.5); coin(c, i ? 300 + j * 120 : 300 + j * 120, y + 88 - 34 * Math.sin(u * Math.PI), 20, u); } });
    burst(c, 540, 810, T, t_3 + .15, { R: 600, col: GRN }); pill(c, 'TU PLAN, NO LA RACHA', 540, 1000, { size: 56, f: 'ui', col: C.gold, sc: pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_3 ? 'grin' : 'smile', armR: T > t_1 ? [2.5, .3 + .2 * Math.sin(T * 5)] : undefined, armL: T > t_3 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, jump: T > t_3 ? 14 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Educativo · diversificar no evita las pérdidas', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_1 = As(s, 'sube,'), t_5 = As(s, 'o baja?'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_1 + .05, 20, 'stamp'); hit(t_5 + .05, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿Y EN 2027?', 540, 220, { size: 122, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 });
    [['SUBE', MT, t_1], ['BAJA', PK, t_5]].forEach(([w, col, t], i) => { const on = T > t_5 + .5 && Math.floor((T - t_5) * 1.6) % 2 === i, u = T > t, x = 300 + i * 480; INKC = C.ink; const k = pb(T, t0 - .2 + i * .1); c.save(); c.translate(x, 460 + 10 * Math.sin(T * 3 + i * 3)); c.scale(k, k); flecha(c, 0, 0, 1.2, i ? -1 : 1, i ? '#E8897F' : '#5FBF82', 21700 + i); c.restore(); INKC = C.chalk; pill(c, u ? w : '¿?', x, 670, { size: 96, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy2, sc: u ? pb(T, t) * (on ? 1.08 : 1) : k * (1 + .04 * Math.sin(T * 6 + i)) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('cuarto_anio_bolsa', cover);
