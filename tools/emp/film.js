// TITÁN · «Cómo empezar a invertir con poco: lo que aconsejaba Buffett» · Short (sh) y TikTok (tk) · kit híbrido · línea A · búsqueda en alza · cierra con pregunta
// Carta de Berkshire 2013 (herencia de su esposa): 90 % fondo indexado del S&P 500 de muy bajo costo + 10 % bonos de corto plazo. Buffett murió el 1 dic. 2026.
// EJEMPLO HIPOTÉTICO: $100.000/mes × 20 años a un 7 % anual SUPUESTO → ≈ $50,75 M con $24 M aportados. Nunca se dibuja a Buffett; sin plataformas ni productos.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
function src(c, s, y = 1312) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => '$' + Math.round(v).toLocaleString('es-CO').replace(/,/g, '.');
const IM = Math.pow(1.07, 1 / 12) - 1;
const fv = m => 100000 * (Math.pow(1 + IM, m) - 1) / IM;

// ---------- piezas ----------
function stepCard(c, x, y, n, title, col, k, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, R4(-360, -70, 720, 140), col, { w: 5, lc: C.ink, seed: 9100 + n }); shp(c, blob(-300, 0, 46, 46, 9110 + n, { n: 18 }), C.navy, { w: 4, lc: C.ink, seed: 9110 + n });
  tx(c, String(n), -300, 4, { size: 54, f: 'ui', col: C.gold, sh: null }); tx(c, title, 40, 4, { size: 46, f: 'ui', col: C.ink, sh: null, max: 560 }); c.restore(); }
function cushion(c, x, y, s, T, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); const sq = 1 + .04 * Math.sin(T * 3);
  shp(c, blob(0, 0, 220 * sq, 90 / sq, 9120, { n: 30, amp: .06 }), C.lav, { w: 5, lc: C.ink, seed: 9120, hatch: shade(C.lav, .6), hal: .2 });
  tx(c, 'COLCHÓN', 0, 4, { size: 44, f: 'ui', col: C.navy, sh: null }); c.restore(); }
function jarG(c, x, y, s, fill, seed, label) { c.save(); c.translate(x, y); c.scale(s, s); const h = 220 * Math.min(1, fill);
  if (h > 0) shp(c, R4(-100, 130 - h, 200, h), '#F2E3B3', { sharp: true, line: false });
  for (let k = 0; k < Math.floor(Math.min(1, fill) * 9); k++) { c.fillStyle = C.gold; c.beginPath(); c.ellipse(-60 + (k % 3) * 60, 110 - Math.floor(k / 3) * 40, 24, 10, 0, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 3; c.stroke(); }
  c.save(); c.globalAlpha = .35; shp(c, R4(-110, -110, 220, 250), '#DCEFF5', { w: 6, lc: C.ink, seed }); c.restore(); ln(c, R4(-110, -110, 220, 250), { w: 6, col: C.ink, close: true, seed });
  shp(c, R4(-80, -140, 160, 36), C.goldD, { sharp: true, w: 4, lc: C.ink, seed: seed + 1 }); if (label) tag(c, label, 0, 190, { size: 26, bg: C.paper, rot: 0 }); c.restore(); }
// curva de aportes vs. valor (ejemplo hipotético)
const GX0 = 170, GX1 = 920, GZ = 1100, GH = 560;
function growth(c, T, t0, d, tEnd) { ln(c, [[GX0 - 20, GZ + 20], [GX1 + 20, GZ + 20]], { w: 5, straight: true, seed: 9130 });
  ['AÑO 0', 'AÑO 10', 'AÑO 20'].forEach((s, k) => tx(c, s, GX0 + (GX1 - GX0) * k / 2, GZ + 56, { size: 22, f: 'ui', al: .75 }));
  const g = pr(T, t0, d, easeIO), M = Math.round(240 * g), xx = m => GX0 + (GX1 - GX0) * m / 240, yy = v => GZ - GH * v / fv(240);
  if (M > 0) { ln(c, Array.from({ length: M + 1 }, (_, m) => [xx(m), yy(100000 * m)]), { w: 6, col: C.lav, straight: true, seed: 9131 });
    ln(c, Array.from({ length: M + 1 }, (_, m) => [xx(m), yy(fv(m))]), { w: 9, col: C.gold, straight: true, seed: 9132 }); }
  if (g >= 1) { pill(c, '≈ $50 MILLONES', xx(240) - 160, yy(fv(240)) - 50, { size: 44, f: 'ui', col: C.gold, sc: pb(T, tEnd) }); pill(c, 'TÚ PUSISTE $24 M', xx(240) - 160, yy(24e6) + 70, { size: 34, f: 'ui', col: C.lav, sc: pb(T, tEnd + .5) }); } }
function pie(c, x, y, r, T, k, g) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); const a = -Math.PI / 2, a90 = a + TAU * .9 * g;
  c.fillStyle = C.vio; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a, a90); c.closePath(); c.fill();
  if (g >= 1) { c.fillStyle = C.goldL; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, a90, a + TAU); c.closePath(); c.fill(); }
  c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); tx(c, '90 %', -20, 30, { size: 56, f: 'ui', col: C.paper, sh: null, al: g });
  if (g >= 1) tx(c, '10 %', r * .3, -r * .72, { size: 30, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function hipo(c, y = 330, k = 1, t = 'EJEMPLO HIPOTÉTICO · 7 % ANUAL SUPUESTO') { tag(c, t, 540, y, { size: 24, bg: C.gold, sc: k }); }

// ================= escenas =================
// 1 · Gancho: «Cómo empezar a invertir con poco» · el consejo que dejó escrito Buffett
if (has('gancho')) { const s = 'gancho', t_p = As(s, 'con poco.'), t_b = As(s, 'Warren Báfet,'), t_c = As(s, 'un consejo'), t_n = TK ? As(s, 'no era') : null;
  hit(.05, 10, 'stamp'); hit(t_p + .1, 12, 'impact'); hit(t_b + .1, 8, 'ping'); hit(t_c + .2, 12, 'stamp'); if (t_n) hit(t_n + .1, 14, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 960], [t_c, 960], [t_c + .6, 930]]), key(T, [[0, 1.0], [t_c, 1.0], [t_c + .6, 1.05]]) + .01 * Math.sin(L * 1.3));
    tx(c, 'CÓMO EMPEZAR', 540, 180, { size: 104, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }) });
    tx(c, 'A INVERTIR CON POCO', 540, 295, { size: 76, col: C.goldD, sh: C.ink, sc: pb(T, .3), max: 1000 });
    // carta que se despliega: «el consejo para la mayoría»
    const g = pb(T, t_c - .2); if (g > 0) { c.save(); c.translate(540, 650); c.rotate(-.03); c.scale(g, g); shp(c, R4(-300, -200, 600, 400), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 9200 });
      tx(c, 'CARTA DE BUFFETT · 2013', 0, -150, { size: 30, f: 'ui', col: C.navy, sh: null }); ln(c, [[-260, -120], [260, -120]], { w: 3, straight: true, seed: 9201 });
      tx(c, 'EL CONSEJO PARA', 0, -50, { size: 46, f: 'hand', col: C.ink, sh: null }); tx(c, 'LA MAYORÍA', 0, 20, { size: 56, f: 'hand', col: C.goldD, sh: null });
      for (let i = 0; i < 3; i++) ln(c, [[-220, 90 + i * 34], [220 - i * 60, 90 + i * 34]], { w: 3, col: C.ink, al: .4, straight: true, seed: 9202 + i }); c.restore(); }
    if (t_n) stamp(c, 'NO ES SER COMO ÉL', 540, 960, T, t_n + .1, { size: 54, col: C.red, rot: -.03 });
    person(c, 150, 1480, .6, { seed: 4, shirt: C.gold, ...idle(T), look: 1, mouth: T > t_c ? 'o' : 'smile' });
    person(c, 930, 1480, .6, { seed: 9, shirt: C.lav, flip: true, ...idle(T, 1), look: -1, mouth: 'smile' });
    src(c, 'Carta de Berkshire Hathaway 2013 · Buffett murió el 1 dic. 2026', 1210);
  }); }

// 2 · TikTok · Paso 1: un colchón para no vender en el peor momento
if (has('colchon')) { const s = 'colchon', t_c = As(s, 'un colchón.'), t_i = As(s, 'imprevistos,'), t_v = As(s, 'peor momento.');
  hit(t_c + .1, 14, 'stamp'); hit(t_i + .1, 8, 'ping'); hit(t_v + .1, 12, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_v, 1.0], [t_v + .5, 1.05]]) + .012 * Math.sin(L));
    stepCard(c, 540, 220, 1, 'UN COLCHÓN', C.lav, pb(T, sec(s).t0 - .2));
    cushion(c, 540, 760, 1.2, T, pb(T, t_c));
    // imprevistos que caen y rebotan en el colchón
    [['LLANTA', 0], ['MUELA', 1], ['DESPIDO', 2]].forEach(([w, k]) => { const u = pr(T, t_i + k * .3, .6, easeIn); if (u <= 0) return; const y = u < 1 ? lerp(380, 640, u) : 640 - 40 * Math.abs(Math.sin((T - t_i - k * .3 - .6) * 6)) * Math.exp(-(T - t_i - k * .3) * 2);
      tag(c, w, 330 + k * 190, y, { size: 30, bg: '#FFD3CB', rot: (k - 1) * .08 }); });
    stamp(c, 'PARA NO VENDER EN EL PEOR MOMENTO', 540, 1000, T, t_v + .1, { size: 40, col: C.goldD, rot: -.03 });
    person(c, 540, 1480, .7, { seed: 5, shirt: C.gold, ...idle(T), mouth: 'smile' });
  }); }

// 3 · Paso 2: poco y constante (TikTok) · Short: los 3 pasos juntos
if (has('constante')) { const s = 'constante', t_p = As(s, 'poco y constante.'), t_e = As(s, 'Ejemplo hipotético:'), t_5 = As(s, 'cincuenta millones.'), t_t = As(s, 'el tiempo.');
  hit(t_p + .1, 12, 'stamp'); hit(t_e + .1, 8, 'ping'); hit(t_5 + .3, 18, 'impact'); hit(t_t + .1, 12, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_5, 1.0], [t_5 + .5, 1.04]]) + .012 * Math.sin(L));
    stepCard(c, 540, 220, 2, 'POCO Y CONSTANTE', C.goldL, pb(T, sec(s).t0 - .2));
    hipo(c, 330, pb(T, t_e));
    pill(c, '$100.000 AL MES · 20 AÑOS', 540, 430, { size: 40, f: 'ui', col: C.gold, sc: pb(T, t_e + .4) });
    growth(c, T, t_e + .6, Math.max(1, t_5 - t_e - .4), t_5 + .2);
    stamp(c, 'EL RESTO LO HIZO EL TIEMPO', 540, 1230, T, t_t + .1, { size: 40, col: C.vio, rot: -.03 });
  }); }
if (has('pasos')) { const s = 'pasos', t_1 = As(s, 'un colchón'), t_2 = As(s, 'poco y constante.'), t_3 = As(s, 'diversificado y barato:'), t_f = As(s, 'fondo indexado');
  hit(t_1 + .1, 10, 'stamp'); hit(t_2 + .1, 10, 'stamp'); hit(t_3 + .1, 10, 'stamp'); hit(t_f + .2, 12, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, 1.0 + .012 * Math.sin(L));
    tx(c, 'LOS PASOS', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    stepCard(c, 540, 380, 1, 'UN COLCHÓN', C.lav, pb(T, t_1 - .1), { rot: -.02 });
    stepCard(c, 540, 560, 2, 'POCO Y CONSTANTE', C.goldL, pb(T, t_2 - .1), { rot: .02 });
    stepCard(c, 540, 740, 3, 'DIVERSIFICADO Y BARATO', '#CFE8D5', pb(T, t_3 - .1), { rot: -.01 });
    tag(c, 'FONDO INDEXADO DEL S&P 500 DE BAJO COSTO', 540, 900, { size: 28, bg: C.paper, sc: pb(T, t_f + .2) });
    person(c, 540, 1480, .7, { seed: 5, shirt: C.gold, ...idle(T), mouth: 'smile', armR: [2.4, .4] });
    src(c, 'Carta de Berkshire 2013', 1210);
  }); }
// Short · el ejemplo hipotético con la curva
if (has('ejemplo')) { const s = 'ejemplo', t_e = As(s, 'Ejemplo hipotético:'), t_5 = As(s, 'cincuenta millones.'), t_v = As(s, 'veinticuatro.');
  hit(t_e + .1, 12, 'stamp'); hit(t_5 + .3, 18, 'impact'); hit(t_v + .1, 12, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_5, 1.0], [t_5 + .5, 1.04]]) + .012 * Math.sin(L));
    tx(c, 'POCO Y CONSTANTE', 540, 200, { size: 90, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 }); hipo(c, 310, pb(T, t_e));
    pill(c, '$100.000 AL MES · 20 AÑOS', 540, 420, { size: 40, f: 'ui', col: C.gold, sc: pb(T, t_e + .4) });
    growth(c, T, t_e + .5, Math.max(1, t_5 - t_e - .3), t_5 + .2);
  }); }

// 4 · TikTok · Paso 3: diversificado y barato (90/10 de la carta de 2013)
if (has('diversificado')) { const s = 'diversificado', t_d = As(s, 'diversificado y barato.'), t_u = As(s, 'una sola acción,'), t_f = As(s, 'fondo indexado');
  hit(t_d + .1, 12, 'stamp'); hit(t_u + .1, 10, 'impact'); hit(t_f + .2, 14, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_f, 1.0], [t_f + .5, 1.04]]) + .012 * Math.sin(L));
    stepCard(c, 540, 220, 3, 'DIVERSIFICADO Y BARATO', '#CFE8D5', pb(T, sec(s).t0 - .2));
    if (T < t_f - .2) { jarG(c, 300, 640, .9, .7, 9300, 'UNA SOLA ACCIÓN'); const ku = pb(T, t_u + .2); if (ku > 0) { c.save(); c.translate(300, 640); c.scale(ku, ku); ln(c, [[-140, -140], [140, 160]], { w: 14, col: C.red, straight: true, seed: 9301 }); ln(c, [[140, -140], [-140, 160]], { w: 14, col: C.red, straight: true, seed: 9302 }); c.restore(); }
      for (let k = 0; k < 4; k++) jarG(c, 680 + (k % 2) * 200, 520 + Math.floor(k / 2) * 300, .5, .5, 9310 + k * 3); }
    else { pie(c, 330, 640, 190, T, pb(T, t_f - .2), pr(T, t_f, 1.0, easeIO));
      tag(c, 'S&P 500 INDEXADO · MUY BAJO COSTO', 740, 560, { size: 24, bg: C.lav, sc: pb(T, t_f + .3), rot: .03 }); tag(c, 'BONOS CORTO PLAZO', 760, 660, { size: 24, bg: C.goldL, sc: pb(T, t_f + 1.0), rot: -.03 });
      stamp(c, 'LO QUE DEJÓ PARA SU ESPOSA', 540, 960, T, t_f + .6, { size: 42, col: C.vio, rot: -.03 }); }
    src(c, 'Carta de Berkshire 2013: 90 % fondo indexado del S&P 500 de muy bajo costo, 10 % bonos de corto plazo', 1210);
  }); }

// 5 · TikTok · Paso 4: darle tiempo y no salirte en rojo · «mente financiera»
if (has('tiempo')) { const s = 'tiempo', t_t = As(s, 'darle tiempo,'), t_r = As(s, 'en rojo.'), t_m = As(s, 'mente financiera.');
  hit(t_t + .1, 12, 'stamp'); hit(t_r + .1, 12, 'impact'); hit(t_m + .1, 16, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_m, 1.0], [t_m + .5, 1.06]]) + .012 * Math.sin(L));
    stepCard(c, 540, 220, 4, 'DARLE TIEMPO', C.goldL, pb(T, sec(s).t0 - .2));
    // pantalla en rojo y persona que NO vende
    const g = pb(T, sec(s).t0 + .2); if (g > 0) { c.save(); c.translate(540, 640); c.scale(g, g); shp(c, R4(-260, -170, 520, 340), C.ink, { w: 5, lc: C.ink, seed: 9400 });
      c.fillStyle = '#FDECEA'; c.fillRect(-240, -150, 480, 300); ln(c, [[-200, -100], [-120, -40], [-40, -70], [40, 20], [120, 0], [200, 90]], { w: 8, col: C.red, seed: 9401 }); tx(c, '−20 %', 120, -90, { size: 50, f: 'ui', col: C.red, sh: null }); c.restore(); }
    tag(c, 'NO VENDER POR MIEDO', 540, 900, { size: 34, bg: '#CFE8D5', sc: pb(T, t_r + .3) });
    stamp(c, 'MENTE FINANCIERA', 540, 1040, T, t_m + .1, { size: 70, col: C.goldD, rot: -.04 });
    person(c, 150, 1490, .6, { seed: 5, shirt: C.gold, ...idle(T), look: 1, mouth: 'flat', brow: -1 });
  }); }

// 6 · Cierre (noche): ¿ya empezaste a invertir, o qué te frena?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Ya empezaste'), t_f = As(s, 'qué te frena?'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .1, 16, 'stamp'); hit(t_f + .1, 12, 'impact'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 420 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿YA EMPEZASTE A INVERTIR?', 540, 380, { size: 70, col: C.gold, sh: null, sc: pb(T, t_q), max: 1000 });
    tx(c, '¿O QUÉ TE FRENA?', 540, 500, { size: 80, col: C.lav, sh: null, sc: pb(T, t_f), max: 1000 });
    tx(c, 'CUÉNTAMELO EN LOS COMENTARIOS', 540, 640, { size: 40, col: C.chalk, sh: null, clipP: pr(T, t_f + .5, .6, easeIO), max: 1000 });
    jarG(c, 540, 900, .8 * pb(T, sec(s).t0 + .3), .2 + .5 * pr(T, sec(s).t0, 3), 9500, 'EMPEZAR');
    const ke = pr(T, t_end + .15, .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1380, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); tx(c, 'TITÁN HOLDING', 540, 1450, { size: 50, col: C.gold, sh: null, al: ke }); }
  }, true); }

// ================= portada =================
function cover(c) { const t = As('gancho', 'un consejo'); drawScene(c, SC[0], Math.min(t + 1.6, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('empezar-invertir', cover);
