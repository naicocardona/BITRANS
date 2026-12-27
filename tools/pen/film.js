// TITÁN · «Tu fondo de pensiones rindió más de lo que crees» (martes 22 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuente: Superfinanciera, medición 30 jun 2022 – 30 jun 2026, fondos moderados 11,31 % a 12,5 %; mínima 7,89 % (La República, 23 jul 2026). Sin nombres de administradoras.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
const RED2 = '#C8423A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }
function payslip(c, x, y, s, T, tHi, sd) { c.save(); c.translate(x, y); c.scale(s, s);
  shp(c, R4(-170, -220, 340, 440), '#FFFFFF', { sharp: true, w: 5, lc: C.ink, seed: sd }); tx(c, 'TU NÓMINA', 0, -170, { size: 34, f: 'ui', col: C.ink, sh: null });
  for (let i = 0; i < 5; i++) ln(c, [[-130, -110 + i * 50], [130, -110 + i * 50]], { w: 3, col: '#C9C3B5', straight: true, seed: sd + 1 + i });
  const on = T > tHi; shp(c, R4(-145, 50, 290, 56), on ? C.goldL : '#FFFFFF', { sharp: true, w: on ? 5 : 2, lc: C.ink, seed: sd + 9 }); tx(c, 'PENSIÓN', 0, 80, { size: 34, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function vault(c, x, y, s, sd, label) { c.save(); c.translate(x, y); c.scale(s, s);
  shp(c, R4(-160, -150, 320, 300), C.navy2, { sharp: true, w: 5, lc: C.ink, seed: sd }); c.save(); c.strokeStyle = C.gold; c.lineWidth = 8; c.beginPath(); c.arc(0, -10, 70, 0, TAU); c.stroke(); c.restore();
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; ln(c, [[0, -10], [Math.cos(a) * 60, -10 + Math.sin(a) * 60]], { w: 5, col: C.gold, seed: sd + 1 + i }); }
  if (label) tx(c, label, 0, 115, { size: 30, f: 'ui', col: C.chalk, sh: null, max: 300 }); c.restore(); }

// 1 · Gancho: ¿cuánto ha rendido tu pensión? Más del 11 % al año
if (has('gancho')) { const s = 'gancho', t_d = As(s, 'te descuentan'), t_q = As(s, '¿sabes cuánto'), t_f = As(s, 'los fondos'), t_11 = As(s, 'once por ciento');
  hit(.05, 14, 'stamp'); hit(t_d + .1, 12, 'whoosh'); hit(t_q + .1, 12, 'ping'); hit(t_11 + .3, 24, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.07], [t_q, 1.0], [t_11, 1.0], [t_11 + .4, 1.08]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿CUÁNTO HA RENDIDO', 540, 175, { size: 78, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'TU PENSIÓN?', 540, 275, { size: 96, col: C.goldD, sh: C.goldL, sc: 1 + settle(T, .1, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    payslip(c, 270, 650, 1.0, T, t_d - .1, 9601); vault(c, 790, 650, 1.0, 9611, 'A TU NOMBRE');
    for (let q = 0; q < 4; q++) { const ph = ((T * .9 + q / 4) % 1); coin(c, 420 + ph * 220, 720 - 120 * Math.sin(ph * Math.PI), 24, T > t_d ? 1 : 0); }
    if (T > t_11) { pill(c, '+ DEL 11 % AL AÑO', 540, 1000, { size: 76, f: 'ui', sc: pb(T, t_11) * (1 + settle(T, t_11 + .2, { amp: .14, freq: 4, decay: 5 })), col: C.gold }); burst(c, 540, 1000, T, t_11 + .1, { R: 420, col: GRN }); tag(c, 'FONDOS MODERADOS · ÚLTIMOS 4 AÑOS', 540, 1110, { size: 28, bg: C.paper, sc: pb(T, t_11 + .2) }); }
    person(c, 150, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_11 ? 'o' : 'flat', brow: T > t_11 ? 1 : 0 });
    person(c, 930, 1345, .5, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'smile', armR: T > t_q ? [2.6, .5] : undefined });
    src(c, 'Superintendencia Financiera · medición jun 2022 – jun 2026 · rentabilidad pasada, no garantizada', 1430);
  }); }

// 2 · Tu cuenta: va a tu nombre y se invierte en acciones, bonos y otros activos
if (has('cuenta')) { const s = 'cuenta', t_n = As(s, 'no desaparece:'), t_c = As(s, 'a tu nombre,'), t_a = As(s, 'acciones,'), t_b = As(s, 'bonos'), t_o = As(s, 'otros activos.');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_n + .1, 16, 'stamp'); hit(t_c + .1, 12, 'ping'); hit(t_a + .1, 12, 'impact'); hit(t_b + .1, 12, 'impact'); hit(t_o + .1, 12, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_n, 1.0], [t_a, 1.0], [t_o + .3, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'ESA PLATA', 540, 175, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    if (T > t_n) stamp(c, 'NO DESAPARECE', 540, 290, T, t_n, { size: 66, col: GRN, rot: -.03 });
    vault(c, 540, 560, .9, 9701, T > t_c ? 'CUENTA A TU NOMBRE' : '');
    [['ACCIONES', t_a, C.goldL, 220], ['BONOS', t_b, C.lav, 540], ['OTROS ACTIVOS', t_o, '#B8F0CF', 860]].forEach(([w, t0, col, x], i) => { const k = pb(T, Math.min(t0 - .2, sec(s).t0 + .5 + i * .2)); if (k <= 0) return;
      arrow(c, [540, 700], [x, 880], pr(T, Math.min(t0 - .3, sec(s).t0 + .4 + i * .2), .4), { w: 6, seed: 9710 + i, bend: i === 1 ? 0 : 30 });
      card(c, x, 960 + 8 * Math.sin(T * 2 + i), 280, 150, { sc: k * (T > t0 && T < t0 + .4 ? 1.1 : 1), rot: i % 2 ? .03 : -.03, band: C.navy, seed: 9720 + i * 10, draw: (cc) => { tx(cc, w, 0, 30, { size: 38, f: 'ui', col: C.ink, sh: null, max: 250 }); } }); });
    person(c, 150, 1345, .46, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'smile' });
    src(c, 'Régimen de ahorro individual (fondos privados): cada afiliado tiene su propia cuenta', 1430);
  }); }

// 3 · Los datos: 4 fondos moderados entre 11,3 % y 12,5 % al año · mínima 7,9 %
if (has('datos')) { const s = 'datos', t_sf = As(s, 'Superintendencia'), t_j = As(s, 'junio de dos mil veintidós'), t_113 = As(s, 'once coma tres'), t_125 = As(s, 'doce coma cinco'), t_m = As(s, 'La mínima'), t_79 = As(s, 'siete coma');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_j + .1, 10, 'whoosh'); hit(t_113 + .2, 16, 'impact'); hit(t_125 + .2, 20, 'impact'); hit(t_79 + .1, 14, 'ping');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_113, 1.0], [t_125 + .3, 1.06], [t_m, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'LOS DATOS', 540, 175, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'SUPERFINANCIERA · JUN 2022 – JUN 2026', 540, 275, { size: 30, bg: C.paper, sc: pb(T, Math.min(t_sf, sec(s).t0 + .2)) });
    const base = 1080, sc = 48, vals = [11.31, 12.14, 12.16, 12.5];
    ln(c, [[130, base], [950, base]], { w: 5, straight: true, seed: 9801 });
    vals.forEach((v, i) => { const x = 230 + i * 205, p = pr(T, Math.min(t_113 - .4, sec(s).t0 + .5) + i * .15, .8, easeIO);
      shp(c, R4(x - 75, base - v * sc * p, 150, v * sc * p), i === 3 ? '#B8F0CF' : C.goldL, { sharp: true, w: 4, lc: C.ink, seed: 9810 + i });
      tag(c, 'FONDO ' + (i + 1), x, base + 40, { size: 24, bg: C.paper, sc: 1 });
      if (p > .95) tx(c, v.toFixed(v === 12.5 ? 1 : 2).replace('.', ',') + ' %', x, base - v * sc - 30, { size: 36, f: 'ui', col: C.ink, sh: null }); });
    // línea de la mínima
    const pm = pr(T, t_m - .2, .6, easeIO); if (pm > 0) { ln(c, [[130, base - 7.89 * sc], [130 + 820 * pm, base - 7.89 * sc]], { w: 6, col: RED2, straight: true, seed: 9820 }); }
    if (T > t_79) pill(c, 'MÍNIMA 7,89 %', 540, base - 7.89 * sc + 60, { size: 40, f: 'ui', sc: pb(T, t_79), col: '#FFD3CB' });
    if (T > t_125) burst(c, 845, base - 12.5 * sc - 30, T, t_125 + .1, { R: 220, col: GRN });
    person(c, 960, 1345, .42, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_125 ? 'o' : 'smile', brow: T > t_125 ? 1 : 0 });
    src(c, 'Rentabilidad de los 4 fondos moderados (sin nombres) · medición a 4 años de la Superfinanciera (La República, 23 jul 2026)', 1430);
  }); }

// 4 · Tres tipos de fondo: conservador, moderado y de mayor riesgo
if (has('tipos')) { const s = 'tipos', t_3 = As(s, 'tres tipos'), t_c = As(s, 'Conservador,'), t_m = As(s, 'moderado'), t_r = As(s, 'mayor riesgo.'), t_e = As(s, 'tu extracto');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_c + .1, 12, 'ping'); hit(t_m + .1, 12, 'ping'); hit(t_r + .1, 14, 'impact'); hit(t_e + .1, 12, 'whoosh');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_c, 1.0], [t_r + .3, 1.06], [t_e, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'HAY 3 TIPOS', 540, 185, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) * (1 + settle(T, t_3, { amp: .08, freq: 4, decay: 5 })), max: 1000 });
    [['CONSERVADOR', t_c, '#B8F0CF', .25], ['MODERADO', t_m, C.goldL, .55], ['MAYOR RIESGO', t_r, '#FFD3CB', .9]].forEach(([w, t0, col, g], i) => { const k = pb(T, Math.min(t0 - .2, sec(s).t0 + .3 + i * .2)); if (k <= 0) return; const x = 200 + i * 340, y = 560;
      c.save(); c.translate(x, y + 8 * Math.sin(T * 2 + i)); c.scale(k, k); shp(c, R4(-150, -170, 300, 340), col, { sharp: true, w: T > t0 && T < t0 + .6 ? 8 : 5, lc: C.ink, seed: 9901 + i });
      // medidor
      c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 90, Math.PI, 0); c.stroke(); const a = Math.PI + Math.PI * g * pr(T, t0, .6, easeIO); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 80, Math.sin(a) * 80); c.stroke();
      tx(c, w, 0, 110, { size: 32, f: 'ui', col: C.ink, sh: null, max: 280 }); c.restore(); });
    if (T > t_e - .2) { card(c, 540, 1000, 520, 200, { sc: pb(T, t_e - .2), rot: -.02, band: C.navy, seed: 9920, draw: (cc) => { tx(cc, 'TU EXTRACTO', 0, 0, { size: 44, f: 'ui', col: C.ink, sh: null }); tx(cc, 'TIPO DE FONDO: ¿?', 0, 60, { size: 34, f: 'ui', col: GRN, sh: null }); } }); }
    person(c, 960, 1345, .44, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'smile', armR: T > t_e ? [2.6, .5] : undefined });
    src(c, 'Cada tipo de fondo asume un nivel de riesgo distinto · contenido educativo', 1430);
  }); }

// 5 · Ojo: lo pasado no garantiza lo que viene; también hay años malos
if (has('ojo')) { const s = 'ojo', t_p = As(s, 'en el pasado'), t_g = As(s, 'no garantiza'), t_m = As(s, 'años malos,'), t_l = As(s, 'muchos años.');
  hit(sec(s).t0 + .05, 16, 'stamp'); hit(t_g + .1, 14, 'impact'); hit(t_m + .1, 16, 'whoosh'); hit(t_l + .1, 12, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_g, 1.0], [t_m, 1.0], [t_m + .4, 1.06]]) + .012 * Math.sin(L) + (T > t_m && T < t_m + .4 ? .01 * Math.sin(T * 80) : 0));
    stamp(c, 'EJEMPLO ILUSTRATIVO', 540, 200, T, sec(s).t0, { size: 50, col: C.goldD, rot: -.03 });
    // línea ilustrativa con subidas y bajadas (no son datos reales)
    const pts = [[140, 900], [230, 860], [320, 880], [410, 800], [500, 900], [590, 960], [680, 840], [770, 760], [860, 790], [940, 680]], p = pr(T, sec(s).t0 + .2, Math.max(2, t_l - sec(s).t0 - .5));
    const n = Math.max(2, Math.ceil(pts.length * p)); ln(c, pts.slice(0, n), { w: 8, col: C.navy, seed: 9951 });
    if (T > t_m) { c.save(); c.globalAlpha = .9; shp(c, R4(470, 760, 160, 240), 'rgba(200,66,58,.12)', { sharp: true, w: 0, lc: 'rgba(0,0,0,0)', seed: 9952 }); c.restore(); tag(c, 'AÑOS MALOS', 545, 1040, { size: 32, bg: '#FFD3CB', sc: pb(T, t_m) }); }
    if (T > t_g) pill(c, 'LO PASADO NO GARANTIZA LO QUE VIENE', 540, 380, { size: 40, f: 'ui', sc: pb(T, t_g) * (1 + settle(T, t_g + .2, { amp: .1, freq: 4, decay: 5 })), col: '#FFD3CB' });
    if (T > t_l) tag(c, 'ES PLATA PARA MUCHOS AÑOS', 540, 1160, { size: 34, bg: C.goldL, sc: pb(T, t_l) });
    person(c, 150, 1345, .46, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_m ? 'o' : 'flat', brow: T > t_m ? 1 : 0 });
    src(c, 'Gráfica ilustrativa, no corresponde a datos reales', 1430);
  }); }

// 6 · Cierre (noche): ¿has revisado tu extracto?
if (has('cierre')) { const s = 'cierre', t_t = As(s, 'es tuya.'), t_q = As(s, '¿Alguna vez'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(sec(s).t0 + .05, 14, 'whoosh'); hit(t_t + .1, 14, 'stamp'); hit(t_q + .1, 14, 'ping'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) { tx(c, 'TU PENSIÓN TAMBIÉN', 540, 200, { size: 78, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 }); tx(c, 'ES UNA INVERSIÓN', 540, 300, { size: 84, col: C.gold, sh: C.goldD, clipP: pr(T, sec(s).t0 + .3, .6, easeIO), max: 1000 }); }
    else { tx(c, '¿HAS REVISADO', 540, 200, { size: 88, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 }); tx(c, 'TU EXTRACTO?', 540, 300, { size: 92, col: C.gold, sh: C.goldD, clipP: pr(T, t_q, .6, easeIO), max: 1000 }); }
    card(c, 540, 560 + 10 * Math.sin(T * 2), 460, 260, { sc: pb(T, sec(s).t0 + .4), rot: -.03 + .02 * Math.sin(T * 1.5), band: C.navy, seed: 9981, draw: (cc) => { tx(cc, 'EXTRACTO', 0, -5, { size: 48, f: 'ui', col: C.ink, sh: null }); tx(cc, T > t_t ? 'ES TUYO' : 'PENSIÓN', 0, 75, { size: 50, f: 'ui', col: GRN, sh: null }); } });
    if (T > t_cm) tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 780, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    for (let q = 0; q < 6; q++) coin(c, 260 + q * 112, 940 + 20 * Math.sin(T * 3 + q), 26, pb(T, sec(s).t0 + .5 + q * .08));
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1300, .5, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// portada: los 4 fondos sobre la mínima
function cover(c) { const t = As('datos', 'siete coma'); drawScene(c, SC[2], Math.min(t + 1.2, SC[2].t1 - .05)); resetT(c); INKC = C.ink;
  tx(c, '¿CUÁNTO RINDIÓ TU PENSIÓN?', 540, 95, { size: 56, col: C.goldD, sh: C.goldL, max: 1000 }); }
startFilm('pension_rinde', cover);
