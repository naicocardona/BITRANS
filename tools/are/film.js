// TITÁN · «¿El arriendo sube el 1 de enero?» (miércoles 30 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/arriendo_enero_2027/guiones.py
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

function house(c, x, y, s, k, sd, wall = C.paper) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -150, -120, 300, 240, wall, sd); shp(c, [[-190, -110], [0, -260], [190, -110]], RED2, { sharp: true, w: 5, lc: C.ink, seed: sd + 1 }); box(c, -38, -10, 76, 130, C.vio, sd + 2); box(c, -120, -70, 62, 62, C.goldL, sd + 3); box(c, 58, -70, 62, 62, C.goldL, sd + 4); c.fillStyle = C.gold; c.beginPath(); c.arc(22, 58, 7, 0, TAU); c.fill(); c.restore(); }
function envel(c, x, y, s, k, sd, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); box(c, -170, -110, 340, 220, '#FFFFFF', sd); ln(c, [[-170, -110], [0, 20], [170, -110]], { w: 6, straight: true, seed: sd + 1 }); c.fillStyle = RED2; c.beginPath(); c.arc(0, 22, 26, 0, TAU); c.fill(); c.restore(); }
function contrato(c, x, y, s, k, sd, title, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); box(c, -170, -210, 340, 420, '#FFFFFF', sd); box(c, -170, -210, 340, 80, C.lav, sd + 1); tx(c, title, 0, -168, { size: 42, f: 'ui', max: 310 }); [0, 1, 2].forEach(i => ln(c, [[-130, -85 + i * 45], [130 - i * 35, -85 + i * 45]], { w: 8, col: '#C9C6BE', straight: true, seed: sd + 3 + i })); ln(c, [[-110, 150], [-60, 110], [-30, 160], [20, 115], [70, 150]], { w: 7, col: C.vio, seed: sd + 8 }); c.restore(); }

function flecha(c, x, y, s, d, col, sd) { const p = [[-14, 80], [14, 80], [14, -10], [46, -10], [0, -80], [-46, -10], [-14, -10]]; shp(c, p.map(([a, b]) => [x + a * s, y + b * s * d]), col, { sharp: true, w: 5, lc: C.ink, seed: sd }); }
const clp = v => Math.max(0, Math.min(1, v));
const MES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_1 = As(s, 'primero de enero?'), t_o = As(s, 'Ojo:'), t_n = As(s, 'no te lo');
  hit(.05, 20, 'impact'); hit(t_1 + .1, 24, 'impact'); hit(t_o + .1, 14, 'whoosh'); hit(t_n + .2, 28, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_1, 1.0], [t_1 + .3, 1.07], [t_o, 1.0], [t_n + .4, 1.08]], shake(T, t_1) + shake(T, t_n + .1));
    tx(c, '¿SUBE EL ARRIENDO', 540, 200, { size: 90, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, 'EL 1 DE ENERO?', 540, 312, { size: 110, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_1, { amp: .12, freq: 3, decay: 5 }), max: 960 });
    house(c, 300, 780 + 5 * Math.sin(T * 2), 1.25, 1 + settle(T, t_1, { amp: .08, freq: 4, decay: 5 }), 18001); cal(c, 785, 690, 1.35, 'ENE', '1', 18010, 1 + settle(T, t_1, { amp: .14, freq: 4, decay: 5 }));
    const u = T < t_o ? 1 : 0; if (u) { const b = 14 * Math.sin(T * 6); flecha(c, 540, 850 + b, 1.05, 1, RED2, 18020); }
    if (T > t_n) { stamp(c, 'TODAVÍA NO', 540, 985, T, t_n, { size: 104, col: GRN, rot: -.05 }); burst(c, 540, 985, T, t_n + .1, { R: 560, col: GRN }); } else pill(c, '¿SEGURO?', 785, 960, { size: 60, f: 'ui', sc: 1 + .05 * Math.sin(T * 6) });
    person(c, 250, 1430, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_n ? 'grin' : 'o', sweat: T < t_n ? T : 0, armL: T > t_n ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, jump: T > t_n ? 16 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 830, 1430, .78, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_n ? 'flat' : 'smile', armL: T < t_o ? [1.9, .4 + .2 * Math.sin(T * 6)] : undefined });
    src(c, 'Arriendo de vivienda urbana en Colombia · Ley 820 de 2003', 1475);
  }); }

// 2 · La fecha del contrato
if (has('fecha')) { const s = 'fecha', t0 = sec(s).t0, t_m = As(s, 'año nuevo:'), t_c = As(s, 'tu contrato.'), t_12 = As(s, 'doce meses'), t_p = As(s, 'el mismo precio.');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .2, 22, 'stamp'); hit(t_c + .1, 26, 'impact'); for (let i = 0; i < 12; i += 2) sfx(t_c + .5 + i * .22, 'ping'); hit(t_12 + .2, 26, 'stamp'); hit(t_p + .1, 14, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_m, 1.0], [t_c + .3, 1.07], [t_c + 1.2, 1.0], [t_12 + .4, 1.07]]);
    tx(c, 'MANDA TU CONTRATO', 540, 205, { size: 90, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    const dim = T > t_m + .1; c.save(); c.globalAlpha = dim ? .45 : 1; cal(c, 290, 480, 1.25, 'ENE', '1', 18100, pb(T, t0 - .35)); c.restore(); if (dim) { ln(c, [[170, 340], [410, 630]], { w: 20, col: RED2, straight: true, p: pr(T, t_m + .1, .2), seed: 18105 }); ln(c, [[410, 340], [170, 630]], { w: 20, col: RED2, straight: true, p: pr(T, t_m + .25, .2), seed: 18106 }); }
    contrato(c, 785, 480 + 5 * Math.sin(T * 2), .95, pb(T, t0 - .25) * (1 + settle(T, t_c, { amp: .14, freq: 4, decay: 5 })), 18110, 'CONTRATO', .03 * Math.sin(T * 1.6)); burst(c, 785, 480, T, t_c + .1, { R: 460 });
    const n = T < t_c + .4 ? 0 : 12 * pr(T, t_c + .4, Math.max(1.2, t_12 + .2 - t_c - .4)); MES.forEach((m, i) => { const x = 130 + (i % 6) * 164, y = 780 + Math.floor(i / 6) * 110, on = i < n; box(c, x - 70, y - 42, 140, 84, on ? MT : '#FFFFFF', 18120 + i); tx(c, on ? '✓' : String(i + 1), x, y + 2, { size: 50, f: 'ui', col: on ? GRN : '#A9A79F', sc: on ? 1 + .3 * Math.max(0, 1 - (n - i)) : 1 }); });
    pill(c, T > t_12 ? '12 MESES, MISMO PRECIO' : 'MES A MES', 540, 1020, { size: 56, f: 'ui', col: T > t_12 ? MT : C.gold, sc: T > t_12 ? pb(T, t_12) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T < t_m ? -1 : T < t_c + 1 ? 1 : 0, mouth: T > t_12 ? 'grin' : 'smile', armR: T > t_c && T < t_12 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armL: T > t_12 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined });
    src(c, 'Ley 820 de 2003, artículo 20 · arriendo de vivienda urbana', 1490);
  }); }

// 3 · Firmaste en mayo
if (has('mayo')) { const s = 'mayo', t0 = sec(s).t0, t_h = As(s, 'hasta mayo'), t_m = As(s, 'lo mismo.');
  hit(t0 + .05, 14, 'whoosh'); hit(t_h + .2, 22, 'impact'); hit(t_m + .1, 24, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_h, 1.0], [t_h + .4, 1.06], [t_m, 1.0], [t_m + .3, 1.07]]);
    tx(c, '¿FIRMASTE EN MAYO?', 540, 205, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['MAYO 2026', 215, C.vio, '1'], ['MAYO 2027', 865, GRN, '12']].forEach(([l, x, col, d], i) => { const k = i ? pb(T, t_h - .1) : pb(T, t0 - .35); if (k <= 0) { box(c, x - 140, 400, 280, 300, '#E9E6DD', 18210); return; } c.save(); c.translate(x, 550); c.scale(k, k); box(c, -145, -155, 290, 310, '#FFFFFF', 18215 + i * 3); box(c, -145, -155, 290, 80, col, 18216 + i * 3); tx(c, l, 0, -113, { size: 40, f: 'ui', col: '#FFFFFF', max: 270 }); house(c, 0, 72, .5, 1, 18220 + i * 5); c.restore(); });
    const u = pr(T, t0 + .3, Math.max(.8, t_h + .2 - t0), easeIO); ln(c, [[375, 550], [705, 550]], { w: 12, col: C.gold, straight: true, p: u, seed: 18230 }); coin(c, lerp(385, 695, (T * .5) % 1), 550, 24, u); tag(c, '12 MESES', 540, 470, { size: 40, bg: C.goldL, sc: pb(T, t0) });
    pill(c, 'SIGUES PAGANDO LO MISMO', 540, 870, { size: 54, f: 'ui', col: MT, sc: T > t_m ? pb(T, t_m) : 0 }); if (T <= t_m) pill(c, '$ = $', 540, 870, { size: 80, f: 'ui', sc: pb(T, t0 - .1) * (1 + .04 * Math.sin(T * 6)) }); burst(c, 540, 870, T, t_m + .1, { R: 520, col: GRN });
    person(c, 300, 1430, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_h ? 'grin' : 'smile', armR: [2.3, .3 + .2 * Math.sin(T * 5)] }); person(c, 780, 1430, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: 'smile', armL: T > t_m ? [2.6, .4 + .2 * Math.sin(T * 6)] : undefined });
    src(c, 'Ejemplo: contrato firmado en mayo de 2026', 1490);
  }); }

// 4 · El tope
if (has('tope')) { const s = 'tope', t0 = sec(s).t0, t_p = As(s, 'subieron los precios'), t_n = As(s, 'No lo que'), t_6 = As(s, 'seis coma'), t_8 = As(s, 'el dato final');
  hit(t0 + .05, 14, 'whoosh'); hit(t_p + .1, 24, 'stamp'); hit(t_n + .3, 22, 'stamp'); hit(t_6 + .2, 30, 'impact'); hit(t_8 + .1, 18, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.07], [t_p + .3, 1.05], [t_n, 1.0], [t_6, 1.0], [t_6 + .5, 1.09], [t_8, 1.0], [t_8 + .3, 1.06]], shake(T, t_6 + .1));
    tx(c, '¿CUÁNTO MÁXIMO?', 540, 205, { size: 104, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4), max: 960 });
    INKC = C.ink; const k1 = pb(T, t0 - .3), k2 = pb(T, t0 - .2); c.save(); c.translate(290, 480); c.scale(k1, k1); box(c, -215, -150, 430, 300, '#FFFFFF', 18300); tx(c, 'LOS PRECIOS', 0, -90, { size: 46, f: 'ui' }); [0, 1, 2, 3].forEach(i => box(c, -150 + i * 78, 115 - 38 * (i + 1) * (.75 + .25 * Math.sin(T * 2 + i)), 58, 38 * (i + 1) * (.75 + .25 * Math.sin(T * 2 + i)), i === 3 ? C.gold : C.goldL, 18302 + i)); c.restore(); if (T > t_p) tag(c, 'ESTE ES EL TOPE ✓', 290, 665, { size: 40, bg: MT, sc: pb(T, t_p) });
    c.save(); c.globalAlpha = T > t_n + .3 ? .5 : 1; c.translate(790, 480); c.scale(k2, k2); box(c, -215, -150, 430, 300, '#FFFFFF', 18310); tx(c, 'EL MÍNIMO', 0, -90, { size: 46, f: 'ui' }); [0, 1, 2].forEach(i => coin(c, -80 + i * 80, 30 + 8 * Math.sin(T * 3 + i), 36, 1)); c.restore(); if (T > t_n) { ln(c, [[610, 350], [970, 610]], { w: 18, col: RED2, straight: true, p: pr(T, t_n + .2, .2), seed: 18320 }); ln(c, [[970, 350], [610, 610]], { w: 18, col: RED2, straight: true, p: pr(T, t_n + .35, .2), seed: 18321 }); tag(c, 'ESTE NO', 790, 665, { size: 40, bg: PK, sc: pb(T, t_n + .3) }); }
    INKC = C.chalk; const v = lerp(0, 6.62, pr(T, t_6, .5, easeIO)); pill(c, T > t_6 ? v.toFixed(2).replace('.', ',') + ' %' : 'INFLACIÓN 2026', 540, 830, { size: T > t_6 ? 124 : 66, f: 'ui', col: C.gold, sc: T > t_6 ? pb(T, t_6) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 830, T, t_6 + .6, { R: 560 });
    if (T > t_6) tx(c, 'INFLACIÓN ANUAL EN NOVIEMBRE', 540, 945, { size: 36, f: 'ui', col: C.chalk, sh: null, sc: pb(T, t_6 + .3) }); if (T > t_8) { INKC = C.ink; tag(c, 'DATO FINAL: HACIA EL 8 DE ENERO', 540, 1030, { size: 42, bg: C.goldL, sc: pb(T, t_8) }); INKC = C.chalk; }
    person(c, 250, 1440, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_n ? 'grin' : 'o', armR: T > t_p ? [2.4, .3 + .2 * Math.sin(T * 5)] : [1.9, 1.7] }); person(c, 830, 1440, .78, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_6 ? 'smile' : 'flat', armL: T > t_6 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Ley 820 de 2003, art. 20 · inflación anual de noviembre de 2026: DANE', 1490);
  }, true); }

// 5 · La cuenta
if (has('cuenta')) { const s = 'cuenta', t0 = sec(s).t0, t_m = As(s, 'un millón y medio'), t_9 = As(s, 'noventa y nueve');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .1, 16, 'ping'); hit(t_9 + .3, 30, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_m, 1.0], [t_9, 1.0], [t_9 + .5, 1.09]], shake(T, t_9 + .2));
    tx(c, 'LA CUENTA', 540, 205, { size: 116, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    house(c, 540, 560 + 5 * Math.sin(T * 2), 1.05, pb(T, t0 - .35) * (1 + settle(T, t_9 + .2, { amp: .12, freq: 4, decay: 5 })), 18400); tag(c, 'SI PAGAS $1.500.000', 540, 745, { size: 52, bg: C.goldL, sc: pb(T, t0 - .15) * (1 + settle(T, t_m, { amp: .15, freq: 4, decay: 5 })) });
    const p = pr(T, t_9 - .1, .4, easeIO); pill(c, p > 0 ? '+' + peso(99300 * p) + ' AL MES' : '× 6,62 %', 540, 890, { size: p > 0 ? 92 : 84, f: 'ui', col: p > 0 ? PK : C.gold, sc: p > 0 ? pb(T, t_9) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 890, T, t_9 + .5, { R: 560, col: RED2 }); if (T > t_9 + .5) tag(c, 'MÁXIMO', 540, 1010, { size: 50, bg: MT, sc: pb(T, t_9 + .6) });
    person(c, 230, 1430, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_9 ? 'o' : 'smile', armR: [1.9, 1.7] }); person(c, 850, 1430, .8, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'smile', armL: T > t_9 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Ejemplo con la inflación de noviembre (6,62 %); el dato final puede cambiar', 1490);
  }); }

// 6 · El aviso
if (has('aviso')) { const s = 'aviso', t0 = sec(s).t0, t_m = As(s, 'el monto'), t_f = As(s, 'la fecha,'), t_c = As(s, 'por correo'), t_d = As(s, 'como diga');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .1, 18, 'stamp'); hit(t_f + .1, 18, 'stamp'); hit(t_c + .1, 22, 'impact'); hit(t_d + .1, 14, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_m + .3, 1.04], [t_c, 1.0], [t_c + .4, 1.07], [t_d + .3, 1.02]]);
    tx(c, 'TE TIENEN QUE AVISAR', 540, 205, { size: 84, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    envel(c, 540, 510 + 10 * Math.sin(T * 2.4), 1.35, pb(T, t0 - .35) * (1 + settle(T, t_c, { amp: .14, freq: 4, decay: 5 })), 18500, .05 * Math.sin(T * 2)); burst(c, 540, 510, T, t_c + .1, { R: 520 });
    [['¿CUÁNTO?', 290, t_m], ['¿DESDE CUÁNDO?', 755, t_f]].forEach(([l, x, t], i) => pill(c, (T > t ? '✓ ' : '') + l, x, 790, { size: 48, f: 'ui', col: T > t ? MT : C.gold, sc: pb(T, t0 - .15 + i * .1) * (1 + settle(T, t, { amp: .2, freq: 4, decay: 5 }) + .02 * Math.sin(T * 5 + i)) }));
    if (T > t_c) tag(c, 'POR CORREO AUTORIZADO', 540, 920, { size: 48, bg: C.goldL, sc: pb(T, t_c) }); if (T > t_d) tag(c, 'O COMO DIGA EL CONTRATO', 540, 1020, { size: 44, bg: MT, sc: pb(T, t_d) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_c ? 'grin' : 'o', armL: T > t_c ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, armR: T > t_m ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Ley 820 de 2003, artículo 20', 1490);
  }); }

// 7 · La jugada
if (has('jugada')) { const s = 'jugada', t0 = sec(s).t0, t_m = As(s, 'te sube en mayo,'), t_a = As(s, 'aparta'), t_4 = As(s, 'cuatrocientos mil'), t_c = As(s, 'tu colchón,'), t_i = As(s, 'y después,');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .1, 16, 'stamp'); [0, 1, 2, 3].forEach(i => hit(t_a + .2 + i * .4, 14, 'ping')); hit(t_4 + .3, 30, 'impact'); hit(t_c + .1, 18, 'stamp'); hit(t_i + .1, 22, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_a, 1.0], [t_4, 1.0], [t_4 + .5, 1.09], [t_c, 1.0], [t_i + .3, 1.07]], shake(T, t_4 + .2));
    tx(c, 'LA JUGADA', 540, 205, { size: 120, col: GRN, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    ['ENE', 'FEB', 'MAR', 'ABR', 'MAY'].forEach((m, i) => { const x = 140 + i * 200, may = i === 4, on = !may && T > t_a + .2 + i * .4; cal(c, x, 420, .72, m, may ? '↑' : on ? '✓' : '·', 18600 + i * 3, pb(T, t0 - .35 + i * .06) * (1 + (may ? settle(T, t_m, { amp: .2, freq: 4, decay: 5 }) : settle(T, t_a + .2 + i * .4, { amp: .2, freq: 4, decay: 5 }))), may ? RED2 : GRN); if (on) { tag(c, '$99.300', x, 560, { size: 34, bg: MT, sc: pb(T, t_a + .2 + i * .4) }); const u = pr(T, t_a + .3 + i * .4, .6, easeIO); if (u < 1) coin(c, lerp(x, 540, u), lerp(560, 760, u), 26, 1); } });
    const n = T < t_a ? 0 : clp((T - t_a - .5) / 1.6); box(c, 380, 655, 320, 160, C.lav, 18620); box(c, 380, 815 - 150 * Math.max(.06, n), 320, 150 * Math.max(.06, n), C.gold, 18621); tx(c, 'COLCHÓN', 540, 735, { size: 46, f: 'ui', col: C.ink });
    pill(c, T > t_4 ? '$397.200' : 'ANTES DE MAYO', 540, 900, { size: T > t_4 ? 104 : 56, f: 'ui', col: T > t_4 ? MT : C.gold, sc: T > t_4 ? pb(T, t_4) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 900, T, t_4 + .2, { R: 560, col: GRN });
    if (T > t_c) tag(c, '1. COLCHÓN', 330, 1025, { size: 46, bg: C.goldL, sc: pb(T, t_c) }); if (T > t_i) tag(c, '2. INVERTIR', 750, 1025, { size: 46, bg: MT, sc: pb(T, t_i) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_4 ? 'grin' : 'smile', armL: T > t_4 ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, armR: T > t_a ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, jump: T > t_4 && T < t_c ? 18 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Ejemplo: $99.300 × 4 meses (enero a abril) = $397.200', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_c = As(s, 'cuánto te'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_c + .05, 22, 'impact'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿CUÁNTO TE SUBIERON?', 540, 220, { size: 88, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 });
    INKC = C.ink; house(c, 540, 545 + 6 * Math.sin(T * 2), .9, pb(T, t0 - .25), 18700); INKC = C.chalk; const o = ['+$50.000', '+$100.000', '+$200.000', 'NADA'], i = Math.floor(Math.max(0, T - t_c) * 1.7) % 4; pill(c, T > t_c ? o[i] : '¿?', 540, 725, { size: 80, f: 'ui', col: i === 3 ? MT : C.gold, sc: T > t_c ? 1 + .1 * Math.max(0, 1 - ((T - t_c) * 1.7 % 1) * 4) : pb(T, t0 - .1) });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('arriendo_enero_2027', cover);
