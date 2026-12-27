// TITÁN · Noticia · «Mañana la Fed decide: qué significa para tu plata» · Short (sh) y TikTok (tk) · kit híbrido
// Fuentes: Reserva Federal, comunicado FOMC 28 oct 2026 (rango 3-3/4 a 4 %, votación 10–2, dos disidentes querían +1/4);
// calendario FOMC 2026 (reunión 8–9 dic, decisión 9 dic 2:00 p. m. ET = 2:00 p. m. Colombia). La subida de 0,25 es la EXPECTATIVA del mercado (futuros, según medios), no un hecho.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r, rot = 0, sym = '$') { c.save(); c.translate(x, y); c.rotate(rot); shp(c, blob(0, 0, r, r, 1700, { n: 22, amp: .03 }), C.gold, { w: 4, lc: C.ink, seed: 1700 }); tx(c, sym, 0, 3, { size: r * 1.1, col: C.ink, sh: null }); c.restore(); }
// reloj de pared: manecillas que corren hasta hh:mm
function clock(c, x, y, r, hh, mm, k = 1, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, blob(0, 0, r, r, 3001, { n: 36, amp: .02 }), o.face || C.paper, { w: 6, lc: o.lc || C.ink, seed: 3001 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ln(c, [[Math.sin(a) * r * .78, -Math.cos(a) * r * .78], [Math.sin(a) * r * .9, -Math.cos(a) * r * .9]], { w: i % 3 ? 3 : 6, col: o.lc || C.ink, straight: true, seed: 3002 + i }); }
  const ah = ((hh % 12) + mm / 60) / 12 * TAU, am = mm / 60 * TAU;
  ln(c, [[0, 0], [Math.sin(ah) * r * .5, -Math.cos(ah) * r * .5]], { w: 10, col: o.lc || C.ink, straight: true, seed: 3020 });
  ln(c, [[0, 0], [Math.sin(am) * r * .75, -Math.cos(am) * r * .75]], { w: 6, col: C.red, straight: true, seed: 3021 });
  shp(c, blob(0, 0, 10, 10, 3022), C.gold, { line: false }); c.restore(); }
// edificio con columnas (genérico, sin logos)
function temple(c, x, y, s, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  shp(c, [[-260, -230], [0, -360], [260, -230]], C.goldL, { w: 5, lc: C.ink, seed: 3101 });
  shp(c, R4(-270, -235, 540, 40), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 3102 });
  for (let i = 0; i < 6; i++) shp(c, R4(-230 + i * 86, -190, 44, 190), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 3103 + i });
  shp(c, R4(-290, 0, 580, 44), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 3110 }); c.restore(); }
// mesa larga con 12 personas (6 por lado, vistas de frente en dos filas)
function table12(c, T, x, y, k, hand = -1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  for (let i = 0; i < 6; i++) person(c, -375 + i * 150, -40, .24, { seed: 40 + i, shirt: [C.lav, C.vio, C.navy, C.lav, C.vio, C.navy][i], ...idle(T, i), look: 0, mouth: 'flat', armR: hand > 0 && i < 2 ? [2.6, -.3] : undefined });
  shp(c, R4(-470, 0, 940, 70), '#7A4E2B', { sharp: true, w: 5, lc: C.ink, seed: 3201 });
  for (let i = 0; i < 6; i++) person(c, -375 + i * 150, 250, .28, { seed: 46 + i, shirt: [C.vio, C.navy, C.lav, C.vio, C.navy, C.lav][i], ...idle(T, i + 6), look: 0, mouth: 'flat' });
  c.restore(); }
// barra de tasa: rango actual y rango esperado
function rateBar(c, x, y, w, T, tA, tB) { const v2x = v => x - w / 2 + (v - 3) / 2 * w;
  ln(c, [[x - w / 2, y], [x + w / 2, y]], { w: 6, straight: true, seed: 3301 });
  [3, 3.5, 4, 4.5, 5].forEach((v, i) => { ln(c, [[v2x(v), y - 14], [v2x(v), y + 14]], { w: 4, straight: true, seed: 3302 + i }); tx(c, (v + '').replace('.', ',') + ' %', v2x(v), y + 72, { size: 26, f: 'ui', col: C.ink }); });
  const ka = pr(T, tA, .6, easeIO); if (ka > 0) { shp(c, R4(v2x(3.75), y - 40, (v2x(4) - v2x(3.75)) * ka, 80), C.gold, { sharp: true, w: 4, lc: C.ink, seed: 3310 }); }
  const kb = tB == null ? 0 : pr(T, tB, .6, easeIO); if (kb > 0) { c.save(); c.setLineDash([12, 10]); shp(c, R4(v2x(4), y - 40, (v2x(4.25) - v2x(4)) * kb, 80), 'rgba(217,96,79,.35)', { sharp: true, w: 4, lc: C.red, seed: 3311 }); c.restore(); }
  return v2x; }
function thermo(c, x, y, h, lvl, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-26, -h, 52, h), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 3401 }); shp(c, blob(0, 30, 44, 44, 3402), C.red, { w: 5, lc: C.ink, seed: 3402 });
  shp(c, R4(-14, -h * lvl, 28, h * lvl + 10), C.red, { sharp: true, line: false }); c.restore(); }
// gráfico de línea simple
function spark(c, x, y, w, h, pts, p, col) { const P = pts.map((v, i) => [x + i / (pts.length - 1) * w, y - v * h]); ln(c, P, { w: 7, col, p, seed: 3501 }); }
function jar(c, x, y, s, fill, label, col) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-90, -230, 180, 230), 'rgba(220,239,245,.55)', { sharp: true, w: 5, lc: C.ink, seed: 1950 });
  if (fill > 0) shp(c, R4(-84, -6 - 216 * fill, 168, 216 * fill), col || C.gold, { sharp: true, line: false }); ln(c, [[-100, -230], [100, -230]], { w: 8, straight: true, seed: 1955 }); c.restore(); if (label) tag(c, label, x, y + 40 * s, { size: 26, bg: C.goldL }); }

// ================= escenas =================
// 1 · Gancho: mañana 2:00 p. m., 12 personas, bolsa y dólar
if (has('gancho')) { const s = 'gancho', t_2 = As(s, 'dos de la tarde,'), t_12 = As(s, 'doce personas'), t_d = As(s, 'decisión'), t_b = As(s, 'bolsa'), t_u = As(s, 'dólar'), t_m = As(s, 'mundo.');
  hit(.05, 10, 'stamp'); hit(t_2 + .1, 12, 'impact'); hit(t_12 + .1, 12, 'impact'); hit(t_d + .15, 18, 'stamp'); hit(t_b + .05, 10, 'impact'); hit(t_u + .05, 10, 'impact'); hit(t_m + .1, 12, 'ping');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_d, 1.0], [t_d + .4, 1.04]]) + .012 * Math.sin(L * 1.2));
    tx(c, 'MAÑANA 2:00 P. M.', 540, 165, { size: 86, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, '12 PERSONAS DECIDEN', 540, 255, { size: 62, col: C.red, sh: null, clipP: pr(T, .1, .6, easeIO), max: 1000 });
    const run = pr(T, 0, Math.max(.5, t_2 + .3), easeIO); clock(c, 540, 470, 140, lerp(8, 14, run), lerp(20, 60, run) % 60, 1 + settle(T, t_2, { amp: .08, freq: 4, decay: 6 }));
    if (T > t_2) tag(c, 'HORA DE COLOMBIA', 540, 650, { size: 30, bg: C.goldL, sc: pb(T, t_2) });
    table12(c, T, 540, 900, .95 * (T < t_12 ? 1 : 1 + settle(T, t_12, { amp: .06, freq: 4, decay: 6 }))); if (T > t_12) burst(c, 540, 900, T, t_12 + .1, { R: 380, col: C.gold });
    if (T > t_d) { stamp(c, 'DECISIÓN', 540, 935, T, t_d + .1, { size: 76, col: C.red, rot: -.05 }); }
    // bolsa y dólar se sacuden
    const sh = u => Math.sin(T * 30) * 10 * Math.exp(-(T - u) * 3);
    if (T > t_b) pill(c, 'BOLSA', 270 + (T > t_b ? sh(t_b) : 0), 1250, { size: 54, f: 'ui', sc: pb(T, t_b) });
    if (T > t_u) pill(c, 'DÓLAR', 810 + (T > t_u ? sh(t_u) : 0), 1250, { size: 54, f: 'ui', sc: pb(T, t_u), col: '#FFB4A6' });
    if (T > t_m) { arrow(c, [380, 1250], [700, 1250], pr(T, t_m, .5), { col: C.goldD, bend: 60, w: 6 }); }
    src(c, 'Reserva Federal (FOMC): reunión 8–9 dic 2026 · decisión 9 dic, 2:00 p. m. (EE. UU. este = Colombia)', 1400);
  }); }

// 2 · TikTok · ¿Qué es la Fed?
if (has('quees')) { const s = 'quees', t_r = As(s, 'Reserva Federal,'), t_b = As(s, 'banco central'), t_t = As(s, 'tasa de interés:'), t_p = As(s, 'precio de la plata');
  hit(t_r + .1, 12, 'impact'); hit(t_b + .1, 8, 'ping'); hit(t_t + .1, 14, 'stamp'); hit(t_p + .1, 10, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'LA RESERVA FEDERAL', 540, 190, { size: 76, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    temple(c, 540, 700, 1.05, pb(T, sec(s).t0 - .2));
    tag(c, 'EL BANCO CENTRAL DE EE. UU.', 540, 300, { size: 32, bg: C.goldL, sc: pb(T, t_b) });
    if (T > t_t) stamp(c, 'TASA DE INTERÉS', 540, 860, T, t_t + .1, { size: 70, col: C.goldD, rot: -.04 });
    // el precio de la plata prestada: monedas con etiqueta de precio
    const kp = pb(T, t_p); if (kp > 0) { for (let k = 0; k < 3; k++) coin(c, 380 + k * 120, 1080 - Math.abs(Math.sin(T * 3 + k)) * 18, 46, .2 * Math.sin(T + k)); tag(c, '% = PRECIO', 760, 1060, { size: 36, bg: '#FFD3CB', sc: kp, rot: .06 }); }
    person(c, 900, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_t ? 'o' : 'smile' });
    src(c, 'La Reserva Federal fija el rango objetivo de la tasa de fondos federales', 1400);
  }); }

// 3 · La tasa hoy: 3,75 %–4 % (TikTok: octubre, 2 querían subir · Short: + expectativa)
if (has('ahora')) { const s = 'ahora', t_h = As(s, 'tres coma setenta'), t_c = As(s, 'cuatro por ciento');
  const t_o = TK ? As(s, 'octubre') : null, t_q = TK ? As(s, 'quieta,') : null, t_2 = TK ? As(s, 'dos de sus miembros') : null, t_s = TK ? As(s, 'subirla.') : null;
  const t_e = TK ? null : As(s, 'mercado espera'), t_u = TK ? null : As(s, 'un cuarto de punto,'), t_i = TK ? null : As(s, 'inflación');
  hit(t_h + .1, 12, 'impact'); hit(t_c + .1, 12, 'impact');
  if (TK) { hit(t_o + .1, 8, 'ping'); hit(t_q + .1, 10, 'impact'); hit(t_2 + .1, 12, 'impact'); hit(t_s + .1, 16, 'stamp'); } else { hit(t_e + .1, 8, 'ping'); hit(t_u + .1, 16, 'stamp'); hit(t_i + .1, 10, 'impact'); }
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'LA TASA HOY', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    const v2x = rateBar(c, 540, 470, 860, T, t_h - .1, TK ? null : t_u);
    pill(c, '3,75 % – 4 %', TK ? 540 : 290, 340, { size: 58, f: 'ui', sc: pb(T, t_c) });
    if (TK) {
      card(c, 540, 760, 820, 220, { sc: pb(T, t_o - .2), band: C.navy, seed: 3601, draw: (cc) => { tx(cc, 'OCTUBRE 2026', 0, -70, { size: 28, f: 'ui', col: C.chalk }); tx(cc, 'La dejaron quieta', 0, 0, { size: 54, f: 'hand', col: C.ink, sh: null }); tx(cc, 'VOTACIÓN 10 – 2', 0, 66, { size: 30, f: 'ui', col: C.goldD, al: pr(T, t_q, .4) }); } });
      // 12 cabezas, 2 levantan la mano
      for (let i = 0; i < 12; i++) { const up = i >= 10 && T > t_2; person(c, 120 + (i % 6) * 168, 1060 + Math.floor(i / 6) * 230, .26, { seed: 60 + i, shirt: up ? C.red : [C.lav, C.vio, C.navy][i % 3], ...idle(T, i), look: 0, mouth: up ? 'o' : 'flat', armR: up ? [2.6, -.3] : undefined, jump: up ? Math.max(0, Math.sin((T - t_2) * 7)) * 14 * Math.exp(-(T - t_2)) : 0 }); }
      if (T > t_s) stamp(c, '2 QUERÍAN SUBIRLA', 540, 930, T, t_s + .1, { size: 54, col: C.red, rot: -.04 });
      src(c, 'Reserva Federal, comunicado del 28 oct 2026: rango 3-3/4 a 4 %; dos votos pedían subir 1/4 de punto', 1400);
    } else {
      if (T > t_u) { arrow(c, [v2x(3.875), 400], [v2x(4.125), 400], pr(T, t_u, .5), { col: C.red, bend: 50, w: 7 }); tag(c, '+0,25 · EXPECTATIVA', 760, 620, { size: 32, bg: '#FFD3CB', sc: pb(T, t_u + .1) }); }
      for (let i = 0; i < 5; i++) person(c, 150 + i * 190, 1020, .32, { seed: 80 + i, shirt: [C.lav, C.vio, YOU, C.navy, C.lav][i], ...idle(T, i), look: 0, mouth: T > t_u ? 'o' : 'flat', armR: T > t_e && i % 2 === 0 ? [2.6, -.3] : undefined });
      thermo(c, 900, 1290, 170, .3 + .5 * pr(T, t_i, 1.2), pb(T, t_i - .1)); if (T > t_i) tag(c, 'INFLACIÓN ALTA', 640, 1260, { size: 30, bg: '#FFD3CB', sc: pb(T, t_i + .1) });
      src(c, 'Reserva Federal, comunicado 28 oct 2026 · +0,25 = lo que espera el mercado (futuros), no es seguro', 1400);
    }
  }); }

// 4 · TikTok · El mercado espera un cuarto de punto
if (has('espera')) { const s = 'espera', t_m = As(s, 'mercado espera'), t_u = As(s, 'un cuarto de punto,'), t_i = As(s, 'inflación');
  hit(t_m + .1, 10, 'impact'); hit(t_u + .1, 18, 'stamp'); hit(t_i + .1, 12, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_u, 1.0], [t_u + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, '¿QUÉ ESPERAN?', 540, 190, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    // pantalla grande con la expectativa
    card(c, 540, 500, 760, 380, { sc: pb(T, t_m - .2), band: C.navy, seed: 3701, draw: (cc) => { tx(cc, 'EXPECTATIVA DEL MERCADO', 0, -140, { size: 28, f: 'ui', col: C.chalk });
      if (T < t_u) tx(cc, '?', 0, -10, { size: 150, f: 'ui', col: C.vio, sh: null, sc: 1 + .06 * Math.sin(T * 6) }); tx(cc, '+0,25', 0, -10, { size: 150, f: 'ui', col: C.goldD, sh: null, sc: pb(T, t_u) }); tx(cc, 'UN CUARTO DE PUNTO', 0, 110, { size: 36, f: 'ui', col: C.ink, al: pr(T, t_u + .2, .4) }); } });
    if (T > t_u) burst(c, 540, 490, T, t_u + .1, { R: 300, col: C.gold });
    for (let i = 0; i < 4; i++) person(c, 180 + i * 240, 1100, .42, { seed: 90 + i, shirt: [C.lav, YOU, C.vio, C.navy][i], ...idle(T, i), look: 0, mouth: T > t_u ? 'o' : 'flat', brow: T > t_i ? 1 : 0 });
    thermo(c, 920, 1320, 200, .3 + .6 * pr(T, t_i, 1.2), pb(T, t_i - .1)); if (T > t_i) tag(c, 'LA INFLACIÓN SIGUE ALTA', 560, 1300, { size: 32, bg: '#FFD3CB', sc: pb(T, t_i + .1) });
    src(c, 'Expectativa según futuros de tasas citados por medios; la Fed dijo en octubre que la inflación «sigue elevada»', 1400);
  }); }

// 5 · ¿Por qué te importa? Dólares pagan más, acciones, dólar vs. peso
if (has('importa')) { const s = 'importa', t_q = TK ? As(s, 'Por qué te importa') : null, t_g = As(s, 'guardar plata'), t_m = As(s, 'paga más'), t_a = As(s, 'acciones'), t_p = As(s, 'frente al peso.');
  if (t_q) hit(t_q + .1, 10, 'ping'); hit(t_g + .1, 8, 'impact'); hit(t_m + .1, 14, 'stamp'); hit(t_a + .1, 10, 'impact'); hit(t_p + .1, 12, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '¿Y A TI QUÉ?', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    if (TK) tag(c, 'SI INVIERTES DESDE COLOMBIA', 540, 300, { size: 32, bg: C.goldL, sc: pb(T, t_q + .3) });
    // 1) frasco de dólares que se llena más
    const f = .25 + .5 * pr(T, t_m, 1.0); jar(c, 230, 720, .95, f, 'AHORRO EN US$', C.green); if (T > t_m) { tag(c, 'PAGA MÁS', 230, 420, { size: 34, bg: C.green, col: C.paper, sc: pb(T, t_m) }); for (let k = 0; k < 3; k++) { const u = pr(T, t_m + k * .2, .6, x => x); if (u > 0 && u < 1) coin(c, 230, lerp(360, 560, u), 30, u * 6, 'US$'); } }
    // 2) acciones: línea que puede pesar
    const ka = pb(T, t_a - .2); if (ka > 0) { card(c, 760, 600, 440, 300, { sc: ka, band: C.navy, seed: 3801, draw: (cc) => { tx(cc, 'ACCIONES', 0, -110, { size: 26, f: 'ui', col: C.chalk }); spark(cc, -170, 90, 340, 160, [.3, .6, .5, .8, .7, .5, .45], pr(T, t_a, 1.0), C.red); tx(cc, 'PUEDE PESAR', 0, 110, { size: 28, f: 'ui', col: C.red, al: pr(T, t_a + .5, .4) }); } }); }
    // 3) balanza dólar vs. peso
    const kp = pb(T, t_p - .6); if (kp > 0) { c.save(); c.translate(540, 1080); c.scale(kp, kp); const tilt = .12 * Math.sin(T * 2.2);
      ln(c, [[0, 0], [0, 140]], { w: 8, straight: true, seed: 3810 }); c.save(); c.rotate(tilt); ln(c, [[-300, 0], [300, 0]], { w: 8, straight: true, seed: 3811 });
      pill(c, 'US$', -300, -50, { size: 46, f: 'ui' }); pill(c, 'COP', 300, -50, { size: 46, f: 'ui', col: '#FFB4A6' }); c.restore(); c.restore(); }
    person(c, 920, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_p ? 'o' : 'smile', brow: T > t_a ? 1 : 0 });
    src(c, 'Efectos posibles, no seguros: tasas más altas suelen subir el rendimiento del ahorro en dólares', 1400);
  }); }

// 6 · TikTok · La sorpresa mueve más que la decisión
if (has('sorpresa')) { const s = 'sorpresa', t_o = As(s, 'ojo:'), t_s = As(s, 'sorpresa'), t_d = As(s, 'que la decisión.'), t_c = As(s, 'cualquier lado.');
  hit(t_o + .1, 10, 'ping'); hit(t_s + .1, 16, 'stamp'); hit(t_d + .1, 10, 'impact'); hit(t_c + .1, 14, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * 1.3));
    tx(c, 'OJO', 540, 190, { size: 120, col: C.red, sc: pb(T, t_o - .1) });
    // dos cajas: lo esperado (pequeño) y la sorpresa (grande, se sacude)
    card(c, 290, 560, 400, 260, { sc: pb(T, t_o + .2), band: C.navy, seed: 3901, draw: (cc) => { tx(cc, 'LO ESPERADO', 0, -80, { size: 26, f: 'ui', col: C.chalk }); tx(cc, 'mueve poco', 0, 20, { size: 46, f: 'hand', col: C.ink, sh: null }); } });
    const ks = pb(T, t_s - .1); if (ks > 0) { c.save(); c.translate(790, 560); c.rotate(.05 * Math.sin(T * 18) * Math.exp(-(T - t_s) * 1.5)); card(c, 0, 0, 440, 320, { sc: ks, bg: '#FFD3CB', band: C.red, seed: 3902, draw: (cc) => { tx(cc, 'LA SORPRESA', 0, -100, { size: 26, f: 'ui', col: C.chalk }); tx(cc, '¡mueve más!', 0, 20, { size: 58, f: 'hand', col: C.red, sh: null }); } }); c.restore(); }
    if (T > t_s) burst(c, 790, 560, T, t_s + .1, { R: 280, col: C.red });
    // flechas hacia cualquier lado
    if (T > t_c) { [[540, 1000, 240, 880], [540, 1000, 840, 880], [540, 1000, 300, 1150], [540, 1000, 780, 1150]].forEach(([a, b, x2, y2], i) => arrow(c, [a, b], [x2, y2], pr(T, t_c + i * .08, .4), { col: i % 2 ? C.green : C.red, bend: 30, w: 7, seed: 3910 + i })); tx(c, '?', 540, 1010, { size: 120, col: C.vio, sh: null, sc: pb(T, t_c) }); }
    person(c, 540, 1345, .58, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_c ? 'o' : 'flat', brow: 1, sweat: T > t_c ? T : 0 });
  }); }

// 7 · TikTok · Plan que aguante cualquier noticia (periódicos volando)
if (has('leccion')) { const s = 'leccion', t_n = As(s, 'Nadie sabe'), t_a = As(s, 'adivinando'), t_p = As(s, 'con un plan'), t_c = As(s, 'cualquier noticia.');
  hit(t_n + .1, 10, 'impact'); hit(t_a + .1, 10, 'impact'); hit(t_p + .1, 16, 'stamp'); hit(t_c + .1, 12, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'NADIE SABE', 540, 190, { size: 100, col: C.ink, sc: pb(T, t_n - .2) });
    // periódicos que vuelan alrededor
    for (let k = 0; k < 6; k++) { const u = ((T - sec(s).t0) * .35 + k / 6) % 1, x = lerp(-150, 1230, u), y = 420 + k * 95 + Math.sin(T * 2 + k) * 40; newspaper(c, x, y, 190, 130, Math.sin(T * 3 + k) * .4, { seed: 4000 + k }); }
    if (T > t_a) stamp(c, 'NO ADIVINAR', 540, 330, T, t_a + .1, { size: 60, col: C.red, rot: .04 });
    // persona firme con su plan
    const kp = pb(T, t_p - .1); person(c, 540, 1280, .62, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_p ? 'grin' : 'flat',
      prop: (cc, hL, hR) => { if (kp > 0) { cc.save(); cc.translate(hR[0] + 30, hR[1] - 50); cc.scale(kp, kp); shp(cc, R4(-70, -90, 140, 180), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 4020 }); tx(cc, 'PLAN', 0, -50, { size: 34, f: 'ui', col: C.ink }); for (let k = 0; k < 3; k++) ln(cc, [[-45, -5 + k * 34], [45, -5 + k * 34]], { w: 3, col: C.goldD, straight: true, seed: 4021 + k }); cc.restore(); } } });
    if (T > t_c) { ring(c, 540, 1080, 330, 330, pr(T, t_c, .6), { col: C.gold, w: 8 }); tag(c, 'AGUANTA CUALQUIER NOTICIA', 540, 760, { size: 34, bg: C.goldL, sc: pb(T, t_c + .1) }); }
  }); }

// 8 · Cierre (noche): ¿vas a estar pendiente?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Vas a estar pendiente'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  const t_nb = TK ? null : As(s, 'nadie sabe'), t_pl = TK ? null : As(s, 'con un plan,'), t_ad = TK ? null : As(s, 'adivinando'), t_ni = TK ? As(s, 'ni te enteras?') : null;
  hit(t_q + .1, 14, 'stamp'); if (!TK) { hit(t_nb + .1, 10, 'impact'); hit(t_pl + .1, 12, 'impact'); hit(t_ad + .1, 8, 'ping'); } else hit(t_ni + .1, 10, 'impact'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (!TK) { tx(c, 'NADIE SABE', 540, 220, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, t_nb - .3, .6, easeIO) }); tag(c, 'CON UN PLAN', 330, 320, { size: 32, bg: C.goldL, sc: pb(T, t_pl) }); tag(c, 'NO ADIVINANDO', 750, 320, { size: 32, bg: '#FFD3CB', sc: pb(T, t_ad) }); }
    else tx(c, 'TU TURNO', 540, 240, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO) });
    clock(c, 540, 1000, 120, 14, 0, pb(T, sec(s).t0), { face: C.navy2, lc: C.chalk });
    [[230, YOU, 1], [850, C.lav, -1]].forEach(([x, sh, lk], i) => person(c, x, 1250, .55, { seed: 70 + i, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile' }));
    const kq = pb(T, t_q - .3); if (kq > 0) card(c, 540, 600 + 8 * Math.sin(T * 1.7), 900, 290, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 4150, draw: (cc) => { tx(cc, 'CUÉNTAME EN LOS COMENTARIOS', 0, -110, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Vas a estar pendiente', 0, -10, { size: 60, f: 'hand', col: C.ink, sh: null }); tx(cc, 'mañana a las 2:00 p. m.?', 0, 68, { size: 56, f: 'hand', col: C.goldD, sh: null }); } });
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'mundo.'); drawScene(c, SC[k], Math.min(t + .6, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('fed-diciembre', cover);
