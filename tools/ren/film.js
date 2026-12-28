// TITÁN · «Te tocaría declarar renta» (lunes 28 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/declarar_renta_2027/guiones.py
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
const peso = v => '$' + Math.round(v).toLocaleString('de-DE');


function form(c, x, y, s, k, sd, T, title, rot = 0, chk = 3) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); box(c, -190, -240, 380, 480, '#FFFFFF', sd); box(c, -190, -240, 380, 84, C.lav, sd + 1); tx(c, title, 0, -196, { size: 42, f: 'ui', max: 340 }); for (let i = 0; i < 4; i++) { box(c, -155, -120 + i * 82, 48, 48, C.paper, sd + 2 + i); ln(c, [[-85, -96 + i * 82], [150 - (i % 2) * 50, -96 + i * 82]], { w: 8, col: '#C9C6BE', straight: true, seed: sd + 8 + i }); if (i < chk) ln(c, [[-148, -98 + i * 82], [-132, -80 + i * 82], [-100, -122 + i * 82]], { w: 9, col: GRN, straight: true, seed: sd + 12 + i }); } c.restore(); }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_4 = As(s, 'cuatro millones'), t_d = As(s, 'declarar'), t_n = As(s, 'nunca');
  hit(.05, 20, 'impact'); hit(t_4 + .2, 24, 'impact'); hit(t_d + .1, 26, 'stamp'); hit(t_n + .1, 18, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [t_4, 1.0], [t_4 + .4, 1.07], [t_d, 1.0], [t_d + .4, 1.08], [t_n, 1.02], [t_n + .3, 1.07]], shake(T, t_d + .1));
    tx(c, '¿GANAS $4,8 MILLONES?', 540, 200, { size: 86, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, 'TE TOCARÍA DECLARAR', 540, 308, { size: 88, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_d, { amp: .1, freq: 3, decay: 5 }), max: 960 });
    form(c, 765, 690 + 6 * Math.sin(T * 2), 1.1, 1 + settle(T, t_d, { amp: .08, freq: 4, decay: 5 }), 16001, T, 'RENTA', .04 * Math.sin(T * 1.4), Math.floor(4 * pr(T, .3, 3)));
    [0, 1, 2].forEach(i => { const y = 560 + i * 90 + 5 * Math.sin(T * 3 + i); box(c, 110, y - 36, 330, 74, MT, 16030 + i); coin(c, 275, y, 24, 1 + .06 * Math.sin(T * 5 + i)); }); tag(c, 'CADA MES', 275, 455, { size: 42, bg: C.goldL });
    pill(c, '≈ $4.800.000', 275, 860, { size: 52, f: 'ui', sc: 1 + settle(T, t_4, { amp: .16, freq: 4, decay: 5 }) + .02 * Math.sin(T * 5) }); burst(c, 285, 860, T, t_4 + .15, { R: 440 }); burst(c, 730, 690, T, t_d + .1, { R: 520, col: RED2 });
    if (T > t_n) stamp(c, '¿PRIMERA VEZ?', 540, 1030, T, t_n, { size: 56, col: RED2, rot: -.03 });
    person(c, 210, 1420, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_d ? 'o' : 'smile', brow: T > t_d ? 1 : 0, sweat: T > t_d ? T : 0 }); person(c, 870, 1420, .78, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_d ? 'o' : 'smile', armL: [2.4, .4 + .2 * Math.sin(T * 5)] });
    src(c, 'Total del año dividido en 12, con la UVT de 2027 que propuso la DIAN ($55.673)', 1475);
  }); }

// 2 · La ley: baja el tope
if (has('ley')) { const s = 'ley', t0 = sec(s).t0, t_14 = As(s, 'mil cuatrocientas'), t_10 = As(s, 'mil cuarenta'), t_58 = As(s, 'cincuenta y ocho'), t_s = As(s, 'sueldo,'), t_p = As(s, 'primas,'), t_a = As(s, 'arriendos'), t_i = As(s, 'hasta lo que');
  hit(t0 + .05, 14, 'whoosh'); hit(t_14 + .1, 14, 'ping'); hit(t_10 + .4, 26, 'impact'); hit(t_58 + .2, 24, 'impact'); hit(t_s, 12, 'ping'); hit(t_p, 12, 'ping'); hit(t_a, 12, 'ping'); hit(t_i, 16, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_14, 1.0], [t_10 + .5, 1.07], [t_58, 1.0], [t_58 + .4, 1.07], [t_s, 1.0], [t_i + .3, 1.06]], shake(T, t_10 + .3));
    tx(c, 'BAJÓ EL TOPE', 540, 200, { size: 112, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    // barras a escala con la línea del tope
    const base = 760, K = .27, k = pb(T, t0 - .3), p = pr(T, t_10, .7, easeIO); ln(c, [[90, base], [990, base]], { w: 6, straight: true, seed: 16100 });
    box(c, 170, base - 1400 * K * k, 290, Math.max(2, 1400 * K * k), '#E3E0D8', 16101); tx(c, '1.400', 315, base - 230, { size: 84, f: 'ui', sc: k * (1 + settle(T, t_14, { amp: .14, freq: 4, decay: 5 })) }); tx(c, 'UVT · ANTES', 315, base - 150, { size: 38, f: 'ui', col: '#77736A', sh: null, sc: k });
    const hh = lerp(1400, 1040, p) * K * k; box(c, 620, base - hh, 290, Math.max(2, hh), T > t_10 ? PK : '#F3F1EA', 16102); tx(c, T > t_10 ? '1.040' : '¿?', 765, base - 190, { size: 92, f: 'ui', col: RED2, sc: T > t_10 ? pb(T, t_10 + .1) : k * (1 + .05 * Math.sin(T * 5)) }); tx(c, 'UVT · AHORA', 765, base - 105, { size: 38, f: 'ui', col: '#77736A', sh: null, sc: k }); if (T > t_10) arrow(c, [540, base - 370], [540, base - 270], pr(T, t_10 + .1, .4), { col: RED2, w: 14, bend: 0, seed: 16105 }); burst(c, 765, base - 190, T, t_10 + .3, { R: 460, col: RED2 });
    pill(c, T > t_58 ? '≈ $58 MILLONES AL AÑO' : '¿CUÁNTO ES EN PESOS?', 540, 865, { size: T > t_58 ? 70 : 52, f: 'ui', col: T > t_58 ? C.gold : C.chalk, sc: T > t_58 ? pb(T, t_58) : pb(T, t0) * (1 + .025 * Math.sin(T * 5)) }); burst(c, 540, 865, T, t_58 + .15, { R: 480 });
    [['SUELDO', MT, t_s], ['PRIMAS', C.goldL, t_p], ['ARRIENDOS', C.lav, t_a], ['INVERSIONES', PK, t_i]].forEach(([w, col, t], i) => { if (T > t) tag(c, (i ? '+ ' : '') + w, 290 + (i % 2) * 500, 990 + Math.floor(i / 2) * 95, { size: 46, bg: col, sc: pb(T, t) }); });
    person(c, 540, 1440, .72, { seed: 5, shirt: YOU, ...idle(T), look: T > t_10 ? 1 : -1, mouth: T > t_10 ? 'o' : 'flat', armL: T < t_10 ? [2.3, .3] : undefined, armR: T > t_10 ? [2.3, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Ley 2646 de 2026, artículo 54 · barras a escala · también cuenta el patrimonio (4.500 UVT)', 1490);
  }); }

// 3 · Cuándo
if (has('cuando')) { const s = 'cuando', t0 = sec(s).t0, t_y = As(s, 'para ya.'), t_27 = As(s, 'Cuenta lo que'), t_28 = As(s, 'y se declara');
  hit(t0 + .05, 14, 'whoosh'); hit(t_y + .05, 24, 'stamp'); hit(t_27 + .1, 18, 'impact'); hit(t_28 + .1, 22, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_y, 1.0], [t_y + .3, 1.06], [t_27, 1.0], [t_27 + .3, 1.04], [t_28, 1.0], [t_28 + .3, 1.08]]);
    tx(c, '¿DESDE CUÁNDO?', 540, 200, { size: 102, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); if (T > t_y) stamp(c, 'NO ES PARA YA', 540, 345, T, t_y, { size: 80, col: GRN, rot: -.04 });
    [[280, '2027', 'LO QUE GANAS', MT, GRN, t_27, 0], [800, '2028', 'LO DECLARAS', C.lav, C.navy2, t_28, .12]].forEach(([x, n, w, col, hc, t, d], i) => { const k = pb(T, t0 - .35 + d) * (1 + settle(T, t, { amp: .16, freq: 4, decay: 5 })), on = T > t; if (k <= 0) return; c.save(); c.translate(x, 670 + 8 * Math.sin(T * 2 + i)); c.rotate(.03 * Math.sin(T * 1.6 + i)); c.scale(k, k); box(c, -190, -180, 380, 360, on ? col : '#FFFFFF', 16200 + i); box(c, -190, -180, 380, 90, hc, 16202 + i); [-100, 0, 100].forEach((q, j) => box(c, q - 10, -205, 20, 50, C.paper, 16210 + i * 4 + j)); tx(c, n, 0, 40, { size: 148, f: 'ui' }); c.restore(); if (on) tag(c, w, x, 910, { size: 48, bg: C.paper, sc: pb(T, t) }); burst(c, x, 670, T, t + .1, { R: 430, col: i ? C.lav : GRN }); });
    if (T > t_28 - .5) arrow(c, [485, 690], [595, 690], pr(T, t_28 - .5, .5), { w: 14, bend: 0, seed: 16220 });
    if (T > t_28 + .5) tag(c, 'EN 2027 SIGUE EL TOPE DE ANTES', 540, 1030, { size: 40, bg: C.goldL, sc: pb(T, t_28 + .5) });
    person(c, 220, 1435, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_y ? 'grin' : 'o', armR: T > t_27 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined }); person(c, 860, 1435, .78, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'smile', armL: T > t_28 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Lo ganado en 2026 se declara en 2027 con 1.400 UVT (≈ $73,3 millones) · Siempre al Día', 1490);
  }); }

// 4 · Declarar no es pagar
if (has('pagar')) { const s = 'pagar', t0 = sec(s).t0, t_n = As(s, 'no es lo mismo'), t_r = As(s, 'después de'), t_s = As(s, 'salud,'), t_p = As(s, 'pensión'), t_e = As(s, 'exento,'), t_q = As(s, 'te quedan'), t_40 = As(s, 'cuarenta millones');
  hit(t0 + .05, 14, 'whoosh'); hit(t_n + .1, 26, 'stamp'); hit(t_s + .05, 16, 'whoosh'); hit(t_p + .05, 16, 'whoosh'); hit(t_e + .05, 16, 'whoosh'); hit(t_40 + .2, 28, 'impact');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.07], [t_n, 1.0], [t_n + .3, 1.08], [t_r, 1.0], [t_e + .3, 1.04], [t_q, 1.0], [t_40 + .4, 1.08]], shake(T, t_n));
    const kd = pb(T, t0 - .4); tx(c, 'DECLARAR', 285, 210, { size: 86, col: C.ink, sh: C.goldL, sc: kd, max: 450 }); tx(c, 'PAGAR', 850, 210, { size: 86, col: RED2, sh: C.goldL, sc: kd, max: 360 }); tx(c, T > t_n ? '≠' : '=', 610, 210, { size: 130, f: 'ui', col: T > t_n ? RED2 : C.goldD, sc: T > t_n ? pb(T, t_n) : kd }); burst(c, 610, 210, T, t_n + .05, { R: 360, col: RED2 });
    // torre de ingresos: se van quitando bloques
    const B = [['SALUD', PK, t_s, 74], ['PENSIÓN', C.lav, t_p, 74], ['LO EXENTO', C.goldL, t_e, 150], ['LO QUE QUEDA', MT, 1e9, 260]]; let y = 420; const k = pb(T, t0 - .3);
    B.forEach(([w, col, t, h], i) => { const u = pr(T, t, .7, easeIO); c.save(); c.translate(lerp(310, 800, u), y + h / 2 + (i < 3 ? lerp(0, [0, 34, 40][i], u) : 0)); c.rotate(.05 * Math.sin(u * Math.PI)); c.scale(k, k); box(c, -210, -h / 2, 420, h, col, 16300 + i); tx(c, u > .5 ? '− ' + w : w, 0, 4, { size: i === 3 ? 54 : 46, f: 'ui', max: 390, sc: i === 3 ? 1 + settle(T, t_q, { amp: .12, freq: 4, decay: 5 }) : 1 }); c.restore(); y += h; });
    tag(c, 'INGRESOS DEL AÑO', 310, 370, { size: 38, bg: C.paper, sc: k });
    if (T > t_q) { arrow(c, [545, 850], [600, 850], pr(T, t_q, .4), { w: 12, bend: 0, seed: 16310 }); tag(c, '¿PASA DE ESTO?', 805, 828, { size: 36, bg: C.paper, sc: pb(T, t_q) }); }
    if (T > t_40) pill(c, '≈ $40 MILLONES', 805, 925, { size: 48, f: 'ui', col: C.gold, sc: pb(T, t_40) }); burst(c, 790, 910, T, t_40 + .15, { R: 460 }); if (T > t_40 + .7) stamp(c, 'AHÍ SÍ PAGARÍAS', 540, 1065, T, t_40 + .7, { size: 62, col: RED2, rot: -.04 });
    person(c, 230, 1440, .74, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_n && T < t_40 ? 'grin' : 'o', armR: T > t_r && T < t_q ? [2.4, .3 + .3 * Math.sin(T * 6)] : undefined }); person(c, 860, 1440, .74, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: 'smile' });
    src(c, 'Ley 2646, artículo 48: 0 % hasta 720 UVT y 9 % sobre lo que pase · bloques ilustrativos', 1490);
  }); }

// 5 · Guarda tres cosas
if (has('lista')) { const s = 'lista', t0 = sec(s).t0, t_g = As(s, 'guarda'), t_1 = As(s, 'tu certificado'), t_2 = As(s, 'los extractos'), t_3 = As(s, 'los soportes');
  hit(t0 + .05, 14, 'whoosh'); hit(t_g + .1, 14, 'ping'); hit(t_1 + .1, 18, 'stamp'); hit(t_2 + .1, 18, 'stamp'); hit(t_3 + .1, 22, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_1, 1.0], [t_1 + .3, 1.04], [t_2, 1.0], [t_2 + .3, 1.05], [t_3, 1.0], [t_3 + .4, 1.07]]);
    tx(c, 'GUARDA ESTO', 540, 200, { size: 112, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); tag(c, 'DESDE ENERO', 540, 325, { size: 46, bg: C.goldL, sc: pb(T, t0 - .2) });
    [['1', 'CERTIFICADO', 'DE INGRESOS', MT, t_1], ['2', 'EXTRACTOS', 'DEL BANCO', C.lav, t_2], ['3', 'SOPORTES DE', 'INVERSIONES', C.goldL, t_3]].forEach(([n, a, b, col, t], i) => { const k = pb(T, t0 - .35 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })), on = T > t, u = pr(T, t + .5, .8, easeIO); if (k <= 0) return; c.save(); c.translate(200 + i * 340, 610 + 8 * Math.sin(T * 2.2 + i)); c.rotate(.025 * Math.sin(T * 1.5 + i)); c.scale(k, k); box(c, -152, -190, 304, 380, on ? col : '#FFFFFF', 16400 + i); tx(c, n, 0, -95, { size: 130, f: 'ui', col: on ? C.ink : C.goldD }); if (on) { tx(c, a, 0, 40, { size: 40, f: 'ui', max: 270, sc: pb(T, t) }); tx(c, b, 0, 95, { size: 40, f: 'ui', max: 270, sc: pb(T, t + .1) }); ln(c, [[-34, 142], [-10, 165], [40, 118]], { w: 12, col: GRN, straight: true, p: pr(T, t + .2, .3), seed: 16410 + i }); } else tx(c, '¿?', 0, 70, { size: 90, f: 'ui', col: '#B9B5AB', sh: null, sc: 1 + .06 * Math.sin(T * 5 + i) }); c.restore(); burst(c, 200 + i * 340, 610, T, t + .1, { R: 380 }); });
    // carpeta que recibe las hojas
    c.save(); c.translate(540, 990); const kf = pb(T, t0 - .1); c.scale(kf, kf); shp(c, [[-230, -100], [-90, -100], [-60, -135], [230, -135], [230, 100], [-230, 100]], C.gold, { sharp: true, w: 6, lc: C.ink, seed: 16420 }); [t_1, t_2, t_3].forEach((t, i) => { const u = pr(T, t + .4, .6, easeIO); if (u > 0) box(c, -170 + i * 115, lerp(-260, -115, u), 100, 120, '#FFFFFF', 16421 + i); }); box(c, -240, -60, 480, 165, C.goldL, 16430); tx(c, 'MI RENTA', 0, 26, { size: 66, f: 'ui' }); c.restore();
    person(c, 190, 1435, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_3 ? 'grin' : 'smile', armR: [2.2, .3 + .25 * Math.sin(T * 5)] }); person(c, 890, 1435, .78, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'smile', armL: T > t_2 ? [2.3, .3] : undefined });
    src(c, 'Lista básica: cada caso puede necesitar otros documentos', 1490);
  }); }

// 6 · Lo que te queda
if (has('invertir')) { const s = 'invertir', t0 = sec(s).t0, t_e = As(s, 'cuánto entra,'), t_s = As(s, 'cuánto sale'), t_q = As(s, 'cuánto te queda.'), t_m = As(s, 'cada mes'), t_i = As(s, 'en una inversión.');
  hit(t0 + .05, 14, 'whoosh'); hit(t_e + .05, 16, 'ping'); hit(t_s + .05, 16, 'ping'); hit(t_q + .2, 26, 'impact'); hit(t_m + .1, 14, 'whoosh'); hit(t_i + .1, 22, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_e, 1.0], [t_q + .3, 1.07], [t_m, 1.0], [t_i + .4, 1.08]]);
    tx(c, '¿CUÁNTO TE QUEDA?', 540, 200, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    const base = 700; ln(c, [[80, base], [1000, base]], { w: 6, straight: true, seed: 16500 });
    [['ENTRA', 200, 380, MT, t_e], ['SALE', 540, 300, PK, t_s], ['TE QUEDA', 880, 80, C.gold, t_q]].forEach(([w, x, h, col, t], i) => { const k = pr(T, t0 - .3 + i * .08, .5), g = lerp(.25, 1, pr(T, t, .6, easeIO)), H = Math.max(3, h * k * (i === 2 ? lerp(.5, 1, pr(T, t, .5)) : g)); box(c, x - 110, base - H, 220, H, T > t ? col : '#E3E0D8', 16510 + i); tag(c, w, x, base + 50, { size: 42, bg: T > t ? col : C.paper, sc: pb(T, t0 - .25 + i * .08) * (1 + settle(T, t, { amp: .14, freq: 4, decay: 5 })) }); });
    if (T > t_q) burst(c, 880, base - 60, T, t_q + .15, { R: 420 }); if (T > t_q) for (let i = 0; i < 4; i++) coin(c, 820 + i * 40, base - 120 - 14 * Math.abs(Math.sin(T * 4 + i)), 24, pb(T, t_q + i * .06));
    // monedas que caen en la planta
    const g = .35 + .65 * pr(T, t_m, Math.max(1.5, t_i + .6 - t_m), easeIO), kp = pb(T, t0 - .15); if (T > t_m) for (let i = 0; i < 6; i++) { const u = ((T - t_m) * .8 + i / 6) % 1; coin(c, lerp(860, 560, u), lerp(825, 1010, u * u), 20, u < .95 ? 1 : 0); }
    c.save(); c.translate(540, 1155); c.scale(kp * .85, kp * .85); shp(c, [[-130, -130], [130, -130], [92, 0], [-92, 0]], '#D98B4A', { sharp: true, w: 6, lc: C.ink, seed: 16520 }); tx(c, 'INVERSIÓN', 0, -66, { size: 38, f: 'ui', max: 190 }); ln(c, [[0, -130], [8 * Math.sin(T * 2), -130 - 200 * g]], { w: 14, col: GRN, straight: true, taper: 0, seed: 4 }); for (let i = 0; i < 6; i++) { const y = -155 - i * 33 * g, d = i % 2 ? 1 : -1, r = 72 * g; shp(c, [[0, y], [d * r * .6, y - 40], [d * r * 1.25, y - 18], [d * r * .6, y + 10]], '#5FBF82', { w: 5, lc: C.ink, seed: 16530 + i }); } c.restore(); burst(c, 540, 980, T, t_i + .1, { R: 420, col: GRN });
    person(c, 220, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_q ? 'grin' : 'flat', armR: T > t_m ? [2.2, .3 + .2 * Math.sin(T * 5)] : undefined, jump: T > t_i ? 16 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 870, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: 'smile', armL: T > t_e && T < t_m ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Ilustrativo: toda inversión puede subir o bajar', 1490);
  }); }

// 7 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_e = As(s, 'o sería'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 18, 'stamp'); hit(t_e + .1, 18, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿YA DECLARAS', 540, 200, { size: 104, col: C.chalk, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 }); tx(c, 'O ES TU PRIMERA VEZ?', 540, 312, { size: 88, col: C.gold, sh: C.goldD, sc: pb(T, t_e - .2), max: 960 });
    INKC = C.ink; form(c, 540, 590, .82, pb(T, t0 - .2), 16600, T, 'RENTA', .05 * Math.sin(T * 1.8), Math.floor((T - t0) * 1.6) % 5); INKC = C.chalk;
    [['YA', MT, 185], ['1.ª VEZ', PK, 890]].forEach(([w, col, x], i) => { const on = T > t0 + .5 && Math.floor((T - t0) * 1.5) % 2 === i; pill(c, w, x, 590 + 12 * Math.sin(T * 2 + i), { size: 56, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy2, sc: pb(T, t0 + i * .15) * (on ? 1.1 : 1) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('declarar_renta', cover);
