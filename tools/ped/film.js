// TITÁN · «Tu pedido de EE. UU. ahora paga 19 %» (sábado 2 ene 2027) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/iva_pedidos_2027/guiones.py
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

function avion(c, x, y, s, rot, sd) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shp(c, [[-20, 8], [-80, 92], [-44, 92], [42, 8]], C.lav, { sharp: true, w: 5, lc: C.ink, seed: sd }); shp(c, [[-130, -18], [-160, -78], [-122, -78], [-88, -22]], C.lav, { sharp: true, w: 5, lc: C.ink, seed: sd + 1 }); shp(c, [[-140, -24], [90, -26], [150, 2], [90, 26], [-120, 26]], '#FFFFFF', { sharp: true, w: 6, lc: C.ink, seed: sd + 2 }); for (let i = 0; i < 4; i++) disc(c, -70 + i * 40, -4, 8, C.goldL, 3); c.restore(); }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_u = As(s, 'Estados Unidos'), t_c = As(s, 'cien mil pesos'), t_9 = As(s, 'ciento diecinueve') - .35;
  hit(.05, 22, 'impact'); hit(t_u + .1, 18, 'stamp'); hit(t_c + .1, 18, 'ping'); hit(t_9 + .1, 30, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_u, 1.0], [t_u + .3, 1.05], [t_c, 1.0], [t_9, 1.0], [t_9 + .3, 1.09]], shake(T, .05) + shake(T, t_9));
    tx(c, 'TU PEDIDO DE EE. UU.', 540, 200, { size: 88, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, 'AHORA PAGA 19 %', 540, 312, { size: 104, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_u, { amp: .12, freq: 3, decay: 5 }), max: 960 });
    const u = (T * .3) % 1; avion(c, -150 + 1380 * u, 480 - 50 * Math.sin(u * 3.1), .95, -.08 + .05 * Math.sin(T * 2), 23000);
    pack(c, 290, 740 + 7 * Math.sin(T * 2.4), 1.5, 1 + settle(T, t_9, { amp: .1, freq: 4, decay: 5 }), 23010, 'EE. UU.');
    const p = pr(T, t_9 - .2, .5, easeIO); tag(c, p > 0 ? 'CON IVA' : 'TU COMPRA', 765, 640, { size: 42, bg: C.goldL, sc: 1 }); pill(c, peso(lerp(100000, 119000, p)), 765, 765, { size: 92, f: 'ui', col: p > 0 ? PK : MT, sc: 1 + settle(T, t_c, { amp: .14, freq: 4, decay: 5 }) + settle(T, t_9, { amp: .22, freq: 4, decay: 5 }) }); burst(c, 765, 765, T, t_9 + .1, { R: 480, col: RED2 }); if (T > t_9) stamp(c, '+$19.000', 765, 920, T, t_9 + .2, { size: 68, col: RED2, rot: -.05 });
    person(c, 540, 1430, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_9 ? 1 : -1, mouth: T > t_9 ? 'o' : 'smile', armL: T > t_9 ? [2.7, .5 + .2 * Math.sin(T * 9)] : [2.3, .3 + .2 * Math.sin(T * 6)], armR: T > t_9 ? [2.7, .5 + .2 * Math.cos(T * 9)] : undefined, sweat: T > t_9 ? T : 0 });
    src(c, 'Ejemplo · compras de hasta US$200 · Ley 2646 de 2026', 1475);
  }); }

// 2 · Lo cuentan a medias
if (has('mito')) { const s = 'mito', t0 = sec(s).t0, t_m = As(s, 'a medias'), t_c = As(s, 'China'), t_y = As(s, 'ya debía'), t_u = As(s, 'Estados Unidos'), t_d = As(s, 'doscientos dólares'), t_n = As(s, 'no lo pagaban'), t_9 = As(s, 'diecinueve');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .05, 22, 'stamp'); hit(t_c + .05, 16, 'whoosh'); hit(t_y + .1, 22, 'stamp'); hit(t_u + .05, 20, 'whoosh'); hit(t_d + .1, 14, 'ping'); hit(t_n + .1, 18, 'stamp'); hit(t_9 + .1, 30, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_m, 1.0], [t_m + .3, 1.06], [t_c, 1.0], [t_y + .3, 1.05], [t_u, 1.0], [t_u + .3, 1.05], [t_n, 1.0], [t_9, 1.0], [t_9 + .3, 1.08]], shake(T, t_m) + shake(T, t_9));
    const nu = T > t_u - .2; tx(c, nu ? 'LO NUEVO: EE. UU.' : 'LO CUENTAN A MEDIAS', 540, 205, { size: nu ? 98 : 88, col: nu ? RED2 : C.ink, sh: C.goldL, sc: nu ? pb(T, t_u - .2) : pb(T, t0 - .4) * (1 + settle(T, t_m, { amp: .1, freq: 4, decay: 5 })), max: 960 });
    tag(c, 'PEDIDOS DE HASTA US$200', 540, 312, { size: 40, bg: C.goldL, sc: pb(T, t0 - .2) * (1 + settle(T, t_d, { amp: .2, freq: 4, decay: 5 })) });
    [['CHINA', 285, C.lav, t_c], ['EE. UU.', 795, C.goldL, t_u]].forEach(([l, x, col, t], i) => { const k = pb(T, t0 - .3 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })) * (1 + .025 * Math.sin(T * 2 + i)); c.save(); c.translate(x, 680); c.scale(k, k); box(c, -222, -290, 444, 580, '#FFFFFF', 23100 + i * 4); box(c, -222, -290, 444, 96, col, 23101 + i * 4); tx(c, l, 0, -239, { size: 62, f: 'ui' }); pack(c, 0, -75 + 6 * Math.sin(T * 2.5 + i), .92, 1, 23110 + i * 5); tx(c, 'ANTES', -105, 80, { size: 36, f: 'ui', col: '#6E6C66' }); tx(c, 'AHORA', 105, 80, { size: 36, f: 'ui', col: '#6E6C66' });
      const A = i ? ['0 %', GRN, t_n] : ['19 %', RED2, t_y], B = i ? ['19 %', RED2, t_9 - .1] : ['19 %', RED2, t_y]; [[A, -105], [B, 105]].forEach(([q, xx]) => { const on = T > q[2]; tx(c, on ? q[0] : '?', xx, 170, { size: 82, f: 'ui', col: on ? q[1] : C.goldD, sc: on ? pb(T, q[2]) : 1 + .05 * Math.sin(T * 5) }); }); c.restore(); });
    burst(c, 900, 850, T, t_9 + .05, { R: 420, col: RED2 }); if (T > t_y) pill(c, 'YA DEBÍA PAGAR', 285, 1022, { size: 44, f: 'ui', col: C.lav, sc: pb(T, t_y) }); if (T > t_9 - .1) pill(c, 'ESTO ES LO NUEVO', 795, 1022, { size: 42, f: 'ui', col: PK, sc: pb(T, t_9 - .1) });
    person(c, 540, 1440, .8, { seed: 22, shirt: C.navy2, ...idle(T), look: nu ? 1 : T > t_c ? -1 : 0, mouth: T > t_9 ? 'o' : T > t_m ? 'flat' : 'smile', armL: T > t_c && !nu ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armR: nu ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Desde el 1 de enero de 2027 · Ley 2646, art. 166 · Estatuto Tributario, art. 428', 1490);
  }); }

// 3 · La fecha
if (has('fecha')) { const s = 'fecha', t0 = sec(s).t0, t_n = As(s, 'no cuenta'), t_e = As(s, 'el paquete'), t_p = As(s, 'Pediste'), t_l = As(s, 'llega en'), t_t = As(s, 'Te puede');
  hit(t0 + .05, 14, 'whoosh'); hit(t_n + .2, 22, 'stamp'); hit(t_e + .1, 22, 'stamp'); hit(t_p + .05, 14, 'whoosh'); hit(t_l + .1, 18, 'ping'); hit(t_t + .1, 30, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_n, 1.0], [t_n + .4, 1.05], [t_e, 1.0], [t_e + .3, 1.05], [t_p, 1.0], [t_t, 1.0], [t_t + .3, 1.08]], shake(T, t_t));
    tx(c, T > t_t - .1 ? 'TE PUEDE TOCAR' : 'LA TRAMPA: LA FECHA', 540, 205, { size: T > t_t - .1 ? 106 : 88, col: T > t_t - .1 ? RED2 : C.ink, sh: C.goldL, sc: T > t_t - .1 ? pb(T, t_t - .1) : pb(T, t0 - .4), max: 960 });
    cal(c, 275, 560, 1.28, 'DIC', '26', 23200, pb(T, t0 - .3) * (1 + settle(T, t_n, { amp: .1, freq: 4, decay: 5 })), C.navy2); cal(c, 805, 560, 1.28, 'ENE', '5', 23210, pb(T, t0 - .2) * (1 + settle(T, t_e, { amp: .12, freq: 4, decay: 5 })));
    tag(c, 'COMPRASTE', 275, 352, { size: 40, bg: C.lav, sc: pb(T, t0 - .2) }); tag(c, 'ENTRÓ AL PAÍS', 805, 352, { size: 40, bg: C.goldL, sc: pb(T, t0 - .1) });
    equis(c, 275, 600, 95, pb(T, t_n + .15), 23220); visto(c, 930, 705, 54, pb(T, t_e + .05), 23230);
    box(c, 90, 905, 900, 26, C.navy, 23240); const u = T > t_p ? pr(T, t_p, Math.max(.6, t_l - t_p + .3), easeIO) : .5 - .5 * Math.cos(L * 1.3); pack(c, lerp(230, 850, u), 842, .6, pb(T, t0 - .2), 23245); 
    pill(c, T > t_t - .1 ? 'PAGAS EL IVA NUEVO' : T > t_e ? 'CUENTA CUANDO ENTRA' : '¿QUÉ DÍA CUENTA?', 540, 1020, { size: 60, f: 'ui', col: T > t_t - .1 ? PK : C.gold, sc: T > t_t - .1 ? pb(T, t_t - .1) : T > t_e ? pb(T, t_e) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 1000, T, t_t + .05, { R: 540, col: RED2 });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_l ? 1 : T > t_e ? 1 : -1, mouth: T > t_t ? 'o' : 'flat', brow: T > t_t ? 1 : 0, sweat: T > t_t ? T : 0, armL: T > t_t ? [2.7, .5 + .2 * Math.sin(T * 9)] : [1.9, 1.7], armR: T > t_e ? [2.3, .3 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'Ejemplo de fechas · cuenta la importación, no la compra', 1490);
  }); }

// 4 · Quién cobra
if (has('quien')) { const s = 'quien', t0 = sec(s).t0, t_a = As(s, 'Por ahora'), t_b = As(s, 'antes de'), t_m = As(s, 'Más adelante'), t_s = As(s, 'te lo sumará');
  hit(t0 + .05, 14, 'whoosh'); hit(t_a + .05, 18, 'whoosh'); hit(t_b + .1, 24, 'stamp'); hit(t_m + .05, 18, 'whoosh'); hit(t_s + .1, 26, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_a, 1.0], [t_b, 1.0], [t_b + .3, 1.06], [t_m, 1.0], [t_s, 1.0], [t_s + .3, 1.08]], shake(T, t_b) + shake(T, t_s));
    const m = T > t_m - .1; tx(c, '¿QUIÉN TE LO COBRA?', 540, 205, { size: 90, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 }); pill(c, m ? 'MÁS ADELANTE: LA PLATAFORMA' : 'POR AHORA: AL ENTRAR AL PAÍS', 540, 325, { size: 48, f: 'ui', col: m ? C.lav : C.gold, sc: m ? pb(T, t_m - .1) : pb(T, t0 - .2) * (1 + settle(T, t_a, { amp: .12, freq: 4, decay: 5 })) });
    if (!m) { const k = pb(T, t0 - .3); c.save(); c.translate(540, 0); c.scale(k, 1); c.translate(-540, 0); box(c, 60, 870, 960, 60, '#8E8C85', 23300); for (let i = 0; i < 8; i++) { const x = 70 + ((i * 125 + T * 120) % 1000); if (x < 990) disc(c, x, 900, 15, '#DAD7CE', 4); } box(c, 470, 440, 60, 430, C.navy2, 23305); box(c, 330, 420, 340, 92, C.navy, 23306); INKC = C.ink; tx(c, 'ENTRADA', 500, 467, { size: 54, f: 'ui', col: C.gold, sh: null }); c.restore();
      const op = pr(T, t_b + 1.0, .4); c.save(); c.translate(530, 700); c.rotate(-1.2 * op); box(c, 0, -17, 360, 34, RED2, 23310); for (let i = 0; i < 3; i++) box(c, 50 + i * 110, -17, 50, 34, '#FFFFFF', 23311 + i); c.restore();
      const px = T < t_b + 1.0 ? lerp(40, 300, pr(T, t0 - .2, 1.6)) + 5 * Math.sin(T * 9) : lerp(300, 880, pr(T, t_b + 1.1, .7, easeIO)); pack(c, px, 785, .8, 1, 23320, 'IVA'); if (T > t_b) stamp(c, 'PRIMERO PAGAS', 785, 590, T, t_b, { size: 54, col: RED2, rot: -.05 }); pill(c, 'SIN PAGO NO HAY ENTREGA', 540, 1015, { size: 54, f: 'ui', col: PK, sc: pb(T, t_a) * (1 + settle(T, t_b, { amp: .12, freq: 4, decay: 5 })) }); }
    else { phone(c, 320, 700 + 5 * Math.sin(T * 2), 1.18, pb(T, t_m - .1), 23330, cc => { tx(cc, 'TU COMPRA', 0, -140, { size: 32, f: 'ui' }); tx(cc, '$100.000', 0, -78, { size: 42, f: 'ui', max: 180 }); tx(cc, 'IVA 19 %', 0, -12, { size: 32, f: 'ui' }); if (T > t_s - .2) tx(cc, '+$19.000', 0, 42, { size: 42, f: 'ui', max: 180, col: RED2, sc: pb(T, t_s - .2) }); box(cc, -85, 88, 170, 62, MT, 23335); tx(cc, 'PAGAR', 0, 121, { size: 38, f: 'ui' }); }, .03 * Math.sin(T * 2)); pack(c, 770, 700 + 7 * Math.sin(T * 2.4), 1.3, pb(T, t_m), 23340, 'IVA ✓'); burst(c, 320, 740, T, t_s + .05, { R: 440, col: RED2 }); pill(c, 'TE LO SUMAN AL PAGAR', 540, 1030, { size: 56, f: 'ui', col: MT, sc: pb(T, t_m + .1) * (1 + settle(T, t_s, { amp: .14, freq: 4, decay: 5 })) }); }
    person(c, 540, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T), look: m ? -1 : 0, mouth: T > t_b && !m ? 'o' : 'smile', armL: m ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armR: T > t_b && !m ? [1.9, 1.7] : undefined });
    src(c, 'Ley 2646, art. 122 · DIAN, Comunicado 157 del 31 dic 2026', 1490);
  }); }

// 5 · La cuenta
if (has('cuenta')) { const s = 'cuenta', t0 = sec(s).t0, t_c = As(s, 'cien mil pesos'), t_9 = As(s, 'diecinueve mil'), t_a = As(s, 'Al año'), t_2 = As(s, 'doscientos veintiocho');
  hit(t0 + .05, 14, 'whoosh'); hit(t_c + .1, 14, 'ping'); hit(t_9 + .1, 24, 'stamp'); hit(t_a + .05, 16, 'whoosh'); hit(t_2 + .15, 32, 'impact');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.05], [t_9, 1.0], [t_9 + .3, 1.06], [t_a, 1.0], [t_2, 1.0], [t_2 + .4, 1.08]], shake(T, t_2 + .1));
    tx(c, 'HAZ LA CUENTA', 540, 205, { size: 108, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4), max: 960 }); INKC = C.ink; pill(c, 'PIDES $100.000 AL MES', 540, 330, { size: 54, f: 'ui', col: C.gold, sc: pb(T, t0 - .2) * (1 + settle(T, t_c, { amp: .12, freq: 4, decay: 5 })) });
    for (let i = 0; i < 12; i++) { const x = 195 + (i % 4) * 230, y = 485 + Math.floor(i / 4) * 165, t = i ? t_a - .1 + i * .06 : t_9, on = T > t; pack(c, x, y + 4 * Math.sin(T * 2 + i), .62, pb(T, t0 - .3 + i * .04) * (1 + settle(T, t, { amp: .18, freq: 4, decay: 5 })), 23400 + i * 4); if (on) tag(c, '+$19.000', x, y + 8, { size: 34, bg: PK, sc: pb(T, t) }); }
    INKC = C.chalk; const p = pr(T, t_2 - .25, .5, easeIO); pill(c, p > 0 ? peso(lerp(19000, 228000, p)) + ' AL AÑO' : T > t_9 ? '$19.000 CADA MES' : '¿CUÁNTO ES DE IVA?', 540, 1000, { size: p > 0 ? 88 : 64, f: 'ui', col: p > 0 ? PK : C.gold, sc: p > 0 ? pb(T, t_2 - .25) : T > t_9 ? pb(T, t_9) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 1000, T, t_2 + .1, { R: 580, col: RED2 });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_2 ? 'o' : 'flat', sweat: T > t_2 ? T : 0, armL: T > t_2 ? [2.7, .5 + .2 * Math.sin(T * 9)] : [1.9, 1.7], armR: T > t_2 ? [2.7, .5 + .2 * Math.cos(T * 9)] : undefined });
    src(c, 'Ejemplo: $19.000 × 12. El envío también puede sumar a la base', 1490);
  }, true); }

// 6 · La jugada
if (has('jugada')) { const s = 'jugada', t0 = sec(s).t0, t_e = As(s, 'espera un'), t_n = As(s, 'Si ya no'), t_c = As(s, 'a tu colchón'), t_i = As(s, 'a invertir');
  hit(t0 + .05, 14, 'whoosh'); hit(t_e + .1, 28, 'impact'); hit(t_n + .2, 16, 'whoosh'); hit(t_c + .1, 20, 'stamp'); hit(t_i + .05, 24, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_e, 1.0], [t_e + .3, 1.07], [t_n, 1.0], [t_i + .3, 1.06]], shake(T, t_e));
    tx(c, T > t_e - .1 ? 'ESPERA 1 DÍA' : 'ANTES DE COMPRAR', 540, 205, { size: T > t_e - .1 ? 120 : 98, col: T > t_e - .1 ? GRN : C.ink, sh: C.goldL, sc: T > t_e - .1 ? pb(T, t_e - .1) : pb(T, t0 - .4), max: 960 });
    phone(c, 245, 640 + 5 * Math.sin(T * 2), 1.15, pb(T, t0 - .3), 23500, cc => { pack(cc, 0, -75, .55, 1, 23505); box(cc, -88, 50, 176, 76, T > t_e ? '#DAD7CE' : MT, 23510); tx(cc, T > t_e ? 'MAÑANA' : 'COMPRAR', 0, 90, { size: 36, f: 'ui' }); }, .03 * Math.sin(T * 2)); if (T > t_n) equis(c, 245, 560, 85, pb(T, t_n + .15), 23515);
    const q = pb(T, t0 - .2) * (1 + settle(T, t_e, { amp: .14, freq: 4, decay: 5 })); if (T < t_n) { c.save(); c.translate(720, 620); c.scale(q, q); disc(c, 0, 0, 190, '#FFFFFF', 9); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; disc(c, 155 * Math.cos(a), 155 * Math.sin(a), i % 3 ? 7 : 12, C.navy, 2); } const a = T * (T > t_e ? 5 : 1.6); ln(c, [[0, 0], [125 * Math.sin(a), -125 * Math.cos(a)]], { w: 12, straight: true, seed: 23520 }); ln(c, [[0, 0], [80 * Math.sin(a / 12), -80 * Math.cos(a / 12)]], { w: 17, col: RED2, straight: true, seed: 23521 }); disc(c, 0, 0, 15, C.gold); c.restore(); }
    else { [['COLCHÓN', C.gold, t_c], ['INVERTIR', '#5FBF82', t_i]].forEach(([l, col, t], i) => { const x = 570 + i * 300; frasco(c, x, 640, .95, pb(T, t_n + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })), 23530 + i * 4, l, clp((T - t) / .8), col); for (let j = 0; j < 4; j++) { const u = (T - t + .25 - j * .18) / .5; if (u > 0 && u < 1) coin(c, lerp(245, x, u), 560 - 230 * Math.sin(u * 2.6) + 20 * u, 26, 1); } }); }
    pill(c, T > t_n ? 'ESA PLATA TIENE OTRO PUESTO' : '¿DE VERDAD LO QUIERES?', 540, 985, { size: 52, f: 'ui', col: T > t_n ? MT : C.gold, sc: T > t_n ? pb(T, t_n) * (1 + settle(T, t_i, { amp: .1, freq: 4, decay: 5 })) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 870, 640, T, t_i + .1, { R: 420, col: GRN });
    person(c, 540, 1440, .82, { seed: 5, shirt: YOU, ...idle(T), look: T > t_n ? 1 : -1, mouth: T > t_c ? 'grin' : 'flat', armR: T > t_c ? [2.6, .4 + .2 * Math.cos(T * 6)] : undefined, armL: T > t_e && T < t_n ? [1.9, 1.7] : T > t_i ? [2.6, .4 + .2 * Math.sin(T * 6)] : undefined, jump: T > t_i ? 16 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Primero un colchón para imprevistos; después, invertir', 1490);
  }); }

// 7 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_d = As(s, 'pediste por'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_d + .05, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿QUÉ FUE LO ÚLTIMO', 540, 220, { size: 92, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 }); tx(c, 'QUE PEDISTE?', 540, 330, { size: 104, col: C.chalk, sh: null, sc: pb(T, t0 - .15) * (1 + settle(T, t_d, { amp: .1, freq: 4, decay: 5 })), max: 960 });
    INKC = C.ink; ['ROPA', 'TECNOLOGÍA', 'COSAS DE CASA'].forEach((l, i) => { const x = 210 + i * 330, y = 590 + 9 * Math.sin(T * 2.2 + i); pack(c, x, y, .95, pb(T, t0 - .2 + i * .1) * (1 + .05 * (Math.floor((T - t0) * 2) % 3 === i ? 1 : 0)), 23600 + i * 4, '?'); tag(c, l, x, 745, { size: 34, bg: C.goldL, sc: pb(T, t0 + i * .1) }); }); INKC = C.chalk;
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('iva_pedidos_2027', cover);
