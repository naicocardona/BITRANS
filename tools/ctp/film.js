// TITÁN · «Pasar tu propia plata ya no paga 4x1.000» (sábado 2 ene 2027) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/cuentas_propias_4x1000/guiones.py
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

const disc = (c, x, y, r, col, w = 5) => { c.fillStyle = col; c.strokeStyle = C.ink; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); };
function frasco(c, x, y, s, k, sd, l, n, col) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -140, -150, 280, 300, '#FFFFFF', sd); if (n > 0) box(c, -140, 150 - 280 * n, 280, 280 * n, col, sd + 1); box(c, -62, -174, 124, 28, C.navy, sd + 2); tx(c, l, 0, 10, { size: 48, f: 'ui', max: 250 }); c.restore(); }
function equis(c, x, y, r, k, sd) { if (k <= 0) return; ln(c, [[x - r * k, y - r * k], [x + r * k, y + r * k]], { w: 17, col: RED2, straight: true, seed: sd }); ln(c, [[x + r * k, y - r * k], [x - r * k, y + r * k]], { w: 17, col: RED2, straight: true, seed: sd + 1 }); }
function visto(c, x, y, r, k, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); disc(c, 0, 0, r, MT); ln(c, [[-r * .5, 0], [-r * .1, r * .42], [r * .55, -r * .45]], { w: 11, col: GRN, straight: true, seed: sd }); c.restore(); }

function banco(c, x, y, s, k, sd, l, col) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); shp(c, [[-190, -110], [0, -215], [190, -110]], col, { sharp: true, w: 6, lc: C.ink, seed: sd }); box(c, -175, -110, 350, 54, '#FFFFFF', sd + 1); tx(c, l, 0, -82, { size: 42, f: 'ui', max: 330 }); for (let i = 0; i < 4; i++) box(c, -152 + i * 88, -56, 42, 176, '#FFFFFF', sd + 2 + i); box(c, -190, 120, 380, 42, col, sd + 7); c.restore(); }
function hoja(c, x, y, s, k, sd, title, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); box(c, -210, -260, 420, 520, '#FFFFFF', sd); box(c, -210, -260, 420, 88, C.lav, sd + 1); tx(c, title, 0, -213, { size: 46, f: 'ui', max: 380 }); c.restore(); }
// monedas que viajan de un banco al otro
function pasa(c, T, x1, x2, y, on = true) { if (on) for (let i = 0; i < 5; i++) { const u = (T * .75 + i / 5) % 1; coin(c, lerp(x1, x2, u), y - 110 * Math.sin(u * Math.PI), 30, Math.min(1, 6 * u, 6 * (1 - u))); } }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_p = As(s, 'tu propia'), t_b = As(s, 'de un banco'), t_c = As(s, 'acaba de');
  hit(.05, 24, 'impact'); hit(t_p + .05, 20, 'stamp'); hit(t_b + .05, 16, 'whoosh'); hit(t_c + .1, 32, 'impact');
  scene(s, null, (c, T, L) => {
    const n = T > t_c - .15; bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_p, 1.0], [t_p + .3, 1.06], [t_b, 1.0], [t_c, 1.0], [t_c + .3, 1.09]], shake(T, .05) + shake(T, t_c));
    tx(c, '¿4x1.000 POR MOVER', 540, 200, { size: 92, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, n ? 'ESO ACABA DE CAMBIAR' : 'TU PROPIA PLATA?', 540, 312, { size: n ? 84 : 104, col: n ? GRN : RED2, sh: C.goldL, sc: n ? pb(T, t_c - .15) : 1 + settle(T, t_p, { amp: .12, freq: 3, decay: 5 }), max: 960 });
    banco(c, 240, 700, 1.0, 1 + settle(T, t_b, { amp: .08, freq: 4, decay: 5 }), 24000, 'TU BANCO', C.lav); banco(c, 840, 700, 1.0, 1 + settle(T, t_b + .3, { amp: .08, freq: 4, decay: 5 }), 24010, 'TU OTRO BANCO', C.goldL); pasa(c, T, 250, 830, 520);
    pill(c, '4x1.000', 540, 700, { size: 66, f: 'ui', col: PK, sc: 1 + .05 * Math.sin(T * 6) }); if (n) { equis(c, 540, 700, 105, pb(T, t_c - .15), 24020); } burst(c, 540, 700, T, t_c, { R: 560, col: GRN });
    pill(c, n ? 'YA NO SE COBRA' : 'TE COBRABAN', 540, 985, { size: 76, f: 'ui', col: n ? MT : C.gold, sc: n ? pb(T, t_c - .1) : 1 + .03 * Math.sin(T * 5) });
    person(c, 540, 1430, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: n ? 'grin' : 'o', armL: [2.7, .5 + .2 * Math.sin(T * 8)], armR: n ? [2.7, .5 + .2 * Math.cos(T * 8)] : [1.9, 1.7], jump: n ? 18 * Math.abs(Math.sin(T * 6)) : 0 });
    src(c, 'Entre cuentas que están solo a tu nombre · Ley 2646 de 2026, art. 137', 1475);
  }); }

// 2 · El cambio
if (has('cambio')) { const s = 'cambio', t0 = sec(s).t0, t_d = As(s, 'veinticuatro'), t_s = As(s, 'solo a'), t_y = As(s, 'ya no'), t_b = As(s, 'bancos distintos');
  hit(t0 + .05, 14, 'whoosh'); hit(t_d + .1, 22, 'stamp'); hit(t_s + .1, 18, 'stamp'); hit(t_y + .1, 30, 'impact'); hit(t_b + .1, 20, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_d, 1.0], [t_d + .3, 1.05], [t_s, 1.0], [t_y, 1.0], [t_y + .3, 1.08], [t_b, 1.0], [t_b + .3, 1.05]], shake(T, t_y));
    const y = T > t_y - .1; tx(c, y ? 'YA NO PAGA 4x1.000' : 'DESDE EL 24 DE DICIEMBRE', 540, 205, { size: y ? 96 : 74, col: y ? GRN : C.ink, sh: C.goldL, sc: y ? pb(T, t_y - .1) : pb(T, t0 - .4), max: 960 });
    cal(c, 540, 450, .92, 'DIC', '24', 24100, pb(T, t0 - .3) * (1 + settle(T, t_d, { amp: .16, freq: 4, decay: 5 }))); 
    banco(c, 225, 740, .92, pb(T, t0 - .25) * (1 + settle(T, t_b, { amp: .1, freq: 4, decay: 5 })), 24110, 'BANCO 1', C.lav); banco(c, 855, 740, .92, pb(T, t0 - .15) * (1 + settle(T, t_b + .15, { amp: .1, freq: 4, decay: 5 })), 24120, 'BANCO 2', C.goldL); pasa(c, T, 400, 690, 790);
    tag(c, 'A TU NOMBRE', 225, 935, { size: 40, bg: MT, sc: pb(T, t_s) }); tag(c, 'A TU NOMBRE', 855, 935, { size: 40, bg: MT, sc: pb(T, t_s + .15) });
    pill(c, T > t_b - .1 ? 'AUNQUE SEAN BANCOS DISTINTOS' : y ? '4x1.000: $0' : 'ENTRE TUS CUENTAS', 540, 1035, { size: T > t_b - .1 ? 48 : 62, f: 'ui', col: y ? MT : C.gold, sc: T > t_b - .1 ? pb(T, t_b - .1) : y ? pb(T, t_y) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 820, T, t_y + .05, { R: 560, col: GRN });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_b ? 1 : -1, mouth: y ? 'grin' : 'smile', armL: T > t_s ? [2.5, .3 + .2 * Math.sin(T * 6)] : undefined, armR: T > t_s ? [2.5, .3 + .2 * Math.cos(T * 6)] : undefined });
    src(c, 'Ley 2646 de 2026: rige desde su promulgación, el 24 de diciembre', 1490);
  }); }

// 3 · Antes
if (has('antes')) { const s = 'antes', t0 = sec(s).t0, t_e = As(s, 'no tenía'), t_5 = As(s, 'cinco millones'), t_2 = As(s, 'veinte mil'), t_m = As(s, 'cada mes'), t_4 = As(s, 'doscientos cuarenta'), t_s = As(s, 'Solo por');
  hit(t0 + .05, 14, 'whoosh'); hit(t_e + .1, 14, 'ping'); hit(t_5 + .1, 18, 'stamp'); hit(t_2 + .1, 26, 'impact'); hit(t_m + .05, 16, 'whoosh'); hit(t_4 + .15, 32, 'impact'); hit(t_s + .05, 16, 'stamp');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.05], [t_5, 1.0], [t_2, 1.0], [t_2 + .3, 1.07], [t_m, 1.0], [t_4, 1.0], [t_4 + .3, 1.08]], shake(T, t_2) + shake(T, t_4));
    tx(c, 'ANTES TE COSTABA', 540, 205, { size: 98, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4), max: 960 }); INKC = C.ink; tag(c, 'SI TU CUENTA NO TENÍA EXENCIÓN', 540, 312, { size: 38, bg: C.goldL, sc: pb(T, t0 - .2) * (1 + settle(T, t_e, { amp: .16, freq: 4, decay: 5 })) });
    phone(c, 255, 640 + 5 * Math.sin(T * 2), 1.16, pb(T, t0 - .3), 24200, cc => { tx(cc, 'PASAR', 0, -140, { size: 38, f: 'ui' }); tx(cc, '$5.000.000', 0, -75, { size: 34, f: 'ui', max: 180, sc: 1 + settle(T, t_5, { amp: .2, freq: 4, decay: 5 }) }); tx(cc, '4x1.000', 0, 10, { size: 36, f: 'ui' }); tx(cc, T > t_2 - .2 ? '−$20.000' : '¿?', 0, 70, { size: 40, f: 'ui', max: 180, col: RED2, sc: T > t_2 - .2 ? pb(T, t_2 - .2) : 1 }); }, .03 * Math.sin(T * 2)); burst(c, 255, 720, T, t_2 + .05, { R: 400, col: RED2 });
    box(c, 480, 410, 510, 460, '#FFFFFF', 24210, C.ink); for (let i = 0; i < 12; i++) { const x = 555 + (i % 4) * 120, y = 490 + Math.floor(i / 4) * 145, t = i ? t_m + i * .07 : t_2, on = T > t; c.save(); c.translate(x, y); const k = pb(T, t0 - .2 + i * .03) * (1 + settle(T, t, { amp: .2, freq: 4, decay: 5 })); c.scale(k, k); box(c, -50, -56, 100, 112, on ? PK : C.paper, 24220 + i); tx(c, String(i + 1), 0, -24, { size: 34, f: 'ui' }); tx(c, on ? '−20 mil' : '·', 0, 24, { size: 24, f: 'ui', col: RED2, max: 84 }); c.restore(); }
    INKC = C.chalk; const p = pr(T, t_4 - .25, .5, easeIO); pill(c, p > 0 ? peso(lerp(20000, 240000, p)) + ' AL AÑO' : T > t_2 - .1 ? '$20.000 CADA VEZ' : '4 PESOS POR CADA 1.000', 540, 1000, { size: p > 0 ? 88 : 62, f: 'ui', col: p > 0 || T > t_2 - .1 ? PK : C.gold, sc: p > 0 ? pb(T, t_4 - .25) : T > t_2 - .1 ? pb(T, t_2 - .1) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 1000, T, t_4 + .1, { R: 580, col: RED2 });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_m ? 1 : -1, mouth: T > t_2 ? 'o' : 'flat', sweat: T > t_4 ? T : 0, armL: T > t_4 ? [2.7, .5 + .2 * Math.sin(T * 9)] : [1.9, 1.7], armR: T > t_4 ? [2.7, .5 + .2 * Math.cos(T * 9)] : undefined });
    src(c, 'Ejemplo hipotético: $5.000.000 × 4 ÷ 1.000 = $20.000 · × 12 = $240.000', 1490);
  }, true); }

// 4 · A qué aplica
if (has('aplica')) { const s = 'aplica', t0 = sec(s).t0, t_a = As(s, 'de ahorros'), t_c = As(s, 'corrientes'), t_b = As(s, 'billeteras'), t_u = As(s, 'el único');
  hit(t0 + .05, 14, 'whoosh'); [t_a, t_c, t_b].forEach(t => hit(t + .1, 18, 'stamp')); hit(t_u + .1, 28, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_a, 1.0], [t_b + .3, 1.05], [t_u, 1.0], [t_u + .3, 1.08]], shake(T, t_u));
    tx(c, 'SÍ APLICA ENTRE', 540, 205, { size: 108, col: GRN, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['CUENTA DE AHORROS', t_a], ['CUENTA CORRIENTE', t_c], ['BILLETERA DIGITAL', t_b]].forEach(([l, t], i) => { const on = T > t - .1, k = pb(T, t0 - .3 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })); c.save(); c.translate(540 + 5 * Math.sin(T * 1.8 + i), 390 + i * 180); c.scale(k, k); box(c, -430, -74, 860, 148, on ? MT : '#FFFFFF', 24300 + i * 3); if (i < 2) { c.save(); c.translate(-335, 8); c.scale(.3, .3); banco(c, 0, 0, 1, 1, 24310 + i * 9, '', i ? C.goldL : C.lav); c.restore(); } else phone(c, -335, 0, .28, 1, 24330); tx(c, l, 20, 4, { size: 58, f: 'ui', max: 540 }); visto(c, 365, 0, 42, on ? pb(T, t - .1) : 0, 24340 + i); c.restore(); });
    pill(c, T > t_u - .1 ? 'TÚ, ÚNICO TITULAR' : 'TODAS A TU NOMBRE', 540, 985, { size: 72, f: 'ui', col: T > t_u - .1 ? MT : C.gold, sc: T > t_u - .1 ? pb(T, t_u - .1) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 985, T, t_u + .05, { R: 560, col: GRN });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_u ? 'grin' : 'smile', armL: T > t_u ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined, armR: T > t_a ? [2.6, .4 + .2 * Math.cos(T * 6)] : undefined, jump: T > t_u ? 14 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'En entidades vigiladas por la Superfinanciera o la Supersolidaria', 1490);
  }); }

// 5 · Ojo
if (has('ojo')) { const s = 'ojo', t0 = sec(s).t0, t_o = As(s, 'otra persona'), t_e = As(s, 'sacar efectivo'), t_d = As(s, 'dos titulares'), t_s = As(s, 'Ahí siguen');
  hit(t0 + .05, 22, 'impact'); [t_o, t_e, t_d].forEach(t => hit(t + .1, 22, 'stamp')); hit(t_s + .05, 20, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.08], [t_o, 1.0], [t_o + .3, 1.05], [t_e, 1.0], [t_e + .3, 1.05], [t_d, 1.0], [t_d + .3, 1.06], [t_s, 1.0], [t_s + .5, 1.05]], shake(T, t0) + shake(T, t_d));
    tx(c, 'OJO: NO CUBRE ESTO', 540, 205, { size: 94, col: RED2, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['ENVIARLE A OTRA PERSONA', t_o], ['SACAR EFECTIVO', t_e], ['CUENTA CON DOS TITULARES', t_d]].forEach(([l, t], i) => { const on = T > t - .1, k = pb(T, t0 - .3 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })); c.save(); c.translate(540 - 5 * Math.sin(T * 1.8 + i), 390 + i * 180); c.scale(k, k); box(c, -440, -74, 880, 148, on ? PK : '#FFFFFF', 24400 + i * 3); tx(c, l, -55, 4, { size: 54, f: 'ui', max: 650 }); equis(c, 360, 0, 38, on ? pb(T, t - .1) : 0, 24410 + i * 2); c.restore(); });
    pill(c, 'AHÍ SIGUEN LAS REGLAS DE SIEMPRE', 540, 985, { size: 46, f: 'ui', col: C.gold, sc: pb(T, t0 - .1) * (1 + settle(T, t_s, { amp: .14, freq: 4, decay: 5 })) * (1 + .015 * Math.sin(T * 5)) });
    person(c, 330, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_o ? 'o' : 'flat', armR: T > t_o && T < t_e ? [2.3, .3 + .2 * Math.sin(T * 6)] : undefined, armL: T > t_d ? [1.9, 1.7] : undefined }); person(c, 750, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_d ? 'flat' : 'smile', armL: T > t_o && T < t_e ? [2.3, .3 + .2 * Math.cos(T * 6)] : undefined, armR: T > t_d ? [1.9, 1.7] : undefined });
    src(c, 'Sigue aparte el cupo general exento de 350 UVT al mes', 1490);
  }); }

// 6 · Reclama
if (has('reclamo')) { const s = 'reclamo', t0 = sec(s).t0, t_r = As(s, 'revisa tu'), t_c = As(s, 'Si te lo'), t_e = As(s, 'reclama por'), t_a = As(s, 'ciento treinta') - .35;
  hit(t0 + .05, 14, 'whoosh'); hit(t_r + .1, 20, 'stamp'); hit(t_c + .1, 22, 'impact'); hit(t_e + .05, 18, 'whoosh'); hit(t_a + .1, 30, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_r, 1.0], [t_r + .3, 1.06], [t_c, 1.0], [t_e, 1.0], [t_a, 1.0], [t_a + .3, 1.08]], shake(T, t_c) + shake(T, t_a));
    const e = T > t_e - .1; tx(c, e ? 'RECLAMA POR ESCRITO' : 'REVISA TU EXTRACTO', 540, 205, { size: 88, col: e ? RED2 : C.ink, sh: C.goldL, sc: e ? pb(T, t_e - .1) : pb(T, t0 - .4) * (1 + settle(T, t_r, { amp: .1, freq: 4, decay: 5 })), max: 960 });
    const k = pb(T, t0 - .3); hoja(c, 290, 620, 1.0, k, 24500, 'EXTRACTO', -.03 + .015 * Math.sin(T * 2)); [['TRASLADO', '$5 M'], ['4x1.000', T > t_c ? '−$20.000' : '¿?'], ['MERCADO', '−$180.000']].forEach(([a, b], i) => { if (k < .9) return; const y = 510 + i * 105, on = i === 1 && T > t_c; if (i === 1) box(c, 108, y - 40, 364, 84, on ? PK : C.goldL, 24510); tx(c, a, 205, y, { size: 28, f: 'ui', max: 170 }); tx(c, b, 385, y, { size: 34, f: 'ui', col: i ? RED2 : C.ink, max: 160 }); });
    if (!e) { const mx = 290 + 130 * Math.sin(T * 1.9), my = 620 + 90 * Math.cos(T * 1.3); c.save(); c.globalAlpha = .28; c.fillStyle = C.lav; c.beginPath(); c.arc(mx, my, 78, 0, TAU); c.fill(); c.restore(); ring(c, mx, my, 80, 80, 1, { seed: 24520, w: 13, col: C.navy }); ln(c, [[mx + 58, my + 58], [mx + 130, my + 130]], { w: 22, col: C.navy, straight: true, seed: 24521 }); }
    hoja(c, 790, 620, 1.0, pb(T, t0 - .15) * (1 + settle(T, t_e, { amp: .1, freq: 4, decay: 5 })), 24530, 'TU RECLAMO', .03 + .015 * Math.cos(T * 2)); if (T > t0 + .2) { for (let i = 0; i < 3; i++) { const p = pr(T, t_e + i * .3, .4); ln(c, [[620, 500 + i * 48], [950 - i * 60, 500 + i * 48]], { w: 8, col: e ? '#8E8C85' : '#DAD7CE', p: e ? p : 1, straight: true, seed: 24540 + i }); } const on = T > t_a - .2; tx(c, on ? 'ART. 137' : '¿ARTÍCULO?', 790, 705, { size: on ? 84 : 50, f: 'ui', col: on ? GRN : C.goldD, sc: on ? pb(T, t_a - .2) : 1, max: 370 }); if (on) tx(c, 'LEY 2646 DE 2026', 790, 790, { size: 40, f: 'ui', sc: pb(T, t_a), max: 370 }); } burst(c, 790, 705, T, t_a + .05, { R: 440, col: GRN });
    pill(c, T > t_a - .1 ? 'ANOTA: ARTÍCULO 137' : T > t_c ? '¿TE LO COBRARON?' : 'ALGUNOS BANCOS PUEDEN TARDAR', 540, 1000, { size: T > t_c ? 64 : 48, f: 'ui', col: T > t_a - .1 ? MT : C.gold, sc: T > t_a - .1 ? pb(T, t_a - .1) : T > t_c ? pb(T, t_c) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 22, shirt: C.navy2, ...idle(T), look: e ? 1 : -1, mouth: T > t_c && !e ? 'o' : 'smile', armR: e ? [2.4, .3 + .2 * Math.sin(T * 6)] : undefined, armL: !e ? [2.3, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Extracto de ejemplo', 1490);
  }); }

// 7 · La jugada
if (has('jugada')) { const s = 'jugada', t0 = sec(s).t0, t_s = As(s, 'Para separar'), t_g = As(s, 'para el gasto'), t_c = As(s, 'para tu colchón'), t_i = As(s, 'para invertir');
  const J = [['GASTO', C.lav, t_g], ['COLCHÓN', C.gold, t_c], ['INVERTIR', '#5FBF82', t_i]];
  hit(t0 + .05, 14, 'whoosh'); hit(t_s + .1, 24, 'impact'); J.forEach(q => hit(q[2] + .1, 22, 'stamp'));
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_s, 1.0], [t_s + .3, 1.06], [t_g, 1.0], [t_i, 1.0], [t_i + .3, 1.08]], shake(T, t_s) + shake(T, t_i));
    tx(c, T > t_s - .1 ? 'SEPARA TU PLATA' : '¿PARA QUÉ TE SIRVE?', 540, 205, { size: T > t_s - .1 ? 106 : 80, col: T > t_s - .1 ? GRN : C.ink, sh: C.goldL, sc: T > t_s - .1 ? pb(T, t_s - .1) : pb(T, t0 - .4), max: 960 });
    pill(c, 'TU SUELDO', 540, 350, { size: 62, f: 'ui', col: MT, sc: pb(T, t0 - .3) * (1 + settle(T, t_s, { amp: .12, freq: 4, decay: 5 })) * (1 + .02 * Math.sin(T * 5)) });
    J.forEach(([l, col, t], i) => { const x = 205 + i * 335; frasco(c, x, 720 + 4 * Math.sin(T * 2 + i), 1.02, pb(T, t0 - .25 + i * .1) * (1 + settle(T, t, { amp: .12, freq: 4, decay: 5 })), 24600 + i * 4, l, clp((T - t + .2) / .7) * .85 + .1, col); const t2 = Math.max(0, T - t_s); for (let j = 0; j < 3; j++) { const u = ((t2 * .9 + j / 3 + i * .13) % 1); if (T > t_s) coin(c, lerp(540, x, u), lerp(410, 540, u * u), 24, Math.min(1, 5 * u, 5 * (1 - u))); } });
    pill(c, 'MOVERLA: $0 DE 4x1.000', 540, 985, { size: 62, f: 'ui', col: T > t_s ? MT : C.gold, sc: pb(T, t0 - .1) * (1 + settle(T, t_i, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 875, 720, T, t_i + .05, { R: 440, col: GRN });
    person(c, 540, 1440, .82, { seed: 5, shirt: YOU, ...idle(T), look: T > t_i ? 1 : T > t_c ? 0 : -1, mouth: T > t_s ? 'grin' : 'smile', armL: T > t_g ? [2.6, .4 + .2 * Math.sin(T * 6)] : undefined, armR: T > t_i ? [2.6, .4 + .2 * Math.cos(T * 6)] : undefined, jump: T > t_i ? 16 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Entre cuentas donde eres el único titular', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_d = As(s, 'dejó de'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_d + .05, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿TU BANCO YA DEJÓ', 540, 220, { size: 92, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 }); tx(c, 'DE COBRÁRTELO?', 540, 330, { size: 98, col: C.chalk, sh: null, sc: pb(T, t0 - .15) * (1 + settle(T, t_d, { amp: .1, freq: 4, decay: 5 })), max: 960 });
    INKC = C.ink; banco(c, 540, 610, .85, pb(T, t0 - .2), 24700, 'TU BANCO', C.lav); INKC = C.chalk; const o = Math.floor((T - t0) * 2) % 2; pill(c, 'SÍ', 215, 610, { size: 92, f: 'ui', col: MT, sc: pb(T, t0) * (o ? 1 : 1.14) }); pill(c, 'NO', 865, 610, { size: 92, f: 'ui', col: PK, sc: pb(T, t0 + .1) * (o ? 1.14 : 1) });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('cuentas_propias_4x1000', cover);
