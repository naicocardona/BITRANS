// TITÁN · Línea B · «¿Cuánto gana un congresista? La cuenta en mínimos» (14 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/congresistas/guiones.py (Decreto 0303 de 2026; Decreto 2170 de 2013; Decreto 0030 de 2026 suspendido por el
// Consejo de Estado el 16 jul 2026; Decreto 0159 de 2026). Personas genéricas: ningún congresista real.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const SUIT = C.navy2;
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => '$' + Math.round(v).toLocaleString('de-DE');
const BAS = 13327111, REP = 23692648, PRI = 18098558, TOT = BAS + REP + PRI, MIN = 1750905, DIA = TOT / 30;
// edificio genérico con columnas y cúpula
function congress(c, x, y, k, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, [[-170, -300], [0, -380], [170, -300]], C.lav, { w: 6, lc: C.ink, seed: sd });
  shp(c, R4(-190, -300, 380, 40), C.paper, { sharp: true, w: 5, lc: C.ink, seed: sd + 1 });
  for (let i = 0; i < 5; i++) shp(c, R4(-165 + i * 72, -258, 36, 228), C.paper, { sharp: true, w: 4, lc: C.ink, seed: sd + 2 + i });
  shp(c, R4(-210, -30, 420, 30), C.lav, { sharp: true, w: 5, lc: C.ink, seed: sd + 9 });
  tx(c, 'CONGRESO', 0, -405, { size: 34, f: 'ui', col: C.ink }); c.restore(); }
function coin(c, x, y, r = 26) { c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); tx(c, '$', x, y + 2, { size: r * 1.1, f: 'ui', col: C.goldD }); c.restore(); }
function calPage(c, x, y, k, top, big, col, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-150, -150, 300, 300), C.paper, { sharp: true, w: 6, lc: C.ink, seed: sd }); shp(c, R4(-150, -150, 300, 80), col, { sharp: true, w: 6, lc: C.ink, seed: sd + 1 });
  tx(c, top, 0, -108, { size: 36, f: 'ui', col: C.chalk, max: 280 }); tx(c, big, 0, 45, { size: big.length > 6 ? 62 : 110, f: 'ui', col: C.ink, max: 280 }); c.restore(); }
// balanza: izq = 1 día de congresista, der = 1 mes de mínimo
function scale2(c, x, y, k, tilt, T, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  ln(c, [[0, 0], [0, 330]], { w: 9, straight: true, seed: sd }); shp(c, R4(-90, 330, 180, 30), C.navy, { sharp: true, w: 5, lc: C.ink, seed: sd + 1 });
  c.save(); c.rotate(tilt); ln(c, [[-330, 0], [330, 0]], { w: 9, straight: true, seed: sd + 2 }); c.restore();
  const ly = Math.sin(tilt) * -330, ry = Math.sin(tilt) * 330;
  [[-330, ly], [330, ry]].forEach(([px, py], i) => { ln(c, [[px, py], [px - 90, py + 120]], { w: 4, straight: true, seed: sd + 3 + i }); ln(c, [[px, py], [px + 90, py + 120]], { w: 4, straight: true, seed: sd + 5 + i });
    shp(c, [[px - 120, py + 120], [px + 120, py + 120], [px + 80, py + 160], [px - 80, py + 160]], C.goldL, { w: 5, lc: C.ink, seed: sd + 7 + i }); });
  c.restore(); return [x - 330 * k, y + (ly + 110) * k, x + 330 * k, y + (ry + 110) * k]; }

// ================= escenas =================
// 1 · Gancho: en un solo día más que tú en un mes
if (has('gancho')) { const s = 'gancho', t_d = As(s, 'en un solo día'), t_m = As(s, 'en un mes'), t_h = As(s, 'Haz la cuenta');
  hit(.05, 14, 'stamp'); hit(t_d + .1, 14, 'impact'); hit(t_m + .3, 18, 'impact'); hit(t_h + .05, 10, 'whoosh');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_d, 1.0], [t_h, 1.0], [t_h + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿CUÁNTO GANA', 540, 170, { size: 86, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'UN CONGRESISTA?', 540, 268, { size: 86, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .15, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    const tilt = -.22 * pr(T, t_m + .2, .8, easeOutBack);
    const [lx, ly, rx, ry] = scale2(c, 540, 600, 1.0, tilt, T, 9101);
    card(c, lx, ly - 60, 290, 150, { sc: 1 + settle(T, .1, { amp: .15, freq: 3, decay: 5 }), band: C.navy, seed: 9111, draw: (cc) => {
      tx(cc, '1 DÍA DE CONGRESISTA', 0, -40, { size: 24, f: 'ui', col: C.goldL, max: 260 }); tx(cc, T > t_d ? '≈ $1,8 M' : '?', 0, 36, { size: 50, f: 'ui', col: C.ink }); } });
    card(c, rx, ry - 60, 290, 150, { sc: 1 + settle(T, .2, { amp: .15, freq: 3, decay: 5 }), band: C.navy, seed: 9112, draw: (cc) => {
      tx(cc, '1 MES DE MÍNIMO', 0, -40, { size: 24, f: 'ui', col: C.goldL, max: 260 }); tx(cc, '$1.750.905', 0, 36, { size: 44, f: 'ui', col: C.ink }); } });
    if (T > t_m + .4) { stamp(c, 'GANA MÁS EN 1 DÍA', 540, 1020, T, t_m + .5, { size: 56, col: C.red, rot: -.04 }); burst(c, lx, ly, T, t_m + .4, { R: 240, col: C.gold }); }
    person(c, 250, 1345, .52, { seed: 31, shirt: SUIT, ...idle(T), look: 1, mouth: T > t_m ? 'smile' : 'flat', armR: T > t_d ? [2.6, .5] : undefined });
    person(c, 830, 1345, .52, { seed: 5, shirt: YOU, ...idle(T, 1), look: -1, mouth: T > t_m ? 'o' : 'flat', brow: T > t_m ? 1 : 0, sweat: T > t_m + .5 ? T : 0 });
    tag(c, 'CONGRESISTA', 250, 1420, { size: 26, bg: C.lav, sc: pb(T, .3) }); tag(c, 'TÚ', 830, 1420, { size: 26, bg: C.goldL, sc: pb(T, .4) });
  }); }

// 2 · Sueldo: básica + gastos de representación
if (has('sueldo')) { const s = 'sueldo', t_b = As(s, 'trece millones'), t_r = As(s, 'veintitrés millones'), t_g = As(s, 'gastos de representación');
  hit(sec(s).t0 + .05, 10, 'whoosh'); hit(t_b + .2, 16, 'impact'); hit(t_r + .2, 18, 'impact'); hit(t_g + .1, 10, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_b, 1.0], [t_g, 1.0], [t_g + .5, 1.04]]) + .012 * Math.sin(L));
    tx(c, 'SU SUELDO EN 2026', 540, 170, { size: 80, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    congress(c, 820, 1180, .8 * pb(T, sec(s).t0 - .3), 9200);
    const Bt = 1180, H = 720;
    [[BAS, 'SUELDO BÁSICO', Math.min(t_b - .2, sec(s).t0 + .1), '#C9B8F0'], [REP, 'GASTOS DE REPRESENTACIÓN', t_r - .2, C.goldL]].forEach(([v, lab, t0, col], i) => {
      const g = pr(T, t0, .7, easeOutBack); if (g <= 0) return; const y0 = Bt - (i ? H * BAS / TOT : 0), h = H * v / TOT * Math.min(1, g);
      shp(c, R4(140, y0 - h, 300, h), col, { sharp: true, w: 5, lc: C.ink, seed: 9201 + i });
      tx(c, lab, 290, y0 - h / 2 - 22, { size: 24, f: 'ui', col: C.ink, max: 280, al: Math.min(1, g) }); tx(c, fmt(v), 290, y0 - h / 2 + 22, { size: 38, f: 'ui', col: C.ink, al: Math.min(1, g) }); });
    ln(c, [[90, Bt], [520, Bt]], { w: 7, straight: true, seed: 9210 });
    if (T > t_g + .3) pill(c, '= ' + fmt(BAS + REP), 290, 360, { size: 46, f: 'ui', sc: pb(T, t_g + .3) });
    person(c, 600, 1345, .48, { seed: 31, shirt: SUIT, ...idle(T), look: -1, mouth: 'smile', armL: T > t_r ? [2.6, .5] : undefined });
    src(c, 'Asignación 2026 con reajuste del 7 % (Decreto 0303 de 2026)', 1430);
  }); }

// 3 · Prima especial ≈ $18 millones · total ≈ $55 millones
if (has('prima')) { const s = 'prima', t_p = As(s, 'una prima especial'), t_d = As(s, 'dieciocho millones'), t_t = As(s, 'Total:'), t_c = As(s, 'cincuenta y cinco');
  hit(t_p + .05, 12, 'whoosh'); hit(t_d + .2, 18, 'impact'); hit(t_t + .05, 10, 'stamp'); hit(t_c + .3, 20, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_c, 1.0], [t_c + .5, 1.07]]) + .012 * Math.sin(L));
    tx(c, 'Y ENCIMA…', 540, 170, { size: 86, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const Bt = 1180, H = 720;
    [[BAS, '#C9B8F0', 'BÁSICO'], [REP, C.goldL, 'REPRESENTACIÓN'], [PRI, '#FFB4A6', 'PRIMA ESPECIAL']].forEach(([v, col, lab], i) => {
      const t0 = i < 2 ? sec(s).t0 - .4 : t_p; const g = i < 2 ? 1 : pr(T, t0, .8, easeOutBack); if (T < t0) return;
      const y0 = Bt - H * [0, BAS, BAS + REP][i] / TOT, yy = i < 2 ? 0 : lerp(-700, 0, Math.min(1, g)), h = H * v / TOT;
      shp(c, R4(290, y0 - h + yy, 500, h), col, { sharp: true, w: 5, lc: C.ink, seed: 9301 + i });
      tx(c, lab, 540, y0 - h / 2 + yy - 18, { size: 28, f: 'ui', col: C.ink, max: 460 }); tx(c, i === 2 ? '≈ $18 millones' : fmt(v), 540, y0 - h / 2 + yy + 26, { size: 38, f: 'ui', col: C.ink }); });
    ln(c, [[230, Bt], [850, Bt]], { w: 7, straight: true, seed: 9310 });
    if (T > t_c) { stamp(c, '≈ $55 MILLONES AL MES', 540, 330, T, t_c + .1, { size: 60, col: C.red, rot: -.03 }); burst(c, 540, 520, T, t_c + .2, { R: 360, col: C.gold });
      for (let k = 0; k < 7; k++) { const ph = ((T - t_c) * .7 + k / 7) % 1; coin(c, k % 2 ? 940 : 140, 1150 - ph * 600 - (k % 3) * 40, 24 * Math.sin(ph * Math.PI)); } }
    person(c, 940, 1345, .44, { seed: 31, shirt: SUIT, ...idle(T), look: -1, mouth: 'smile', armR: T > t_c ? [2.6, .5] : undefined });
    person(c, 140, 1345, .44, { seed: 5, shirt: YOU, ...idle(T, 1), look: 1, mouth: T > t_c ? 'o' : 'flat', brow: T > t_d ? 1 : 0 });
    src(c, 'Prima especial: Decreto 2170 de 2013, reajustada cada año como la asignación (≈ $18,1 millones en 2026)', 1430);
  }); }

// 4 · Al día: $1,8 millones vs. el mínimo completo
if (has('dia')) { const s = 'dia', t_30 = As(s, 'treinta días'), t_v = As(s, 'más de un millón'), t_m = As(s, 'El mínimo completo'), t_mv = As(s, 'setecientos cincuenta mil.');
  hit(t_30 + .1, 12, 'whoosh'); hit(t_v + .3, 18, 'impact'); hit(t_m + .1, 12, 'ping'); hit(t_mv + .2, 16, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_v, 1.0], [t_mv, 1.0], [t_mv + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'DIVIDE ENTRE 30 DÍAS', 540, 170, { size: 78, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // calendario de 30 días que se va llenando
    const nd = Math.floor(30 * pr(T, sec(s).t0, Math.max(.6, t_v - sec(s).t0), easeIO));
    for (let i = 0; i < 30; i++) { const x = 175 + (i % 6) * 146, y = 330 + Math.floor(i / 6) * 92; const on = i < nd;
      shp(c, R4(x - 62, y - 38, 124, 76), on ? C.goldL : C.paper, { sharp: true, w: 3, lc: C.ink, seed: 9401 + i }); tx(c, String(i + 1), x, y + 2, { size: 30, f: 'ui', col: C.ink, al: on ? 1 : .4 }); }
    card(c, 290, 920, 430, 210, { sc: pb(T, t_v - .2), rot: -.03, band: C.navy, seed: 9440, draw: (cc) => {
      tx(cc, 'CONGRESISTA · 1 DÍA', 0, -15, { size: 26, f: 'ui', col: C.goldD }); tx(cc, fmt(DIA * pr(T, t_v, 1.2, easeIO)), 0, 50, { size: 54, f: 'ui', col: C.red }); } });
    card(c, 790, 920, 430, 210, { sc: pb(T, t_m - .2), rot: .03, band: C.navy, seed: 9441, draw: (cc) => {
      tx(cc, 'TÚ · 1 MES DE MÍNIMO', 0, -15, { size: 26, f: 'ui', col: C.goldD }); tx(cc, '$1.750.905', 0, 50, { size: 54, f: 'ui', col: C.ink }); } });
    if (T > t_mv + .2) tx(c, '>', 540, 935, { size: 110, f: 'ui', col: C.red, sc: pb(T, t_mv + .2) });
    person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_mv ? 'o' : 'flat', brow: T > t_mv ? 1 : 0, sweat: T > t_mv + .3 ? T : 0 });
    src(c, '≈ $55.118.317 ÷ 30 = $1.837.277 por día (cálculo propio) · mínimo 2026: Decreto 0159 de 2026', 1430);
  }); }

// 5 · El decreto y la suspensión (periódicos)
if (has('decreto')) { const s = 'decreto', t_e = As(s, 'En enero,'), t_j = As(s, 'Pero en julio,'), t_s = As(s, 'lo suspendió'), t_h = As(s, 'Así que hoy');
  hit(t_e + .1, 12, 'whoosh'); hit(t_j + .1, 12, 'whoosh'); hit(t_s + .1, 18, 'impact'); hit(t_h + .2, 16, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.03], [t_j, 1.0], [t_h, 1.0], [t_h + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, '¿Y LA PRIMA NO LA QUITARON?', 540, 170, { size: 60, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const k1 = pb(T, t_e - .2), k2 = pb(T, t_j - .2);
    if (k1 > 0) { c.save(); c.translate(lerp(-400, 300, Math.min(1, k1)), 560); c.rotate(-.06); newspaper(c, 0, 0, 440, 400, 0, { title: 'ENERO 2026', seed: 9501 }); c.restore();
      tag(c, 'DECRETO 0030: QUITA LA PRIMA', 300, 800, { size: 26, bg: C.goldL, sc: k1, rot: -.04 }); }
    if (k2 > 0) { c.save(); c.translate(lerp(1400, 780, Math.min(1, k2)), 640); c.rotate(.05); newspaper(c, 0, 0, 440, 400, 0, { title: 'JULIO 2026', seed: 9502 }); c.restore();
      tag(c, 'CONSEJO DE ESTADO: SUSPENDIDO', 780, 880, { size: 26, bg: '#FFD3CB', sc: pb(T, t_s), rot: .03 }); }
    if (T > t_s) { ln(c, [[100, 420], [500, 760]], { w: 12, col: C.red, p: pr(T, t_s, .4), seed: 9510 }); }
    if (T > t_h) { stamp(c, 'HOY LA PRIMA SIGUE', 540, 1060, T, t_h + .1, { size: 54, col: C.red, rot: -.04 }); burst(c, 540, 1060, T, t_h + .2, { R: 300, col: C.gold }); }
    person(c, 220, 1345, .46, { seed: 31, shirt: SUIT, ...idle(T), look: 1, mouth: T > t_s ? 'smile' : 'o', brow: T > t_e && T < t_s ? 1 : 0 });
    person(c, 860, 1345, .46, { seed: 5, shirt: YOU, ...idle(T, 1), look: -1, mouth: T > t_s ? 'o' : 'smile', brow: T > t_s ? 1 : 0 });
    src(c, 'Decreto 0030 del 19 ene 2026 · Consejo de Estado, Sección Segunda, auto del 16 jul 2026 (suspensión provisional, no es fallo final)', 1430);
  }); }

// 6 · Tú: más de dos años y medio para juntar un mes
if (has('tu')) { const s = 'tu', t_c = As(s, 'Con el mínimo,'), t_a = As(s, 'más de dos años'), t_g = As(s, 'sin gastar');
  hit(t_c + .05, 10, 'whoosh'); hit(t_a + .2, 18, 'impact'); hit(t_g + .1, 14, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_a, 1.0], [t_g, 1.0], [t_g + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'UN MES DE CONGRESISTA', 540, 170, { size: 74, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, '= ¿CUÁNTO TRABAJANDO TÚ?', 540, 260, { size: 54, col: C.goldD, sc: pb(T, sec(s).t0), max: 1000 });
    // 31,5 meses que se llenan uno por uno
    const nm = 31.5 * pr(T, sec(s).t0 + .2, Math.max(.8, t_a + .6 - sec(s).t0), easeIO);
    for (let i = 0; i < 32; i++) { const x = 135 + (i % 8) * 116, y = 380 + Math.floor(i / 8) * 110, f = Math.max(0, Math.min(1, nm - i)); const half = i === 31;
      shp(c, R4(x - 48, y - 40, half ? 48 : 96, 80), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 9601 + i });
      if (f > 0) shp(c, R4(x - 48, y - 40, (half ? 48 : 96) * f, 80), C.goldL, { sharp: true, w: 3, lc: C.ink, seed: 9640 + i });
      tx(c, String(i + 1), x - (half ? 24 : 0), y + 2, { size: 26, f: 'ui', col: C.ink, al: f > 0 ? 1 : .35 }); }
    if (T > t_a) pill(c, '≈ 31,5 MESES', 540, 880, { size: 56, f: 'ui', sc: pb(T, t_a + .1), col: '#FFD3CB' });
    if (T > t_a + .5) tag(c, 'MÁS DE 2 AÑOS Y MEDIO', 540, 990, { size: 34, bg: C.goldL, sc: pb(T, t_a + .5) });
    if (T > t_g) stamp(c, 'SIN GASTAR UN PESO', 540, 1110, T, t_g + .05, { size: 52, col: C.red, rot: -.04 });
    person(c, 900, 1345, .46, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_g ? 'o' : 'flat', brow: T > t_a ? 1 : 0, sweat: T > t_a ? T : 0, walk: T * 3 });
    src(c, '$55.118.317 ÷ $1.750.905 = 31,5 salarios mínimos (cálculo propio)', 1430);
  }); }

// 7 · Cierre (noche) llevado a inversión (Lady, 14 dic 2026): lo que importa es qué haces con lo que te sobra
if (has('cierre')) { const s = 'cierre', t_d = As(s, 'La diferencia'), t_sb = As(s, 'te sobra.'), t_c = As(s, 'Aunque sean'), t_co = As(s, 'constancia'), t_dv = As(s, 'diversificados,'), t_ti = As(s, 'el tiempo'),
  t_q = As(s, 'cuánto apartas'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_d + .05, 12, 'stamp'); hit(t_sb + .1, 12, 'impact'); hit(t_c + .2, 10, 'ping'); hit(t_co + .1, 10, 'ping'); hit(t_dv + .2, 14, 'impact'); hit(t_ti + .1, 10, 'whoosh');
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) {
      tx(c, 'NO ES SOLO CUÁNTO GANAS', 540, 210, { size: 66, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
      tx(c, 'ES QUÉ HACES CON LO QUE TE SOBRA', 540, 300, { size: 50, col: C.gold, sh: null, clipP: pr(T, Math.min(t_sb - .6, sec(s).t0 + .8), .6, easeIO), max: 1000 });
      // frasco que recibe $100.000 cada mes y una gráfica que sube con el tiempo
      const kj = pb(T, sec(s).t0 + .2); if (kj > 0) { c.save(); c.translate(300, 760); c.scale(kj, kj);
        shp(c, [[-130, -170], [130, -170], [145, 160], [-145, 160]], '#EEF3F8', { w: 6, lc: C.ink, seed: 9801 }); shp(c, R4(-100, -215, 200, 50), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 9802 });
        const n = Math.min(12, Math.floor(Math.max(0, T - t_c) * 1.6)); for (let m = 0; m < n; m++) coin(c, -80 + (m % 4) * 54, 128 - Math.floor(m / 4) * 48, 24);
        if (T > t_c) { const ph = ((T - t_c) * 1.6) % 1; coin(c, 0, -330 + ph * 260, 24 * (1 - ph * .2)); }
        c.restore(); }
      if (T > t_c) pill(c, '$100.000 AL MES', 300, 455, { size: 40, f: 'ui', sc: pb(T, t_c + .1) });
      if (T > t_co) tag(c, 'CON CONSTANCIA', 300, 990, { size: 30, bg: C.goldL, sc: pb(T, t_co) });
      if (T > t_dv) { const kp = pb(T, t_dv); c.save(); c.translate(780, 640); c.scale(kp, kp); const cols = [C.gold, C.lav, '#B8F0CF', '#FFD3CB']; let a0 = -Math.PI / 2 + T * .4;
        [.3, .25, .25, .2].forEach((f, q) => { c.save(); c.fillStyle = cols[q]; c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 130, a0, a0 + f * TAU); c.closePath(); c.fill(); c.stroke(); c.restore(); a0 += f * TAU; });
        c.restore(); tag(c, 'DIVERSIFICADO', 780, 820, { size: 30, bg: C.lav, sc: kp }); }
      if (T > t_ti) { const kt = pr(T, t_ti, 1.2, easeIO); const pts = []; for (let q = 0; q <= 20; q++) { const u = q / 20; pts.push([620 + 340 * u, 1080 - 150 * Math.pow(u, 1.8)]); }
        ln(c, [[620, 1090], [970, 1090]], { w: 4, col: C.chalk, straight: true, seed: 9810 }); ln(c, pts, { w: 8, col: C.gold, p: kt, seed: 9811 });
        tag(c, 'EL TIEMPO A TU FAVOR', 790, 1140, { size: 26, bg: C.goldL, sc: pb(T, t_ti + .3) }); }
    } else {
      tx(c, '¿CUÁNTO APARTAS', 540, 220, { size: 86, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 }); tx(c, 'CADA MES PARA INVERTIR?', 540, 320, { size: 66, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q + .1, .6, easeIO), max: 1000 });
      [['$0', t_q + .5, '#FFD3CB', 185], ['ALGO', t_q + .9, C.goldL, 540], ['CADA MES', t_q + 1.3, '#B8F0CF', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-145, -80, 290, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 9701 + i }); tx(c, w, 0, 4, { size: 50, f: 'ui', col: C.ink, max: 260 }); c.restore(); });
      tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
      [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    }
    if (T < t_q) person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_ti ? 'smile' : 'flat', armR: T > t_ti ? [2.6, .5] : undefined });
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: la balanza inclinada «gana más en 1 día» =================
function cover(c) { const t = As('gancho', 'Haz la cuenta'); drawScene(c, SC[0], Math.min(t + .6, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('congresistas', cover);
