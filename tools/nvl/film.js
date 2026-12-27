// TITÁN · «Nvidia cayó 4,6 % en un día por una ley» (miércoles 23 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/nvidia_ley_chips/guiones.py
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold, GRN = '#2E9E5B', RED2 = '#C8423A', PK = '#FFD3CB', MT = '#B8F0CF';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 24, f: 'ui', al: .8, max: 1000 }); }
function coin(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }
function box(c, x, y, w, h, col, sd, lc) { shp(c, R4(x, y, w, h), col, { sharp: true, w: 4, lc: lc || C.ink, seed: sd }); }
const zk = z => 1 + (z - 1) * .5; // cámara suave: el título nunca toca la firma
const shake = (T, t0, d = .45) => T > t0 && T < t0 + d ? .01 * Math.sin(T * 80) : 0;
// cierre nocturno: estrellas, monedas y tres personas
function closing(c, T, L, t0, t_cm, t_cc, t_end) {
  for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
  if (T > t_cm) tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 860, { size: 36, bg: C.gold, sc: pb(T, t_cm) });
  [[220, C.navy2, 1, 21], [540, YOU, 0, 5], [860, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1350, .8, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5 + .25 * Math.sin(T * 6)] : undefined }));
  const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1450, { size: 32, f: 'ui', col: C.chalk, al: ke, max: 980 });
  tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) }); }
function chip(c, x, y, s, sd, lab, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  for (let i = 0; i < 5; i++) for (const d of [-1, 1]) { const q = -88 + i * 44; ln(c, [[q, d * 120], [q, d * 160]], { w: 9, col: C.goldD, straight: true, seed: sd + i }); ln(c, [[d * 120, q], [d * 160, q]], { w: 9, col: C.goldD, straight: true, seed: sd + 9 + i }); }
  shp(c, R4(-122, -122, 244, 244), C.navy2, { sharp: true, w: 6, lc: C.ink, seed: sd + 20 }); shp(c, R4(-82, -82, 164, 164), C.navy, { sharp: true, w: 4, lc: C.gold, seed: sd + 21 });
  tx(c, lab, 0, 4, { size: 64, f: 'ui', col: C.gold, sh: null, max: 150 }); c.restore(); }
// línea de precio ilustrativa que se desploma al final
const DROP = [[110, 640], [210, 600], [310, 625], [410, 570], [510, 590], [600, 545], [690, 700], [770, 760], [850, 900], [950, 1010]];
function plunge(c, p, col) { const n = DROP.length - 1, u = p * n, k = Math.floor(u), pts = DROP.slice(0, k + 1); if (k < n) pts.push([lerp(DROP[k][0], DROP[k + 1][0], u - k), lerp(DROP[k][1], DROP[k + 1][1], u - k)]); if (pts.length > 1) ln(c, pts, { w: 12, col, straight: true, seed: 11 }); return pts[pts.length - 1]; }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_4 = As(s, 'cuatro coma'), t_q = As(s, '¿Qué pasó?'), t_v = As(s, 'Una votación'), t_i = As(s, 'por qué esto');
  hit(.05, 16, 'stamp'); hit(t_4 + .2, 26, 'impact'); hit(t_q + .1, 14, 'ping'); hit(t_v + .1, 18, 'stamp'); hit(t_i + .1, 12, 'whoosh');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[0, 1.08], [t_4, 1.0], [t_4 + .4, 1.08], [t_q, 1.0], [t_v + .3, 1.05], [t_i, 1.0]])) + .012 * Math.sin(L * 1.3) + shake(T, t_4 + .1));
    tx(c, 'NVIDIA CAYÓ', 540, 200, { size: 118, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 980 });
    pill(c, '−4,6 % EN UN DÍA', 540, 330, { size: 84, f: 'ui', col: PK, sc: 1 + settle(T, t_4 + .1, { amp: .16, freq: 4, decay: 5 }) });
    const e = plunge(c, .35 + .65 * pr(T, .1, Math.max(.8, t_4 - .1), easeIO), RED2);
    chip(c, e[0] - 40, Math.max(505, e[1] - 150) + 8 * Math.sin(T * 4), .55, 9801, 'CHIP', .2 * Math.sin(T * 3)); burst(c, 910, 900, T, t_4 + .1, { R: 380, col: RED2 });
    if (T > t_v) stamp(c, 'UNA VOTACIÓN', 390, 890, T, t_v, { size: 72, col: RED2, rot: -.05 }); else if (T > t_q) tag(c, '¿QUÉ PASÓ?', 350, 880, { size: 56, bg: C.goldL, sc: pb(T, t_q) });
    person(c, 190, 1395, .82, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_4 ? 'o' : 'flat', brow: 1, sweat: T > t_4 ? T : 0 });
    person(c, 900, 1395, .74, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'flat', armL: T > t_v ? [2.4, .4 + .2 * Math.sin(T * 6)] : undefined });
    src(c, 'Cierre del 22 de diciembre de 2026: US$134,93 · línea ilustrativa', 1450);
  }); }

// 2 · La ley: chips que no pasan a China; 331 a 0
if (has('ley')) { const s = 'ley', t0 = sec(s).t0, t_p = As(s, 'prohíbe'), t_c = As(s, 'los chips'), t_v = As(s, 'En la Cámara,'), t_3 = As(s, 'trescientos treinta');
  hit(t0 + .05, 12, 'whoosh'); hit(t_p + .1, 22, 'stamp'); hit(t_c + .1, 12, 'ping'); hit(t_v + .1, 12, 'whoosh'); hit(t_3 + .4, 24, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.05], [t_p, 1.0], [t_p + .4, 1.06], [t_v, 1.0], [t_3 + .5, 1.06]])) + .012 * Math.sin(L) + shake(T, t_p + .1));
    tx(c, 'LA LEY', 540, 200, { size: 110, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3) });
    tag(c, 'EE. UU.', 190, 310, { size: 42, bg: C.lav }); tag(c, 'CHINA', 890, 310, { size: 42, bg: C.goldL });
    for (let q = 0; q < 3; q++) { const ph = (T * .45 + q / 3) % 1, stop = T > t_p, lim = stop ? 330 : 800, x = 150 + (ph < .7 || !stop ? ph * 1.15 * lim : .8 * lim - (ph - .7) * 500), y = 510 + (stop && ph > .7 ? -90 * Math.sin((ph - .7) / .3 * Math.PI) : 0); chip(c, x, y, .42, 9820 + q * 30, 'IA', stop && ph > .7 ? (ph - .7) * 3 : 0); }
    ln(c, [[80, 600], [1000, 600]], { w: 6, straight: true, seed: 9840 });
    if (T > t_p - .15) { const d = pr(T, t_p - .15, .25, easeIn), yb = lerp(-300, 0, d); for (let i = 0; i < 6; i++) box(c, 590, 340 + i * 44 + yb, 60, 42, i % 2 ? '#FFFFFF' : RED2, 9850 + i); if (d > .9) stamp(c, 'PROHIBIDO', 560, 400, T, t_p + .1, { size: 74, col: RED2, rot: -.06 }); }
    if (T > t_c) tag(c, 'LOS CHIPS DE IA MÁS AVANZADOS', 540, 670, { size: 34, bg: C.paper, sc: pb(T, t_c) });
    // tablero de votos: 331 puntos
    const kv = pb(T, t0 + .5); if (kv > 0) { c.save(); c.translate(540, 900); c.scale(kv, kv); box(c, -430, -150, 860, 300, C.navy, 9870, C.gold);
      const n = Math.round(331 * pr(T, t_v, Math.max(.8, t_3 + .3 - t_v), easeIO)); for (let i = 0; i < 331; i++) { c.fillStyle = i < n ? '#7FE0A5' : 'rgba(255,255,255,.14)'; c.beginPath(); c.arc(-396 + (i % 37) * 22, -122 + Math.floor(i / 37) * 15, 5, 0, TAU); c.fill(); }
      tx(c, 'SÍ ' + n, -190, 82, { size: 84, f: 'ui', col: '#7FE0A5' }); tx(c, 'NO 0', 210, 82, { size: 84, f: 'ui', col: PK }); c.restore(); burst(c, 540, 900, T, t_3 + .4, { R: 460, col: GRN }); }
    person(c, 160, 1395, .72, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_3 ? 'o' : 'flat', armR: T > t_v ? [2.3, .4] : undefined });
    person(c, 920, 1395, .72, { seed: 23, shirt: C.lav, ...idle(T, 2), look: -1, mouth: 'flat' });
    src(c, 'Cámara de Representantes: 331-0 (21 dic 2026) · el Senado la aprobó por unanimidad (20 dic)', 1450);
  }); }

// 3 · El golpe al sector
if (has('golpe')) { const s = 'golpe', t0 = sec(s).t0, t_s = As(s, 'todo el sector:'), t_4 = As(s, 'cerca de cuatro');
  hit(t0 + .05, 14, 'whoosh'); hit(t_s + .1, 18, 'impact'); for (let i = 0; i < 4; i++) sfx(t_s + .3 + i * .22, 'ping'); hit(t_4 + .3, 26, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.05], [t_s, 1.0], [t_4, 1.0], [t_4 + .5, 1.08]])) + .012 * Math.sin(L) + shake(T, t_4 + .2));
    tx(c, 'CAYÓ TODO EL SECTOR', 540, 200, { size: 88, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    ln(c, [[80, 1040], [1000, 1040]], { w: 6, straight: true, seed: 9900 });
    for (let i = 0; i < 5; i++) { const tf = t_s + .2 + i * .22, u = pr(T, tf, .5, easeIn), x = 160 + i * 190; chip(c, x, lerp(500 + 14 * Math.sin(T * 3 + i), 950, u), .55, 9910 + i * 30, 'CHIP', u * (i % 2 ? .5 : -.4)); if (u > 0 && u < 1) lines(c, x, 950, T, tf + .45, { r: 60 }); }
    c.save(); c.translate(0, -90); if (T > t_s + .3) plunge(c, pr(T, t_s + .3, Math.max(.8, t_4 - t_s), easeIO), RED2); c.restore();
    if (T > t_4) { pill(c, '−4,57 %', 540, 640, { size: 130, f: 'ui', col: PK, sc: pb(T, t_4) * (1 + settle(T, t_4 + .2, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 540, 640, T, t_4 + .1, { R: 460, col: RED2 }); }
    tag(c, 'ÍNDICE DE FABRICANTES DE CHIPS', 540, 330, { size: 36, bg: C.paper, sc: pb(T, t0 + .1) });
    person(c, 190, 1395, .74, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'o', brow: 1, sweat: T });
    person(c, 890, 1395, .74, { seed: 21, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'o', armL: [2.5, .6 + .2 * Math.sin(T * 7)], armR: [2.5, .6] });
    src(c, 'Índice PHLX de semiconductores, cierre del 22 de diciembre de 2026', 1450);
  }); }

// 4 · Falta la firma: «ya veremos», 10 días
if (has('firma')) { const s = 'firma', t0 = sec(s).t0, t_f = As(s, 'la firma'), t_y = As(s, 'ya veremos.'), t_10 = As(s, 'diez días');
  hit(t0 + .05, 12, 'whoosh'); hit(t_f + .1, 14, 'ping'); hit(t_y + .1, 22, 'stamp'); hit(t_10 + .1, 20, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.05], [t_f, 1.0], [t_y + .3, 1.07], [t_10, 1.0], [t_10 + .4, 1.05]])) + .012 * Math.sin(L));
    tx(c, 'FALTA LA FIRMA', 540, 200, { size: 100, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    c.save(); c.translate(360, 600); c.rotate(-.03 + .01 * Math.sin(T * 2)); box(c, -230, -290, 460, 580, '#FFFFFF', 9950); tx(c, 'LEY', 0, -220, { size: 70, f: 'ui', col: C.ink }); for (let i = 0; i < 6; i++) ln(c, [[-170, -140 + i * 44], [170 - (i % 3) * 40, -140 + i * 44]], { w: 4, col: '#C9C3B5', straight: true, seed: 9955 + i });
    ln(c, [[-160, 210], [160, 210]], { w: 5, straight: true, seed: 9965 }); tx(c, 'FIRMA: ¿?', 0, 250, { size: 32, f: 'ui', col: RED2 }); c.restore();
    // pluma suspendida sobre la línea
    const px = 360 + 110 * Math.sin(T * 1.7), py = 770 + 16 * Math.sin(T * 5); shp(c, [[px, py], [px + 24, py - 60], [px + 130, py - 230], [px + 160, py - 210], [px + 52, py - 44]], C.gold, { sharp: true, w: 5, lc: C.ink, seed: 9970 });
    // calendario
    const kd = pb(T, t0 + .3); if (kd > 0) { c.save(); c.translate(800, 760); c.scale(kd * (T > t_10 ? 1 + settle(T, t_10, { amp: .16, freq: 4, decay: 5 }) : 1), kd); box(c, -160, -170, 320, 340, '#FFFFFF', 9980); box(c, -160, -170, 320, 80, RED2, 9981); tx(c, 'PLAZO', 0, -128, { size: 44, f: 'ui', col: '#FFFFFF' }); tx(c, T > t_10 ? '10' : '?', 0, 0, { size: 150, f: 'ui', col: C.ink }); tx(c, 'DÍAS', 0, 115, { size: 48, f: 'ui', col: C.ink }); c.restore(); burst(c, 800, 760, T, t_10 + .1, { R: 320, col: RED2 }); }
    if (T > t_y) stamp(c, '«YA VEREMOS»', 735, 455, T, t_y, { size: 62, col: RED2, rot: .05 });
    person(c, 210, 1395, .74, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'flat', armR: [2.6, .5 + .2 * Math.sin(T * 3)] });
    person(c, 870, 1395, .74, { seed: 22, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_y ? 'o' : 'flat' });
    src(c, 'Declaración del 22 de diciembre de 2026 · al cierre de este video no la había firmado', 1450);
  }); }

// 5 · La cuenta: $1 millón en una acción vs. repartido
if (has('cuenta')) { const s = 'cuenta', t0 = sec(s).t0, t_e = As(s, 'Ejemplo:'), t_46 = As(s, 'cuarenta y seis'), t_r = As(s, 'repartido'), t_42 = As(s, 'cuatro mil');
  hit(t0 + .05, 12, 'whoosh'); hit(t_e + .1, 12, 'ping'); hit(t_46 + .3, 26, 'impact'); hit(t_r + .1, 12, 'whoosh'); hit(t_42 + .3, 20, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.05], [t_e, 1.0], [t_46, 1.0], [t_46 + .4, 1.07], [t_r, 1.0], [t_42 + .5, 1.05]])) + .012 * Math.sin(L) + shake(T, t_46 + .2));
    tx(c, 'EL MISMO MILLÓN', 540, 200, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    tag(c, 'EJEMPLO · LO QUE PERDÍAS EN UN DÍA', 540, 290, { size: 34, bg: C.goldL, sc: pb(T, t0 + .1) });
    ln(c, [[80, 440], [1000, 440]], { w: 6, straight: true, seed: 10000 });
    // barras hacia abajo, a la misma escala
    const H1 = 460, p1 = pr(T, t_46 - .2, .7, easeIn), p2 = pr(T, t_42 - .1, .5, easeIO);
    if (p1 > 0) box(c, 160, 440, 280, H1 * p1, PK, 10010); if (p2 > 0) box(c, 640, 440, 280, H1 * .42 / 4.6 * p2, MT, 10011);
    chip(c, 300, 440 + H1 * p1 + 95 + 6 * Math.sin(T * 3), .52, 10020, 'NVDA', .06 * Math.sin(T * 2));
    const kr = pb(T, Math.min(t_r, t0 + 1.2)); if (kr > 0) for (let i = 0; i < 40; i++) { const x = 625 + (i % 8) * 40, y = 530 + Math.floor(i / 8) * 40 + 4 * Math.sin(T * 3 + i) + (T > t_42 ? H1 * .42 / 4.6 * p2 * .3 : 0); box(c, x, y, 32 * Math.min(1, kr), 32 * Math.min(1, kr), [C.gold, C.lav, MT, C.goldL, PK][i % 5], 10030 + i); }
    tag(c, 'TODO EN NVIDIA', 300, 380, { size: 34, bg: C.paper, sc: pb(T, t0 + .3) }); tag(c, 'S&P 500', 780, 380, { size: 34, bg: C.paper, sc: pb(T, t0 + .5) });
    if (T > t_46) { pill(c, '−$46.000', 300, 650, { size: 74, f: 'ui', col: PK, sc: pb(T, t_46) * (1 + settle(T, t_46 + .2, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 300, 650, T, t_46 + .1, { R: 360, col: RED2 }); }
    if (T > t_42) { pill(c, '−$4.200', 780, 830, { size: 74, f: 'ui', col: MT, sc: pb(T, t_42) * (1 + settle(T, t_42 + .2, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 780, 830, T, t_42 + .1, { R: 340, col: GRN }); }
    person(c, 540, 1395, .74, { seed: 5, shirt: YOU, ...idle(T), look: T > t_r ? 1 : -1, mouth: T > t_42 ? 'smile' : T > t_46 ? 'o' : 'flat', brow: T > t_46 && T < t_r ? 1 : 0, [T > t_r ? 'armR' : 'armL']: [2.0, .3] });
    src(c, 'Hipotético, sin contar el dólar ni comisiones · Nvidia −4,6 % · S&P 500 −0,42 % (22 dic 2026)', 1450);
  }); }

// 6 · Lección
if (has('leccion')) { const s = 'leccion', t0 = sec(s).t0, t_n = As(s, 'no evita'), t_u = As(s, 'una sola noticia');
  hit(t0 + .05, 12, 'whoosh'); hit(t_n + .1, 16, 'stamp'); hit(t_u + .1, 22, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.05], [t_n, 1.0], [t_u, 1.0], [t_u + .4, 1.07]])) + .012 * Math.sin(L) + shake(T, t_u + .1));
    tx(c, 'DIVERSIFICAR', 540, 200, { size: 112, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    if (T > t_n) tag(c, 'NO EVITA LAS CAÍDAS', 540, 310, { size: 46, bg: PK, sc: pb(T, t_n) });
    // el periódico golpea la torre única (cae) y a la torre repartida solo le tumba un bloque
    const u = pr(T, t_u - .3, .4, easeIn), f = pr(T, t_u + .1, .5, easeIn);
    ln(c, [[80, 1010], [1000, 1010]], { w: 6, straight: true, seed: 10100 });
    c.save(); c.translate(180, 1010); c.rotate(-f * 1.35); box(c, -80, -430, 160, 430, PK, 10110); tx(c, '1 ACCIÓN', 0, -215, { size: 34, f: 'ui', col: C.ink, max: 140 }); c.restore();
    for (let i = 0; i < 20; i++) { const fly = i === 17 ? f : 0; c.save(); c.translate(670 + (i % 4) * 88 + fly * 260, 966 - Math.floor(i / 4) * 86 - fly * 120 + (fly ? 0 : 2 * Math.sin(T * 3 + i))); c.rotate(fly * 2); box(c, -40, -40, 80, 80, [C.gold, C.lav, MT, C.goldL][(i * 3) % 4], 10120 + i); c.restore(); }
    tag(c, 'MUCHAS EMPRESAS', 800, 500, { size: 34, bg: C.paper, sc: pb(T, t0 + .3) });
    newspaper(c, lerp(450, 330, u), lerp(580, 700, u) + 10 * Math.sin(T * 3), 250, 180, .1 + u * -.5, { title: 'NOTICIA', seed: 10150 }); burst(c, 280, 720, T, t_u + .1, { R: 340, col: RED2 });
    person(c, 540, 1395, .76, { seed: 5, shirt: YOU, ...idle(T), look: T > t_u ? 1 : -1, mouth: T > t_u + .4 ? 'smile' : 'flat', armR: T > t_u ? [2.2, .3] : undefined });
    src(c, 'Diversificar reduce el peso de cada empresa; no elimina el riesgo de pérdida', 1450);
  }); }

// 7 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_a = As(s, 'una sola acción?'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 14, 'whoosh'); hit(t_a + .1, 18, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿CUÁNTO TIENES EN', 540, 200, { size: 88, col: C.chalk, sh: C.goldD, clipP: pr(T, t0 - .2, .5, easeIO), max: 1000 });
    tx(c, 'UNA SOLA ACCIÓN?', 540, 310, { size: 100, col: C.gold, sh: C.goldD, clipP: pr(T, t0 + .2, .5, easeIO), max: 1000 });
    ['100 %', 'LA MITAD', 'UN POCO'].forEach((w, i) => { const on = T > t_a + .4 && Math.floor((T - t_a) * 1.5) % 3 === i; pill(c, w, 215 + i * 325, 580 + 12 * Math.sin(T * 2 + i), { size: 48, f: 'ui', col: on ? C.navy : C.gold, bg: on ? C.gold : C.navy, sc: pb(T, t0 + .5 + i * .15) * (on ? 1.12 : 1) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { const t = As('gancho', 'Una votación'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; }
startFilm('nvidia_ley_chips', cover);
