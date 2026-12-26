// TITÁN · «Tu próximo celular costaría $171.000 más» (sábado 26 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/iva_celulares/guiones.py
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
function phone(c, x, y, s, k, sd, draw, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * k, s * k); box(c, -120, -215, 240, 430, C.navy, sd, C.ink); box(c, -103, -185, 206, 355, '#FFFFFF', sd + 1); c.fillStyle = C.chalk; c.beginPath(); c.arc(0, 192, 11, 0, TAU); c.fill(); if (draw) draw(c); c.restore(); }
function tablet(c, x, y, s, k, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -150, -200, 300, 400, C.navy2, sd); box(c, -130, -178, 260, 345, C.lav, sd + 1); for (let i = 0; i < 6; i++) box(c, -100 + (i % 3) * 72, -140 + Math.floor(i / 3) * 80, 52, 52, [C.gold, PK, MT][i % 3], sd + 3 + i); c.restore(); }
function laptop(c, x, y, s, k, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -190, -230, 380, 250, C.navy, sd); box(c, -170, -210, 340, 210, '#DDF1FA', sd + 1); ln(c, [[-130, -60], [-60, -110], [10, -80], [130, -170]], { w: 9, col: GRN, straight: true, seed: sd }); shp(c, [[-190, 22], [190, 22], [245, 80], [-245, 80]], '#C9C6BE', { sharp: true, w: 5, lc: C.ink, seed: sd + 2 }); c.restore(); }
function pack(c, x, y, s, k, sd, lab) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -120, -100, 240, 200, '#D9A566', sd); box(c, -22, -100, 44, 200, '#F1D9A8', sd + 1); if (lab) tag(c, lab, 0, 30, { size: 40, bg: C.paper }); c.restore(); }
function plane(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, [[-190, -10], [-160, -45], [120, -45], [190, -5], [120, 30], [-160, 30]], '#FFFFFF', { w: 6, lc: C.ink, seed: 13050 }); shp(c, [[-190, -20], [-235, -110], [-190, -110], [-130, -42]], C.gold, { sharp: true, w: 5, lc: C.ink, seed: 13051 }); shp(c, [[-30, 5], [-110, 110], [-55, 110], [60, 5]], C.lav, { sharp: true, w: 5, lc: C.ink, seed: 13052 }); for (let i = 0; i < 5; i++) { c.fillStyle = C.navy; c.beginPath(); c.arc(-90 + i * 45, -18, 9, 0, TAU); c.fill(); } c.restore(); }
const peso = v => '$' + Math.round(v).toLocaleString('de-DE');

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_d = As(s, 'Desde'), t_9 = As(s, 'novecientos mil'), t_1 = As(s, 'un millón'), t_i = As(s, 'El IVA.');
  hit(.05, 18, 'stamp'); hit(t_d + .1, 12, 'whoosh'); hit(t_9 + .1, 16, 'impact'); hit(t_1 + .5, 28, 'impact'); hit(t_i + .05, 20, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); Z(c, T, L, [[0, 1.08], [t_9, 1.0], [t_1, 1.0], [t_1 + .6, 1.09], [t_i, 1.02], [t_i + .3, 1.08]], shake(T, t_1 + .4));
    tx(c, 'TU PRÓXIMO CELULAR', 540, 200, { size: 84, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 980 }); tx(c, '+$171.000 EN ENERO', 540, 305, { size: 90, col: RED2, sh: C.goldL, sc: 1 + settle(T, t_1 + .4, { amp: .1, freq: 3, decay: 5 }), max: 980 });
    cal(c, 185, 560, .95, 'ENE', '1', 13001, 1 + settle(T, t_d, { amp: .15, freq: 4, decay: 5 })); pill(c, 'QUEDAN 5 DÍAS', 245, 780, { size: 42, f: 'ui', sc: 1 + .03 * Math.sin(T * 6) });
    const p = pr(T, t_1, .9, easeIO); phone(c, 640 + 6 * Math.sin(T * 1.6), 720, 1.35, 1 + settle(T, t_1 + .4, { amp: .06, freq: 4, decay: 5 }), 13010, cc => { for (let i = 0; i < 9; i++) box(cc, -84 + (i % 3) * 60, -165 + Math.floor(i / 3) * 58, 46, 46, [C.lav, C.goldL, MT, PK][i % 4], 13020 + i); tx(cc, 'PRECIO', 0, 50, { size: 30, f: 'ui', col: C.goldD }); tx(cc, peso(lerp(900000, 1071000, p)), 0, 104, { size: 44, f: 'ui', col: p > .5 ? RED2 : C.ink, max: 172 }); }, .04 * Math.sin(T * 1.3));
    burst(c, 640, 860, T, t_1 + .5, { R: 540, col: RED2 }); if (T > t_1 + .5) arrow(c, [905, 900], [955, 640], pr(T, t_1 + .5, .4), { col: RED2, w: 14, bend: 0, seed: 13030 });
    if (T > t_i) stamp(c, 'IVA 19 %', 235, 940, T, t_i, { size: 74, col: RED2, rot: -.08 });
    person(c, 200, 1410, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_1 ? 'o' : 'smile', brow: T > t_1 ? 1 : 0, sweat: T > t_1 ? T : 0 }); person(c, 900, 1410, .78, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_1 ? 'o' : 'smile', armL: [2.4, .4 + .2 * Math.sin(T * 5)] });
    src(c, 'Ejemplo si el vendedor traslada todo el IVA al precio', 1465);
  }); }

// 2 · La ley: qué aparatos
if (has('ley')) { const s = 'ley', t0 = sec(s).t0, t_c = As(s, 'los celulares'), t_t = As(s, 'las tabletas'), t_12 = As(s, 'un millón'), t_p = As(s, 'los computadores'), t_28 = As(s, 'dos millones'), t_n = As(s, 'no pagar'), t_19 = As(s, 'diecinueve');
  hit(t_c + .1, 14, 'ping'); hit(t_t + .1, 14, 'ping'); hit(t_12 + .1, 14, 'stamp'); hit(t_p + .1, 16, 'whoosh'); hit(t_28 + .1, 14, 'stamp'); hit(t_n + .1, 14, 'ping'); hit(t_19 + .2, 28, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_c + .3, 1.0], [t_p + .3, 1.05], [t_n, 1.0], [t_19 + .4, 1.08]], shake(T, t_19 + .1));
    tx(c, '¿CUÁLES PAGARÍAN?', 540, 200, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 980 });
    const bob = i => 8 * Math.sin(T * 2.4 + i);
    phone(c, 170, 560 + bob(0), .85, pb(T, t0 - .35) * (1 + settle(T, t_c, { amp: .15, freq: 4, decay: 5 })), 13100, cc => tx(cc, '$', 0, 0, { size: 120, f: 'ui', col: C.gold })); tablet(c, 440, 560 + bob(1), .85, pb(T, t0 - .25) * (1 + settle(T, t_t, { amp: .15, freq: 4, decay: 5 })), 13110); laptop(c, 810, 610 + bob(2), .85, pb(T, t0 - .15) * (1 + settle(T, t_p, { amp: .15, freq: 4, decay: 5 })), 13130);
    if (T > t_12) tag(c, 'HASTA ≈ $1,2 MILLONES', 300, 800, { size: 36, bg: C.goldL, sc: pb(T, t_12) }); if (T > t_28) tag(c, 'HASTA ≈ $2,8 MILLONES', 780, 800, { size: 34, bg: C.lav, sc: pb(T, t_28) });
    pill(c, 'HOY: 0 %', 280, 1000, { size: 74, f: 'ui', col: MT, sc: pb(T, t0 + .1) * (1 + settle(T, t_n, { amp: .12, freq: 4, decay: 5 })) }); if (T > t_n) arrow(c, [500, 1000], [610, 1000], pr(T, t_n + .2, .5), { w: 11, bend: 0, seed: 13140 });
    pill(c, T > t_19 ? '19 %' : '¿ENERO?', 810, 1000, { size: T > t_19 ? 118 : 60, f: 'ui', col: T > t_19 ? PK : C.gold, sc: T > t_19 ? pb(T, t_19) : pb(T, t0 + .3) * (1 + .03 * Math.sin(T * 5)) }); burst(c, 810, 1000, T, t_19 + .1, { R: 480, col: RED2 });
    person(c, 540, 1420, .76, { seed: 5, shirt: YOU, ...idle(T), look: T > t_p ? 1 : -1, mouth: T > t_19 ? 'o' : 'flat', armL: T < t_p ? [2.3, .3] : undefined, armR: T > t_p ? [2.3, .3] : undefined, sweat: T > t_19 ? T : 0 });
    src(c, 'Topes de 22 y 50 UVT, desde el 1 de enero de 2027 (El Colombiano, Infobae)', 1475);
  }); }

// 3 · Pedidos del exterior
if (has('pedidos')) { const s = 'pedidos', t0 = sec(s).t0, t_u = As(s, 'doscientos dólares'), t_2 = As(s, 'doscientos cincuenta'), t_4 = As(s, 'cuarenta y siete');
  hit(t0 + .05, 14, 'whoosh'); hit(t0 + 1.2, 12, 'ping'); hit(t_u + .1, 20, 'stamp'); hit(t_2 + .1, 14, 'ping'); hit(t_4 + .3, 26, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_u, 1.0], [t_u + .3, 1.05], [t_2, 1.0], [t_4 + .5, 1.08]], shake(T, t_4 + .2));
    tx(c, 'TUS PEDIDOS DE AFUERA', 540, 200, { size: 82, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 980 });
    const px = lerp(130, 800, pr(T, t0 - .4, Math.max(3, t_2 - t0), easeIO)); for (let i = 0; i < 9; i++) { c.fillStyle = C.goldD; c.globalAlpha = .7; c.beginPath(); c.arc(px - 250 - i * 45, 400 + 10 * Math.sin(i + T * 3), 7, 0, TAU); c.fill(); c.globalAlpha = 1; } plane(c, px, 390 + 12 * Math.sin(T * 2.5), .95);
    [[230, .9, 0], [520, 1, .5], [820, .9, 1]].forEach(([x, z, d], i) => { const u = pr(T, t0 + d - .3, .7, easeIn); pack(c, x, lerp(420, 690, u) + settle(T, t0 + d + .4, { amp: 26, freq: 3, decay: 5 }), z, u > 0 ? 1 : 0, 13200 + i * 3); });
    if (T > t_u) stamp(c, 'HASTA US$200', 540, 690, T, t_u, { size: 82, col: RED2, rot: -.06 });
    const kb = pb(T, t0 + .5); c.save(); c.translate(540, 980); c.scale(kb, kb); box(c, -400, -130, 800, 260, '#FFFFFF', 13220); tx(c, 'PEDIDO', -240, -70, { size: 38, f: 'ui', col: C.goldD }); tx(c, 'IVA', 220, -70, { size: 38, f: 'ui', col: C.goldD }); tx(c, T > t_2 ? '$250.000' : '¿CUÁNTO?', -205, 30, { size: 60, f: 'ui', sc: T > t_2 ? pb(T, t_2) : 1 + .03 * Math.sin(T * 5) }); tx(c, T > t_4 ? '+$47.500' : '+ ¿?', 205, 30, { size: 66, f: 'ui', col: RED2, sc: T > t_4 ? pb(T, t_4) : 1 + .03 * Math.sin(T * 5 + 1) }); c.restore(); burst(c, 745, 1010, T, t_4 + .2, { R: 420, col: RED2 });
    person(c, 220, 1440, .74, { seed: 23, shirt: C.lav, ...idle(T, 1), look: 1, mouth: T > t_4 ? 'o' : 'smile', armR: [2.4, .4 + .2 * Math.sin(T * 5)] }); person(c, 860, 1440, .74, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_4 ? 'o' : 'flat', sweat: T > t_4 ? T : 0 });
    src(c, 'Envíos postales y exprés, desde el 1 de enero de 2027 (El Colombiano, El Tiempo)', 1490);
  }); }

// 4 · ¿Correr a comprar?
if (has('correr')) { const s = 'correr', t0 = sec(s).t0, t_d = As(s, 'Depende.'), t_n = As(s, 'necesitabas'), t_p = As(s, 'la plata'), t_a = As(s, 'te puedes');
  hit(t0 + .05, 14, 'whoosh'); hit(t_d + .05, 20, 'stamp'); hit(t_n + .1, 14, 'ping'); hit(t_p + .1, 14, 'ping'); hit(t_a + .2, 24, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.07], [t_d, 1.0], [t_d + .3, 1.06], [t_n, 1.0], [t_a + .4, 1.07]]);
    tx(c, '¿CORRER A COMPRAR?', 540, 200, { size: 88, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 980 });
    if (T > t_d) stamp(c, 'DEPENDE', 540, 340, T, t_d, { size: 86, col: RED2, rot: -.04 });
    [['¿YA LO NECESITABAS?', t_n], ['¿TIENES LA PLATA LISTA?', t_p]].forEach(([w, t], i) => { const k = pb(T, t0 - .3 + i * .12), y = 540 + i * 170; if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k); box(c, -440, -65, 880, 130, T > t ? MT : '#FFFFFF', 13300 + i); box(c, -405, -38, 76, 76, C.paper, 13305 + i); tx(c, w, 60, 4, { size: 50, f: 'ui', max: 680 }); if (T > t) ln(c, [[-395, 0], [-370, 30], [-315, -50]], { w: 15, col: GRN, straight: true, p: pr(T, t, .3), seed: 13310 + i }); c.restore(); });
    if (T > t_a) { pill(c, 'EVITAS $171.000', 540, 900, { size: 82, f: 'ui', col: MT, sc: pb(T, t_a) * (1 + settle(T, t_a + .2, { amp: .12, freq: 4, decay: 5 })) }); burst(c, 540, 900, T, t_a + .1, { R: 500, col: GRN }); }
    // tienda y persona que corre hasta la puerta
    c.save(); c.translate(850, 1410); c.scale(.9, .9); box(c, -170, -290, 340, 290, C.lav, 13320); for (let i = 0; i < 6; i++) box(c, -180 + i * 60, -340, 60, 62, i % 2 ? '#FFFFFF' : RED2, 13322 + i); box(c, 20, -190, 110, 190, C.navy, 13330); box(c, -140, -200, 130, 110, '#DDF1FA', 13331); tx(c, 'TIENDA', 0, -238, { size: 40, f: 'ui' }); c.restore();
    const rx = T < t_d ? lerp(-60, 480, pr(T, t0 - .4, Math.max(.8, t_d - t0 + .4), easeIO)) : 480, run = T < t_d; person(c, rx, 1410, .84, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: run ? 'o' : T > t_a ? 'grin' : 'flat', jump: run ? 26 * Math.abs(Math.sin(T * 11)) : 0, armL: run ? [1.4 + Math.sin(T * 11), 1] : undefined, armR: run ? [1.4 - Math.sin(T * 11), 1] : T > t_a ? [2.6, .4] : [1.9, 1.7] }); if (run) for (let i = 0; i < 3; i++) ln(c, [[rx - 190 - i * 24, 1200 + i * 60], [rx - 110, 1200 + i * 60]], { w: 6, col: '#8D8A83', straight: true, seed: i });
    src(c, 'Ejemplo: celular de $900.000', 1475);
  }); }

// 5 · Cuotas: intereses vs IVA
if (has('cuotas')) { const s = 'cuotas', t0 = sec(s).t0, t_24 = As(s, 'veinticuatro'), t_t = As(s, 'a la tasa'), t_m = As(s, 'más de'), t_x = As(s, 'Más que');
  hit(t0 + .05, 14, 'whoosh'); hit(t_24 + .1, 18, 'stamp'); hit(t_t + .1, 12, 'ping'); hit(t_m + .5, 28, 'impact'); hit(t_x + .1, 22, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_t, 1.0], [t_m, 1.0], [t_m + .6, 1.08], [t_x, 1.02], [t_x + .4, 1.07]], shake(T, t_m + .4));
    tx(c, '¿Y A CUOTAS?', 540, 200, { size: 108, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 980 });
    const kc = pb(T, t0 - .3); c.save(); c.translate(270, 450 + 6 * Math.sin(T * 2)); c.rotate(-.06); c.scale(kc, kc); box(c, -200, -120, 400, 240, C.navy, 13400, C.gold); c.fillStyle = C.gold; c.fillRect(-160, -50, 66, 50); tx(c, '•••• •••• ••••', 0, 40, { size: 40, f: 'ui', col: C.chalk }); tx(c, 'TARJETA', 100, -75, { size: 32, f: 'ui', col: C.gold }); c.restore();
    pill(c, '24 CUOTAS', 770, 400, { size: 70, f: 'ui', sc: pb(T, t_24) }); if (T > t_t) tag(c, 'TASA MÁXIMA: 29,27 % ANUAL', 765, 530, { size: 29, bg: PK, sc: pb(T, t_t) });
    const base = 1110, K = .00165, p1 = pr(T, t0, .8, easeIO), p2 = pr(T, t_m, .9, easeIO); ln(c, [[90, base], [990, base]], { w: 6, straight: true, seed: 13410 });
    box(c, 180, base - 171000 * K * p1, 270, Math.max(2, 171000 * K * p1), MT, 13411); if (p1 > .6) tx(c, '$171.000', 315, base - 171000 * K / 2, { size: 58, f: 'ui' }); tag(c, 'IVA QUE EVITAS', 315, base + 46, { size: 34, bg: C.paper, sc: pb(T, t0) });
    box(c, 630, base - lerp(40000, 243280, p2) * K, 270, lerp(40000, 243280, p2) * K, T > t_m ? PK : '#E3E0D8', 13412); tag(c, 'INTERESES', 765, base + 46, { size: 34, bg: C.paper, sc: pb(T, t0 + .15) }); if (T > t_m) { tx(c, '+$240.000', 765, base - 210, { size: 58, f: 'ui', col: RED2, sc: pb(T, t_m + .3), max: 255 }); burst(c, 765, base - 200, T, t_m + .5, { R: 460, col: RED2 }); } else tx(c, '¿?', 765, base - 120, { size: 80, f: 'ui', col: C.goldD, sc: 1 + .05 * Math.sin(T * 5) });
    if (T > t_x) stamp(c, 'SALE MÁS CARO', 540, 630, T, t_x, { size: 66, col: RED2, rot: -.04 });
    person(c, 540, 1440, .74, { seed: 5, shirt: YOU, ...idle(T), look: T > t_m ? 1 : -1, mouth: T > t_m ? 'o' : 'flat', brow: T > t_m ? 1 : 0, sweat: T > t_m ? T : 0 }); for (let q = 0; q < 4; q++) coin(c, [130, 240, 840, 950][q], 1310 + 22 * Math.sin(T * 3.4 + q), 34, pb(T, t0 + q * .08));
    src(c, 'Ejemplo: $900.000 a 24 meses al 29,27 % efectivo anual (usura de diciembre de 2026)', 1490);
  }); }

// 6 · Colchón o inversión
if (has('invertir')) { const s = 'invertir', t0 = sec(s).t0, t_d = As(s, 'el mejor descuento'), t_9 = As(s, 'Esos'), t_c = As(s, 'tu colchón,'), t_i = As(s, 'el comienzo');
  hit(t0 + .05, 14, 'whoosh'); hit(t_d + .4, 20, 'stamp'); hit(t_9 + .1, 14, 'ping'); hit(t_c + .1, 18, 'impact'); hit(t_i + .1, 22, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_d + .5, 1.06], [t_9, 1.0], [t_c + .3, 1.04], [t_i + .4, 1.08]]);
    tx(c, 'EL MEJOR DESCUENTO', 540, 200, { size: 86, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 980 }); if (T > t_d) stamp(c, 'NO GASTAR', 540, 325, T, t_d + .3, { size: 80, col: GRN, rot: -.03 });
    pill(c, '$900.000', 540, 470, { size: 88, f: 'ui', sc: pb(T, t0 - .2) * (1 + settle(T, t_9, { amp: .12, freq: 4, decay: 5 })) }); arrow(c, [440, 560], [330, 660], pr(T, t_9, .5), { w: 10, bend: 0, seed: 13500 }); arrow(c, [640, 560], [750, 660], pr(T, t_9 + .15, .5), { w: 10, bend: 0, seed: 13501 });
    const kj = pb(T, t0 - .3); c.save(); c.translate(280, 880); c.scale(kj * (1 + settle(T, t_c, { amp: .1, freq: 4, decay: 5 })), kj); shp(c, R4(-150, -150, 300, 300), '#FFFFFF', { sharp: true, w: 7, lc: C.ink, seed: 13510 }); box(c, -166, -195, 332, 48, C.goldL, 13511); const n = Math.floor(20 * pr(T, t0, Math.max(1.5, t_c - t0), easeIO)); for (let i = 0; i < n; i++) coin(c, -104 + (i % 5) * 52, 118 - Math.floor(i / 5) * 50 + 2 * Math.sin(T * 3 + i), 23, 1); tx(c, 'COLCHÓN', 0, -105, { size: 48, f: 'ui', max: 270 }); c.restore();
    const g = .5 + .5 * pr(T, t_9, Math.max(1.5, t_i + .5 - t_9), easeIO), kp = pb(T, t0 - .2); c.save(); c.translate(800, 1035); c.scale(kp, kp); shp(c, [[-130, -140], [130, -140], [92, 0], [-92, 0]], '#D98B4A', { sharp: true, w: 6, lc: C.ink, seed: 13520 }); tx(c, 'INVERSIÓN', 0, -72, { size: 38, f: 'ui', max: 190 }); ln(c, [[0, -140], [8 * Math.sin(T * 2), -140 - 220 * g]], { w: 14, col: GRN, straight: true, taper: 0, seed: 4 }); for (let i = 0; i < 6; i++) { const y = -165 - i * 36 * g, d = i % 2 ? 1 : -1, r = 74 * g; shp(c, [[0, y], [d * r * .6, y - 40], [d * r * 1.25, y - 18], [d * r * .6, y + 10]], '#5FBF82', { w: 5, lc: C.ink, seed: 13530 + i }); } c.restore();
    burst(c, 280, 880, T, t_c + .1, { R: 380 }); burst(c, 800, 850, T, t_i + .1, { R: 420, col: GRN });
    person(c, 540, 1440, .84, { seed: 5, shirt: YOU, ...idle(T), look: T > t_i ? 1 : -1, mouth: T > t_c ? 'grin' : 'smile', armL: T > t_c && T < t_i ? [2.3, .3] : undefined, armR: T > t_i ? [2.3, .3] : undefined, jump: T > t_i ? 16 * Math.abs(Math.sin(T * 5)) : 0 });
    src(c, 'Ilustrativo: toda inversión puede subir o bajar', 1490);
  }); }

// 7 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_e = As(s, 'o te esperas?'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 18, 'stamp'); hit(t_e + .1, 18, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿LO COMPRAS YA', 540, 200, { size: 100, col: C.chalk, sh: C.goldD, sc: pb(T, t0 - .3), max: 980 }); tx(c, 'O TE ESPERAS?', 540, 310, { size: 108, col: C.gold, sh: C.goldD, sc: pb(T, t_e - .2), max: 980 });
    phone(c, 540, 600, .8, pb(T, t0 - .2), 13600, cc => { tx(cc, '$', 0, -20, { size: 150, f: 'ui', col: C.gold, sc: 1 + .06 * Math.sin(T * 4) }); }, .05 * Math.sin(T * 1.8));
    [['YA', PK, 210], ['ESPERO', MT, 870]].forEach(([w, col, x], i) => { const on = T > t0 + .5 && Math.floor((T - t0) * 1.5) % 2 === i; pill(c, w, x, 600 + 12 * Math.sin(T * 2 + i), { size: 54, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy, sc: pb(T, t0 + i * .15) * (on ? 1.1 : 1) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('iva_celulares', cover);
