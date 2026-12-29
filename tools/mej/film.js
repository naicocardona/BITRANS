// TITÁN · «Una acción ×8 y otra −62 %» (martes 29 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/mejor_accion_2026/guiones.py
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
const UP = [[0, .92], [.14, .86], [.26, .9], [.4, .68], [.52, .74], [.66, .45], [.78, .5], [.9, .16], [1, .1]], DN = [[0, .08], [.14, .16], [.28, .1], [.42, .38], [.55, .33], [.7, .66], [.82, .6], [1, .92]];

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'multiplicó'), t_8 = As(s, 'casi por ocho.'), t_o = As(s, 'Y otra,'), t_p = As(s, 'perdió');
  hit(.05, 20, 'impact'); hit(t_m + .1, 14, 'whoosh'); hit(t_8 + .1, 28, 'impact'); hit(t_o + .1, 14, 'whoosh'); hit(t_p + .2, 28, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_8, 1.0], [t_8 + .3, 1.08], [t_o, 1.0], [t_p + .4, 1.08]], shake(T, t_8) + shake(T, t_p + .1));
    tx(c, 'UNA ACCIÓN: ×8', 540, 200, { size: 104, col: GRN, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }) + settle(T, t_8, { amp: .1, freq: 3, decay: 5 }), max: 960 }); tx(c, 'OTRA: −62 %', 540, 315, { size: 104, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_p, { amp: .12, freq: 3, decay: 5 }), max: 960 });
    chart(c, 285, 640, 450, 440, UP, lerp(.12, 1, pr(T, 0, Math.max(1, t_8), easeIO)), GRN, 17001); chart(c, 795, 640, 450, 440, DN, lerp(.12, 1, pr(T, t_o - .2, Math.max(.8, t_p + .3 - t_o), easeIO)), RED2, 17010);
    pill(c, T > t_8 ? '×8' : '¿?', 285, 910, { size: 96, f: 'ui', col: MT, sc: T > t_8 ? pb(T, t_8) : 1 + .04 * Math.sin(T * 6) }); burst(c, 285, 910, T, t_8 + .1, { R: 460, col: GRN }); pill(c, T > t_p ? '−62 %' : '¿?', 795, 910, { size: 84, f: 'ui', col: PK, sc: T > t_p ? pb(T, t_p) : 1 + .04 * Math.sin(T * 6 + 2) }); burst(c, 795, 910, T, t_p + .1, { R: 460, col: RED2 });
    tag(c, 'MISMA BOLSA, MISMO AÑO', 540, 1035, { size: 40, bg: C.goldL });
    person(c, 250, 1420, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_8 ? 'grin' : 'o', armL: T > t_8 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, jump: T > t_8 ? 18 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 830, 1420, .78, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_p ? 'o' : 'flat', sweat: T > t_p ? T : 0, brow: 1 });
    src(c, 'S&P 500, del cierre de 2025 al 28 de diciembre de 2026 · líneas ilustrativas', 1475);
  }); }

// 2 · La mejor
if (has('ganadora')) { const s = 'ganadora', t0 = sec(s).t0, t_n = As(s, 'Moderna.'), t_m = As(s, 'Un millón'), t_h = As(s, 'sería hoy'), t_8 = As(s, 'casi ocho');
  hit(t0 + .05, 14, 'whoosh'); hit(t_n + .1, 24, 'stamp'); hit(t_m + .1, 14, 'ping'); hit(t_8 + .3, 30, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_n, 1.0], [t_n + .3, 1.06], [t_m, 1.0], [t_8, 1.0], [t_8 + .5, 1.09]], shake(T, t_8 + .2));
    tx(c, 'LA MEJOR DE 2026', 540, 200, { size: 98, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); if (T > t_n) stamp(c, 'MODERNA', 540, 335, T, t_n, { size: 90, col: GRN, rot: -.03 });
    if (T > t_8) for (let i = 0; i < 12; i++) { const u = (T - t_8) * .9 + i * .13; coin(c, 80 + (i * 83) % 940, 420 + ((u * 700 + i * 97) % 960), 26, u > 0 ? 1 : 0); }
    chart(c, 540, 650, 900, 420, UP, T < t_m ? .1 + .15 * pr(T, t0, 3) : lerp(.25, 1, pr(T, t_m, Math.max(1, t_8 + .3 - t_m), easeIO)), GRN, 17100, pb(T, t0 - .35)); if (T > t_n) tag(c, '+696 %', 280, 520, { size: 60, bg: MT, sc: pb(T, t_n + .3) });
    const v = lerp(1e6, 7.96e6, pr(T, t_h, Math.max(.4, t_8 - t_h), easeIO)); tx(c, T > t_h ? 'HOY SERÍA' : 'AL EMPEZAR ENERO', 540, 893, { size: 40, f: 'ui', col: C.goldD, sh: null, sc: pb(T, t0 - .1) }); pill(c, peso(v), 540, 1012, { size: T > t_h ? 104 : 84, f: 'ui', col: T > t_h ? MT : C.gold, sc: pb(T, t0 - .1) * (1 + settle(T, t_m, { amp: .1, freq: 4, decay: 5 }) + settle(T, t_8 + .3, { amp: .12, freq: 4, decay: 5 })) }); burst(c, 540, 1005, T, t_8 + .25, { R: 560, col: GRN });
    person(c, 540, 1435, .78, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_8 ? 'grin' : 'smile', armL: T > t_8 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, armR: T > t_n ? [2.7, .4 + .2 * Math.cos(T * 7)] : undefined, jump: T > t_8 ? 22 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Ejemplo hipotético, sin comisiones, impuestos ni cambio del dólar · línea ilustrativa', 1490);
  }); }

// 3 · De dónde venía
if (has('pasado')) { const s = 'pasado', t0 = sec(s).t0, t_c = As(s, 'venía de caer'), t_9 = As(s, 'más de noventa'), t_21 = As(s, 'desde dos mil'), t_q = As(s, '¿Tú la');
  hit(t0 + .05, 14, 'whoosh'); hit(t_c + .1, 14, 'whoosh'); hit(t_9 + .2, 30, 'impact'); hit(t_21 + .1, 12, 'ping'); hit(t_q + .1, 22, 'stamp');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.07], [t_c, 1.0], [t_9 + .4, 1.09], [t_21, 1.0], [t_q, 1.0], [t_q + .3, 1.07]], shake(T, t_9 + .1));
    tx(c, T > t_q ? '¿LA HABRÍAS COMPRADO?' : '¿SUENA FÁCIL?', 540, 205, { size: T > t_q ? 82 : 108, col: C.gold, sh: C.goldD, sc: T > t_q ? pb(T, t_q) : pb(T, t0 - .4), max: 960 });
    INKC = C.ink; chart(c, 540, 600, 900, 560, [[0, .3], [.08, .05], [.16, .2], [.24, .12], [.36, .48], [.48, .56], [.6, .74], [.74, .82], [.86, .9], [1, .94]], lerp(.1, 1, pr(T, t_c, Math.max(.8, t_9 + .4 - t_c), easeIO)), RED2, 17200, pb(T, t0 - .3)); const k = pb(T, t0 - .2);
    tag(c, '2021: CASI US$500', 350, 385, { size: 38, bg: C.goldL, sc: k * (1 + settle(T, t_21, { amp: .15, freq: 4, decay: 5 })) }); if (T > t_9) tag(c, 'FIN DE 2025: US$29', 765, 600, { size: 38, bg: PK, sc: pb(T, t_9 + .3) }); INKC = C.chalk;
    if (T > t_9) pill(c, 'MÁS DE −90 %', 540, 985, { size: 88, f: 'ui', col: PK, sc: pb(T, t_9) }); else pill(c, 'LA MISMA ACCIÓN', 540, 985, { size: 60, f: 'ui', sc: k * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 985, T, t_9 + .15, { R: 540, col: RED2 });
    person(c, 250, 1435, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_9 ? 'o' : 'smile', sweat: T > t_9 ? T : 0, armR: T > t_q ? [1.9, 1.7] : undefined }); person(c, 830, 1435, .78, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_9 ? 'flat' : 'smile', armL: T > t_q ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Precio de Moderna en dólares · línea ilustrativa', 1490);
  }, true); }

// 4 · La peor
if (has('perdedora')) { const s = 'perdedora', t0 = sec(s).t0, t_n = As(s, 'Fer Áisac,'), t_c = As(s, 'puntaje'), t_m = As(s, 'Ese mismo millón'), t_3 = As(s, 'trescientos ochenta');
  hit(t0 + .05, 14, 'whoosh'); hit(t_n + .1, 24, 'stamp'); hit(t_c + .1, 14, 'ping'); hit(t_m + .1, 14, 'whoosh'); hit(t_3 + .3, 30, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_n, 1.0], [t_n + .3, 1.06], [t_m, 1.0], [t_3, 1.0], [t_3 + .5, 1.09]], shake(T, t_3 + .2));
    tx(c, 'LA PEOR DE 2026', 540, 200, { size: 98, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); if (T > t_n) stamp(c, 'FAIR ISAAC', 540, 335, T, t_n, { size: 86, col: RED2, rot: -.03 });
    chart(c, 540, 650, 900, 420, DN, T < t_m ? .1 + .2 * pr(T, t0, 3) : lerp(.3, 1, pr(T, t_m, Math.max(.8, t_3 + .3 - t_m), easeIO)), RED2, 17300, pb(T, t0 - .35)); if (T > t_n) tag(c, '−62 %', 800, 520, { size: 60, bg: PK, sc: pb(T, t_n + .3) });
    // medidor de puntaje de crédito
    if (T > t_c) { const k = pb(T, t_c); c.save(); c.translate(270, 800); c.scale(k, k); [RED2, C.gold, GRN].forEach((col, i) => { c.strokeStyle = col; c.lineWidth = 26; c.beginPath(); c.arc(0, 0, 92, Math.PI * (1 + i / 3), Math.PI * (1 + (i + 1) / 3)); c.stroke(); }); const a = Math.PI * (1.8 - .55 * pr(T, t_c + .2, 1.2, easeIO)) + .04 * Math.sin(T * 6); ln(c, [[0, 0], [Math.cos(a) * 80, Math.sin(a) * 80]], { w: 11, straight: true, seed: 17310 }); c.fillStyle = C.navy; c.beginPath(); c.arc(0, 0, 13, 0, TAU); c.fill(); c.restore(); }
    const v = lerp(1e6, 3.8e5, pr(T, t_m + .2, Math.max(.6, t_3 + .1 - t_m), easeIO)); tx(c, T > t_m ? 'HOY SERÍA' : 'AL EMPEZAR ENERO', 540, 893, { size: 40, f: 'ui', col: C.goldD, sh: null, sc: pb(T, t0 - .1) }); pill(c, (T > t_m ? '≈ ' : '') + peso(v), 540, 1012, { size: T > t_m ? 96 : 80, f: 'ui', col: T > t_m ? PK : C.gold, sc: pb(T, t0 - .1) * (1 + settle(T, t_3 + .3, { amp: .12, freq: 4, decay: 5 })) }); burst(c, 540, 1005, T, t_3 + .25, { R: 540, col: RED2 });
    person(c, 540, 1435, .78, { seed: 23, shirt: C.lav, ...idle(T), look: T > t_c && T < t_m ? -1 : 0, mouth: T > t_n ? 'o' : 'flat', brow: 1, sweat: T > t_m ? T : 0, armL: T > t_3 ? [2.7, .5 + .2 * Math.sin(T * 9)] : undefined, armR: T > t_3 ? [2.7, .5 + .2 * Math.cos(T * 9)] : undefined });
    src(c, 'Ejemplo hipotético, sin comisiones, impuestos ni cambio del dólar · línea ilustrativa', 1490);
  }); }

// 5 · Una de cada tres
if (has('tercio')) { const s = 'tercio', t0 = sec(s).t0, t_1 = As(s, 'una de cada'), t_p = As(s, 'va perdiendo');
  hit(t0 + .05, 14, 'whoosh'); hit(t_1 + .1, 22, 'stamp'); hit(t_p + .2, 28, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_1, 1.0], [t_1 + .3, 1.05], [t_p, 1.0], [t_p + .4, 1.08]], shake(T, t_p + .1));
    tx(c, 'NO ESTÁ SOLA', 540, 200, { size: 112, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); if (T > t_1) tag(c, 'CASI 1 DE CADA 3 PIERDE', 540, 335, { size: 52, bg: PK, sc: pb(T, t_1) });
    [0, 1, 2].forEach(i => { const bad = i === 2, x = 200 + i * 340, k = pb(T, t0 - .35 + i * .1), y = 600 + 8 * Math.sin(T * 2.2 + i) + (bad ? 50 * pr(T, t_p, .5) : 0); c.save(); c.translate(x, y); c.rotate(bad ? .06 * pr(T, t_p, .4) : 0); chart(c, 0, 0, 305, 330, bad ? DN : UP, lerp(.2, 1, pr(T, t0, Math.max(1, t_p - t0), easeIO)), bad ? RED2 : GRN, 17400 + i * 5, k); c.restore(); });
    burst(c, 880, 640, T, t_p + .15, { R: 440, col: RED2 }); pill(c, '157 DE 497 EN ROJO', 540, 940, { size: 74, f: 'ui', col: PK, sc: pb(T, t_p) });
    [[200, 5, YOU], [540, 22, C.navy2], [880, 23, C.lav]].forEach(([x, sd, sh], i) => person(c, x, 1430, .78, { seed: sd, shirt: sh, ...idle(T, i), look: i === 2 ? -1 : 1, mouth: i === 2 ? 'o' : 'smile', sweat: i === 2 && T > t_1 ? T : 0, armL: i === 1 && T > t_1 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined }));
    src(c, 'Acciones del S&P 500 al 28 de diciembre de 2026 (History of Market) · líneas ilustrativas', 1490);
  }); }

// 6 · Un poquito de las 500
if (has('indice')) { const s = 'indice', t0 = sec(s).t0, t_5 = As(s, 'las quinientas?'), t_m = As(s, 'cerca de'), t_e = As(s, 'Menos'), t_a = As(s, 'sin tener');
  hit(t0 + .05, 14, 'whoosh'); hit(t_5 + .1, 22, 'impact'); hit(t_m + .4, 26, 'impact'); hit(t_e + .1, 12, 'ping'); hit(t_a + .1, 22, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_5, 1.0], [t_5 + .3, 1.06], [t_m, 1.0], [t_m + .6, 1.08], [t_e, 1.0], [t_a + .3, 1.06]]);
    tx(c, 'UN POQUITO DE LAS 500', 540, 200, { size: 84, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    // 500 puntos: 25 × 20, un tercio en rojo
    const n = Math.floor(lerp(120, 500, pr(T, t0 - .2, Math.max(.8, t_5 + .2 - t0), easeIO))); box(c, 90, 295, 900, 540, '#FFFFFF', 17500); for (let i = 0; i < n; i++) { const x = 132 + (i % 25) * 34, y = 330 + Math.floor(i / 25) * 24.6, r = 8.5 + 1.6 * Math.sin(T * 4 + i * .7); c.fillStyle = (i * 7) % 19 < 6 ? '#E8897F' : '#5FBF82'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
    burst(c, 540, 560, T, t_5 + .1, { R: 600, col: GRN });
    const p = pr(T, t_m, .7, easeIO); tx(c, p > 0 ? 'HOY SERÍA' : 'AL EMPEZAR ENERO', 540, 872, { size: 38, f: 'ui', col: C.goldD, sh: null, sc: pb(T, t0 - .1) }); pill(c, (p > 0 ? '≈ ' : '') + peso(lerp(1e6, 1.08e6, p)), 540, 975, { size: 88, f: 'ui', col: p > 0 ? MT : C.gold, sc: pb(T, t0 - .1) * (1 + settle(T, t_m + .5, { amp: .1, freq: 4, decay: 5 })) }); burst(c, 540, 975, T, t_m + .4, { R: 480, col: GRN });
    if (T > t_a) stamp(c, 'SIN ADIVINAR', 540, 1090, T, t_a, { size: 58, col: GRN, rot: -.03 });
    person(c, 200, 1435, .76, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_m ? 'grin' : 'smile', armR: [2.3, .3 + .2 * Math.sin(T * 5)] }); person(c, 880, 1435, .76, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_e && T < t_a ? 'flat' : 'smile', armL: T > t_a ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'S&P 500: +8,4 % en 2026 al 28 de diciembre, sin dividendos · ejemplo hipotético', 1490);
  }); }

// 7 · En enero nadie te avisa
if (has('leccion')) { const s = 'leccion', t0 = sec(s).t0, t_f = As(s, 'es fácil'), t_e = As(s, 'En enero,'), t_n = As(s, 'nadie te'), t_1 = As(s, 'una sola acción,'), t_p = As(s, 'una parte');
  hit(t0 + .05, 14, 'whoosh'); hit(t_f + .1, 18, 'stamp'); hit(t_e + .1, 14, 'whoosh'); hit(t_n + .1, 24, 'stamp'); hit(t_1 + .1, 14, 'ping'); hit(t_p + .2, 26, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_f + .3, 1.04], [t_e, 1.0], [t_n + .3, 1.07], [t_1, 1.0], [t_p + .4, 1.08]]);
    tx(c, 'NADIE TE AVISA', 540, 200, { size: 104, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    cal(c, 285, 480, 1.15, 'DIC', '29', 17600, pb(T, t0 - .35) * (1 + settle(T, t_f, { amp: .12, freq: 4, decay: 5 })), GRN); cal(c, 795, 480, 1.15, 'ENE', T > t_n ? '¿?' : '1', 17610, pb(T, t0 - .25) * (1 + settle(T, t_n, { amp: .14, freq: 4, decay: 5 })));
    if (T > t_f) tag(c, '«ERA OBVIO»', 285, 695, { size: 46, bg: MT, sc: pb(T, t_f) }); if (T > t_n) tag(c, '¿CUÁL SERÁ?', 795, 695, { size: 46, bg: PK, sc: pb(T, t_n) });
    // diez monedas: una aparte
    const u = pr(T, t_p, .7, easeIO), k = pb(T, t0 - .1); for (let i = 0; i < 9; i++) coin(c, 150 + i * 72, 880 + 7 * Math.sin(T * 3 + i), 33, k); coin(c, lerp(798, 930, u), 880 - 70 * Math.sin(u * Math.PI) + 7 * Math.sin(T * 3 + 9), 33 + 8 * u, k * (1 + settle(T, t_1, { amp: .2, freq: 4, decay: 5 })));
    if (T > t_p) { pill(c, 'EL RESTO, REPARTIDO', 340, 1010, { size: 38, f: 'ui', col: MT, sc: pb(T, t_p + .2) }); tag(c, 'UNA PARTE PEQUEÑA', 835, 1010, { size: 32, bg: C.goldL, sc: pb(T, t_p) }); burst(c, 930, 880, T, t_p + .5, { R: 340 }); } else pill(c, 'TU PLATA', 540, 1010, { size: 54, f: 'ui', sc: k * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T < t_e ? -1 : 1, mouth: T > t_p ? 'grin' : T > t_n ? 'o' : 'smile', armL: T > t_f && T < t_e ? [2.3, .3 + .2 * Math.sin(T * 5)] : undefined, armR: T > t_n && T < t_1 ? [1.9, 1.7] : T > t_p ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Ilustrativo · diversificar no evita las pérdidas', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_1 = As(s, 'una sola,'), t_5 = As(s, 'las quinientas?'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_1 + .05, 20, 'stamp'); hit(t_5 + .05, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿QUÉ PREFIERES?', 540, 220, { size: 108, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 });
    [['UNA SOLA', PK, t_1], ['LAS 500', MT, t_5]].forEach(([w, col, t], i) => { const on = T > t_5 + .5 && Math.floor((T - t_5) * 1.6) % 2 === i, u = T > t; pill(c, u ? w : '¿?', 540 + 10 * Math.sin(T * 2 + i), 430 + i * 200, { size: 108, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy2, sc: u ? pb(T, t) * (on ? 1.08 : 1) : pb(T, t0 - .1 + i * .1) * (1 + .04 * Math.sin(T * 6 + i)) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('mejor_accion_2026', cover);
