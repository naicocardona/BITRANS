// TITÁN · «Baja el tope de la tarjeta en enero» (miércoles 30 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/usura_enero_2027/guiones.py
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

function tarj(c, x, y, s, k, rot, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); shp(c, R4(-210, -130, 420, 260), C.vio, { sharp: true, w: 6, lc: C.ink, seed: sd }); box(c, -210, -85, 420, 52, C.navy, sd + 1); box(c, -165, 5, 76, 54, C.gold, sd + 2); [0, 1, 2, 3].forEach(i => box(c, -165 + i * 86, 82, 62, 14, C.lav, sd + 3 + i)); c.restore(); }
function flecha(c, x, y, s, d, col, sd) { const p = [[-14, 80], [14, 80], [14, -10], [46, -10], [0, -80], [-46, -10], [-14, -10]]; shp(c, p.map(([a, b]) => [x + a * s, y + b * s * d]), col, { sharp: true, w: 5, lc: C.ink, seed: sd }); }
// barra vertical: base en y, altura h
function bar(c, x, y, w, h, col, sd) { if (h > 4) box(c, x - w / 2, y - h, w, h, col, sd); }
const pct = v => v.toFixed(2).replace('.', ',') + ' %';

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'lo máximo'), t_t = As(s, 'la tarjeta'), t_n = As(s, 'no celebres');
  hit(.05, 20, 'impact'); hit(t_m + .1, 16, 'whoosh'); hit(t_t + .1, 22, 'impact'); hit(t_n + .1, 28, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_t, 1.0], [t_t + .3, 1.07], [t_n - .2, 1.0], [t_n + .3, 1.08]], shake(T, t_t) + shake(T, t_n));
    tx(c, 'TU TARJETA EN ENERO:', 540, 200, { size: 82, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, 'BAJA EL TOPE', 540, 312, { size: 122, col: GRN, sh: C.goldL, sc: 1 + settle(T, t_m, { amp: .12, freq: 3, decay: 5 }), max: 960 });
    tarj(c, 540, 615 + 8 * Math.sin(T * 2.2), 1.4, 1 + settle(T, t_t, { amp: .12, freq: 4, decay: 5 }), .05 * Math.sin(T * 1.8) - .05, 19001);
    const b = 14 * Math.sin(T * 6); [110, 970].forEach((x, i) => flecha(c, x, 600 + b, 1, -1, GRN, 19010 + i));
    if (T > t_n) { stamp(c, 'NO CELEBRES TODAVÍA', 540, 935, T, t_n, { size: 74, col: RED2, rot: -.04 }); burst(c, 540, 935, T, t_n + .1, { R: 560, col: RED2 }); } else pill(c, '29,27 % → 28,40 %', 540, 935, { size: 76, f: 'ui', col: MT, sc: 1 + .03 * Math.sin(T * 6) });
    person(c, 260, 1430, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_n ? 'o' : 'grin', armL: T < t_n ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, jump: T < t_n ? 16 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 820, 1430, .78, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_n ? 'flat' : 'smile', armL: T > t_n ? [2.4, .3 + .2 * Math.sin(T * 6)] : undefined });
    src(c, 'Tasa de usura para consumo, enero de 2027 · Superfinanciera', 1475);
  }); }

// 2 · El tope legal
if (has('tope')) { const s = 'tope', t0 = sec(s).t0, t_u = As(s, 'usura,'), t_l = As(s, 'tope legal'), t_29 = As(s, 'veintinueve'), t_28 = As(s, 'veintiocho');
  hit(t0 + .05, 14, 'whoosh'); hit(t_u + .1, 22, 'stamp'); hit(t_l + .1, 14, 'ping'); hit(t_29 + .2, 20, 'impact'); hit(t_28 + .3, 26, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_u + .3, 1.05], [t_29, 1.0], [t_28, 1.0], [t_28 + .5, 1.08]]);
    tx(c, 'TASA DE USURA', 540, 205, { size: 108, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4) * (1 + settle(T, t_u, { amp: .1, freq: 3, decay: 5 })), max: 960 }); tag(c, 'LO MÁXIMO LEGAL EN INTERESES', 540, 320, { size: 44, bg: C.goldL, sc: pb(T, t0 - .15) * (1 + settle(T, t_l, { amp: .15, freq: 4, decay: 5 })) });
    box(c, 110, 400, 860, 560, '#FFFFFF', 19100, C.ink); ln(c, [[150, 870], [930, 870]], { w: 7, straight: true, seed: 19101 });
    const g1 = pr(T, t0 - .2, Math.max(.8, t_29 + .3 - t0), easeIO), g2 = pr(T, t_28 - .1, .6, easeIO); bar(c, 340, 866, 210, 300 * g1, PK, 19102); bar(c, 740, 866, 210, 291 * Math.max(.05, g2), MT, 19103);
    tx(c, 'DICIEMBRE', 340, 915, { size: 40, f: 'ui' }); tx(c, 'ENERO', 740, 915, { size: 40, f: 'ui' }); if (T > t_29) pill(c, '29,27 %', 340, 500, { size: 64, f: 'ui', col: PK, sc: pb(T, t_29) }); if (T > t_28) pill(c, '28,40 %', 740, 500, { size: 64, f: 'ui', col: MT, sc: pb(T, t_28) }); else tx(c, '¿?', 740, 700 + 8 * Math.sin(T * 4), { size: 110, f: 'ui', col: C.goldD, sc: pb(T, t0) }); burst(c, 740, 500, T, t_28 + .2, { R: 420, col: GRN });
    if (T > t_28) tag(c, '−0,87 PUNTOS', 540, 1025, { size: 46, bg: MT, sc: pb(T, t_28 + .5) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_28 ? 1 : -1, mouth: T > t_28 ? 'smile' : 'o', armR: T > t_28 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armL: T > t_29 && T < t_28 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Superfinanciera, Resolución 2148 de 2026 · efectivo anual, crédito de consumo', 1490);
  }); }

// 3 · En plata
if (has('plata')) { const s = 'plata', t0 = sec(s).t0, t_d = As(s, 'Si debes'), t_a = As(s, 'te ahorras'), t_8 = As(s, 'ocho mil'), t_e = As(s, 'En todo el');
  hit(t0 + .05, 14, 'whoosh'); hit(t_d + .3, 20, 'stamp'); hit(t_a + .1, 14, 'whoosh'); hit(t_8 + .2, 30, 'impact'); hit(t_e + .1, 24, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_d, 1.0], [t_d + .4, 1.05], [t_a, 1.0], [t_8 + .4, 1.05], [t_e, 1.0], [t_e + .3, 1.07]], shake(T, t_8 + .1));
    tx(c, '¿Y EN PLATA?', 540, 215, { size: 108, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    tarj(c, 265, 480 + 6 * Math.sin(T * 2), .9, pb(T, t0 - .35), -.06, 19200); pill(c, 'DEBES $1.000.000', 740, 430, { size: 48, f: 'ui', col: PK, sc: pb(T, t0 - .2) * (1 + settle(T, t_d, { amp: .15, freq: 4, decay: 5 })) }); tag(c, 'TODO EL AÑO, A LA TASA MÁXIMA', 745, 540, { size: 30, bg: C.goldL, sc: pb(T, t0 - .1) });
    const p = pr(T, t_8, .5, easeIO); pill(c, T > t_a ? 'AHORRO: ' + peso(8700 * p) : '¿AHORRO?', 540, 780, { size: T > t_a ? 92 : 80, f: 'ui', col: MT, sc: T > t_a ? pb(T, t_a) : pb(T, t0) * (1 + .04 * Math.sin(T * 6)) }); burst(c, 540, 780, T, t_8 + .3, { R: 560, col: GRN });
    if (T > t_e) stamp(c, 'EN TODO EL AÑO', 540, 960, T, t_e, { size: 84, col: RED2, rot: -.04 }); else [0, 1, 2, 3, 4].forEach(i => coin(c, 380 + i * 80, 945 + 10 * Math.sin(T * 3 + i), 30, pb(T, t0 - .1 + i * .06)));
    person(c, 300, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_e ? 'flat' : T > t_8 ? 'o' : 'smile', armR: T > t_8 ? [1.9, 1.7] : undefined, brow: T > t_e ? 1 : 0 }); person(c, 780, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_8 ? 'o' : 'smile', armL: T > t_e ? [2.4, .3 + .2 * Math.sin(T * 6)] : undefined });
    src(c, 'Ejemplo: $292.700 − $284.000 · sin cuota de manejo ni seguros', 1490);
  }); }

// 4 · Hace un año era menor
if (has('antes')) { const s = 'antes', t0 = sec(s).t0, t_m = As(s, 'más alta'), t_26 = As(s, 'en enero de'), t_24 = As(s, 'veinticuatro');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .1, 24, 'stamp'); hit(t_26 + .1, 14, 'ping'); hit(t_24 + .2, 28, 'impact');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.07], [t_m + .3, 1.06], [t_26, 1.0], [t_24, 1.0], [t_24 + .5, 1.09]], shake(T, t_24 + .1));
    tx(c, 'SIGUE MÁS ALTA', 540, 205, { size: 112, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4) * (1 + settle(T, t_m, { amp: .1, freq: 3, decay: 5 })), max: 960 });
    INKC = C.ink; box(c, 110, 320, 860, 600, '#FFFFFF', 19300, C.ink); ln(c, [[150, 830], [930, 830]], { w: 7, straight: true, seed: 19301 }); const k = pb(T, t0 - .3), g = pr(T, t_24 - .3, .6, easeIO); bar(c, 340, 826, 210, 244 * g, C.lav, 19302); bar(c, 740, 826, 210, 284 * Math.min(1, k), RED2, 19303);
    tx(c, 'ENERO 2026', 340, 875, { size: 40, f: 'ui' }); tx(c, 'ENERO 2027', 740, 875, { size: 40, f: 'ui' }); INKC = C.chalk; if (T > t_24) pill(c, '24,36 %', 340, 480, { size: 66, f: 'ui', col: MT, sc: pb(T, t_24) }); else { INKC = C.ink; tx(c, '¿?', 340, 670 + 8 * Math.sin(T * 4), { size: 110, f: 'ui', col: C.goldD, sc: pb(T, t0 - .1) }); INKC = C.chalk; } pill(c, '28,40 %', 740, 440, { size: 66, f: 'ui', col: PK, sc: pb(T, t0 - .2) }); burst(c, 340, 480, T, t_24 + .15, { R: 460, col: GRN });
    if (T > t_24) pill(c, 'HACE UN AÑO ERA MENOR', 540, 1000, { size: 54, f: 'ui', col: C.gold, sc: pb(T, t_24 + .4) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_26 ? -1 : 1, mouth: 'o', sweat: T, armL: T > t_26 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armR: T > t_24 ? [1.9, 1.7] : undefined });
    src(c, 'Tasa de usura para consumo, efectivo anual · Superfinanciera', 1490);
  }, true); }

// 5 · Lo que cuesta
if (has('cuesta')) { const s = 'cuesta', t0 = sec(s).t0, t_m = As(s, 'ese millón'), t_2 = As(s, 'doscientos ochenta'), t_i = As(s, 'solo en');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .1, 16, 'ping'); hit(t_2 + .4, 30, 'impact'); hit(t_i + .1, 22, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_m, 1.0], [t_2, 1.0], [t_2 + .6, 1.1], [t_i, 1.02], [t_i + .3, 1.07]], shake(T, t_2 + .3));
    tx(c, 'DEBER TAMBIÉN CUESTA', 540, 205, { size: 84, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    tarj(c, 540, 500 + 8 * Math.sin(T * 2.2), 1.2, pb(T, t0 - .35) * (1 + settle(T, t_m, { amp: .12, freq: 4, decay: 5 })), .04 * Math.sin(T * 2), 19400); tag(c, 'DEBES $1.000.000', 540, 695, { size: 48, bg: C.goldL, sc: pb(T, t0 - .15) });
    for (let i = 0; i < 9; i++) { const u = (L * .7 + i / 9) % 1; coin(c, 540 + (i % 2 ? 1 : -1) * (270 + 210 * u), 470 - 150 * Math.sin(u * Math.PI) + 160 * u, 25 * (1 - .5 * u), 1); }
    const p = pr(T, t_2, .8, easeIO); pill(c, p > 0 ? '−' + peso(284000 * p) : '¿CUÁNTO AL AÑO?', 540, 850, { size: p > 0 ? 124 : 60, f: 'ui', col: PK, sc: p > 0 ? pb(T, t_2) : pb(T, t0 - .05) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 850, T, t_2 + .5, { R: 580, col: RED2 }); if (T > t_i) stamp(c, 'SOLO EN INTERESES', 540, 1000, T, t_i, { size: 64, col: RED2, rot: -.03 });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: 'o', brow: 1, sweat: T > t_2 ? T : 0, armL: T > t_2 ? [2.7, .5 + .2 * Math.sin(T * 9)] : undefined, armR: T > t_2 ? [2.7, .5 + .2 * Math.cos(T * 9)] : undefined });
    src(c, 'Ejemplo: saldo de $1.000.000 todo el año al 28,40 % efectivo anual', 1490);
  }); }

// 6 · Al revés
if (has('reves')) { const s = 'reves', t0 = sec(s).t0, t_p = As(s, 'si pagas'), t_28 = As(s, 'hasta un'), t_n = As(s, 'Ninguna'), t_a = As(s, 'asegurar');
  hit(t0 + .05, 16, 'whoosh'); hit(t_p + .2, 22, 'stamp'); hit(t_28 + .4, 30, 'impact'); hit(t_n + .1, 14, 'whoosh'); hit(t_a + .1, 24, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_p, 1.0], [t_p + .4, 1.05], [t_28, 1.0], [t_28 + .6, 1.09], [t_n, 1.0], [t_a + .3, 1.07]], shake(T, t_28 + .3));
    tx(c, 'MÍRALO AL REVÉS', 540, 205, { size: 106, col: GRN, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    const pd = T > t_p; tarj(c, 290, 510 + 6 * Math.sin(T * 2), .98, pb(T, t0 - .35), -.05 + (pd ? 0 : .06 * Math.sin(T * 7)), 19500); if (pd) stamp(c, 'PAGADA', 290, 520, T, t_p + .1, { size: 74, col: GRN, rot: -.16 });
    chart(c, 785, 510, 430, 300, [[0, .7], [.15, .45], [.3, .62], [.45, .25], [.6, .5], [.75, .2], [.9, .42], [1, .3]], lerp(.25, 1, pr(T, t0, Math.max(1, t_n + .5 - t0), easeIO)), C.vio, 19510, pb(T, t0 - .25)); tag(c, 'INVERTIR', 785, 690, { size: 40, bg: C.lav, sc: pb(T, t0 - .1) }); tag(c, 'PAGAR LA DEUDA', 290, 690, { size: 40, bg: MT, sc: pb(T, t0 - .15) });
    const p = pr(T, t_28 + .1, .6, easeIO); pill(c, p > 0 ? 'AHORRAS HASTA ' + Math.round(28 * p) + ' %' : '¿CUÁL GANA?', 540, 840, { size: 76, f: 'ui', col: MT, sc: p > 0 ? pb(T, t_28) : pb(T, t0) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 840, T, t_28 + .4, { R: 560, col: GRN });
    if (T > t_n) tag(c, 'INVERTIR: SIN GARANTÍA', 540, 985, { size: 52, bg: PK, sc: pb(T, t_n) * (1 + settle(T, t_a, { amp: .16, freq: 4, decay: 5 })) });
    person(c, 300, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_p ? 'grin' : 'smile', armL: T > t_p ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, jump: T > t_28 && T < t_n ? 16 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 780, 1440, .8, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_n ? 'o' : 'smile', armL: T > t_n ? [1.9, 1.7] : undefined });
    src(c, 'Si tu tarjeta cobra la tasa máxima · línea ilustrativa', 1490);
  }); }

// 7 · El orden
if (has('orden')) { const s = 'orden', t0 = sec(s).t0, t_1 = As(s, 'primero sales'), t_2 = As(s, 'tu colchón,'), t_3 = As(s, 'y ahí sí,'), t_d = As(s, 'diversificando.');
  hit(t0 + .05, 14, 'whoosh'); hit(t_1 + .1, 22, 'stamp'); hit(t_2 + .1, 22, 'stamp'); hit(t_3 + .1, 26, 'impact'); hit(t_d + .1, 14, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_1, 1.0], [t_1 + .3, 1.05], [t_2, 1.0], [t_2 + .3, 1.05], [t_3, 1.0], [t_3 + .4, 1.08]]);
    tx(c, 'EL ORDEN IMPORTA', 540, 205, { size: 104, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['DEUDA CARA', PK, t_1], ['COLCHÓN', C.goldL, t_2], ['INVERTIR', MT, t_3]].forEach(([l, col, t], i) => { const y = 400 + i * 190, on = T > t, k = pb(T, t0 - .35 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })), x = 540 + 5 * Math.sin(T * 2 + i); c.save(); c.translate(x, y); c.scale(k, k); box(c, -420, -78, 840, 156, on ? col : '#FFFFFF', 19600 + i * 4); c.fillStyle = C.navy; c.beginPath(); c.arc(-335, 0, 50, 0, TAU); c.fill(); tx(c, String(i + 1), -335, 3, { size: 62, f: 'ui', col: C.gold }); tx(c, l, 20, 3, { size: 70, f: 'ui', col: on ? C.ink : '#A9A79F', max: 500 }); if (on) tx(c, '✓', 350, 3, { size: 76, f: 'ui', col: GRN, sc: pb(T, t + .15) }); c.restore(); });
    burst(c, 540, 780, T, t_3 + .15, { R: 600, col: GRN }); pill(c, T > t_3 ? 'CON CALMA Y DIVERSIFICANDO' : 'PASO A PASO', 540, 975, { size: 54, f: 'ui', col: T > t_3 ? MT : C.gold, sc: T > t_3 ? pb(T, t_3 + .3) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_3 ? 'grin' : 'smile', armR: T > t_1 ? [2.5, .3 + .2 * Math.sin(T * 5)] : undefined, armL: T > t_3 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, jump: T > t_3 ? 16 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Educativo · diversificar no evita las pérdidas', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_1 = As(s, 'pagar la tarjeta,'), t_5 = As(s, 'o invertir?'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_1 + .05, 20, 'stamp'); hit(t_5 + .05, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, 'TE LLEGA $1 MILLÓN', 540, 220, { size: 96, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 });
    [['PAGAR LA TARJETA', PK, t_1], ['INVERTIR', MT, t_5]].forEach(([w, col, t], i) => { const on = T > t_5 + .5 && Math.floor((T - t_5) * 1.6) % 2 === i, u = T > t; pill(c, u ? w : '¿?', 540 + 10 * Math.sin(T * 2 + i), 430 + i * 200, { size: 84, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy2, sc: u ? pb(T, t) * (on ? 1.06 : 1) : pb(T, t0 - .1 + i * .1) * (1 + .04 * Math.sin(T * 6 + i)) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('usura_enero_2027', cover);
