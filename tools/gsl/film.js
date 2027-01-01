// TITÁN · «La gasolina subió $1.770. ¿Cuánto te cuesta al año?» (viernes 1 ene 2027) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/gasolina_enero_2027/guiones.py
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
const rueda = (c, x, y, r, a) => { disc(c, x, y, r, C.navy); disc(c, x, y, r * .55, '#DAD7CE', 4); c.save(); c.translate(x, y); c.rotate(a); c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(-r * .5, 0); c.lineTo(r * .5, 0); c.moveTo(0, -r * .5); c.lineTo(0, r * .5); c.stroke(); c.restore(); };
// surtidor con pantalla
function surtidor(c, x, y, s, k, sd, l1, l2, col, T) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); const w = 6 * Math.sin(T * 3); c.strokeStyle = C.ink; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(150, -60); c.bezierCurveTo(245 + w, -40, 235 - w, 150, 190, 120); c.bezierCurveTo(165, 95, 190, 0, 178, -130); c.stroke(); shp(c, [[162, -190], [205, -190], [205, -125], [162, -125]], RED2, { sharp: true, w: 4, lc: C.ink, seed: sd + 5 }); box(c, -150, -230, 300, 460, RED2, sd); box(c, -122, -200, 244, 170, '#FFFFFF', sd + 1); tx(c, l1, 0, -158, { size: 32, f: 'ui' }); tx(c, l2, 0, -92, { size: 62, f: 'ui', col, max: 225 }); box(c, -90, 10, 180, 120, C.goldL, sd + 2); tx(c, 'GALÓN', 0, 72, { size: 42, f: 'ui' }); box(c, -180, 228, 360, 34, C.navy, sd + 3); c.restore(); }
function moto(c, x, y, s, k, sd, T) { if (k <= 0) return; c.save(); c.translate(x, y + 3 * Math.sin(T * 22)); c.scale(s * k, s * k); rueda(c, -140, 70, 66, T * 7); rueda(c, 140, 70, 66, T * 7); shp(c, [[-140, 62], [-70, -10], [40, -10], [70, 50], [10, 85], [-60, 85]], C.navy2, { sharp: true, w: 5, lc: C.ink, seed: sd }); shp(c, [[-20, -70], [70, -78], [88, -20], [-10, -8]], RED2, { sharp: true, w: 5, lc: C.ink, seed: sd + 1 }); shp(c, [[-165, -48], [-20, -52], [-14, -18], [-140, -14]], C.ink, { sharp: true, w: 4, lc: C.ink, seed: sd + 2 }); ln(c, [[140, 70], [88, -96], [50, -112]], { w: 13, straight: true, seed: sd + 3 }); disc(c, 108, -62, 21, C.goldL, 4); c.restore(); }
function carro(c, x, y, s, k, sd, T) { if (k <= 0) return; c.save(); c.translate(x, y + 2 * Math.sin(T * 22)); c.scale(s * k, s * k); shp(c, [[-120, -60], [-75, -135], [70, -135], [125, -60]], C.lav, { sharp: true, w: 6, lc: C.ink, seed: sd }); shp(c, [[-92, -62], [-62, -116], [-8, -116], [-8, -62]], '#FFFFFF', { sharp: true, w: 4, lc: C.ink, seed: sd + 1 }); shp(c, [[10, -62], [10, -116], [60, -116], [96, -62]], '#FFFFFF', { sharp: true, w: 4, lc: C.ink, seed: sd + 2 }); shp(c, [[-215, -58], [190, -58], [222, -20], [222, 55], [-215, 55]], C.lav, { sharp: true, w: 6, lc: C.ink, seed: sd + 3 }); disc(c, 205, -8, 15, C.goldL, 4); rueda(c, -125, 58, 52, T * 7); rueda(c, 130, 58, 52, T * 7); c.restore(); }
// vía con rayas que corren
function via(c, y, T, v = 500) { box(c, 60, y, 960, 56, '#8E8C85', 22900); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 7; i++) { const x = 60 + (((i * 150 - T * v) % 1050) + 1050) % 1050; if (x > 75 && x < 935) c.fillRect(x, y + 24, 70, 9); } }
function gota(c, x, y, r) { c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y - r * 1.5); c.bezierCurveTo(x + r * 1.3, y, x + r, y + r, x, y + r); c.bezierCurveTo(x - r, y + r, x - r * 1.3, y, x, y - r * 1.5); c.fill(); c.stroke(); }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_7 = As(s, 'mil setecientos'), t_b = As(s, 'en Bogotá.'), t_a = As(s, 'al año?');
  hit(.05, 22, 'impact'); hit(t_7 + .1, 28, 'impact'); hit(t_b + .1, 14, 'stamp'); hit(t_a + .05, 26, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [.6, 1.0], [t_7, 1.0], [t_7 + .3, 1.08], [t_b, 1.0], [t_a, 1.0], [t_a + .3, 1.07]], shake(T, .05) + shake(T, t_7) + shake(T, t_a));
    tx(c, 'LA GASOLINA SUBIÓ', 540, 200, { size: 92, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, '$1.770 POR GALÓN', 540, 312, { size: 104, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_7, { amp: .12, freq: 3, decay: 5 }), max: 960 });
    surtidor(c, 300, 680, 1.12, 1 + settle(T, t_7, { amp: .08, freq: 4, decay: 5 }), 22000, T < .7 ? 'AYER' : 'DESDE HOY', T < .7 ? '$16.331' : peso(lerp(16331, 18101, pr(T, .7, .5, easeIO))), RED2, T);
    for (let i = 0; i < 4; i++) { const u = (T * .7 + i / 4) % 1; gota(c, 680 + i * 90, 440 + 130 * u, 20 * (1 - .4 * u)); }
    pill(c, T > t_a ? '¿AL AÑO?' : '+$1.770', 780, 660, { size: 84, f: 'ui', col: T > t_a ? C.gold : PK, sc: T > t_a ? pb(T, t_a) : 1 + settle(T, t_7, { amp: .2, freq: 4, decay: 5 }) + .02 * Math.sin(T * 6) }); burst(c, 780, 660, T, t_a + .05, { R: 420, col: RED2 });
    tag(c, 'BOGOTÁ · CORRIENTE', 805, 815, { size: 36, bg: C.goldL, sc: 1 + settle(T, t_b, { amp: .16, freq: 4, decay: 5 }) });
    person(c, 540, 1430, .8, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'o', armL: T > t_7 ? [2.7, .5 + .2 * Math.sin(T * 9)] : [1.9, 1.7], armR: T > t_7 ? [2.7, .5 + .2 * Math.cos(T * 9)] : undefined, sweat: T > t_7 ? T : 0 }); person(c, 850, 1430, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_a ? 'o' : 'flat' });
    src(c, 'Precio de referencia desde el 1 de enero de 2027 · CREG, Circular 393 de 2026', 1475);
  }); }

// 2 · Precio
if (has('precio')) { const s = 'precio', t0 = sec(s).t0, t_1 = As(s, 'dieciséis mil'), t_2 = As(s, 'dieciocho mil'), t_i = As(s, 'mil seiscientos'), t_x = As(s, 'mil seiscientos') + .9;
  hit(t0 + .05, 14, 'whoosh'); hit(t_1 + .1, 14, 'ping'); hit(t_2 + .1, 24, 'impact'); hit(t_i + .1, 20, 'whoosh'); hit(t_x + .05, 28, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_1, 1.0], [t_2, 1.0], [t_2 + .3, 1.07], [t_i, 1.0], [t_x + .3, 1.08]], shake(T, t_2) + shake(T, t_x));
    tx(c, 'EL GALÓN PASÓ', 540, 205, { size: 112, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['DICIEMBRE', '$16.331', MT, t_1], ['DESDE HOY', '$18.101', PK, t_2]].forEach(([a, v, col, t], i) => { const x = 290 + i * 500, k = pb(T, t0 - .3 + i * .1) * (1 + settle(T, t, { amp: .12, freq: 4, decay: 5 })); c.save(); c.translate(x, 420); c.scale(k, k); box(c, -215, -115, 430, 230, '#FFFFFF', 22100 + i * 3); box(c, -215, -115, 430, 72, col, 22101 + i * 3); tx(c, a, 0, -76, { size: 44, f: 'ui' }); tx(c, v, 0, 38, { size: 88, f: 'ui', col: i ? RED2 : C.ink, max: 400 }); c.restore(); });
    const k3 = pb(T, t0 - .1); c.save(); c.translate(540, 720); c.scale(k3, k3); box(c, -440, -65, 880, 130, '#FFFFFF', 22110); const p = pr(T, t_i - .1, .6, easeIO); if (p > .02) box(c, -440, -65, 880 * .926 * p, 130, '#E8897F', 22111); tx(c, p > .5 ? 'IMPUESTOS: $1.639' : '¿POR QUÉ $1.770 MÁS?', p > .5 ? -32 : 0, 3, { size: 64, f: 'ui' }); c.restore(); tx(c, T > t_i ? 'Los otros $131: transporte, marcación y sobretasa' : 'Por galón, en Bogotá', 540, 825, { size: 34, f: 'ui' });
    if (T > t_x - .1) stamp(c, '93 % DE LA SUBIDA', 540, 965, T, t_x - .1, { size: 78, col: RED2, rot: -.03 }); else pill(c, '+$1.770', 540, 965, { size: 92, f: 'ui', col: PK, sc: pb(T, t0) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_2 ? 1 : -1, mouth: T > t_2 ? 'o' : 'flat', armR: T > t_2 ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined, armL: T > t_i ? [1.9, 1.7] : undefined });
    src(c, 'El Colombiano, 31 de diciembre de 2026 · Semana, 1 de enero de 2027', 1490);
  }); }

// 3 · Moto
if (has('moto')) { const s = 'moto', t0 = sec(s).t0, t_m = As(s, 'tu moto'), t_6 = As(s, 'seis galones'), t_1 = As(s, 'diez mil') - .25;
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .1, 18, 'whoosh'); [0, 1, 2, 3, 4, 5].forEach(i => hit(t_6 + i * .1, 10, 'ping')); hit(t_1 + .2, 28, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_6, 1.0], [t_1, 1.0], [t_1 + .4, 1.08]], shake(T, t_1 + .1));
    tx(c, 'SI TIENES MOTO', 540, 205, { size: 112, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    via(c, 640, T); moto(c, 540 + 14 * Math.sin(T * 1.8), 520, 1.3, pb(T, t0 - .35) * (1 + settle(T, t_m, { amp: .08, freq: 4, decay: 5 })), 22200, T);
    for (let i = 0; i < 6; i++) { const k = pb(T, t0 - .2 + i * .04) * (1 + settle(T, t_6 + i * .1, { amp: .3, freq: 4, decay: 5 })); c.save(); c.translate(215 + i * 130, 785); c.scale(k, k); c.globalAlpha = T > t_6 + i * .1 ? 1 : .3; gota(c, 0, 0, 30); c.restore(); } tag(c, '6 GALONES AL MES', 540, 870, { size: 42, bg: C.goldL, sc: pb(T, t0 - .1) });
    const p = pr(T, t_1 - .1, .4, easeIO); pill(c, p > 0 ? '+' + peso(10620 * p) + ' AL MES' : '6 × $1.770', 540, 990, { size: p > 0 ? 88 : 76, f: 'ui', col: p > 0 ? PK : C.gold, sc: p > 0 ? pb(T, t_1 - .1) : pb(T, t0) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 990, T, t_1 + .2, { R: 540, col: RED2 });
    person(c, 540, 1445, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_1 ? 'o' : 'smile', armL: T > t_1 ? [1.9, 1.7] : [2.4, .3 + .2 * Math.sin(T * 5)] });
    src(c, 'Ejemplo con el alza de Bogotá; tu consumo puede ser distinto', 1490);
  }); }

// 4 · Carro
if (has('carro')) { const s = 'carro', t0 = sec(s).t0, t_2 = As(s, 'veinte,'), t_3 = As(s, 'treinta y cinco'), t_a = As(s, 'En un año'), t_4 = As(s, 'cuatrocientos veinticinco') - .3;
  hit(t0 + .05, 14, 'whoosh'); hit(t_2 + .1, 16, 'ping'); hit(t_3 + .1, 22, 'impact'); hit(t_a + .1, 14, 'whoosh'); hit(t_4 + .1, 32, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.05], [t_3, 1.0], [t_3 + .3, 1.06], [t_a, 1.0], [t_4, 1.0], [t_4 + .4, 1.09]], shake(T, t_3) + shake(T, t_4));
    tx(c, 'SI TIENES CARRO', 540, 205, { size: 106, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4), max: 960 }); INKC = C.ink;
    via(c, 540, T, 600); carro(c, 540 + 16 * Math.sin(T * 1.6), 465, 1.2, pb(T, t0 - .35), 22300, T); 
    const k = pb(T, t0 - .2); c.save(); c.translate(540, 735); c.scale(k, k); box(c, -440, -75, 880, 150, '#FFFFFF', 22310); tx(c, T > t_3 ? '20 × $1.770 =' : '20 GALONES AL MES', T > t_3 ? -215 : 0, 3, { size: T > t_3 ? 58 : 66, f: 'ui', sc: 1 + settle(T, t_2, { amp: .1, freq: 4, decay: 5 }) }); if (T > t_3) tx(c, '$35.400', 205, 3, { size: 92, f: 'ui', col: RED2, sc: pb(T, t_3) }); c.restore(); INKC = C.chalk;
    const p = pr(T, t_4 - .1, .45, easeIO); pill(c, p > 0 ? '≈ ' + peso(425000 * p) : T > t_a ? 'EN UN AÑO…' : 'CADA MES', 540, 945, { size: p > 0 ? 122 : 74, f: 'ui', col: p > 0 ? PK : C.gold, sc: p > 0 ? pb(T, t_4 - .1) : T > t_a ? pb(T, t_a) : pb(T, t0 - .05) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 540, 945, T, t_4 + .15, { R: 600, col: RED2 });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_3 ? 'o' : 'smile', brow: T > t_4 ? 1 : 0, sweat: T > t_4 ? T : 0, armL: T > t_4 ? [2.7, .5 + .2 * Math.sin(T * 9)] : undefined, armR: T > t_4 ? [2.7, .5 + .2 * Math.cos(T * 9)] : [1.9, 1.7] });
    src(c, 'Ejemplo: $35.400 × 12 = $424.800, si el precio no vuelve a cambiar', 1490);
  }, true); }

// 5 · Ciudades
if (has('ciudad')) { const s = 'ciudad', t0 = sec(s).t0, t_m = As(s, 'en Medellín'), t_c = As(s, 'y en Cúcuta,');
  hit(t0 + .05, 14, 'whoosh'); hit(t_m + .2, 22, 'stamp'); hit(t_c + .2, 24, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_m, 1.0], [t_m + .3, 1.05], [t_c, 1.0], [t_c + .3, 1.07]]);
    tx(c, '¿Y EN TU CIUDAD?', 540, 205, { size: 104, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['BOGOTÁ', 18101, PK, t0 - .3], ['MEDELLÍN', 18019, C.lav, t_m], ['CÚCUTA', 14570, MT, t_c]].forEach(([n, v, col, t], i) => { const y = 400 + i * 190, on = T > t, k = pb(T, t0 - .35 + i * .1) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })), w = 880 * v / 18101 * pr(T, t, .5, easeIO); c.save(); c.translate(540, y); c.scale(k, k); box(c, -440, -80, 880, 160, '#FFFFFF', 22400 + i * 4); if (w > 12) box(c, -440, -80, w, 160, col, 22401 + i * 4); tx(c, n, -215, 3, { size: 64, f: 'ui' }); tx(c, on ? peso(v) : '¿?', 190, 3, { size: 84, f: 'ui', col: on ? C.ink : C.goldD }); c.restore(); });
    pill(c, 'POR GALÓN, DESDE HOY', 540, 960, { size: 60, f: 'ui', col: C.gold, sc: pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 730, 780, T, t_c + .25, { R: 480, col: GRN });
    person(c, 280, 1440, .8, { seed: 22, shirt: C.navy2, ...idle(T), look: 1, mouth: T > t_m ? 'o' : 'smile', armR: T > t_m ? [2.4, .3 + .2 * Math.sin(T * 5)] : undefined }); person(c, 800, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_c ? 'grin' : 'smile', armL: T > t_c ? [2.7, .4 + .2 * Math.sin(T * 7)] : undefined });
    src(c, 'Gasolina corriente, precio de referencia de la CREG · Semana, 1 ene 2027', 1490);
  }); }

// 6 · Comida
if (has('comida')) { const s = 'comida', t0 = sec(s).t0, t_t = As(s, 'te puede tocar,'), t_f = As(s, 'transportar la comida.');
  hit(t0 + .05, 14, 'whoosh'); hit(t_t + .1, 22, 'stamp'); hit(t_f + .1, 20, 'impact');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_t, 1.0], [t_t + .3, 1.07], [t_f, 1.0], [t_f + .4, 1.07]]);
    tx(c, '¿NI CARRO NI MOTO?', 540, 205, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    via(c, 725, T, 450); const k = pb(T, t0 - .35), x = 520 + 18 * Math.sin(T * 1.7); c.save(); c.translate(x, 560 + 3 * Math.sin(T * 20)); c.scale(k, k); box(c, -330, -190, 450, 290, '#FFFFFF', 22500); shp(c, [[130, -110], [255, -110], [320, -10], [320, 100], [130, 100]], C.gold, { sharp: true, w: 6, lc: C.ink, seed: 22501 }); shp(c, [[160, -80], [240, -80], [280, -10], [160, -10]], '#FFFFFF', { sharp: true, w: 4, lc: C.ink, seed: 22502 }); tx(c, 'COMIDA', -105, -45, { size: 84, f: 'ui', col: T > t_f ? RED2 : C.ink, sc: 1 + settle(T, t_f, { amp: .14, freq: 4, decay: 5 }) }); [[-250, 45, RED2], [-195, 50, '#5FBF82'], [-140, 45, C.gold], [-85, 50, RED2], [-30, 45, '#5FBF82'], [25, 50, C.gold]].forEach(([a, b, col], i) => disc(c, a, b + (T > t0 ? 5 * Math.sin(T * 6 + i) : 0), 27, col, 4)); rueda(c, -220, 115, 56, T * 7); rueda(c, 215, 115, 56, T * 7); c.restore(); burst(c, 420, 520, T, t_f + .1, { R: 480, col: RED2 });
    pill(c, T > t_t ? 'TAMBIÉN TE PUEDE TOCAR' : '¿TE SALVASTE?', 540, 930, { size: 62, f: 'ui', col: T > t_t ? PK : MT, sc: T > t_t ? pb(T, t_t) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) });
    person(c, 540, 1440, .8, { seed: 23, shirt: C.lav, ...idle(T), look: 0, mouth: T > t_t ? 'o' : 'grin', armR: T > t_t ? [1.9, 1.7] : [2.7, .4 + .2 * Math.sin(T * 7)] });
    src(c, 'Posible efecto: depende de cuánto pase cada transportador y comercio al precio', 1490);
  }); }

// 7 · Hazlo al revés
if (has('decide')) { const s = 'decide', t0 = sec(s).t0, t_r = As(s, 'Hazlo al revés:'), t_s = As(s, 'separa primero'), t_g = As(s, 'Y después ajusta'), t_1 = As(s, 'junta vueltas,'), t_2 = As(s, 'comparte'), t_3 = As(s, 'y compara');
  hit(t0 + .05, 14, 'whoosh'); hit(t_r + .1, 24, 'impact'); hit(t_s + .1, 24, 'stamp'); hit(t_g + .1, 14, 'whoosh'); [t_1, t_2, t_3].forEach(t => hit(t + .05, 20, 'stamp'));
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_r, 1.0], [t_r + .3, 1.07], [t_s, 1.0], [t_s + .3, 1.06], [t_g, 1.0], [t_3 + .3, 1.06]], shake(T, t_r));
    const r = T > t_r; tx(c, r ? 'HAZLO AL REVÉS' : 'EL ERROR', 540, 205, { size: r ? 106 : 124, col: r ? GRN : RED2, sh: C.goldL, sc: r ? pb(T, t_r) : pb(T, t0 - .4), max: 960 });
    if (T < t_g) { [['1', r ? 'AHORRO E INVERSIÓN' : 'GASOLINA', r ? MT : PK, 420, t_s], ['2', r ? 'GASOLINA' : 'AHORRO, SI QUEDA', r ? C.goldL : '#FFFFFF', 645, t_r]].forEach(([n, l, col, y, t], i) => { const k = (r ? pb(T, t_r + i * .08) : pb(T, t0 - .35 + i * .1)) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })); c.save(); c.translate(540 + 5 * Math.sin(T * 2 + i), y); c.scale(k, k); box(c, -440, -90, 880, 180, col, 22600 + i * 4); disc(c, -350, 0, 56, C.navy); tx(c, n, -350, 4, { size: 68, f: 'ui', col: C.gold }); tx(c, l, 60, 3, { size: 72, f: 'ui', max: 660 }); c.restore(); }); if (T > t_s) for (let j = 0; j < 6; j++) { const u = clp((T - t_s - j * .1) * 2.2); coin(c, 290 + j * 110, 512 - 50 * Math.sin(u * Math.PI), 24, u); } pill(c, r ? 'EL DÍA QUE TE PAGAN' : 'AHORRAR LO QUE SOBRE', 540, 920, { size: 66, f: 'ui', col: r ? MT : PK, sc: r ? pb(T, t_r + .2) : pb(T, t0 - .1) * (1 + .03 * Math.sin(T * 5)) }); }
    else { [['JUNTA VUELTAS', C.goldL, t_1], ['COMPARTE EL VIAJE', C.lav, t_2], ['COMPARA ESTACIONES', MT, t_3]].forEach(([l, col, t], i) => { const on = T > t, k = pb(T, t_g - .05 + i * .08) * (1 + settle(T, t, { amp: .1, freq: 4, decay: 5 })); c.save(); c.translate(540 + 5 * Math.sin(T * 2 + i), 390 + i * 185); c.scale(k, k); box(c, -440, -78, 880, 156, on ? col : '#FFFFFF', 22620 + i * 4); disc(c, -355, 0, 48, C.navy); tx(c, on ? '✓' : String(i + 1), -355, 3, { size: 58, f: 'ui', col: C.gold }); tx(c, l, 55, 3, { size: 66, f: 'ui', col: on ? C.ink : '#A9A79F', max: 660 }); c.restore(); }); pill(c, 'Y LUEGO AJUSTA LA GASOLINA', 540, 945, { size: 56, f: 'ui', col: C.gold, sc: pb(T, t_g) * (1 + .03 * Math.sin(T * 5)) }); }
    burst(c, 540, 420, T, t_s + .1, { R: 560, col: GRN });
    person(c, 540, 1440, .8, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: r ? 'grin' : 'o', armL: T > t_s ? [2.6, .4 + .2 * Math.sin(T * 6)] : undefined, armR: T > t_3 ? [2.6, .4 + .2 * Math.cos(T * 6)] : r ? undefined : [1.9, 1.7], jump: T > t_3 ? 14 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Primero un colchón para imprevistos; después, invertir poco a poco', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_1 = As(s, 'moto o'), t_2 = As(s, 'carro,'), t_q = As(s, 'cuánto tanqueas'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_1 + .05, 18, 'stamp'); hit(t_2 + .05, 18, 'stamp'); hit(t_q + .05, 16, 'ping'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿MOTO O CARRO?', 540, 220, { size: 112, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 }); INKC = C.ink; 
    [290, 790].forEach((x, i) => box(c, x - 225, 335, 450, 270, i ? C.goldL : MT, 22700 + i)); moto(c, 290, 470, .88, pb(T, t0 - .25) * (1 + settle(T, t_1, { amp: .12, freq: 4, decay: 5 })), 22710, T); carro(c, 790, 490, .82, pb(T, t0 - .15) * (1 + settle(T, t_2, { amp: .12, freq: 4, decay: 5 })), 22720, T); INKC = C.chalk;
    pill(c, '¿CUÁNTO TANQUEAS AL MES?', 540, 700, { size: 58, f: 'ui', col: T > t_q ? C.navy : C.gold, bg: T > t_q ? C.gold : C.navy2, sc: pb(T, t0 - .05) * (1 + settle(T, t_q, { amp: .1, freq: 4, decay: 5 }) + .02 * Math.sin(T * 5)) });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('gasolina_enero_2027', cover);
