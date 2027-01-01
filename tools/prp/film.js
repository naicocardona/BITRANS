// TITÁN · «¿Los propósitos no sirven? Un estudio dice otra cosa» (viernes 1 ene 2027) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/propositos_2027/guiones.py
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

const clp = v => Math.max(0, Math.min(1, v));
function flecha(c, x, y, s, d, col, sd) { const p = [[-14, 80], [14, 80], [14, -10], [46, -10], [0, -80], [-46, -10], [-14, -10]]; shp(c, p.map(([a, b]) => [x + a * s, y + b * s * d]), col, { sharp: true, w: 5, lc: C.ink, seed: sd }); }

const disc = (c, x, y, r, col, w = 5) => { c.fillStyle = col; c.strokeStyle = C.ink; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); };
// lista de propósitos en una hoja
function hoja(c, x, y, s, k, sd, T, title, its, n, rot = 0, bad = false) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); box(c, -210, -250, 420, 500, '#FFFFFF', sd); box(c, -210, -250, 420, 84, C.lav, sd + 1); tx(c, title, 0, -206, { size: 44, f: 'ui', max: 390 }); its.forEach((l, i) => { const yy = -100 + i * 100; box(c, -180, yy - 28, 56, 56, i < n ? (bad ? PK : MT) : '#FFFFFF', sd + 3 + i); if (i < n) tx(c, bad ? '✗' : '✓', -152, yy + 2, { size: 46, f: 'ui', col: bad ? RED2 : GRN }); tx(c, l, 45, yy + 3, { size: 42, f: 'ui', max: 300 }); }); c.restore(); }
// 100 puntos: n encendidos
function cien(c, x, y, s, k, n, col, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -210, -210, 420, 420, '#FFFFFF', sd); for (let i = 0; i < 100; i++) { const on = i < n; c.fillStyle = on ? col : '#DAD7CE'; c.beginPath(); c.arc(-171 + (i % 10) * 38, 171 - Math.floor(i / 10) * 38, on ? 16 : 11, 0, TAU); c.fill(); if (on) { c.strokeStyle = C.ink; c.lineWidth = 2.5; c.stroke(); } } c.restore(); }
const PR = ['AHORRAR', 'EJERCICIO', 'LEER MÁS', 'DORMIR'];

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_n = As(s, 'no sirven'), t_e = As(s, 'un estudio'), t_o = As(s, 'otra cosa.');
  hit(.05, 20, 'impact'); hit(t_n + .1, 28, 'stamp'); hit(t_e + .1, 18, 'whoosh'); hit(t_o + .05, 28, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_n, 1.0], [t_n + .3, 1.07], [t_e, 1.0], [t_o + .3, 1.08]], shake(T, t_n) + shake(T, t_o));
    tx(c, '¿LOS PROPÓSITOS', 540, 200, { size: 104, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, 'NO SIRVEN?', 540, 315, { size: 122, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_n, { amp: .12, freq: 3, decay: 5 }), max: 960 });
    hoja(c, 320, 690, .98, 1 + settle(T, t_n, { amp: .06, freq: 4, decay: 5 }), 23000, T, 'MI 2027', PR, T > t_o ? 4 : T > t_n ? Math.min(4, Math.floor((T - t_n) * 7)) : Math.floor(T * 1.2) % 3, -.03 + .015 * Math.sin(T * 2), T > t_n && T < t_o);
    cal(c, 790, 560, 1.15, 'ENE', '1', 23020, 1 + .02 * Math.sin(T * 3)); pill(c, T > t_o ? '46 CONTRA 4' : '¿VALEN LA PENA?', 785, 830, { size: T > t_o ? 62 : 46, f: 'ui', col: T > t_o ? MT : C.gold, sc: T > t_o ? pb(T, t_o) : 1 + .04 * Math.sin(T * 6) + settle(T, t_e, { amp: .12, freq: 4, decay: 5 }) }); burst(c, 785, 830, T, t_o + .05, { R: 440, col: GRN });
    person(c, 280, 1430, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_o ? 'grin' : T > t_n ? 'flat' : 'smile', armL: T > t_o ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, jump: T > t_o ? 16 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 800, 1430, .8, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_o ? 'o' : 'grin', armL: T < t_e ? [2.4, .3 + .25 * Math.sin(T * 6)] : undefined });
    src(c, 'Norcross y otros, Journal of Clinical Psychology, 2002', 1475);
  }); }

// 2 · El estudio
if (has('estudio')) { const s = 'estudio', t0 = sec(s).t0, t_2 = As(s, 'doscientas'), t_u = As(s, 'Unas hicieron'), t_n = As(s, 'y las otras') - .2;
  hit(t0 + .05, 14, 'whoosh'); hit(t_2 + .1, 24, 'impact'); hit(t_u + .1, 20, 'stamp'); hit(t_n + .1, 20, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_2, 1.0], [t_2 + .3, 1.07], [t_u, 1.0], [t_u + .3, 1.05], [t_n, 1.0], [t_n + .3, 1.05]], shake(T, t_2));
    tx(c, '282 PERSONAS', 540, 205, { size: 118, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4) * (1 + settle(T, t_2, { amp: .1, freq: 3, decay: 5 })), max: 960 }); tx(c, 'que querían cambiar algo', 540, 305, { size: 54, col: C.goldD, sc: pb(T, t0 - .25) });
    [['CON PROPÓSITO', '159', MT, t_u], ['SIN PROPÓSITO', '123', PK, t_n]].forEach(([l, v, col, t], i) => { const on = T > t, x = 290 + i * 500, k = pb(T, t0 - .3 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })); c.save(); c.translate(x, 620); c.scale(k, k); box(c, -220, -230, 440, 460, '#FFFFFF', 23100 + i * 3); box(c, -220, -230, 440, 88, on ? col : '#DAD7CE', 23101 + i * 3); tx(c, l, 0, -184, { size: 46, f: 'ui', max: 410 }); tx(c, on ? v : '¿?', 0, -30, { size: 150, f: 'ui', col: on ? C.ink : C.goldD }); for (let j = 0; j < 10; j++) { const px = -160 + (j % 5) * 80, py = 105 + Math.floor(j / 5) * 70 + (on ? 6 * Math.sin(T * 6 + j) : 3 * Math.sin(T * 3 + j)); disc(c, px, py - 12, 17, '#E8B58C', 3); box(c, px - 18, py + 5, 36, 24, on ? col : '#DAD7CE', 23110 + i * 12 + j); } c.restore(); });
    pill(c, 'TODAS QUERÍAN CAMBIAR', 540, 970, { size: 58, f: 'ui', col: C.gold, sc: pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_n ? 1 : T > t_u ? -1 : 0, mouth: 'smile', armL: T > t_u && T < t_n ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armR: T > t_n ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Entrevistas por teléfono · cada persona eligió si hacía un propósito', 1490);
  }); }

// 3 · Seis meses después
if (has('seis')) { const s = 'seis', t0 = sec(s).t0, t_46 = As(s, 'cuarenta y seis'), t_o = As(s, '¿Y de las otras?'), t_4 = As(s, 'Solo cuatro.') - .15;
  hit(t0 + .05, 14, 'whoosh'); hit(t_46 + .2, 30, 'impact'); hit(t_o + .1, 14, 'whoosh'); hit(t_4 + .1, 32, 'impact');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.05], [t_46, 1.0], [t_46 + .4, 1.07], [t_o, 1.0], [t_4, 1.0], [t_4 + .3, 1.09]], shake(T, t_46 + .1) + shake(T, t_4));
    tx(c, '6 MESES DESPUÉS', 540, 205, { size: 106, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4), max: 960 }); INKC = C.ink;
    cien(c, 290, 585, 1.02, pb(T, t0 - .3), Math.round(46 * pr(T, t_46 - .2, .6, easeIO)), '#5FBF82', 23200); cien(c, 790, 585, 1.02, pb(T, t0 - .2), Math.round(4 * pr(T, t_4 - .1, .3, easeIO)), RED2, 23201); INKC = C.chalk;
    tag(c, 'CON PROPÓSITO', 290, 335, { size: 44, bg: MT, sc: pb(T, t0 - .2) }); tag(c, 'SIN PROPÓSITO', 790, 335, { size: 44, bg: PK, sc: pb(T, t0 - .1) * (1 + settle(T, t_o, { amp: .16, freq: 4, decay: 5 })) });
    pill(c, T > t_46 ? '46 DE 100' : '¿CUÁNTAS?', 290, 905, { size: T > t_46 ? 88 : 60, f: 'ui', col: MT, sc: T > t_46 ? pb(T, t_46) : pb(T, t0) * (1 + .03 * Math.sin(T * 5)) }); pill(c, T > t_4 ? '4 DE 100' : '¿CUÁNTAS?', 790, 905, { size: T > t_4 ? 88 : 60, f: 'ui', col: PK, sc: T > t_4 ? pb(T, t_4) : pb(T, t0 + .1) * (1 + .03 * Math.cos(T * 5)) }); burst(c, 290, 700, T, t_46 + .2, { R: 440, col: GRN }); burst(c, 790, 700, T, t_4 + .1, { R: 440, col: RED2 });
    person(c, 290, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_46 ? 'grin' : 'smile', armL: T > t_46 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, armR: T > t_46 ? [2.7, .4 + .2 * Math.cos(T * 7)] : undefined, jump: T > t_46 && T < t_o ? 16 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 790, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_4 ? 'o' : 'flat', armR: T > t_4 ? [1.9, 1.7] : undefined });
    src(c, 'Lo que cada persona dijo de sí misma · Norcross y otros, 2002', 1490);
  }, true); }

// 4 · Ojo
if (has('ojo')) { const s = 'ojo', t0 = sec(s).t0, t_p = As(s, 'pequeño,'), t_h = As(s, 'de hace más'), t_n = As(s, 'y no prueba');
  hit(t0 + .05, 20, 'stamp'); hit(t_p + .05, 18, 'stamp'); hit(t_h + .1, 18, 'stamp'); hit(t_n + .1, 24, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_p, 1.0], [t_p + .3, 1.05], [t_h, 1.0], [t_h + .3, 1.05], [t_n, 1.0], [t_n + .4, 1.07]]);
    tx(c, 'OJO CON EL DATO', 540, 205, { size: 104, col: RED2, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['ES PEQUEÑO: 282 PERSONAS', C.goldL, t_p], ['ES DE 2002', C.lav, t_h], ['NO PRUEBA LA CAUSA', PK, t_n]].forEach(([l, col, t], i) => { const y = 400 + i * 190, on = T > t, k = pb(T, t0 - .35 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })); c.save(); c.translate(540 + 5 * Math.sin(T * 2 + i), y); c.scale(k, k); box(c, -440, -80, 880, 160, on ? col : '#FFFFFF', 23300 + i * 4); disc(c, -360, 0, 48, C.navy); tx(c, '!', -360, 3, { size: 66, f: 'ui', col: C.gold }); tx(c, l, 50, 3, { size: 62, f: 'ui', col: on ? C.ink : '#A9A79F', max: 680 }); c.restore(); });
    pill(c, T > t_n ? 'AYUDA, PERO NO ES MAGIA' : 'LETRA PEQUEÑA', 540, 965, { size: 60, f: 'ui', col: C.gold, sc: T > t_n ? pb(T, t_n + .3) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 22, shirt: C.navy2, ...idle(T), look: 0, mouth: T > t_n ? 'flat' : 'o', armL: [2.5, .3 + .15 * Math.sin(T * 5)], armR: T > t_n ? [1.9, 1.7] : undefined });
    src(c, 'Quien se lo propone quizá ya tenía más ganas de cambiar', 1490);
  }); }

// 5 · El truco
if (has('truco')) { const s = 'truco', t0 = sec(s).t0, t_m = As(s, 'más de mil'), t_t = As(s, 'un truco.'), t_h = As(s, 'propusieron hacer'), t_mj = As(s, 'les fue mejor'), t_d = As(s, 'propusieron dejar') - .2;
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .1, 18, 'ping'); hit(t_t + .1, 24, 'stamp'); hit(t_h + .1, 18, 'whoosh'); hit(t_mj + .1, 28, 'impact'); hit(t_d + .1, 22, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_t, 1.0], [t_t + .3, 1.07], [t_h, 1.0], [t_mj, 1.0], [t_mj + .4, 1.07], [t_d, 1.0], [t_d + .4, 1.05]], shake(T, t_t) + shake(T, t_mj));
    tx(c, 'EL TRUCO', 540, 205, { size: 124, col: GRN, sh: C.goldL, sc: pb(T, t0 - .4) * (1 + settle(T, t_t, { amp: .12, freq: 3, decay: 5 })), max: 960 }); tag(c, 'SUECIA · 1.066 PERSONAS', 540, 318, { size: 44, bg: C.goldL, sc: pb(T, t0 - .2) * (1 + settle(T, t_m, { amp: .16, freq: 4, decay: 5 })) });
    box(c, 90, 390, 900, 500, '#FFFFFF', 23400); ln(c, [[130, 800], [950, 800]], { w: 7, straight: true, seed: 23401 });
    [['HACER ALGO', 58.9, '#5FBF82', t_h, t_mj], ['DEJAR DE HACER', 47.1, '#E8897F', t_d - .7, t_d]].forEach(([l, v, col, t, tv], i) => { const x = 325 + i * 430, p = .12 + .88 * pr(T, t, .6, easeIO); box(c, x - 110, 796 - v * 5 * p, 220, v * 5 * p, col, 23410 + i); tx(c, l, x, 845, { size: 42, f: 'ui', max: 390 }); if (T > tv) tx(c, Math.round(v) + ' DE 100', x, 796 - v * 5 - 42, { size: 62, f: 'ui', col: i ? RED2 : GRN, sc: pb(T, tv) }); else tx(c, '¿?', x, 796 - v * 5 * p - 44, { size: 70, f: 'ui', col: C.goldD, sc: 1 + .06 * Math.sin(T * 6 + i) }); }); burst(c, 325, 480, T, t_mj + .1, { R: 440, col: GRN });
    pill(c, T > t_mj ? 'MEJOR «VOY A…» QUE «NO VOY A…»' : '¿CUÁL FUNCIONA MÁS?', 540, 985, { size: 50, f: 'ui', col: T > t_mj ? MT : C.gold, sc: T > t_mj ? pb(T, t_mj + .2) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 300, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_mj ? 'grin' : 'o', armL: T > t_mj ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, armR: T > t_t && T < t_mj ? [1.9, 1.7] : undefined }); person(c, 780, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_d ? 'flat' : 'smile', armL: T < t_h ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Dijeron haberlo logrado al cabo de un año · Oscarsson y otros, PLOS ONE, 2020', 1490);
  }); }

// 6 · Llévalo a tu plata
if (has('plata')) { const s = 'plata', t0 = sec(s).t0, t_n = As(s, 'No digas:'), t_g = As(s, 'dejar de gastar.'), t_d = As(s, 'Di: voy'), t_1 = As(s, 'cien mil'), t_p = As(s, 'el día que'), t_a = As(s, 'un millón') - .25;
  hit(t0 + .05, 14, 'whoosh'); hit(t_n + .1, 16, 'whoosh'); hit(t_g + .2, 26, 'stamp'); hit(t_d + .1, 20, 'stamp'); hit(t_1 + .1, 20, 'impact'); hit(t_p + .1, 14, 'ping'); hit(t_a + .2, 32, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_g, 1.0], [t_g + .3, 1.06], [t_d, 1.0], [t_1 + .3, 1.06], [t_p, 1.0], [t_a, 1.0], [t_a + .5, 1.09]], shake(T, t_g) + shake(T, t_a + .1));
    tx(c, 'EN TU PLATA', 540, 205, { size: 120, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    const k1 = pb(T, t0 - .3) * (1 + settle(T, t_g, { amp: .08, freq: 4, decay: 5 })); c.save(); c.translate(540, 385); c.scale(k1, k1); box(c, -440, -85, 880, 170, PK, 23500); tx(c, '«VOY A DEJAR DE GASTAR»', T > t_g ? -45 : 0, 3, { size: 58, f: 'ui', max: 700 }); if (T > t_g) tx(c, '✗', 375, 3, { size: 100, f: 'ui', col: RED2, sc: pb(T, t_g + .1) }); c.restore();
    const on = T > t_d, k2 = pb(T, t0 - .2) * (1 + settle(T, t_d, { amp: .1, freq: 4, decay: 5 })); c.save(); c.translate(540, 655); c.scale(k2, k2); box(c, -440, -140, 880, 280, on ? MT : '#FFFFFF', 23510); if (on) { tx(c, '«VOY A APARTAR', 0, -82, { size: 58, f: 'ui' }); tx(c, T > t_1 ? '$100.000 AL MES' : '…', 0, 5, { size: 90, f: 'ui', col: GRN, sc: 1 + settle(T, t_1, { amp: .12, freq: 4, decay: 5 }) }); tx(c, T > t_p ? 'EL DÍA QUE ME PAGAN»' : '…»', 0, 90, { size: 54, f: 'ui', sc: 1 + settle(T, t_p, { amp: .1, freq: 4, decay: 5 }) }); } else tx(c, '¿Y ENTONCES QUÉ DIGO?', 0, 3, { size: 62, f: 'ui', col: C.goldD, sc: 1 + .03 * Math.sin(T * 5) }); c.restore();
    const p = pr(T, t_a - .1, .45, easeIO); pill(c, p > 0 ? peso(1.2e6 * p) : 'MONTO + FECHA', 540, 950, { size: p > 0 ? 120 : 66, f: 'ui', col: p > 0 ? MT : C.gold, sc: p > 0 ? pb(T, t_a - .1) : pb(T, t0 - .05) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 950, T, t_a + .2, { R: 580, col: GRN });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_d ? 'grin' : T > t_g ? 'flat' : 'smile', armL: T > t_1 ? [2.6, .4 + .2 * Math.sin(T * 6)] : undefined, armR: T > t_a ? [2.6, .4 + .2 * Math.cos(T * 6)] : T > t_g && T < t_d ? [1.9, 1.7] : undefined, jump: T > t_a ? 18 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Ejemplo: $100.000 × 12 meses, sin contar rendimientos', 1490);
  }); }

// 7 · Decide
if (has('decide')) { const s = 'decide', t0 = sec(s).t0, t_c = As(s, 'tu colchón,'), t_i = As(s, 'empieza a'), t_p = As(s, 'poco a poco.');
  hit(t0 + .05, 14, 'whoosh'); hit(t_c + .1, 24, 'stamp'); hit(t_i + .1, 24, 'stamp'); hit(t_p + .1, 20, 'ping');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_c, 1.0], [t_c + .3, 1.06], [t_i, 1.0], [t_i + .4, 1.07]]);
    tx(c, 'EL ORDEN', 540, 205, { size: 126, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['COLCHÓN', C.gold, t_c - .2], ['INVERTIR', '#5FBF82', t_i]].forEach(([l, col, t], i) => { const x = 295 + i * 490, k = pb(T, t0 - .35 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })), n = clp((T - t) / 1.0); c.save(); c.translate(x, 590); c.scale(k, k); box(c, -205, -200, 410, 400, '#FFFFFF', 23600 + i * 4); if (n > .01) box(c, -205, 200 - 370 * n, 410, 370 * n, col, 23601 + i * 4); box(c, -70, -220, 140, 30, C.navy, 23602 + i * 4); tx(c, String(i + 1), 0, -75, { size: 140, f: 'ui' }); tx(c, l, 0, 70, { size: 70, f: 'ui', max: 380 }); c.restore(); if (T > t) for (let j = 0; j < 5; j++) { const u = (T - t - j * .2) / .5; if (u > 0 && u < 1) coin(c, x + (j - 2) * 45, lerp(300, 420, u), 27, 1); } });
    pill(c, T > t_p - .2 ? 'POCO A POCO' : 'PRIMERO LO PRIMERO', 540, 945, { size: 76, f: 'ui', col: T > t_p - .2 ? MT : C.gold, sc: T > t_p - .2 ? pb(T, t_p - .2) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 785, 590, T, t_i + .15, { R: 500, col: GRN });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_i ? 1 : -1, mouth: 'grin', armL: T > t_c ? [2.5, .3 + .2 * Math.sin(T * 5)] : undefined, armR: T > t_i ? [2.5, .3 + .2 * Math.cos(T * 5)] : undefined });
    src(c, 'El colchón es para imprevistos · toda inversión puede bajar', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_7 = As(s, 'dos mil veintisiete?'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_7 + .05, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿TU PROPÓSITO', 540, 215, { size: 108, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 }); tx(c, 'DE PLATA 2027?', 540, 330, { size: 104, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .2) * (1 + settle(T, t_7, { amp: .1, freq: 3, decay: 5 })), max: 960 });
    const O = [['AHORRAR', MT], ['PAGAR DEUDAS', PK], ['MI COLCHÓN', C.lav], ['INVERTIR', MT]], sel = T > t0 + .4 ? Math.floor((T - t0) * 1.8) % 4 : -1; O.forEach(([l, col], i) => { const on = sel === i; pill(c, l, 300 + (i % 2) * 480, 490 + Math.floor(i / 2) * 165 + 6 * Math.sin(T * 2 + i), { size: 54, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy2, sc: pb(T, t0 - .2 + i * .07) * (on ? 1.1 : 1) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('propositos_2027', cover);
