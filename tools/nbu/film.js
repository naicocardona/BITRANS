// TITÁN · «La peor Nochebuena de la bolsa» (jueves 24 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/peor_nochebuena/guiones.py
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
function snow(c, T) { c.save(); c.fillStyle = '#FFFFFF'; for (let i = 0; i < 46; i++) { const x = (i * 211 + 40 * Math.sin(T + i)) % 1080, y = (i * 157 + T * (60 + i % 5 * 18)) % 1560; c.globalAlpha = .35 + (i % 4) * .13; c.beginPath(); c.arc(x, y, 3 + i % 4, 0, TAU); c.fill(); } c.restore(); }
function tree(c, x, y, s, T, sad) { c.save(); c.translate(x, y); c.scale(s, s); box(c, -32, 0, 64, 80, '#8A5A2B', 11001);
  [[230, 0, -190], [185, -130, -300], [135, -250, -400]].forEach(([w, b, t], i) => shp(c, [[-w, b], [0, t], [w, b]], i % 2 ? '#2F7D4F' : '#276B43', { sharp: true, w: 5, lc: C.ink, seed: 11002 + i }));
  [[-130, -40], [-30, -60], [90, -35], [-80, -165], [50, -175], [-30, -285], [40, -300]].forEach(([a, b], i) => { const on = Math.sin(T * 5 + i * 1.7) > 0; c.fillStyle = sad ? (on ? '#FF6B5E' : '#8E2F28') : on ? '#FFE08A' : [C.gold, C.lav, PK][i % 3]; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(a, b, 15, 0, TAU); c.fill(); c.stroke(); });
  const st = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 20 : 46, a = -Math.PI / 2 + i * Math.PI / 5; st.push([Math.cos(a) * r, -420 + Math.sin(a) * r]); } shp(c, st, C.gold, { sharp: true, w: 4, lc: C.ink, seed: 11010 }); c.restore(); }
function poly(c, pts, p, col, w = 12) { const u = p * (pts.length - 1), k = Math.floor(u), q = pts.slice(0, k + 1); if (k < pts.length - 1) q.push([lerp(pts[k][0], pts[k + 1][0], u - k), lerp(pts[k][1], pts[k + 1][1], u - k)]); if (q.length > 1) ln(c, q, { w, col, straight: true, seed: 12 }); return q[q.length - 1]; }

// 1 · Gancho (noche)
if (has('gancho')) { const s = 'gancho', t_b = As(s, 'la bolsa'), t_p = As(s, 'la peor'), t_i = As(s, 'lo más increíble'), t_2 = As(s, 'dos días');
  hit(.05, 16, 'stamp'); hit(t_b + .1, 12, 'whoosh'); hit(t_p + .2, 26, 'impact'); hit(t_i + .1, 14, 'whoosh'); hit(t_2 + .1, 18, 'ping');
  scene(s, null, (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[0, 1.08], [t_p, 1.0], [t_p + .4, 1.08], [t_i, 1.0], [t_2 + .3, 1.06]], shake(T, t_p + .1)); snow(c, T);
    tx(c, 'LA PEOR NOCHEBUENA', 540, 200, { size: 80, col: C.chalk, sh: C.goldD, sc: 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'DE LA BOLSA', 540, 305, { size: 104, col: C.gold, sh: C.goldD, sc: 1 + settle(T, t_p, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tree(c, 540, 1010, 1.18, T, T > t_p); cal(c, 190, 640, .95, 'DIC', '24', 11020);
    const e = poly(c, [[700, 560], [760, 590], [810, 570], [860, 680], [910, 760], [980, 900]], .3 + .7 * pr(T, .2, Math.max(.8, t_p), easeIO), '#FF6B5E', 14); c.fillStyle = '#FF6B5E'; c.beginPath(); c.arc(e[0], e[1], 16 + 4 * Math.sin(T * 8), 0, TAU); c.fill();
    burst(c, 540, 700, T, t_p + .1, { R: 480, col: '#FF6B5E' });
    if (T > t_i) pill(c, '¿Y 2 DÍAS DESPUÉS?', 540, 1200, { size: 52, f: 'ui', sc: pb(T, t_i) * (1 + settle(T, t_2, { amp: .12, freq: 4, decay: 5 })), bg: C.gold, col: C.navy });
    person(c, 170, 1400, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_p ? 'o' : 'smile', brow: T > t_p ? 1 : 0 }); person(c, 915, 1400, .8, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_p ? 'o' : 'smile', armL: T > t_i ? [2.4, .5] : undefined });
    src(c, 'S&P 500, 24 de diciembre de 2018 · línea ilustrativa', 1460);
  }, true); }

// 2 · La caída
if (has('caida')) { const s = 'caida', t0 = sec(s).t0, t_m = As(s, 'En media'), t_2 = As(s, 'dos coma'), t_20 = As(s, 'veinte por ciento');
  hit(t0 + .05, 14, 'stamp'); hit(t_m + .1, 12, 'whoosh'); hit(t_2 + .3, 26, 'impact'); hit(t_20 + .2, 22, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_m, 1.0], [t_2, 1.0], [t_2 + .5, 1.08], [t_20, 1.0], [t_20 + .5, 1.06]], shake(T, t_2 + .2));
    tx(c, 'DICIEMBRE DE 2018', 540, 200, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 }); tag(c, 'S&P 500 · MEDIA JORNADA', 540, 305, { size: 38, bg: C.goldL, sc: pb(T, t0 + .1) });
    // reloj de media jornada
    const kc = pb(T, t0 + .2); if (kc > 0) { c.save(); c.translate(215, 500); c.scale(kc, kc); ring(c, 0, 0, 105, 105, 1, { col: C.ink, w: 9, seed: 11101 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ln(c, [[Math.cos(a) * 82, Math.sin(a) * 82], [Math.cos(a) * 94, Math.sin(a) * 94]], { w: 5, straight: true, seed: i }); } const h = lerp(9.5, 13, pr(T, t0 + .3, Math.max(1, t_2 - t0), easeIO)); for (const [a, r, w] of [[h / 12 * TAU - Math.PI / 2, 48, 12], [h * TAU - Math.PI / 2, 76, 7]]) ln(c, [[0, 0], [Math.cos(a) * r, Math.sin(a) * r]], { w, straight: true, taper: 0, seed: 2 }); c.restore(); }
    const p = pr(T, t0 + .3, Math.max(1.2, t_20 + .3 - t0), easeIO); poly(c, [[110, 700], [220, 660], [330, 690], [430, 650], [540, 740], [640, 720], [740, 850], [840, 900], [960, 1030]], .12 + .88 * p, RED2, 14); ln(c, [[90, 1060], [1000, 1060]], { w: 6, straight: true, seed: 11110 });
    if (T > t_2) { pill(c, '−2,7 %', 690, 510, { size: 140, f: 'ui', col: PK, sc: pb(T, t_2) * (1 + settle(T, t_2 + .2, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 690, 510, T, t_2 + .1, { R: 460, col: RED2 }); }
    if (T > t_20) stamp(c, '−20 % DESDE SU MÁXIMO', 430, 950, T, t_20, { size: 50, col: RED2, rot: -.04 });
    person(c, 190, 1400, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'o', brow: 1, sweat: T }); person(c, 890, 1400, .78, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'o', armL: [2.5, .6 + .2 * Math.sin(T * 7)], armR: [2.5, .6] });
    src(c, 'Cierre del 24 de diciembre de 2018: 2.351,10 puntos (CNBC, Nasdaq) · línea ilustrativa', 1460);
  }); }

// 3 · La cena (noche)
if (has('cena')) { const s = 'cena', t0 = sec(s).t0, t_y = As(s, 'y tú mirando'), t_v = As(s, '¿Vendes'), t_e = As(s, 'esperas?');
  hit(t0 + .05, 12, 'whoosh'); hit(t_y + .1, 18, 'impact'); hit(t_v + .1, 18, 'stamp'); hit(t_e + .1, 18, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.05], [t_y, 1.0], [t_y + .4, 1.08], [t_v, 1.02], [t_e + .3, 1.07]]); snow(c, T);
    tx(c, 'LA CENA DE ESE DÍA', 540, 200, { size: 92, col: C.chalk, sh: C.goldD, sc: pb(T, t0 - .3), max: 1000 });
    for (let i = 0; i < 9; i++) { const x = 60 + i * 120, y = 330 + 34 * Math.sin(i / 8 * Math.PI); c.fillStyle = Math.sin(T * 5 + i * 2) > 0 ? '#FFE08A' : [C.gold, C.lav, PK][i % 3]; c.beginPath(); c.arc(x, y, 17, 0, TAU); c.fill(); }
    tree(c, 900, 1010, .8, T, false);
    [[150, C.lav, 23, 1], [390, C.navy2, 22, 1], [650, YOU, 5, 0]].forEach(([x, sh, sd], i) => person(c, x, 1330, 1, { seed: sd, shirt: sh, ...idle(T * 1.2, i), look: i < 2 ? 1 : .3, mouth: i < 2 ? 'grin' : T > t_y ? 'flat' : 'smile', brow: i === 2 && T > t_y ? 1 : 0, sweat: i === 2 && T > t_y ? T : 0, armR: i < 2 ? [2.5, .3 + .15 * Math.sin(T * 6 + i)] : [1.2, 1.3], jump: i < 2 ? 12 * Math.abs(Math.sin(T * 4 + i)) : 0 }));
    shp(c, R4(40, 1190, 1000, 60), '#8A5A2B', { sharp: true, w: 5, lc: C.ink, seed: 11201 }); shp(c, R4(40, 1250, 1000, 130), '#B23A33', { sharp: true, w: 5, lc: C.ink, seed: 11202 }); for (let i = 0; i < 4; i++) { shp(c, blob(150 + i * 260, 1178, 70, 16, 5 + i, { n: 18 }), '#FFFFFF', { w: 4, lc: C.ink, seed: 11205 + i }); shp(c, blob(150 + i * 260, 1158, 36, 20, 9 + i, { n: 14 }), [C.gold, '#D98B4A', MT, PK][i], { w: 4, lc: C.ink, seed: 11210 + i }); }
    // celular en rojo
    const kp = pb(T, Math.min(t_y, t0 + 1.2)); if (kp > 0) { c.save(); c.translate(800, 610 + 8 * Math.sin(T * 3)); c.rotate(.06); c.scale(kp, kp); box(c, -120, -180, 240, 360, C.navy, 11220, C.gold); poly(c, [[-90, -60], [-50, -80], [-10, -40], [30, 10], [90, 80]], pr(T, t0 + 1.2, Math.max(1, t_y + .4 - t0 - 1.2), easeIO), '#FF6B5E', 10); tx(c, 'TU CUENTA', 0, -135, { size: 34, f: 'ui', col: C.chalk }); tx(c, '−20 %', 0, 135, { size: 64, f: 'ui', col: '#FF6B5E' }); c.restore(); }
    bubble(c, 230, 560, '¿VENDO?', pb(T, t_v), PK, 1); bubble(c, 420, 730, '¿ESPERO?', pb(T, t_e), MT, 1);
    src(c, 'Ejemplo ilustrativo: una cuenta que sigue al índice desde su punto más alto', 1460);
  }, true); }

// 4 · El rebote
if (has('rebote')) { const s = 'rebote', t0 = sec(s).t0, t_n = As(s, 'no abrió.'), t_26 = As(s, 'veintiséis'), t_5 = As(s, 'cinco por ciento'), t_10 = As(s, 'casi diez'), t_q = As(s, 'Quien vendió'), t_p = As(s, 'se lo perdió.');
  hit(t0 + .05, 12, 'whoosh'); hit(t_n + .1, 14, 'stamp'); hit(t_26 + .1, 14, 'ping'); hit(t_5 + .3, 28, 'impact'); hit(t_10 + .1, 14, 'ping'); hit(t_q + .1, 12, 'whoosh'); hit(t_p + .1, 22, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_26, 1.0], [t_5, 1.0], [t_5 + .5, 1.09], [t_q, 1.0], [t_p + .3, 1.05]], shake(T, t_5 + .2));
    tx(c, '2 DÍAS DESPUÉS', 540, 200, { size: 108, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    [['24', RED2, t0 - .2], ['25', '#8D8A83', t0 + .1], ['26', GRN, Math.min(t_26, t0 + 1.6)]].forEach(([n, col, t], i) => cal(c, 180 + i * 230, 430, .8 * (i === 2 && T > t_26 ? 1.1 : 1), 'DIC', n, 11300 + i * 3, pb(T, t), col));
    if (T > t_n) stamp(c, 'CERRADO', 410, 530, T, t_n, { size: 38, col: RED2, rot: -.12 });
    ln(c, [[80, 1060], [1000, 1060]], { w: 6, straight: true, seed: 11310 }); const e = poly(c, [[110, 700], [200, 740], [290, 950], [370, 1010], [450, 1010], [600, 640]], T < t_26 ? .8 * pr(T, t0, 1, easeIO) : .8 + .2 * pr(T, t_26, Math.max(.6, t_5 + .2 - t_26), easeIO), T > t_26 ? GRN : RED2, 15); if (T > t_5) lines(c, e[0], e[1], T, t_5 + .1, { col: GRN, r: 60 });
    if (T > t_5) { pill(c, '+5 %', 815, 760, { size: 118, f: 'ui', col: MT, sc: pb(T, t_5) * (1 + settle(T, t_5 + .2, { amp: .15, freq: 4, decay: 5 })) }); burst(c, 815, 760, T, t_5 + .1, { R: 480, col: GRN }); }
    if (T > t_10) tag(c, 'MEJOR DÍA EN CASI 10 AÑOS', 785, 920, { size: 32, bg: C.goldL, sc: pb(T, t_10) });
    person(c, 220, 1400, .8, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: 1, mouth: T > t_q ? 'o' : 'flat', brow: T > t_q ? 1 : 0, sweat: T > t_q ? T : 0 }); person(c, 860, 1400, .8, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_5 ? 'grin' : 'flat', jump: T > t_5 && T < t_5 + 1.4 ? 30 * Math.abs(Math.sin((T - t_5) * 5)) : 0, armL: T > t_5 ? [2.6, .4] : undefined, armR: T > t_5 ? [2.6, .4] : undefined });
    if (T > t_q) tag(c, 'VENDIÓ EL 24', 500, 1170, { size: 38, bg: PK, sc: pb(T, t_q) }); if (T > t_p) stamp(c, 'SE LO PERDIÓ', 540, 1270, T, t_p, { size: 56, col: RED2, rot: -.05 });
    src(c, 'S&P 500 el 26 de diciembre de 2018: +5,0 %, a 2.467,70 puntos (AP) · línea ilustrativa', 1460);
  }); }

// 5 · De 2.351 a 7.318
if (has('hoy')) { const s = 'hoy', t0 = sec(s).t0, t_2 = As(s, 'dos mil trescientos'), t_m = As(s, 'Este martes'), t_7 = As(s, 'siete mil'), t_3 = As(s, 'Más del triple,');
  hit(t0 + .05, 12, 'whoosh'); hit(t_2 + .2, 16, 'impact'); hit(t_m + .1, 12, 'whoosh'); hit(t_7 + .4, 26, 'impact'); hit(t_3 + .1, 22, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_2, 1.0], [t_7, 1.0], [t_7 + .5, 1.07], [t_3, 1.02], [t_3 + .4, 1.07]]);
    tx(c, '¿Y HOY?', 540, 200, { size: 116, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3) });
    const base = 1070, K = .092, p1 = .25 + .75 * pr(T, t0 - .3, Math.max(.6, t_2 - t0 + .3), easeIO), p2 = pr(T, t_m, Math.max(.8, t_7 + .3 - t_m), easeIO); ln(c, [[90, base], [990, base]], { w: 6, straight: true, seed: 11400 });
    box(c, 170, base - 2351 * K * p1, 250, Math.max(2, 2351 * K * p1), PK, 11401); box(c, 640, base - lerp(2351 * p1, 7318, p2) * K, 270, Math.max(2, lerp(2351 * p1, 7318, p2) * K), T > t_m ? MT : '#E3E0D8', 11402);
    tag(c, '24 DIC 2018', 295, base + 50, { size: 36, bg: C.paper, sc: pb(T, t0 - .4) }); tag(c, '22 DIC 2026', 775, base + 50, { size: 36, bg: C.paper, sc: pb(T, t0 - .3) });
    if (T > t_2 - .1) pill(c, '2.351', 295, base - 2351 * K - 70, { size: 72, f: 'ui', col: PK, sc: pb(T, t_2 - .1) }); if (T > t_m) pill(c, Math.round(lerp(2351, 7318, p2)).toLocaleString('de-DE'), 775, base - lerp(2351, 7318, p2) * K - 65, { size: 78, f: 'ui', col: MT, sc: pb(T, t_m) * (1 + settle(T, t_7 + .3, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 775, 380, T, t_7 + .3, { R: 420, col: GRN });
    if (T > t_3) stamp(c, 'MÁS DEL TRIPLE', 330, 560, T, t_3, { size: 60, col: GRN, rot: -.05 });
    person(c, 540, 1400, .74, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_7 ? 'grin' : 'flat', armR: [2.2, .3 + .1 * Math.sin(T * 4)] }); for (let q = 0; q < 6; q++) coin(c, [110, 210, 310, 770, 870, 970][q], 1290 + 24 * Math.sin(T * 3.4 + q), 34, pb(T, t0 + .3 + q * .08));
    src(c, 'Cierres del S&P 500, sin dividendos · rentabilidad pasada, no garantiza la futura', 1460);
  }); }

// 6 · Ojo
if (has('ojo')) { const s = 'ojo', t0 = sec(s).t0, t_n = As(s, 'no siempre'), t_u = As(s, 'una sola acción'), t_p = As(s, 'la plata'), t_d = As(s, 'no debería');
  hit(t0 + .05, 18, 'stamp'); hit(t_n + .1, 12, 'ping'); hit(t_u + .2, 18, 'impact'); hit(t_p + .1, 14, 'whoosh'); hit(t_d + .1, 22, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.08], [t_n, 1.0], [t_u + .4, 1.06], [t_p, 1.0], [t_d + .4, 1.07]], shake(T, t0));
    tx(c, 'OJO', 540, 200, { size: 130, col: RED2, sh: C.goldL, sc: pb(T, t0 - .3) * (1 + settle(T, t0, { amp: .14, freq: 4, decay: 5 })) });
    card(c, 540, 470, 900, 300, { sc: pb(T, t0 - .4), rot: -.01, seed: 11500, draw: cc => { const f = pr(T, t_u, .8, easeIn); tx(cc, 'EL ÍNDICE', -230, -105, { size: 36, f: 'ui' }); tx(cc, '1 ACCIÓN', 230, -105, { size: 36, f: 'ui' }); poly(cc, [[-410, 0], [-330, 70], [-250, 95], [-170, 20], [-60, -50]], pr(T, t_n - .4, 1.6, easeIO), GRN, 11); poly(cc, [[50, -40], [130, -60], [210, 20], [300, 80], [410, 105]], pr(T, t_n, Math.max(1, t_u + .8 - t_n), easeIO), RED2, 11); } });
    if (T > t_u) stamp(c, 'PUEDE NO VOLVER', 760, 470, T, t_u + .3, { size: 42, col: RED2, rot: -.06 });
    // frasco con la plata que se necesita pronto, fuera de la bolsa
    const kj = pb(T, t0 - .2); if (kj > 0) { c.save(); c.translate(300, 890); c.scale(kj, kj); shp(c, R4(-140, -150, 280, 300), '#FFFFFF', { sharp: true, w: 6, lc: C.ink, seed: 11520 }); box(c, -155, -190, 310, 44, C.goldL, 11521); for (let i = 0; i < 14; i++) coin(c, -95 + (i % 5) * 47, 118 - Math.floor(i / 5) * 46 + 3 * Math.sin(T * 4 + i), 22, 1); tx(c, 'PLATA DE PRONTO', 0, -70, { size: 28, f: 'ui', max: 250 }); c.restore(); c.save(); c.translate(790, 890); c.scale(kj, kj); box(c, -170, -150, 340, 300, C.navy, 11530, C.gold); poly(c, [[-130, 60], [-70, -10], [-20, 40], [40, -50], [80, 10], [130, -70]], 1, C.gold, 9); tx(c, 'LA BOLSA', 0, 110, { size: 44, f: 'ui', col: C.chalk }); c.restore(); if (T > t_p) arrow(c, [460, 890], [600, 890], pr(T, t_p, .5), { w: 9, bend: 0, seed: 11540 }); }
    if (T > t_d) { ln(c, [[485, 840], [575, 940]], { w: 16, col: RED2, straight: true, seed: 1, p: pr(T, t_d, .2) }); ln(c, [[575, 840], [485, 940]], { w: 16, col: RED2, straight: true, seed: 2, p: pr(T, t_d + .15, .2) }); }
    person(c, 540, 1400, .8, { seed: 5, shirt: YOU, ...idle(T), look: T > t_p ? -1 : 1, mouth: T > t_u && T < t_p ? 'o' : 'flat', armL: T > t_p ? [2.2, .3] : undefined, armR: T > t_n && T < t_p ? [2.4, .3] : undefined });
    src(c, 'Líneas ilustrativas · invertir implica riesgo de pérdida', 1460);
  }); }

// 7 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_q = As(s, '¿Tú habrías'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 14, 'whoosh'); hit(t_q + .1, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9)); snow(c, T);
    if (T < t_q - .1) { tx(c, 'EL PLAN SE HACE', 540, 200, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, t0 - .2, .5, easeIO), max: 1000 }); tx(c, 'ANTES DEL SUSTO', 540, 310, { size: 104, col: C.gold, sh: C.goldD, clipP: pr(T, t0 + .3, .5, easeIO), max: 1000 }); }
    else { tx(c, '¿HABRÍAS VENDIDO', 540, 200, { size: 96, col: C.chalk, sh: C.goldD, sc: pb(T, t_q - .1), max: 1000 }); tx(c, 'ESA NOCHEBUENA?', 540, 310, { size: 104, col: C.gold, sh: C.goldD, sc: pb(T, t_q), max: 1000 }); }
    tree(c, 540, 740, .72, T, false); [['VENDO', PK, 200], ['ESPERO', MT, 880]].forEach(([w, col, x], i) => { const on = T > t_q + .5 && Math.floor((T - t_q) * 1.5) % 2 === i; pill(c, w, x, 600 + 12 * Math.sin(T * 2 + i), { size: 60, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy, sc: pb(T, t0 + .4 + i * .15) * (on ? 1.1 : 1) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { const t = As('gancho', 'la peor'); drawScene(c, SC[0], t + 1.4); resetT(c); INKC = C.ink; }
startFilm('peor_nochebuena', cover);
