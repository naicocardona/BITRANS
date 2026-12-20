// TITÁN · «¿Y si le regalas una acción en vez de un juguete?» (para el 19 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/regalo_accion/guiones.py (S&P 500: 903,25 al cierre de 2008, 1.468,36 al de 2007, 7.196,60 el 17 dic 2026). Ejemplo hipotético, sin dividendos.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
const RED2 = '#C8423A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// cierres anuales del S&P 500 (2007–2025) + 17 dic 2026
const SPX = [[2007, 1468], [2008, 903], [2009, 1115], [2010, 1258], [2011, 1258], [2012, 1426], [2013, 1848], [2014, 2059], [2015, 2044], [2016, 2239], [2017, 2674],
  [2018, 2507], [2019, 3231], [2020, 3756], [2021, 4766], [2022, 3840], [2023, 4770], [2024, 5882], [2025, 6846], [2026, 7197]];
function giftBox(c, x, y, s, open, sd) { c.save(); c.translate(x, y); c.scale(s, s);
  shp(c, R4(-80, -70, 160, 140), '#D9604F', { sharp: true, w: 5, lc: C.ink, seed: sd }); shp(c, R4(-14, -70, 28, 140), C.gold, { sharp: true, w: 3, lc: C.ink, seed: sd + 1 });
  c.save(); c.translate(-90, -70); c.rotate(-open * .9); shp(c, R4(0, -34, 180, 34), '#E57A6A', { sharp: true, w: 5, lc: C.ink, seed: sd + 2 }); shp(c, R4(76, -34, 28, 34), C.gold, { sharp: true, w: 3, lc: C.ink, seed: sd + 3 }); c.restore(); c.restore(); }
function robot(c, x, y, s, broken, sd) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(broken ? .35 : 0);
  shp(c, R4(-40, -40, 80, 80), broken ? '#B9B4A8' : '#8FC3E8', { sharp: true, w: 4, lc: C.ink, seed: sd }); shp(c, R4(-30, -100, 60, 52), broken ? '#C9C4B8' : '#A9D4F0', { sharp: true, w: 4, lc: C.ink, seed: sd + 1 });
  c.fillStyle = C.ink; c.fillRect(-18, -84, 10, 10); c.fillRect(8, -84, 10, 10); ln(c, [[0, -100], [0, -122]], { w: 3, straight: true, seed: sd + 2 });
  if (!broken) { c.beginPath(); c.arc(0, -126, 6, 0, TAU); c.fillStyle = RED2; c.fill(); ln(c, [[-40, -20], [-70, 10]], { w: 6, seed: sd + 3 }); ln(c, [[40, -20], [70, 10]], { w: 6, seed: sd + 4 }); }
  else { ln(c, [[-20, -30], [5, 0], [-10, 25]], { w: 3, seed: sd + 5 }); ln(c, [[40, -20], [62, -4]], { w: 6, seed: sd + 6 }); }
  ln(c, [[-20, 40], [-20, 70]], { w: 6, seed: sd + 7 }); if (!broken) ln(c, [[20, 40], [20, 70]], { w: 6, seed: sd + 8 }); c.restore(); }
function cake(c, x, y, s, T, t0) { const k = pb(T, t0); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k * s, k * s);
  shp(c, R4(-110, -60, 220, 90), '#F3D9E8', { sharp: true, w: 5, lc: C.ink, seed: 7301 }); shp(c, R4(-80, -120, 160, 62), '#FBE9F2', { sharp: true, w: 5, lc: C.ink, seed: 7302 });
  tx(c, '18', 0, -12, { size: 64, f: 'ui', col: C.ink, sh: null });
  for (let i = 0; i < 3; i++) { const xx = -40 + i * 40; ln(c, [[xx, -120], [xx, -160]], { w: 7, col: C.lav, straight: true, seed: 7303 + i }); c.save(); c.fillStyle = C.gold; c.beginPath(); c.ellipse(xx, -172 + 2 * Math.sin(T * 12 + i), 7, 12, 0, 0, TAU); c.fill(); c.restore(); }
  c.restore(); }
// gráfico S&P 500 desde un año dado, recorrido hasta p
function spxChart(c, T, t0, dur, x0, y0, w, h, fromY, o = {}) { const D = SPX.filter(d => d[0] >= fromY), mx = 7400, p = pr(T, t0, dur, easeIO); if (p <= 0) return null;
  const P = D.map(([yy, v], i) => [x0 + i / (D.length - 1) * w, y0 - v / mx * h]);
  ln(c, [[x0, y0], [x0 + w, y0]], { w: 4, straight: true, seed: 7400 }); ln(c, P, { w: 8, col: o.col || GRN, p, seed: 7401 });
  tx(c, String(D[0][0]), x0, y0 + 40, { size: 26, f: 'ui', col: C.ink, sh: null }); tx(c, 'HOY', x0 + w, y0 + 40, { size: 26, f: 'ui', col: C.ink, sh: null });
  return P; }

// ================= escenas =================
// 1 · Gancho: ¿juguete o acción? → a los 18 años
if (has('gancho')) { const s = 'gancho', t_a = As(s, 'una acción'), t_j = As(s, 'un juguete?'), t_m = As(s, 'Mira lo'), t_18 = As(s, 'dieciocho años.');
  hit(.05, 14, 'stamp'); hit(t_a + .1, 12, 'ping'); hit(t_j + .1, 12, 'ping'); hit(t_m + .1, 10, 'whoosh'); hit(t_18 + .05, 22, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_a, 1.0], [t_18, 1.0], [t_18 + .4, 1.07]]) + .012 * Math.sin(L * 1.3));
    const tsc = 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 });
    tx(c, '¿UN JUGUETE', 540, 180, { size: 92, col: C.ink, sh: C.goldL, sc: tsc, max: 980 });
    tx(c, 'O UNA ACCIÓN?', 540, 285, { size: 92, col: GRN, sh: C.goldL, sc: tsc, max: 980 });
    // izquierda: caja con juguete; derecha: tarjeta-regalo con gráfico
    const op = pr(T, .3, .6, easeIO); giftBox(c, 290, 640, 1.1, op, 7101); if (op > .3) robot(c, 290, 560 - 60 * op, .9 * op, false, 7110);
    tag(c, 'JUGUETE', 290, 800, { size: 34, bg: C.paper, sc: 1 });
    const kc = Math.min(1, .6 + .4 * pb(T, t_a - .3)); card(c, 790, 600, 330, 300, { sc: kc * (1 + settle(T, t_a, { amp: .1, freq: 4, decay: 5 })), rot: .04, band: C.navy, seed: 7120, draw: (cc) => {
      tx(cc, 'S&P 500', 0, -105, { size: 34, f: 'ui', col: C.chalk }); ln(cc, [[-120, 60], [-60, 20], [-10, 40], [50, -20], [120, -60]], { w: 8, col: GRN, seed: 7121 }); tx(cc, '1 ACCIÓN', 0, 110, { size: 36, f: 'ui', col: C.ink, sh: null }); } });
    tag(c, 'ACCIÓN', 790, 800, { size: 34, bg: '#B8F0CF', sc: 1 });
    if (T > t_m) { cake(c, 540, 1030, .9, T, t_18 - .2); if (T > t_18) burst(c, 540, 960, T, t_18 + .05, { R: 320, col: C.gold }); }
    person(c, 120, 1345, .36, { seed: 31, shirt: '#8FC3E8', ...idle(T), look: 1, mouth: T > t_18 ? 'o' : 'smile', jump: T > t_18 && T < t_18 + .5 ? 24 * Math.sin((T - t_18) / .5 * Math.PI) : 0 });
    person(c, 960, 1345, .55, { seed: 5, shirt: YOU, ...idle(T, 1), look: -1, mouth: 'smile', armR: T > t_a ? [2.6, .5] : undefined });
    src(c, 'Ejemplo hipotético · Contenido educativo', 1430);
  }); }

// 2 · El dato: 100 USD al cierre de 2008 → ~797 hoy (×8), y el niño crece
if (has('dato')) { const s = 'dato', t_c = As(s, 'cien dólares'), t_h = As(s, 'Hoy,'), t_797 = As(s, 'setecientos noventa'), t_8 = As(s, 'Casi ocho');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_c + .1, 14, 'stamp'); hit(t_h + .1, 10, 'whoosh'); hit(t_797 + .2, 20, 'impact'); hit(t_8 + .1, 18, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_797, 1.0], [t_797 + .4, 1.06], [t_8, 1.0]]) + .012 * Math.sin(L));
    tag(c, 'EJEMPLO HIPOTÉTICO · SIN DIVIDENDOS', 540, 170, { size: 30, bg: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    pill(c, '2008: 100 DÓLARES', 300, 290, { size: 46, f: 'ui', sc: pb(T, sec(s).t0 - .2) * (1 + settle(T, t_c, { amp: .1, freq: 4, decay: 5 })), col: C.paper });
    const P = spxChart(c, T, sec(s).t0, Math.max(1.5, t_797 - sec(s).t0), 150, 1000, 780, 560, 2008);
    if (T > t_797) { pill(c, 'HOY: ≈ 797 DÓLARES', 680, 380, { size: 50, f: 'ui', sc: pb(T, t_797) * (1 + settle(T, t_797 + .2, { amp: .12, freq: 4, decay: 5 })), col: '#B8F0CF' }); burst(c, 680, 380, T, t_797 + .1, { R: 300, col: GRN }); }
    if (T > t_8) stamp(c, '×8', 860, 560, T, t_8, { size: 140, col: GRN, rot: -.06 });
    // el niño crece mientras corre el gráfico
    const g = pr(T, sec(s).t0, Math.max(1.5, t_797 - sec(s).t0), easeIO);
    person(c, 180 + 600 * g, 1345, .34 + .2 * g, { seed: 31, shirt: '#8FC3E8', ...idle(T), look: 1, mouth: T > t_797 ? 'o' : 'smile', walk: g > 0 && g < 1 ? T * 6 : undefined });
    tag(c, g < .5 ? 'NIÑO' : (g < 1 ? 'CRECIENDO…' : '18 AÑOS'), 180 + 600 * g, 1125 - 80 * g, { size: 24, bg: C.paper, sc: 1 });
    src(c, 'S&P 500: 903,25 al cierre de 2008 → 7.196,60 el 17 dic 2026 (CNBC) · 100 × 7.196,60 / 903,25 ≈ 797', 1430);
  }); }

// 3 · Crisis: arrancó en plena crisis; desde 2007 (justo antes de la caída) igual ≈ 490 (×5)
if (has('crisis')) { const s = 'crisis', t_p = As(s, 'plena crisis.'), t_a = As(s, 'un año antes,'), t_ca = As(s, 'la caída,'), t_490 = As(s, 'cuatrocientos noventa:'), t_5 = As(s, 'cinco veces.');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_p + .1, 16, 'impact'); hit(t_a + .1, 10, 'whoosh'); hit(t_ca + .1, 14, 'impact'); hit(t_490 + .2, 18, 'impact'); hit(t_5 + .1, 16, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_p, 1.0], [t_ca, 1.0], [t_ca + .3, 1.05], [t_490, 1.0]]) + .012 * Math.sin(L));
    tx(c, T > t_a - .1 ? 'Y SI ENTRABA EN 2007…' : 'ARRANCÓ EN PLENA CRISIS', 540, 190, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, T > t_a - .1 ? t_a - .1 : sec(s).t0 - .3), max: 1000 });
    const from = T > t_a - .1 ? 2007 : 2008, t0 = T > t_a - .1 ? t_a - .1 : sec(s).t0 - .4;
    const P = spxChart(c, T, t0, T > t_a - .1 ? Math.max(1.2, t_490 - t_a) : .8, 150, 1000, 780, 560, from, { col: from === 2007 ? C.goldD : GRN });
    if (P) { const m = from === 2007 ? P[1] : P[0]; c.save(); c.strokeStyle = RED2; c.lineWidth = 6; c.beginPath(); c.arc(m[0], m[1], 42 * pb(T, from === 2007 ? t_ca : t_p), 0, TAU); c.stroke(); c.restore();
      tag(c, 'CRISIS 2008: −38 %', Math.max(260, m[0] + 120), m[1] - 90, { size: 30, bg: '#FFD3CB', sc: pb(T, from === 2007 ? t_ca : t_p) }); }
    if (T > t_490) { pill(c, 'HOY: ≈ 490 DÓLARES', 680, 380, { size: 50, f: 'ui', sc: pb(T, t_490) * (1 + settle(T, t_490 + .2, { amp: .12, freq: 4, decay: 5 })), col: C.goldL }); }
    if (T > t_5) stamp(c, '×5', 860, 560, T, t_5, { size: 140, col: C.goldD, rot: -.06 });
    person(c, 950, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_490 ? 'o' : 'flat', brow: T > t_ca && T < t_490 ? 1 : 0, sweat: T > t_ca && T < t_490 ? T : 0 });
    src(c, 'S&P 500: 1.468,36 al cierre de 2007 · 2008: −38,5 % · 100 × 7.196,60 / 1.468,36 ≈ 490 (ejemplo hipotético, sin dividendos)', 1430);
  }); }

// 4 · El juguete a los 18: ya ni existe
if (has('juguete')) { const s = 'juguete', t_e = As(s, 'esa edad'), t_n = As(s, 'ni existe.');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_e + .1, 12, 'ping'); hit(t_n + .05, 20, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_n, 1.0], [t_n + .4, 1.08]]) + .012 * Math.sin(L));
    tx(c, '¿Y EL JUGUETE?', 540, 200, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // caneca con el robot roto que cae
    const fall = pr(T, sec(s).t0, .8, easeIO); shp(c, [[400, 760], [680, 760], [650, 1060], [430, 1060]], '#B9C3CF', { w: 5, lc: C.ink, seed: 7501 });
    for (let i = 0; i < 4; i++) ln(c, [[460 + i * 55, 790], [470 + i * 50, 1030]], { w: 3, col: C.ink, seed: 7502 + i });
    robot(c, 540, 470 + 260 * fall, .9, true, 7510);
    for (let q = 0; q < 6; q++) { const a = q * 1.05 + T, r = 60 + 30 * Math.sin(T * 3 + q); c.save(); c.globalAlpha = .4; c.fillStyle = '#B9B4A8'; c.beginPath(); c.arc(540 + Math.cos(a) * r, 730 + Math.sin(a) * r * .4, 10, 0, TAU); c.fill(); c.restore(); }
    if (T > t_e) tag(c, 'A LOS 18 AÑOS', 540, 340, { size: 36, bg: C.goldL, sc: pb(T, t_e) });
    if (T > t_n) stamp(c, 'YA NI EXISTE', 540, 1150, T, t_n, { size: 84, col: RED2, rot: -.05 });
    person(c, 190, 1345, .54, { seed: 31, shirt: '#8FC3E8', ...idle(T), look: 1, mouth: 'flat', brow: 1 });
    person(c, 900, 1345, .5, { seed: 5, shirt: YOU, ...idle(T, 1), look: -1, mouth: T > t_n ? 'o' : 'flat' });
    src(c, 'Ilustrativo', 1430);
  }); }

// 5 · La lección: poca plata + tiempo; un poquito cada cumpleaños; sube y baja → largo plazo y diversificada
if (has('leccion')) { const s = 'leccion', t_t = As(s, 'el tiempo:'), t_cu = As(s, 'cada cumpleaños,'), t_sb = As(s, 'sube y baja,'), t_cf = As(s, 'caídas fuertes.'), t_lp = As(s, 'largo plazo,'), t_d = As(s, 'diversificada.');
  hit(sec(s).t0 + .05, 12, 'stamp'); hit(t_t + .1, 14, 'impact'); hit(t_cu + .1, 12, 'ping'); hit(t_sb + .1, 12, 'whoosh'); hit(t_cf + .1, 14, 'impact'); hit(t_lp + .1, 12, 'ping'); hit(t_d + .1, 16, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_t, 1.0], [t_sb, 1.0], [t_cf + .3, 1.05], [t_lp, 1.0]]) + .012 * Math.sin(L));
    const ph = T < t_sb - .1 ? 0 : 1;
    if (!ph) {
      tx(c, T > t_t - .1 ? 'LO PODEROSO ES EL TIEMPO' : 'NO TIENE QUE SER MUCHO', 540, 195, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, T > t_t - .1 ? t_t - .1 : sec(s).t0 - .3), max: 1000 });
      // 18 velitas = 18 cumpleaños; en cada una cae una moneda a la pila
      for (let i = 0; i < 18; i++) { const x = 140 + (i % 9) * 100, y = i < 9 ? 420 : 620, k = pb(T, sec(s).t0 + i * .1); if (k <= 0) continue;
        c.save(); c.translate(x, y); c.scale(k, k); shp(c, R4(-30, -36, 60, 72), i % 2 ? '#F3D9E8' : '#D9CCF5', { sharp: true, w: 3.5, lc: C.ink, seed: 7600 + i }); tx(c, String(i + 1), 0, 4, { size: 30, f: 'ui', col: C.ink, sh: null }); c.restore();
        if (T > t_cu) { const kk = pr(T, t_cu + i * .07, .3); if (kk > 0) { c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y - 70 + 20 * (1 - kk), 14 * kk, 0, TAU); c.fill(); c.stroke(); c.restore(); } } }
      if (T > t_cu) tag(c, '+ UN POQUITO CADA CUMPLEAÑOS', 540, 760, { size: 32, bg: C.goldL, sc: pb(T, t_cu) });
      // pila de monedas que crece
      const n = Math.floor(12 * pr(T, t_t, Math.max(1, t_sb - t_t)));
      for (let q = 0; q < n; q++) { c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.ellipse(540, 1080 - q * 18, 60, 14, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); }
    } else {
      tx(c, 'EL MERCADO SUBE Y BAJA', 540, 195, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, t_sb - .1), max: 1000 });
      const P = spxChart(c, T, t_sb - .1, 1.2, 150, 900, 780, 500, 2007, { col: C.ink });
      if (T > t_cf && P) [[1, '2008'], [15, '2022']].forEach(([i, l], k) => { const m = P[i]; c.save(); c.strokeStyle = RED2; c.lineWidth = 5; c.beginPath(); c.arc(m[0], m[1], 34 * pb(T, t_cf + k * .2), 0, TAU); c.stroke(); c.restore();
        tag(c, l, m[0], m[1] + 60, { size: 24, bg: '#FFD3CB', sc: pb(T, t_cf + k * .2) }); });
      if (T > t_lp) pill(c, 'LARGO PLAZO', 330, 1060, { size: 48, f: 'ui', sc: pb(T, t_lp) * (1 + settle(T, t_lp + .2, { amp: .1, freq: 4, decay: 5 })), col: C.goldL });
      if (T > t_d) pill(c, 'DIVERSIFICADA', 760, 1060, { size: 48, f: 'ui', sc: pb(T, t_d) * (1 + settle(T, t_d + .2, { amp: .1, freq: 4, decay: 5 })), col: C.lav });
    }
    person(c, ph ? 540 : 900, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: ph ? 0 : -1, mouth: T > t_lp ? 'smile' : 'flat', armR: T > t_d ? [2.6, .5] : undefined });
    if (!ph) person(c, 170, 1345, .38, { seed: 31, shirt: '#8FC3E8', ...idle(T, 1), look: 1, mouth: 'smile' });
    src(c, ph ? 'Cierres anuales del S&P 500, 2007–2025, y 17 dic 2026 · caídas: 2008 −38,5 %, 2022 −19,4 %' : 'Ilustrativo · no es una recomendación de inversión', 1430);
  }); }

// 6 · Cierre (noche): ¿juguete o acción? JUGUETE / ACCIÓN
if (has('cierre')) { const s = 'cierre', t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2], t_q = sec(s).t0;
  hit(t_q + .05, 14, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿QUÉ TE HUBIERA', 540, 190, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 });
    tx(c, 'GUSTADO DE NIÑO?', 540, 285, { size: 80, col: C.gold, sh: C.goldD, clipP: pr(T, t_q, .6, easeIO), max: 1000 });
    [['UN JUGUETE', t_q + .5, '#FFD3CB', 290], ['UNA ACCIÓN', t_q + .9, '#B8F0CF', 790]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_q + 1.6 && Math.floor((T - t_q) * 1.5) % 2 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 520 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp);
      shp(c, R4(-200, -90, 400, 180), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 7701 + i }); tx(c, w, 0, 6, { size: 58, f: 'ui', col: C.ink, max: 360 }); c.restore(); });
    tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 730, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    [[230, C.navy2, 1, 21, .55], [540, '#8FC3E8', 0, 31, .4], [850, YOU, -1, 5, .55]].forEach(([x, sh, lk, sd, sc], i) => person(c, x, 1250, sc, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 2 ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: el gráfico con «HOY: ≈ 797 DÓLARES» y ×8 =================
function cover(c) { const t = As('dato', 'Casi ocho'); drawScene(c, SC[1], Math.min(t + .9, SC[1].t1 - .05)); resetT(c); INKC = C.ink;
  tx(c, '¿UN JUGUETE O UNA ACCIÓN?', 540, 95, { size: 62, col: C.ink, sh: C.goldL, max: 1000 }); }
startFilm('regalo_accion', cover);
