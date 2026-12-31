// TITÁN · «Mañana cambian 5 cosas en tu plata» (jueves 31 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/cambios_1_enero/guiones.py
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

function phone(c, x, y, s, k, sd, draw, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); box(c, -120, -215, 240, 430, C.navy, sd, C.ink); box(c, -103, -185, 206, 355, '#FFFFFF', sd + 1); c.fillStyle = C.chalk; c.beginPath(); c.arc(0, 192, 11, 0, TAU); c.fill(); if (draw) draw(c); c.restore(); }
function pack(c, x, y, s, k, sd, lab) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -120, -100, 240, 200, '#D9A566', sd); box(c, -22, -100, 44, 200, '#F1D9A8', sd + 1); if (lab) tag(c, lab, 0, 30, { size: 40, bg: C.paper }); c.restore(); }
function form(c, x, y, s, k, sd, T, title, rot = 0, chk = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); box(c, -190, -240, 380, 480, '#FFFFFF', sd); box(c, -190, -240, 380, 84, C.lav, sd + 1); tx(c, title, 0, -196, { size: 42, f: 'ui', max: 340 }); for (let i = 0; i < 4; i++) { box(c, -155, -120 + i * 82, 48, 48, C.paper, sd + 2 + i); ln(c, [[-85, -96 + i * 82], [150 - (i % 2) * 50, -96 + i * 82]], { w: 8, col: '#C9C6BE', straight: true, seed: sd + 8 + i }); if (i < chk) ln(c, [[-148, -98 + i * 82], [-132, -80 + i * 82], [-100, -122 + i * 82]], { w: 9, col: GRN, straight: true, seed: sd + 12 + i }); } c.restore(); }
function flecha(c, x, y, s, d, col, sd) { const p = [[-14, 80], [14, 80], [14, -10], [46, -10], [0, -80], [-46, -10], [-14, -10]]; shp(c, p.map(([a, b]) => [x + a * s, y + b * s * d]), col, { sharp: true, w: 5, lc: C.ink, seed: sd }); }

const clp = v => Math.max(0, Math.min(1, v));
// marcador 1–5 arriba: el número activo late
function marca(c, T, n, t0) { for (let i = 1; i <= 5; i++) { const x = 540 + (i - 3) * 118, on = i === n, done = i < n; c.save(); c.translate(x, 325); const k = on ? pb(T, t0 - .2) * (1.18 + .05 * Math.sin(T * 6)) : 1; c.scale(k, k); c.fillStyle = on ? C.gold : done ? MT : '#FFFFFF'; c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.fill(); c.stroke(); tx(c, done ? '✓' : String(i), 0, 3, { size: 48, f: 'ui', col: done ? GRN : C.ink }); c.restore(); } }
function botella(c, x, y, s, k, sd, lv) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); shp(c, [[-34, -230], [34, -230], [36, -160], [92, -90], [92, 220], [-92, 220], [-92, -90], [-36, -160]], '#7A4A2B', { sharp: true, w: 6, lc: C.ink, seed: sd }); box(c, -40, -272, 80, 46, RED2, sd + 1); box(c, -92, -30, 184, 110, C.paper, sd + 2); tx(c, '1,5 L', 0, 27, { size: 54, f: 'ui' }); for (let i = 0; i < 5; i++) { const u = (lv * .5 + i / 5) % 1; c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(-60 + i * 30, 200 - u * 100, 7, 0, TAU); c.fill(); } c.restore(); }
const L5 = [['MÍNIMO', MT], ['CELULARES', PK], ['GASEOSAS', PK], ['SALUD', PK], ['RENTA', PK]];

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_5 = As(s, 'cinco cosas'), t_u = As(s, 'Una te'), t_4 = As(s, 'Las otras');
  hit(.05, 20, 'impact'); hit(t_5 + .1, 24, 'impact'); hit(t_u + .2, 24, 'stamp'); [0, 1, 2, 3].forEach(i => hit(t_4 + .1 + i * .25, 18, 'stamp'));
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_5, 1.0], [t_5 + .3, 1.07], [t_u, 1.0], [t_u + .3, 1.05], [t_4 + 1, 1.0], [t_4 + 1.4, 1.06]], shake(T, t_5) + shake(T, t_4));
    tx(c, 'MAÑANA CAMBIAN', 540, 200, { size: 100, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, '5 COSAS EN TU PLATA', 540, 312, { size: 90, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_5, { amp: .12, freq: 3, decay: 5 }), max: 960 });
    cal(c, 265, 680, 1.45, 'ENE', '1', 20001, 1 + settle(T, t_5, { amp: .12, freq: 4, decay: 5 }));
    L5.forEach(([l, col], i) => { const t = i ? t_4 + .1 + (i - 1) * .25 : t_u + .1, on = T > t, y = 465 + i * 112; const k = 1 + settle(T, t, { amp: .16, freq: 4, decay: 5 }); c.save(); c.translate(745 + 4 * Math.sin(T * 2 + i), y); c.scale(k, k); box(c, -235, -46, 470, 92, on ? col : '#FFFFFF', 20010 + i * 2); tx(c, String(i + 1), -190, 3, { size: 56, f: 'ui', col: C.goldD }); tx(c, l, 5, 3, { size: 46, f: 'ui', col: on ? C.ink : '#8E8C85' }); tx(c, on ? (i ? '−' : '+') : '?', 195, 3, { size: 60, f: 'ui', col: on ? (i ? RED2 : GRN) : '#8E8C85' }); c.restore(); });
    person(c, 260, 1430, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_4 ? 'o' : T > t_u ? 'grin' : 'o', armL: T > t_u && T < t_4 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, sweat: T > t_4 ? T : 0 }); person(c, 820, 1430, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_4 ? 'flat' : 'smile', armL: T < t_u ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Colombia, desde el 1 de enero de 2027', 1475);
  }); }

// 2 · Mínimo
if (has('minimo')) { const s = 'minimo', t0 = sec(s).t0, t_a = As(s, 'auxilio'), t_d = As(s, 'los descuentos,'), t_2 = As(s, 'doscientos ocho');
  hit(t0 + .05, 14, 'whoosh'); hit(t_a + .1, 16, 'ping'); hit(t_d + .1, 16, 'stamp'); hit(t_2 + .2, 30, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_a, 1.0], [t_2, 1.0], [t_2 + .5, 1.08]], shake(T, t_2 + .1));
    tx(c, 'EL MÍNIMO SUBE', 540, 205, { size: 106, col: GRN, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); marca(c, T, 1, t0);
    [['2026', '$1.859.928', C.lav, 0], ['2027', '$2.067.780', MT, 1]].forEach(([a, v, col, i]) => { const x = 290 + i * 500, k = pb(T, t0 - .3 + i * .1); c.save(); c.translate(x, 560); c.scale(k, k); box(c, -215, -130, 430, 260, '#FFFFFF', 20100 + i * 3); box(c, -215, -130, 430, 78, col, 20101 + i * 3); tx(c, a, 0, -88, { size: 50, f: 'ui' }); tx(c, v, 0, 40, { size: 64, f: 'ui', max: 400 }); c.restore(); });
    tag(c, 'CON AUXILIO DE TRANSPORTE', 540, 755, { size: 38, bg: C.goldL, sc: pb(T, t0 - .1) * (1 + settle(T, t_a, { amp: .16, freq: 4, decay: 5 })) }); tag(c, 'YA CON SALUD Y PENSIÓN DESCONTADAS', 540, 830, { size: 34, bg: C.lav, sc: pb(T, t0) * (1 + settle(T, t_d, { amp: .16, freq: 4, decay: 5 })) });
    const p = pr(T, t_2 - .1, .45, easeIO); pill(c, p > 0 ? '+' + peso(207852 * p) : '¿CUÁNTO MÁS?', 540, 985, { size: p > 0 ? 104 : 66, f: 'ui', col: MT, sc: p > 0 ? pb(T, t_2 - .1) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 965, T, t_2 + .2, { R: 560, col: GRN });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_2 ? 'grin' : 'smile', armL: T > t_2 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, armR: T > t_2 ? [2.7, .4 + .2 * Math.cos(T * 7)] : undefined, jump: T > t_2 ? 18 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Lo que llega al mes a quien gana el mínimo · Decretos 1985 y 1986 de 2026', 1490);
  }); }

// 3 · IVA
if (has('iva')) { const s = 'iva', t0 = sec(s).t0, t_n = As(s, 'no pagaban'), t_19 = As(s, 'diecinueve'), t_p = As(s, 'los pedidos'), t_t = As(s, 'también.');
  hit(t0 + .05, 14, 'whoosh'); hit(t_n + .1, 18, 'stamp'); hit(t_19 + .1, 30, 'impact'); hit(t_p + .1, 16, 'whoosh'); hit(t_t + .05, 24, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_n, 1.0], [t_19, 1.0], [t_19 + .4, 1.08], [t_p, 1.0], [t_t + .3, 1.06]], shake(T, t_19));
    tx(c, 'CELULARES CON IVA', 540, 205, { size: 94, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); marca(c, T, 2, t0);
    phone(c, 300, 640 + 6 * Math.sin(T * 2), .95, pb(T, t0 - .35) * (1 + settle(T, t_19, { amp: .12, freq: 4, decay: 5 })), 20200, cc => { tx(cc, 'IVA', 0, -75, { size: 60, f: 'ui' }); tx(cc, T > t_19 ? '19 %' : '0 %', 0, 20, { size: 86, f: 'ui', col: T > t_19 ? RED2 : GRN }); }, .04 * Math.sin(T * 2)); burst(c, 300, 640, T, t_19 + .05, { R: 460, col: RED2 });
    const k2 = pb(T, t0 - .25); pack(c, 780, 650 + (T > t_p ? 0 : 6 * Math.sin(T * 2.4)), 1.35, k2 * (1 + settle(T, t_p, { amp: .14, freq: 4, decay: 5 })), 20210, 'US$200'); if (T > t_t - .3) { stamp(c, '+19 %', 780, 500, T, t_t - .3, { size: 74, col: RED2, rot: .06 }); }
    tag(c, 'HASTA ≈ $1.200.000', 285, 895, { size: 36, bg: C.goldL, sc: pb(T, t0 - .15) }); tag(c, 'PEDIDOS DEL EXTERIOR', 790, 895, { size: 36, bg: C.goldL, sc: pb(T, t0 - .1) });
    pill(c, T > t_19 ? 'DE 0 % A 19 %' : 'ANTES: SIN IVA', 540, 1010, { size: 64, f: 'ui', col: T > t_19 ? PK : MT, sc: T > t_19 ? pb(T, t_19) : pb(T, t0) * (1 + settle(T, t_n, { amp: .14, freq: 4, decay: 5 })) });
    person(c, 540, 1445, .8, { seed: 22, shirt: C.navy2, ...idle(T), look: T > t_p ? 1 : -1, mouth: T > t_19 ? 'o' : 'smile', armR: T > t_p ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armL: T > t_19 && T < t_p ? [1.9, 1.7] : undefined });
    src(c, 'Ley 2646 de 2026 · celulares de hasta 22 UVT y envíos de hasta US$200', 1490);
  }); }

// 4 · Gaseosas
if (has('gaseosa')) { const s = 'gaseosa', t0 = sec(s).t0, t_a = As(s, 'más azúcar.'), t_l = As(s, 'litro y medio'), t_1 = As(s, 'mil veinte'), t_2 = As(s, 'mil ochenta');
  hit(t0 + .05, 14, 'whoosh'); hit(t_a + .1, 20, 'stamp'); hit(t_l + .1, 14, 'ping'); hit(t_1 + .1, 18, 'impact'); hit(t_2 + .1, 26, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_a, 1.0], [t_a + .3, 1.05], [t_1, 1.0], [t_2 + .4, 1.08]]);
    tx(c, 'GASEOSAS', 540, 205, { size: 120, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); marca(c, T, 3, t0);
    botella(c, 290, 700 + 5 * Math.sin(T * 2), 1.0, pb(T, t0 - .35) * (1 + settle(T, t_l, { amp: .1, freq: 4, decay: 5 })), 20300, L);
    if (T > t_a) for (let i = 0; i < 7; i++) { const u = clp((T - t_a - i * .12) * 1.8); if (u > 0) box(c, 135 + i * 45, 930 - 330 * (1 - u) - 22, 40, 40, '#FFFFFF', 20320 + i); }
    [['2026', '$1.020', C.lav, t_1], ['2027', '$1.080', PK, t_2]].forEach(([a, v, col, t], i) => { const y = 510 + i * 215, on = T > t, k = pb(T, t0 - .25 + i * .1) * (1 + settle(T, t, { amp: .15, freq: 4, decay: 5 })); c.save(); c.translate(755, y); c.scale(k, k); box(c, -220, -88, 440, 176, on ? col : '#FFFFFF', 20330 + i); tx(c, 'IMPUESTO ' + a, 0, -45, { size: 36, f: 'ui' }); tx(c, on ? v : '¿?', 0, 28, { size: 84, f: 'ui', col: on ? C.ink : C.goldD }); c.restore(); }); burst(c, 755, 725, T, t_2 + .1, { R: 420, col: RED2 });
    pill(c, T > t_2 ? '+$60 POR BOTELLA' : 'CON MÁS AZÚCAR', 600, 1000, { size: 58, f: 'ui', col: T > t_2 ? PK : C.gold, sc: T > t_2 ? pb(T, t_2 + .25) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 780, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_2 ? 'o' : 'smile', armL: T > t_a ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined }); person(c, 300, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: 1, mouth: T > t_2 ? 'flat' : 'smile', armR: T > t_2 ? [1.9, 1.7] : undefined });
    src(c, 'Bebidas con 9 g o más de azúcar añadido por 100 ml: $68 → $72', 1490);
  }); }

// 5 · Salud
if (has('salud')) { const s = 'salud', t0 = sec(s).t0, t_3 = As(s, 'tres mínimos,'), t_8 = As(s, 'ocho millones,'), t_1 = As(s, 'ciento veinte');
  hit(t0 + .05, 14, 'whoosh'); hit(t_3 + .1, 22, 'stamp'); hit(t_8 + .1, 16, 'ping'); hit(t_1 + .2, 30, 'impact');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.05], [t_3, 1.0], [t_3 + .3, 1.05], [t_8, 1.0], [t_1, 1.0], [t_1 + .5, 1.08]], shake(T, t_1 + .1));
    tx(c, 'SALUD: MÁS DESCUENTO', 540, 205, { size: 82, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4), max: 960 }); INKC = C.ink; marca(c, T, 4, t0);
    box(c, 90, 400, 900, 440, '#FFFFFF', 20400, C.ink); [['HASTA 3 MÍNIMOS', '4 %', MT], ['MÁS DE 3 Y HASTA 4', '4,5 %', C.goldL], ['MÁS DE 4 Y HASTA 10', '5,5 %', PK]].forEach(([l, v, col], i) => { const y = 480 + i * 140, k = pb(T, t0 - .25 + i * .1), act = i === 2 && T > t_8; c.save(); c.translate(540, y); const q = k * (act ? 1 + settle(T, t_8, { amp: .08, freq: 4, decay: 5 }) : i && T > t_3 ? 1 + settle(T, t_3 + i * .12, { amp: .05, freq: 4, decay: 5 }) : 1); c.scale(q, q); box(c, -415, -56, 830, 112, col, 20410 + i); tx(c, l, -110, 3, { size: 48, f: 'ui', max: 560 }); tx(c, v, 300, 3, { size: 70, f: 'ui', col: i ? RED2 : GRN }); c.restore(); });
    INKC = C.chalk; const p = pr(T, t_1 - .1, .45, easeIO); pill(c, p > 0 ? '+' + peso(120000 * p) + ' AL MES' : T > t_8 ? 'SUELDO: $8.000.000' : 'SI ERES ASALARIADO', 540, 965, { size: p > 0 ? 88 : 64, f: 'ui', col: p > 0 ? PK : C.gold, sc: p > 0 ? pb(T, t_1 - .1) : T > t_8 ? pb(T, t_8) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 965, T, t_1 + .2, { R: 560, col: RED2 });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_3 ? 'o' : 'smile', brow: T > t_1 ? 1 : 0, sweat: T > t_1 ? T : 0, armL: T > t_1 ? [2.7, .5 + .2 * Math.sin(T * 9)] : undefined, armR: T > t_3 ? [1.9, 1.7] : undefined });
    src(c, 'Ejemplo: $8.000.000 × 5,5 % = $440.000; antes, al 4 %, $320.000', 1490);
  }, true); }

// 6 · Renta
if (has('renta')) { const s = 'renta', t0 = sec(s).t0, t_b = As(s, 'declarar baja'), t_5 = As(s, 'cincuenta y ocho'), t_7 = As(s, 'setenta y ocho.');
  hit(t0 + .05, 14, 'whoosh'); hit(t_b + .1, 18, 'whoosh'); hit(t_5 + .2, 28, 'impact'); hit(t_7 - .1, 20, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_b, 1.0], [t_5, 1.0], [t_5 + .4, 1.08], [t_7 - .6, 1.0], [t_7 + .2, 1.05]], shake(T, t_5 + .1));
    tx(c, 'DECLARAR RENTA', 540, 205, { size: 104, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); marca(c, T, 5, t0);
    form(c, 270, 665 + 5 * Math.sin(T * 2), .98, pb(T, t0 - .35), 20500, T, 'RENTA', .03 * Math.sin(T * 1.6), Math.floor((T - t0) * 1.4) % 5);
    box(c, 540, 420, 440, 480, '#FFFFFF', 20520); ln(c, [[570, 830], [950, 830]], { w: 7, straight: true, seed: 20521 }); const g1 = pr(T, t0 - .2, .8, easeIO), g2 = pr(T, t_b, Math.max(.5, t_5 - t_b), easeIO); box(c, 585, 826 - 300 * Math.max(.05, g1), 150, 300 * Math.max(.05, g1), C.lav, 20522); box(c, 785, 826 - 223 * Math.max(.05, g2), 150, 223 * Math.max(.05, g2), PK, 20523); tx(c, 'ANTES', 660, 868, { size: 36, f: 'ui' }); tx(c, 'AHORA', 860, 868, { size: 36, f: 'ui' }); if (g1 > .5) tx(c, '$78 M', 660, 485, { size: 58, f: 'ui', sc: 1 + settle(T, t_7 - .1, { amp: .2, freq: 4, decay: 5 }) }); if (T > t_5) tx(c, '$58 M', 860, 560, { size: 58, f: 'ui', col: RED2, sc: pb(T, t_5) }); burst(c, 860, 600, T, t_5 + .1, { R: 420, col: RED2 });
    pill(c, T > t_5 ? '≈ $58 MILLONES AL AÑO' : 'BAJA EL TOPE', 540, 1000, { size: 60, f: 'ui', col: T > t_5 ? PK : C.gold, sc: T > t_5 ? pb(T, t_5 + .1) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_b ? 1 : -1, mouth: T > t_5 ? 'o' : 'smile', armR: T > t_b ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armL: T > t_5 ? [1.9, 1.7] : undefined });
    src(c, '1.040 UVT, con ingresos de 2027 · declarar no siempre es pagar', 1490);
  }); }

// 7 · Decide hoy
if (has('decide')) { const s = 'decide', t0 = sec(s).t0, t_v = As(s, 'se te vaya'), t_d = As(s, 'decide hoy'), t_c = As(s, 'Primero para'), t_i = As(s, 'y después,');
  hit(t0 + .05, 14, 'whoosh'); hit(t_v + .1, 16, 'whoosh'); hit(t_d + .1, 28, 'impact'); hit(t_c + .2, 20, 'stamp'); hit(t_i + .1, 24, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_v, 1.0], [t_d, 1.0], [t_d + .3, 1.07], [t_c, 1.0], [t_i + .4, 1.07]], shake(T, t_d));
    tx(c, T > t_d ? 'DECIDE HOY' : 'QUE NO SE TE VAYA', 540, 205, { size: T > t_d ? 122 : 92, col: T > t_d ? GRN : C.ink, sh: C.goldL, sc: T > t_d ? pb(T, t_d) : pb(T, t0 - .4), max: 960 });
    pill(c, '+$207.852 AL MES', 540, 370, { size: 72, f: 'ui', col: MT, sc: pb(T, t0 - .3) * (1 + settle(T, t_d, { amp: .12, freq: 4, decay: 5 })) });
    if (T < t_d) for (let i = 0; i < 6; i++) { const u = (L * .6 + i / 6) % 1; coin(c, 540 + (i - 2.5) * 170 * u, 440 + 480 * u * u, 26 * (1 - .3 * u), T > t_v - .6 ? 1 : 0); }
    [['COLCHÓN', C.lav, C.gold, t_c + .1], ['INVERTIR', C.lav, '#5FBF82', t_i]].forEach(([l, a, b, t], i) => { const x = 300 + i * 480, k = pb(T, t0 - .2 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })), n = clp((T - t) / 1.1); c.save(); c.translate(x, 760); c.scale(k, k); box(c, -175, -160, 350, 320, '#FFFFFF', 20600 + i * 3); if (n > 0) box(c, -175, 160 - 300 * n, 350, 300 * n, b, 20601 + i * 3); box(c, -60, -178, 120, 26, C.navy, 20602 + i * 3); tx(c, (i + 1) + '. ' + l, 0, 20, { size: 50, f: 'ui', max: 320 }); c.restore(); if (T > t) for (let j = 0; j < 4; j++) { const u = (T - t - j * .22) / .5; if (u > 0 && u < 1) coin(c, lerp(540, x, u), lerp(420, 600, u * u), 27, 1); } });
    burst(c, 540, 370, T, t_d + .1, { R: 560, col: GRN });
    person(c, 540, 1440, .82, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_d ? 'grin' : 'o', armL: T > t_c ? [2.6, .4 + .2 * Math.sin(T * 6)] : undefined, armR: T > t_i ? [2.6, .4 + .2 * Math.cos(T * 6)] : undefined, jump: T > t_i ? 16 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Ejemplo: aumento de quien gana el mínimo con auxilio de transporte', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_d = As(s, 'te pega'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_d + .05, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿CUÁL TE PEGA MÁS?', 540, 220, { size: 96, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 });
    const sel = T > t0 + .4 ? Math.floor((T - t0) * 2) % 5 : -1; L5.forEach(([l, col], i) => { const on = sel === i, x = i < 3 ? 195 + i * 345 : 370 + (i - 3) * 340, y = i < 3 ? 430 : 610; pill(c, (i + 1) + ' ' + l, x, y + 5 * Math.sin(T * 2 + i), { size: 38, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy2, sc: pb(T, t0 - .25 + i * .06) * (on ? 1.12 : 1) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('cambios_1_enero', cover);
