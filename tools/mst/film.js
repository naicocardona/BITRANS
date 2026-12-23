// TITÁN · «¿Cuánta plata necesitas para ganarte un mínimo sin trabajar?» (miércoles 23 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes y cuentas: entregas/titan/minimo_sin_trabajar/guiones.py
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
function pile(c, x, y, n, T, t0, sd) { for (let i = 0; i < n; i++) { const k = pr(T, t0 + i * .05, .3, easeIn); if (k <= 0) continue; const row = Math.floor(i / 7), q = i % 7; c.save(); c.translate(x + (q - 3) * 82 + (row % 2) * 24, y - row * 44 - (1 - k) * 500); box(c, -46, -22, 92, 44, i % 3 ? MT : '#D7F5E2', sd + i); c.fillStyle = GRN; c.beginPath(); c.arc(0, 0, 11, 0, TAU); c.fill(); c.restore(); } }
function hammock(c, x, y, T) { const sw = 14 * Math.sin(T * 1.6); ln(c, [[x - 260, y - 150], [x - 260, y + 150]], { w: 14, col: C.goldD, straight: true, seed: 1 }); ln(c, [[x + 260, y - 150], [x + 260, y + 150]], { w: 14, col: C.goldD, straight: true, seed: 2 });
  c.save(); c.translate(x + sw, y - 6); c.rotate(-Math.PI / 2 + .06 * Math.sin(T * 1.6)); person(c, 0, 165, .82, { seed: 5, shirt: YOU, blink: true, mouth: 'smile', armL: [2.7, .5], armR: [.3, .2] }); c.restore();
  shp(c, [[x - 258, y - 60], [x - 120 + sw, y + 30], [x + sw, y + 52], [x + 120 + sw, y + 30], [x + 258, y - 60], [x + 130 + sw, y + 88], [x + sw, y + 112], [x - 130 + sw, y + 88]], C.lav, { w: 5, lc: C.ink, seed: 3 }); }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'un salario mínimo'), t_s = As(s, 'sin trabajar,'), t_i = As(s, 'solo con'), t_1 = As(s, 'ciento sesenta');
  hit(.05, 16, 'stamp'); hit(t_m + .1, 14, 'ping'); hit(t_s + .1, 18, 'stamp'); hit(t_i + .1, 10, 'whoosh'); hit(t_1 + .4, 28, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[0, 1.08], [t_m, 1.0], [t_s + .3, 1.05], [t_1, 1.0], [t_1 + .5, 1.08]])) + .012 * Math.sin(L * 1.3) + shake(T, t_1 + .3));
    tx(c, 'UN MÍNIMO AL MES', 540, 200, { size: 96, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'SIN TRABAJAR', 540, 295, { size: 116, col: GRN, sh: C.goldL, sc: 1 + settle(T, t_s, { amp: .14, freq: 3, decay: 5 }), max: 1000 });
    if (T < t_1) pill(c, '¿CUÁNTO NECESITAS?', 540, 450, { size: 66, f: 'ui', sc: 1 + .03 * Math.sin(T * 5) }); else { pill(c, '$162 MILLONES', 540, 460, { size: 104, f: 'ui', sc: pb(T, t_1) * (1 + settle(T, t_1 + .3, { amp: .15, freq: 4, decay: 5 })) }); burst(c, 540, 460, T, t_1 + .2, { R: 520, col: GRN }); }
    for (let q = 0; q < 8; q++) { const ph = (T * .5 + q / 8) % 1; coin(c, 110 + q * 123, 540 + ph * 480, 24, Math.sin(ph * Math.PI)); }
    hammock(c, 540, 1090, T);
    if (T > t_i) tag(c, 'SOLO CON INTERESES', 540, 1310, { size: 42, bg: C.goldL, sc: pb(T, t_i) }); else if (T > t_m) tag(c, '$1.750.905 AL MES', 540, 1310, { size: 42, bg: C.paper, sc: pb(T, t_m) });
    src(c, 'Ejemplo: CDT al 13 % efectivo anual, antes de impuestos · mínimo 2026: $1.750.905', 1430);
  }); }

// 2 · La cuenta
if (has('cuenta')) { const s = 'cuenta', t0 = sec(s).t0, t_12 = As(s, 'por doce'), t_21 = As(s, 'veintiún'), t_c = As(s, 'un CDT'), t_1 = As(s, 'ciento sesenta'), t_im = As(s, 'Antes de');
  hit(t0 + .05, 12, 'whoosh'); hit(t_12 + .1, 12, 'ping'); hit(t_21 + .2, 18, 'impact'); hit(t_c + .1, 14, 'whoosh'); hit(t_1 + .4, 26, 'impact'); hit(t_im + .1, 16, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.05], [t_21, 1.0], [t_21 + .4, 1.05], [t_c, 1.0], [t_1 + .5, 1.07]])) + .012 * Math.sin(L) + shake(T, t_1 + .3));
    tx(c, 'LA CUENTA', 540, 200, { size: 110, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3) });
    const row = (y, a, b, t, col, sd, big) => { const k = pb(T, t); if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k); box(c, -460, -70, 920, 140, col, sd); tx(c, a, -430, 4, { size: 40, f: 'ui', col: C.ink, align: 'left' }); tx(c, b, 430, 4, { size: big || 60, f: 'ui', col: big ? GRN : C.ink, align: 'right' }); c.restore(); };
    row(360, 'MÍNIMO 2026', '$1.750.905', t0, '#FFFFFF', 10201); row(530, '× 12 MESES', T > t_21 ? '$21.010.860' : '…', Math.min(t_12, t0 + 1.4), C.goldL, 10202); row(700, '÷ 13 % ANUAL', 'CDT', t_c, C.lav, 10203); row(880, 'NECESITAS', T > t_1 ? '$161.622.000' : '¿CUÁNTO?', t0 + .7, '#FFFFFF', 10204, 74);
    burst(c, 540, 880, T, t_1 + .3, { R: 520, col: GRN }); burst(c, 760, 530, T, t_21 + .1, { R: 260 });
    if (T > t_im) stamp(c, 'ANTES DE IMPUESTOS', 540, 1030, T, t_im, { size: 56, col: RED2, rot: -.03 });
    person(c, 200, 1395, .8, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_1 ? 'o' : 'flat', armR: [2.3 + .1 * Math.sin(T * 4), .4] });
    for (let q = 0; q < 5; q++) coin(c, 560 + q * 95, 1300 + 26 * Math.sin(T * 3.5 + q), 34, pb(T, t0 + .4 + q * .1));
    src(c, 'Mínimo: Decreto 0159 de 2026 · CDT por encima del 13 % E.A. (Portafolio, 18 dic 2026)', 1450);
  }); }

// 3 · La trampa: la inflación se come el capital
if (has('trampa')) { const s = 'trampa', t0 = sec(s).t0, t_t = As(s, 'una trampa.'), t_g = As(s, 'te gastas'), t_i = As(s, 'Con la inflación'), t_10 = As(s, 'en diez años'), t_m = As(s, 'casi la mitad');
  hit(t0 + .05, 12, 'whoosh'); hit(t_t + .1, 24, 'stamp'); hit(t_g + .1, 12, 'ping'); hit(t_i + .1, 14, 'whoosh'); hit(t_10 + .1, 12, 'ping'); hit(t_m + .2, 26, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.05], [t_t + .3, 1.08], [t_g, 1.0], [t_10, 1.0], [t_m + .4, 1.07]])) + .012 * Math.sin(L) + shake(T, t_t + .1) + shake(T, t_m + .1));
    tx(c, 'HAY UNA TRAMPA', 540, 200, { size: 104, col: RED2, sh: C.goldL, sc: pb(T, t0 - .3) * (1 + settle(T, t_t, { amp: .12, freq: 4, decay: 5 })), max: 1000 });
    tag(c, 'LO QUE COMPRAN TUS $162 MILLONES', 540, 310, { size: 38, bg: C.goldL, sc: pb(T, t0 + .1) });
    // carrito lleno que se va vaciando
    const p = pr(T, t_i, Math.max(1.5, t_m - t_i), easeIO), left = 1 - .473 * p, yr = Math.round(10 * p), n = 20;
    for (let i = 0; i < n; i++) { const gone = i >= Math.round(n * left), kin = pb(T, t0 + .15 + i * .03); const x = 330 + (i % 5) * 105, y = 790 - Math.floor(i / 5) * 88; if (!gone && kin > 0) { c.save(); c.translate(x, y + 3 * Math.sin(T * 3 + i)); c.scale(kin, kin); box(c, -45, -38, 90, 76, [C.gold, MT, C.lav, PK, '#FFFFFF'][(i * 3) % 5], 10300 + i); c.restore(); } else if (gone) { c.save(); c.globalAlpha = .35; ln(c, R4(x - 42, y - 36, 84, 72).concat([[x - 42, y - 36]]), { w: 3, straight: true, col: '#A39C8C', seed: 10330 + i }); c.restore(); } }
    ln(c, [[180, 470], [250, 470], [290, 850], [820, 850], [870, 480]], { w: 10, straight: true, seed: 10350 }); for (const x of [370, 750]) { ring(c, x, 910, 32, 32, 1, { col: C.ink, w: 8, seed: 10360 }); }
    pill(c, 'AÑO ' + yr, 540, 1010, { size: 60, f: 'ui', sc: pb(T, t0 + .4) });
    if (T > t_m) { pill(c, 'PIERDEN CASI LA MITAD', 540, 600, { size: 68, f: 'ui', col: PK, sc: pb(T, t_m) * (1 + settle(T, t_m + .2, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 540, 600, T, t_m + .1, { R: 460, col: RED2 }); }
    person(c, 170, 1395, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_i ? 'o' : 'smile', brow: T > t_i ? 1 : 0, sweat: T > t_i ? T : 0 });
    const kp = pb(T, Math.min(t_i, t0 + 2.5)); if (kp > 0) { arrow(c, [420, 1220], [920, 1090], pr(T, t_i, .8), { col: RED2, w: 12, seed: 10370, bend: 10 }); tag(c, 'INFLACIÓN 6,62 % ANUAL', 680, 1300, { size: 38, bg: PK, sc: kp }); }
    src(c, 'Si la inflación siguiera en 6,62 % (DANE, nov 2026), en 10 años comprarían el 53 % de lo de hoy', 1450);
  }); }

// 4 · La cifra real: 351 millones
if (has('real')) { const s = 'real', t0 = sec(s).t0, t_r = As(s, 'reinvertir'), t_c = As(s, 'la cifra'), t_3 = As(s, 'trescientos cincuenta');
  hit(t0 + .05, 12, 'whoosh'); hit(t_r + .1, 14, 'ping'); hit(t_c + .1, 14, 'whoosh'); hit(t_3 + .4, 28, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.05], [t_r, 1.0], [t_3, 1.0], [t_3 + .5, 1.08]])) + .012 * Math.sin(L) + shake(T, t_3 + .3));
    tx(c, 'LA CIFRA CAMBIA', 540, 200, { size: 100, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .3), max: 1000 });
    const base = 1040, p = pr(T, t_c, Math.max(.8, t_3 + .3 - t_c), easeIO); ln(c, [[120, base], [960, base]], { w: 6, straight: true, seed: 10400 });
    box(c, 200, base - 162 * 1.5, 260, 162 * 1.5, PK, 10401); const h2 = lerp(162, 351, p) * 1.5; box(c, 620, base - h2, 260, h2, MT, 10402);
    pill(c, '$162 M', 330, base - 162 * 1.5 - 60, { size: 58, f: 'ui', col: PK, sc: pb(T, t0) }); pill(c, '$' + Math.round(lerp(162, 351, p)) + ' M', 750, base - h2 - 75, { size: T > t_3 ? 84 : 58, f: 'ui', col: MT, sc: pb(T, t0 + .2) * (1 + settle(T, t_3 + .3, { amp: .15, freq: 4, decay: 5 })) }); burst(c, 750, base - h2 - 75, T, t_3 + .3, { R: 420, col: GRN });
    tag(c, 'TE GASTAS TODO', 320, base + 50, { size: 30, bg: C.paper, sc: pb(T, t0 + .1) }); tag(c, 'REINVIERTES UNA PARTE', 760, base + 50, { size: 30, bg: C.paper, sc: pb(T, t0 + .3) });
    if (T > t_r) for (let q = 0; q < 4; q++) { const ph = (T * .8 + q / 4) % 1; coin(c, 460 + 200 * ph, 700 - 140 * Math.sin(ph * Math.PI) , 24, 1); }
    person(c, 540, 1395, .6, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_3 ? 'o' : 'flat', brow: T > t_3 ? 1 : 0, armR: [2.1, .3] });
    src(c, 'Cuenta: 13 % anual menos inflación de 6,62 % ≈ 5,98 % real · ejemplo antes de impuestos', 1450);
  }); }

// 5 · El camino: colchón 45 años vs. invertidos 17,5
if (has('camino')) { const s = 'camino', t0 = sec(s).t0, t_e = As(s, 'Mira este'), t_co = As(s, 'debajo del'), t_45 = As(s, 'cuarenta y cinco'), t_i = As(s, 'Invertidos'), t_17 = As(s, 'diecisiete');
  hit(t0 + .05, 14, 'stamp'); hit(t_e + .1, 12, 'ping'); hit(t_co + .1, 12, 'whoosh'); hit(t_45 + .3, 24, 'impact'); hit(t_i + .1, 14, 'whoosh'); hit(t_17 + .4, 26, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, zk(key(T, [[t0, 1.06], [t_e, 1.0], [t_45, 1.0], [t_45 + .5, 1.06], [t_i, 1.0], [t_17 + .5, 1.07]])) + .012 * Math.sin(L) + shake(T, t_45 + .2));
    tx(c, T < t_e ? '¿IMPOSIBLE?' : '$300.000 AL MES', 540, 200, { size: 104, col: C.ink, sh: C.goldL, sc: T < t_e ? pb(T, t0 - .3) : pb(T, t_e), max: 1000 });
    tag(c, 'EJEMPLO · HASTA LLEGAR A $162 MILLONES', 540, 300, { size: 36, bg: C.goldL, sc: pb(T, t0 + .1) });
    // dos pistas: 45 años vs 17,5 años, misma escala
    const X0 = 130, SC1 = 820 / 45, track = (y, yrs, p, col, sd, seed) => { ln(c, [[X0, y], [950, y]], { w: 6, straight: true, seed: sd }); for (let i = 0; i <= 9; i++) ln(c, [[X0 + i * 5 * SC1, y - 12], [X0 + i * 5 * SC1, y + 12]], { w: 4, straight: true, seed: sd + i }); if (p > 0) box(c, X0, y - 14, yrs * SC1 * p, 28, col, sd + 20); person(c, X0 + yrs * SC1 * p, y - 12, .55, { seed: 5, shirt: YOU, old: p > .8 && yrs > 40, ...idle(T), look: 1, walk: p > 0 && p < 1 ? T * 9 : undefined, mouth: yrs > 40 && p >= 1 ? 'flat' : 'smile' }); };
    const p1 = pr(T, t_co, Math.max(1, t_45 + .3 - t_co), easeIO), p2 = pr(T, t_i, Math.max(1, t_17 + .4 - t_i), easeIO);
    tag(c, 'DEBAJO DEL COLCHÓN', 330, 400, { size: 36, bg: PK, sc: pb(T, Math.min(t_co, t0 + .4)) }); track(680, 45, p1, PK, 10500);
    tag(c, 'INVERTIDOS AL 10 % ANUAL', 370, 810, { size: 36, bg: MT, sc: pb(T, t0 + .7) }); track(1090, 17.51, p2, MT, 10540);
    if (T > t_45) { pill(c, '45 AÑOS', 560, 560, { size: 92, f: 'ui', col: PK, sc: pb(T, t_45) * (1 + settle(T, t_45 + .2, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 560, 560, T, t_45 + .1, { R: 420, col: RED2 }); }
    if (T > t_17) { pill(c, '17 AÑOS Y MEDIO', 785, 970, { size: 50, f: 'ui', col: MT, sc: pb(T, t_17) * (1 + settle(T, t_17 + .3, { amp: .14, freq: 4, decay: 5 })) }); burst(c, 785, 970, T, t_17 + .2, { R: 420, col: GRN }); }
    for (let q = 0; q < 9; q++) coin(c, 150 + q * 97, 1270 + 26 * Math.sin(T * 3 + q * .8), 32, pb(T, t0 + .3 + q * .06));
    src(c, 'Hipotético: 10 % efectivo anual constante, antes de impuestos y costos · no es una promesa', 1430);
  }); }

// 6 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_q = As(s, '¿Con cuánto'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 14, 'whoosh'); hit(t_q + .1, 18, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    if (T < t_q - .1) { tx(c, 'LA DIFERENCIA', 540, 200, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, t0 - .2, .5, easeIO), max: 1000 }); tx(c, 'ES EL TIEMPO', 540, 310, { size: 108, col: C.gold, sh: C.goldD, clipP: pr(T, t0 + .3, .5, easeIO), max: 1000 }); }
    else { tx(c, '¿CON CUÁNTO AL MES', 540, 200, { size: 88, col: C.chalk, sh: C.goldD, sc: pb(T, t_q - .1), max: 1000 }); tx(c, 'VIVIRÍAS SIN TRABAJAR?', 540, 310, { size: 92, col: C.gold, sh: C.goldD, sc: pb(T, t_q), max: 1000 }); }
    ring(c, 540, 580, 130, 130, 1, { col: C.gold, w: 10, seed: 10600 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ln(c, [[540 + Math.cos(a) * 104, 580 + Math.sin(a) * 104], [540 + Math.cos(a) * 118, 580 + Math.sin(a) * 118]], { w: 5, col: C.chalk, straight: true, seed: i }); }
    for (const [a, r, w] of [[T * 2.4, 95, 7], [T * .4, 62, 11]]) ln(c, [[540, 580], [540 + Math.cos(a) * r, 580 + Math.sin(a) * r]], { w, col: C.chalk, straight: true, taper: 0, seed: 3 });
    for (const d of [-1, 1]) for (let q = 0; q < 3; q++) coin(c, 540 + d * (230 + q * 95), 580 + 26 * Math.sin(T * 3 + q + d), 34, pb(T, t0 + .3 + q * .1));
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { const t = As('gancho', 'ciento sesenta'); drawScene(c, SC[0], Math.min(t + 1.3, SC[0].t1 - .05)); resetT(c); INKC = C.ink; }
startFilm('minimo_sin_trabajar', cover);
