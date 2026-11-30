// TITÁN · «La natillera: ¿quién responde por tu plata?» · Short (sh) y TikTok (tk) · kit híbrido con varios personajes · línea B · plata del día a día
// Supersociedades (ABC de la captación ilegal, 2018): natilleras y cadenas son ahorro informal sin regulación que las ampare. Fogafín: hasta $50 millones por persona y por entidad inscrita.
// EJEMPLO HIPOTÉTICO: $50.000 cada quincena × 24 = $1.200.000. Sin acusar a nadie.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
function src(c, s, y = 1312) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const GRP = [[150, 9, C.vio], [330, 3, C.navy], [750, 7, C.lav], [930, 2, '#3B4466']];

// ---------- piezas ----------
function bubble(c, s, x, y, k, o = {}) { if (k <= 0) return; const w = tw(c, s, { size: o.size || 44, f: 'hand' }) + 70, h = (o.size || 44) * 1.9;
  c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, [[(o.tail ?? 0) - 18, h / 2 - 6], [(o.tail ?? 0) + 18, h / 2 - 6], [(o.tail ?? 0) * 1.4, h / 2 + 46]], o.bg || C.paper, { w: 4, lc: C.ink, seed: 9101 });
  shp(c, blob(0, 0, w / 2, h / 2, o.seed ?? 9102, { n: 30, amp: .03 }), o.bg || C.paper, { w: 4, lc: C.ink, seed: o.seed ?? 9102 });
  tx(c, s, 0, 3, { size: o.size || 44, f: 'hand', col: o.col || C.ink, sh: null }); c.restore(); }
function coin(c, x, y, r = 24) { c.fillStyle = C.gold; c.beginPath(); c.ellipse(x, y, r, r * .42, 0, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 3; c.stroke(); }
function jar(c, x, y, s, fill, seed, label) { c.save(); c.translate(x, y); c.scale(s, s); const h = 220 * fill;
  if (h > 0) shp(c, R4(-100, 130 - h, 200, h), '#F2E3B3', { sharp: true, line: false }); for (let k = 0; k < Math.floor(fill * 9); k++) coin(c, -60 + (k % 3) * 60, 110 - Math.floor(k / 3) * 40, 24);
  c.save(); c.globalAlpha = .35; shp(c, R4(-110, -110, 220, 250), '#DCEFF5', { w: 6, lc: C.ink, seed }); c.restore(); ln(c, R4(-110, -110, 220, 250), { w: 6, col: C.ink, close: true, seed });
  shp(c, R4(-80, -140, 160, 36), C.goldD, { sharp: true, w: 4, lc: C.ink, seed: seed + 1 }); if (label) tag(c, label, 0, 0, { size: 26, bg: C.paper, rot: 0 }); c.restore(); }
function envelope(c, x, y, s, rot, seed) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shp(c, R4(-70, -45, 140, 90), C.paper, { sharp: true, w: 4, lc: C.ink, seed });
  ln(c, [[-70, -45], [0, 10], [70, -45]], { w: 4, straight: true, seed: seed + 1 }); tx(c, '$', 0, 22, { size: 30, f: 'ui', col: C.goldD, sh: null }); c.restore(); }
function shield(c, x, y, s, k = 1, label) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  shp(c, [[0, -150], [130, -100], [115, 60], [0, 150], [-115, 60], [-130, -100]], '#7FBF8E', { w: 6, lc: C.ink, seed: 9300, hatch: shade('#7FBF8E', .6), hal: .2 });
  ln(c, [[-50, 0], [-10, 45], [60, -50]], { w: 14, col: C.paper, seed: 9301 }); if (label) tx(c, label, 0, 190, { size: 30, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function bank(c, x, y, s, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  shp(c, [[-230, -150], [0, -270], [230, -150]], C.paper, { w: 5, lc: C.ink, seed: 9400 }); shp(c, R4(-240, -150, 480, 36), C.goldL, { sharp: true, w: 5, lc: C.ink, seed: 9401 });
  for (let i = 0; i < 5; i++) shp(c, R4(-200 + i * 90, -110, 40, 180), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 9410 + i });
  shp(c, R4(-260, 70, 520, 40), C.goldL, { sharp: true, w: 5, lc: C.ink, seed: 9420 }); tx(c, 'BANCO', 0, -195, { size: 34, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function suitcase(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-60, -45, 120, 90), '#8C5E31', { sharp: true, w: 4, lc: C.ink, seed: 9500 }); ln(c, [[-20, -45], [-20, -65], [20, -65], [20, -45]], { w: 5, straight: true, seed: 9501 }); c.restore(); }
function hipo(c, y = 330, k = 1) { tag(c, 'EJEMPLO HIPOTÉTICO', 540, y, { size: 26, bg: C.paper, sc: k }); }

// ================= escenas =================
// 1 · Gancho: el reparto de diciembre: sobres que vuelan · ¿quién responde?
if (has('gancho')) { const s = 'gancho', t_r = As(s, 'se reparten'), t_q = As(s, 'quién responde?');
  hit(.05, 8, 'stamp'); hit(t_r + .2, 10, 'ping'); hit(t_q, 16, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 960], [t_q, 960], [t_q + .6, 930]]), key(T, [[0, 1.0], [t_q, 1.0], [t_q + .6, 1.06]]) + .01 * Math.sin(L * 1.3));
    tx(c, 'LA NATILLERA', 540, 190, { size: 110, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }) });
    tx(c, '¿QUIÉN RESPONDE?', 540, 305, { size: 90, col: C.red, sh: C.ink, sc: pb(T, t_q - .1), max: 1000 });
    jar(c, 540, 760, 1.15, .75, 9600, 'NATILLERA');
    for (let k = 0; k < 4; k++) { const u = pr(T, t_r + .2 + k * .25, .7, easeIO); if (u <= 0) continue; const [gx] = GRP[k]; envelope(c, lerp(540, gx, u), lerp(700, 1050, u) - Math.sin(u * Math.PI) * 220, .9, u * 2 * (k % 2 ? 1 : -1), 9610 + k * 3); }
    GRP.forEach(([x, sd, sh], i) => person(c, x, 1440, .85, { seed: sd, shirt: sh, flip: x > 540, ...idle(T, i), look: x > 540 ? -1 : 1, mouth: T > t_q ? 'o' : 'grin', armR: T > t_r + .8 && T < t_q ? [2.4, .4] : undefined }));
    if (T > t_q) lines(c, 540, 450, T, t_q);
  }); }

// 2 · TikTok · Qué es: ahorro entre amigos, familia o compañeros; funciona por confianza
if (has('que')) { const s = 'que', t_a = As(s, 'entre amigos,'), t_c = As(s, 'por confianza,'), t_b = As(s, 'sale bien.');
  hit(t_a + .1, 8, 'ping'); hit(t_c + .1, 12, 'stamp'); hit(t_b + .1, 8, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, 1.0 + .012 * Math.sin(L));
    tx(c, '¿QUÉ ES?', 540, 200, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    [['AMIGOS', -.04], ['FAMILIA', .03], ['TRABAJO', -.02]].forEach(([w, r], k) => tag(c, w, 240 + k * 300, 330, { size: 32, bg: [C.lav, C.goldL, '#CFE8D5'][k], sc: pb(T, t_a + k * .3), rot: r }));
    // mesa con libreta y frasco
    shp(c, R4(140, 980, 800, 50), '#A8743F', { sharp: true, w: 5, lc: C.ink, seed: 9700 });
    jar(c, 380, 840, .8, .6, 9710);
    c.save(); c.translate(700, 940); c.rotate(-.05); shp(c, R4(-120, -70, 240, 140), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 9720 }); tx(c, 'CUOTAS', 0, -40, { size: 28, f: 'ui', col: C.ink, sh: null });
    for (let i = 0; i < 4; i++) { tx(c, '✓', -80 + i * 50, 20, { size: 34, f: 'ui', col: C.green, sh: null, al: pr(T, sec(s).t0 + .5 + i * .3) }); } c.restore();
    GRP.forEach(([x, sd, sh], i) => person(c, x, 1440, .85, { seed: sd, shirt: sh, flip: x > 540, ...idle(T, i), look: x > 540 ? -1 : 1, mouth: 'smile' }));
    stamp(c, 'CONFIANZA', 540, 560, T, t_c + .1, { size: 70, col: C.goldD, rot: -.04 });
    tag(c, 'MUCHAS VECES SALE BIEN', 540, 690, { size: 30, bg: '#CFE8D5', sc: pb(T, t_b) });
  }); }

// 3 · Riesgo: sin vigilancia y sin seguro (quien la maneja se va / le roban)
if (has('riesgo')) { const s = 'riesgo', t_v = As(s, 'no está vigilada'), t_f = As(s, 'se va,'), t_r = As(s, 'le roban'), t_s = As(s, 'no hay seguro');
  hit(t_v + .2, 14, 'stamp'); hit(t_f + .1, 10, 'impact'); hit(t_r + .1, 12, 'impact'); hit(t_s + .2, 16, 'stamp');
  scene(s, TK ? 'drop' : 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_s, 1.0], [t_s + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'EL RIESGO', 540, 200, { size: 110, col: C.red, sh: C.ink, sc: pb(T, sec(s).t0 - .3) });
    stamp(c, 'SIN VIGILANCIA', 300, 380, T, t_v + .2, { size: 44, col: C.red, rot: -.05 });
    // la persona que maneja la natillera se aleja con una maleta
    const g = pr(T, t_f, 1.6, x => x); jar(c, 300, 760, .9, .7, 9800);
    person(c, lerp(560, 940, g), 1200, .9, { seed: 13, shirt: C.navy, walk: T > t_f && g < 1 ? T * 8 : undefined, look: 1, mouth: 'flat', armR: [.3, .2], prop: (cc, hL, hR) => suitcase(cc, hR[0] + 20, hR[1] + 30, .8) });
    if (T > t_r) { tag(c, '¿Y SI LE ROBAN?', 760, 620, { size: 34, bg: '#FFD3CB', sc: pb(T, t_r), rot: .04 }); }
    stamp(c, 'SIN SEGURO QUE RESPONDA', 540, 1080, T, t_s + .2, { size: 50, col: C.red, rot: -.03 });
    src(c, 'Superintendencia de Sociedades · ABC de la captación ilegal', 1170);
    person(c, 140, 1460, .65, { seed: 9, shirt: C.vio, ...idle(T), look: 1, mouth: 'o', brow: 1, sweat: T > t_r ? T : 0 });
  }); }

// 4 · Ejemplo hipotético: $50.000 cada quincena → $1.200.000 en juego
if (has('ejemplo')) { const s = 'ejemplo', t_e = As(s, 'Ejemplo hipotético:'), t_5 = As(s, 'cincuenta mil'), t_1 = As(s, 'Un millón doscientos'), t_p = TK ? As(s, 'los pierde todos.') : As(s, 'en juego.');
  hit(t_e + .1, 12, 'stamp'); hit(t_5 + .2, 8, 'ping'); hit(t_1 + .3, 16, 'impact'); hit(t_p + .1, 14, 'stamp');
  scene(s, TK ? 'iris' : 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 940], [t_1, 940], [t_1 + .6, 980]]), key(T, [[0, 1.0], [t_1, 1.0], [t_1 + .6, 1.05]]) + .012 * Math.sin(L));
    tx(c, TK ? 'CARLOS Y SU NATILLERA' : 'TODO EL AÑO', 540, 200, { size: 76, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 }); hipo(c, 310);
    pill(c, '$50.000 CADA QUINCENA', 540, 430, { size: 44, f: 'ui', col: C.gold, sc: pb(T, t_5) });
    // 24 quincenas que se llenan
    const n = Math.floor(24 * pr(T, t_5 + .3, Math.max(1.2, t_1 - t_5 - .3), x => x));
    for (let k = 0; k < 24; k++) { const x = 170 + (k % 8) * 106, y = 560 + Math.floor(k / 8) * 110; shp(c, R4(x - 44, y - 40, 88, 80), k < n ? '#F2E3B3' : C.paper, { sharp: true, w: 3, lc: C.ink, seed: 9900 + k });
      if (k < n) coin(c, x, y + 4, 22); }
    if (T > t_1) { pill(c, '$1.200.000', 540, 960, { size: 76, f: 'ui', col: C.gold, sc: pb(T, t_1 + .2) }); burst(c, 540, 960, T, t_1 + .3, { R: 200 }); }
    stamp(c, TK ? 'SI SE PIERDE, SE PIERDE TODO' : 'EN JUEGO', 540, 1110, T, t_p + .1, { size: TK ? 44 : 60, col: C.red, rot: -.03 });
    person(c, 950, 1460, .6, { seed: 5, shirt: C.gold, flip: true, ...idle(T), look: -1, mouth: T > t_p ? 'o' : 'smile', brow: T > t_p ? 1 : 0 });
  }); }

// 5 · En un banco o entidad inscrita en Fogafín: seguro de depósitos hasta $50 millones
if (has('banco')) { const s = 'banco', t_b = As(s, 'un banco'), t_f = As(s, 'Fogafín,'), t_5 = As(s, 'cincuenta millones');
  hit(t_b + .1, 10, 'impact'); hit(t_f + .2, 12, 'stamp'); hit(t_5 + .3, 16, 'impact');
  scene(s, TK ? 'wipe' : 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_5, 1.0], [t_5 + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'EN CAMBIO…', 540, 200, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    bank(c, 330, 720, .85, pb(T, t_b - .2));
    shield(c, 800, 640, .9, pb(T, t_f), 'FOGAFÍN');
    pill(c, 'SEGURO DE DEPÓSITOS', 540, 960, { size: 40, f: 'ui', sc: pb(T, t_f + .4) });
    pill(c, 'HASTA $50 MILLONES', 540, 1070, { size: 60, f: 'ui', col: C.gold, sc: pb(T, t_5 + .3) }); burst(c, 540, 1070, T, t_5 + .4, { R: 200 });
    if (TK) tag(c, 'POR PERSONA Y POR ENTIDAD', 540, 1170, { size: 28, bg: C.paper, sc: pb(T, t_5 + 1.2) });
    src(c, 'Fogafín · entidades inscritas (bancos y otras vigiladas por la Superfinanciera)', 1250);
    person(c, 950, 1460, .6, { seed: 9, shirt: C.vio, flip: true, ...idle(T), look: -1, mouth: T > t_5 ? 'grin' : 'smile' });
  }); }

// 6 · TikTok · Ojo: recibir plata de mucha gente prometiendo ganancias puede ser captación ilegal
if (has('ojo')) { const s = 'ojo', t_m = As(s, 'mucha gente'), t_g = As(s, 'prometiendo ganancias,'), t_c = As(s, 'captación ilegal.'), t_s = As(s, 'Superintendencia de');
  hit(t_m + .1, 10, 'impact'); hit(t_g + .1, 10, 'ping'); hit(t_c + .1, 16, 'stamp'); hit(t_s + .1, 8, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_c, 1.0], [t_c + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'OJO', 540, 200, { size: 120, col: C.red, sh: C.ink, sc: pb(T, sec(s).t0 - .3) });
    // multitud pequeña (mucha gente)
    for (let k = 0; k < 14; k++) { const g = pb(T, t_m + k * .05); if (g <= 0) continue; person(c, 110 + (k % 7) * 145, 1060 + Math.floor(k / 7) * 150, .45 * g, { seed: 30 + k, shirt: [C.vio, C.navy, C.lav, '#3B4466'][k % 4], ...idle(T, k), look: 0, mouth: 'smile' }); }
    bubble(c, '¡ganancias seguras!', 540, 440, pb(T, t_g), { tail: 0, seed: 9951, bg: C.goldL, size: 52 });
    stamp(c, 'PUEDE SER CAPTACIÓN ILEGAL', 540, 640, T, t_c + .1, { size: 50, col: C.red, rot: -.03 });
    src(c, 'Superintendencia de Sociedades · ABC de la captación ilegal', 760);
  }); }

// 7 · Cierre (noche): no es desconfiar de todos, es saber qué riesgo corres
if (has('cierre')) { const s = 'cierre', t_d = As(s, 'desconfiar de todos'), t_r = As(s, 'qué riesgo corres.'), t_h = As(s, 'Haz tu cuenta.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_d + .1, 8, 'ping'); hit(t_r + .1, 12, 'stamp'); hit(t_h + .1, 14, 'stamp'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 420 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, 'NO ES DESCONFIAR DE TODOS', 540, 290, { size: 58, col: C.chalk, sh: C.goldD, clipP: pr(T, t_d - .3, .6, easeIO), max: 1000 });
    tx(c, 'ES SABER QUÉ RIESGO CORRES', 540, 390, { size: 58, col: C.lav, sh: null, clipP: pr(T, t_r - .4, .6, easeIO), max: 1000 });
    jar(c, 330, 760, .9 * pb(T, sec(s).t0 + .2), .6, 9970, '¿QUIÉN RESPONDE?');
    shield(c, 760, 740, .75, pb(T, sec(s).t0 + .5), 'SEGURO');
    tx(c, 'HAZ TU CUENTA', 540, 1080, { size: 104, col: C.gold, sh: null, sc: pb(T, t_h) });
    const ke = pr(T, t_end + .15, .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1380, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); tx(c, 'TITÁN HOLDING', 540, 1450, { size: 50, col: C.gold, sh: null, al: ke }); }
  }, true); }

// ================= portada =================
function cover(c) { const t = As('gancho', 'quién responde?'); drawScene(c, SC[0], Math.min(t + 1.2, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('natillera', cover);
