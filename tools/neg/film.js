// TITÁN · «¿Cuántos negocios sobreviven en Colombia?» (13 dic 2026, tendencia «Negocios») · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuente: Confecámaras, «Profundizando en la Movilidad Empresarial» (3 oct 2025), cohorte 2019 → 2024. Ver entregas/titan/negocios_sobreviven/guiones.py.
// Contorno real de Colombia (Natural Earth, world-atlas, ISC): tools/geo/col_ring50.json, inyectado por tools/neg/build.sh como GEO.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => Math.round(v).toLocaleString('de-DE');
// --- mapa
function geoMean(ring) { let mx = 0, my = 0; ring.forEach(p => { mx += p[0]; my += p[1]; }); return [mx / ring.length, my / ring.length]; }
function proj(ring, x0, y0, s, lat0) { const k = Math.cos(lat0 * Math.PI / 180), [mx, my] = geoMean(ring); return ring.map(p => [x0 + (p[0] - mx) * k * s, y0 - (p[1] - my) * s]); }
function ll(ring, lon, lat, x0, y0, s, lat0) { const k = Math.cos(lat0 * Math.PI / 180), [mx, my] = geoMean(ring); return [x0 + (lon - mx) * k * s, y0 - (lat - my) * s]; }
function country(c, ring, x0, y0, s, lat0, fill, o = {}) { const P = proj(ring, x0, y0, s, lat0); c.save(); if (o.al !== undefined) c.globalAlpha = o.al;
  c.save(); c.translate(8, 10); c.fillStyle = 'rgba(13,16,32,.15)'; c.fill(polyPath(P, true)); c.restore();
  shp(c, P, fill, { sharp: true, w: o.w ?? 5, lc: C.ink, seed: o.seed ?? 1301 }); c.restore(); }
function pin(c, x, y, k, col) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, [[0, 0], [-26, -44], [-30, -70], [-18, -92], [0, -98], [18, -92], [30, -70], [26, -44]], col, { w: 4, lc: C.ink, seed: 1311 });
  c.save(); c.fillStyle = C.paper; c.beginPath(); c.arc(0, -66, 12, 0, TAU); c.fill(); c.restore(); c.restore(); }
// --- local (tiendita) con cortina que baja
function shop(c, x, y, w, shut, sd, ok) { const h = w * .9; shp(c, R4(x - w / 2, y - h, w, h), ok ? '#B8F0CF' : C.paper, { sharp: true, w: 2.5, lc: C.ink, seed: sd });
  shp(c, R4(x - w / 2 - 3, y - h - 8, w + 6, 14), sd % 3 ? C.lav : C.goldL, { sharp: true, w: 2, lc: C.ink, seed: sd + 1 });
  if (shut > 0) { c.save(); c.fillStyle = '#9A9AA8'; c.fillRect(x - w / 2, y - h + 6, w, (h - 6) * shut); c.strokeStyle = C.ink; c.lineWidth = 1.5;
    for (let k = 1; k < 5; k++) { const yy = y - h + 6 + (h - 6) * shut * k / 5; c.beginPath(); c.moveTo(x - w / 2, yy); c.lineTo(x + w / 2, yy); c.stroke(); } c.restore(); } }

// ================= escenas =================
// 1 · Gancho: 100 locales; 68 bajan la cortina
if (has('gancho')) { const s = 'gancho', t_c = As(s, 'Colombia'), t_68 = As(s, 'sesenta y ocho'), t_5 = As(s, 'cinco años después.');
  hit(.05, 14, 'stamp'); hit(t_c + .1, 10, 'whoosh'); hit(t_68 + .1, 18, 'impact'); hit(t_5 + .1, 14, 'stamp');
  // orden pseudoaleatorio fijo de cierre
  const ORD = Array.from({ length: 100 }, (_, i) => i).sort((a, b) => ((a * 37 + 11) % 101) - ((b * 37 + 11) % 101)); const SH = new Set(ORD.slice(0, 68));
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_c, 1.0], [t_5, 1.0], [t_5 + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿CUÁNTOS NEGOCIOS', 540, 170, { size: 84, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'SOBREVIVEN?', 540, 265, { size: 84, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .15, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tag(c, '100 NEGOCIOS ABIERTOS EN 2019', 540, 360, { size: 32, bg: C.goldL, sc: 1 + settle(T, .25, { amp: .15, freq: 3, decay: 5 }) });
    let n = 0; for (let i = 0; i < 100; i++) { const x = 135 + (i % 10) * 90, y = 480 + Math.floor(i / 10) * 72, r = ORD.indexOf(i);
      const sh = SH.has(i) ? pr(T, t_68 - .2 + r * .022, .25, easeIn) : 0; if (sh >= 1) n++; shop(c, x, y, 62, sh, 9800 + i * 3, !SH.has(i) && T > t_5); }
    if (T > t_68 - .2) pill(c, n + ' CERRARON', 540, 1250, { size: 58, f: 'ui', col: '#FFB4A6', sc: pb(T, t_68 - .2) });
    if (T > t_5) tag(c, '32 SIGUEN ABIERTOS', 540, 1330, { size: 30, bg: '#B8F0CF', sc: pb(T, t_5 + .2) });
    if (T > t_5) stamp(c, 'EN 5 AÑOS', 820, 1150, T, t_5, { size: 52, col: C.red, rot: .06 });
    person(c, 180, 1360, .46, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_68 ? 'o' : 'smile', brow: T > t_68 ? 1 : 0, sweat: T > t_5 ? T : 0 });
    src(c, 'Confecámaras, «Profundizando en la Movilidad Empresarial», oct 2025 · cohorte 2019', 1430);
  }); }

// 2 · El dato: 306.607 creadas → 98.383 activas = 32 %
if (has('dato')) { const s = 'dato', t_l = As(s, 'Lo dice'), t_3 = As(s, 'trescientas seis mil'), t_9 = As(s, 'noventa y ocho mil'), t_32 = As(s, 'El treinta y dos');
  hit(t_l + .05, 10, 'whoosh'); hit(t_3 + .2, 14, 'impact'); hit(t_9 + .2, 14, 'impact'); hit(t_32 + .1, 18, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_3 + .5, 1.0], [t_32, 1.0], [t_32 + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'LO DICE CONFECÁMARAS', 540, 170, { size: 74, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const Bt = 1130, H = 640, M = 306607;
    [[300, 306607, sec(s).t0 + .2, C.goldL, 'CREADAS EN 2019'], [780, 98383, t_9 - .2, '#B8F0CF', 'ACTIVAS EN 2024']].forEach(([x, v, t0, col, lab], i) => {
      const g = pr(T, t0, 1.0, easeIO); if (g <= 0) return; const h = H * v / M * g;
      shp(c, R4(x - 150, Bt - h, 300, h), col, { sharp: true, w: 5, lc: C.ink, seed: 9901 + i });
      tag(c, lab, x, Bt + 50, { size: 30, bg: C.paper, sc: pb(T, t0) });
      pill(c, fmt(v * Math.min(1, g * 1.02)), x, Bt - h - 60, { size: 50, f: 'ui', sc: pb(T, t0 + .2), col: i ? '#B8F0CF' : C.goldL }); });
    ln(c, [[90, Bt], [990, Bt]], { w: 7, straight: true, seed: 9910 });
    if (T > t_32) { stamp(c, 'SOLO EL 32 %', 780, 640, T, t_32, { size: 70, col: '#1E7A4A', rot: -.05 }); burst(c, 780, 900, T, t_32 + .1, { R: 300, col: C.gold }); }
    person(c, 960, 1470, .44, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_32 ? 'o' : 'flat', brow: T > t_9 ? 1 : 0 });
    src(c, 'Confecámaras (2025): 306.607 creadas en 2019 · 98.383 activas en 2024', 1530);
  }); }

// 3 · Cómo arrancas: sociedades 47 % vs. una sola persona 27 %
if (has('tipo')) { const s = 'tipo', t_d = As(s, 'Y depende'), t_so = As(s, 'Las sociedades,'), t_47 = As(s, 'cuarenta y siete'), t_un = As(s, 'Los negocios a nombre'), t_27 = As(s, 'el veintisiete.');
  hit(t_d + .05, 10, 'whoosh'); hit(t_so + .1, 10, 'ping'); hit(t_47 + .2, 16, 'impact'); hit(t_un + .1, 10, 'ping'); hit(t_27 + .2, 16, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_27, 1.0], [t_27 + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'DEPENDE DE CÓMO ARRANCAS', 540, 170, { size: 66, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'SIGUEN ACTIVOS A LOS 5 AÑOS', 540, 270, { size: 30, bg: C.goldL, sc: pb(T, t_d) });
    [[290, 47, t_so, '#B8F0CF', 'CON SOCIOS', t_47], [790, 27, t_un, '#FFD3CB', 'UNA SOLA PERSONA', t_27]].forEach(([x, v, t0, col, lab, tv], i) => {
      const k = pb(T, t0 - .2); if (k <= 0) return; const R = 150, g = pr(T, tv - .1, .9, easeIO);
      c.save(); c.translate(x, 560); c.scale(k, k); c.fillStyle = C.paper; c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.fill(); c.stroke();
      c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R - 6, -Math.PI / 2, -Math.PI / 2 + TAU * v / 100 * g); c.closePath(); c.fill(); c.stroke();
      tx(c, g > 0 ? Math.round(v * g) + ' %' : '?', 0, 6, { size: 72, f: 'ui', col: C.ink }); c.restore();
      tag(c, lab, x, 760, { size: 32, bg: C.paper, sc: pb(T, t0) });
      // personas debajo: 2-3 socios vs una sola
      const n = i ? 1 : 3; for (let j = 0; j < n; j++) person(c, x + (j - (n - 1) / 2) * 120, 1240, .4, { seed: 40 + i * 5 + j, shirt: i ? C.lav : [C.navy2, YOU, C.lav][j], ...idle(T, j + i), look: i ? 0 : (j - 1) * -1, mouth: T > tv ? (i ? 'flat' : 'smile') : 'smile', sweat: i && T > tv ? T : 0 }); });
    if (T > t_27) stamp(c, '+20 PUNTOS', 540, 920, T, t_27 + .2, { size: 54, col: '#1E7A4A', rot: -.04 });
    src(c, 'Confecámaras (2025): supervivencia a 5 años · sociedades 47 % · personas naturales 27 %', 1430);
  }); }

// 4 · Regiones: Caribe 25 % (1 de cada 4) · Eje Cafetero 36 %
if (has('region')) { const s = 'region', t_ca = As(s, 'En el Caribe'), t_14 = As(s, 'uno de cada cuatro.'), t_ej = As(s, 'En el Eje Cafetero,'), t_36 = As(s, 'treinta y seis');
  hit(t_ca + .1, 12, 'ping'); hit(t_14 + .1, 16, 'impact'); hit(t_ej + .1, 12, 'ping'); hit(t_36 + .1, 16, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); const zm = key(T, [[sec(s).t0, 1.0], [t_ca, 1.0], [t_ca + .5, 1.08], [t_ej, 1.08], [t_ej + .5, 1.0]]);
    camS(c, T, 540, 900, zm + .012 * Math.sin(L));
    tx(c, '¿Y POR REGIONES?', 540, 170, { size: 84, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    const X0 = 520, Y0 = 820, SS = 38, LAT = 4; country(c, GEO.col, X0, Y0, SS * pb(T, sec(s).t0), LAT, C.goldL, { seed: 9951 });
    const [xc, yc] = ll(GEO.col, -74.9, 10.6, X0, Y0, SS, LAT), [xe, ye] = ll(GEO.col, -75.6, 4.9, X0, Y0, SS, LAT);
    pin(c, xc, yc, pb(T, t_ca), C.red); pin(c, xe, ye, pb(T, t_ej), '#1E7A4A');
    if (T > t_ca) { card(c, 830, 380, 330, 190, { sc: pb(T, t_ca + .1), rot: .03, band: C.red, seed: 9961, draw: (cc) => { tx(cc, 'CARIBE', 0, -5, { size: 32, f: 'ui', col: C.ink }); tx(cc, '25 %', 0, 52, { size: 64, f: 'ui', col: C.red }); } });
      ln(c, [[xc + 20, yc - 60], [690, 420]], { w: 4, col: C.red, seed: 9962, p: pr(T, t_ca + .1, .4) }); }
    if (T > t_14) tag(c, '1 DE CADA 4', 830, 520, { size: 32, bg: '#FFD3CB', sc: pb(T, t_14) });
    if (T > t_ej) { card(c, 250, 1140, 330, 190, { sc: pb(T, t_ej + .1), rot: -.03, band: '#1E7A4A', seed: 9963, draw: (cc) => { tx(cc, 'EJE CAFETERO', 0, -5, { size: 30, f: 'ui', col: C.ink }); tx(cc, '36 %', 0, 52, { size: 64, f: 'ui', col: '#1E7A4A' }); } });
      ln(c, [[xe - 10, ye - 40], [330, 1040]], { w: 4, col: '#1E7A4A', seed: 9964, p: pr(T, t_ej + .1, .4) }); }
    if (T > t_36) burst(c, 250, 1140, T, t_36 + .1, { R: 220, col: C.green });
    person(c, 900, 1360, .46, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_14 ? 'o' : 'smile', armL: T > t_ca ? [2.6, .5] : undefined });
    src(c, 'Confecámaras (2025): supervivencia a 5 años por región · mapa: Natural Earth', 1430);
  }); }

// 5 · Crecer: 58.764 micro → 3.576 crecieron → solo 15 llegaron a grandes
if (has('crecer')) { const s = 'crecer', t_cr = As(s, 'Y crecer'), t_59 = As(s, 'cincuenta y nueve mil'), t_15 = As(s, 'solo quince'), t_gr = As(s, 'llegaron a ser grandes.');
  hit(t_cr + .05, 12, 'whoosh'); hit(t_59 + .2, 12, 'impact'); hit(t_15 + .1, 20, 'impact'); hit(t_gr + .2, 14, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_59 + .4, 1.0], [t_15, 1.0], [t_15 + .4, 1.07]]) + .012 * Math.sin(L));
    tx(c, 'Y CRECER, AÚN MÁS DIFÍCIL', 540, 170, { size: 66, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // embudo
    const lv = [[860, '58.764 MICROEMPRESAS', sec(s).t0 + .3, C.goldL], [520, '3.576 CRECIERON UN POCO', t_59 + .8, '#C9B8F0'], [200, '15 LLEGARON A GRANDES', t_15 - .1, '#B8F0CF']];
    lv.forEach(([w, lab, t0, col], i) => { const k = pr(T, t0, .45, easeOutBack); if (k <= 0) return; const y = 360 + i * 210;
      c.save(); c.translate(540, y); c.scale(k, 1); const w2 = i < 2 ? lv[i + 1][0] : w * .7; shp(c, [[-w / 2, 0], [w / 2, 0], [w2 / 2, 170], [-w2 / 2, 170]], col, { w: 5, lc: C.ink, seed: 9971 + i }); c.restore();
      tag(c, lab, 540, y + 85, { size: i === 2 ? 30 : 32, bg: C.paper, sc: pb(T, t0 + .2) }); });
    // las 15 grandes caen como gotas doradas
    if (T > t_15) for (let k = 0; k < 15; k++) { const u = pr(T, t_15 + k * .06, .5, easeIn); if (u <= 0) continue; const x = 470 + (k % 5) * 35, y = lerp(830, 1010 + Math.floor(k / 5) * 34, u);
      c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.fill(); c.stroke(); c.restore(); }
    if (T > t_gr) stamp(c, 'SOLO 15', 820, 1000, T, t_gr, { size: 72, col: C.red, rot: .06 });
    person(c, 200, 1360, .46, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_15 ? 'o' : 'flat', brow: T > t_15 ? 1 : 0 });
    src(c, 'Confecámaras (2025): microempresas con registro renovado 2019-2024 que subieron de tamaño', 1430);
  }); }

// 6 · ¿Qué ayuda? capital, socios, experiencia, estrategia escrita · frena: sin crédito
if (has('ayuda')) { const s = 'ayuda', t_q = As(s, 'Qué ayuda,'), t_ca = As(s, 'más capital,'), t_so = As(s, 'tener socios,'), t_ex = As(s, 'experiencia'), t_es = As(s, 'una estrategia escrita.'), t_fr = As(s, 'Lo que más frena:'), t_cr = As(s, 'no conseguir crédito.');
  [t_ca, t_so, t_ex, t_es].forEach((t, i) => hit(t + .1, 10 + i, i % 2 ? 'ping' : 'impact')); hit(t_q + .05, 10, 'whoosh'); hit(t_cr + .1, 18, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_ca + .4, 1.0]]) + .012 * Math.sin(L));
    tx(c, '¿QUÉ AYUDA A CRECER?', 540, 170, { size: 76, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'PUNTOS DE PROBABILIDAD DE CRECER', 540, 270, { size: 28, bg: C.goldL, sc: pb(T, t_q) });
    const R = [['MÁS CAPITAL INICIAL', '+13 a +16', t_ca, '#B8F0CF'], ['TENER SOCIOS', '+4', t_so, '#B8F0CF'], ['EXPERIENCIA PREVIA', '+3', t_ex, '#B8F0CF'], ['ESTRATEGIA ESCRITA', '+5', t_es, '#B8F0CF'], ['SIN ACCESO A CRÉDITO', '−9', t_cr - .3, '#FFB4A6']];
    R.forEach(([lab, val, t0, col], i) => { const k = pr(T, t0 - .15, .45, easeOutBack); if (k <= 0) return; const y = 400 + i * 135 + (i === 4 ? 30 : 0), x = lerp(-400, 540, Math.min(1, k));
      c.save(); c.translate(x, y); c.rotate(i % 2 ? .012 : -.012); shp(c, R4(-420, -52, 840, 108), col, { sharp: true, w: 5, lc: C.ink, seed: 9981 + i });
      tx(c, (i === 4 ? '✗ ' : '✓ ') + lab, -395, 4, { size: 36, f: 'ui', col: C.ink, align: 'left' }); tx(c, val, 395, 4, { size: 46, f: 'ui', col: i === 4 ? C.red : '#1E7A4A', align: 'right' }); c.restore(); });
    if (T < t_ca + .2) { const kq = pb(T, sec(s).t0 + .1); tx(c, '?', 540, 700 + 12 * Math.sin(T * 4), { size: 260 * kq, f: 'ui', col: C.goldD }); }
    if (T > t_fr) tag(c, 'LO QUE MÁS FRENA', 540, 895, { size: 30, bg: '#FFD3CB', sc: pb(T, t_fr) });
    person(c, 900, 1360, .46, { seed: 31, shirt: C.navy2, ...idle(T), look: -1, mouth: T > t_cr ? 'o' : 'smile', armR: T > t_es && T < t_fr ? [2.6, .5] : undefined, brow: T > t_cr ? 1 : 0 });
    src(c, 'Confecámaras (2025): efectos estimados sobre la probabilidad de subir de tamaño (puntos porcentuales)', 1430);
  }); }

// 7 · Canasta: muchos huevos en una sola canasta · haz la cuenta antes
if (has('canasta')) { const s = 'canasta', t_m = As(s, 'Montar un negocio'), t_h = As(s, 'muchos huevos'), t_n = As(s, 'No está mal,'), t_hc = As(s, 'haz la cuenta antes.');
  hit(t_m + .05, 10, 'whoosh'); hit(t_h + .1, 12, 'ping'); hit(t_n + .1, 10, 'ping'); hit(t_hc + .1, 18, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_hc, 1.0], [t_hc + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'UNA SOLA CANASTA', 540, 170, { size: 86, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const wob = .06 * Math.sin(T * 3.2), kb = pb(T, sec(s).t0); if (kb > 0) { c.save(); c.translate(540, 780); c.rotate(wob); c.scale(kb, kb);
      // huevos (entran uno por uno)
      for (let k = 0; k < 9; k++) { const u = pr(T, t_h - .3 + k * .12, .4, easeIn); if (u <= 0) continue; const x = -160 + (k % 5) * 80 + (k > 4 ? 40 : 0), y = lerp(-500, -70 - (k > 4 ? 60 : 0), u);
        c.save(); c.fillStyle = C.paper; c.strokeStyle = C.ink; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y, 34, 44, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); }
      shp(c, [[-260, -60], [260, -60], [210, 170], [-210, 170]], '#D9B26A', { w: 6, lc: C.ink, seed: 9991 });
      for (let k = 0; k < 4; k++) ln(c, [[-240 + k * 10, -10 + k * 50], [240 - k * 10, -10 + k * 50]], { w: 3, seed: 9992 + k });
      ln(c, [[-230, -60], [0, -330], [230, -60]], { w: 8, seed: 9996 }); tx(c, 'TU NEGOCIO', 0, 60, { size: 40, f: 'ui', col: C.ink }); c.restore(); }
    if (T > t_n) tag(c, 'NO ESTÁ MAL…', 540, 1060, { size: 38, bg: '#B8F0CF', sc: pb(T, t_n) });
    if (T > t_hc) stamp(c, 'HAZ LA CUENTA ANTES', 540, 1170, T, t_hc, { size: 56, col: C.red, rot: -.04 });
    person(c, 180, 1360, .46, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_hc ? 'smile' : 'flat', sweat: T > t_h && T < t_n ? T : 0 });
    person(c, 900, 1360, .46, { seed: 22, shirt: C.lav, ...idle(T, 1), look: -1, mouth: 'smile', armL: T > t_hc ? [2.6, .5] : undefined });
  }); }

// 8 · Cierre (noche): ¿tienes negocio o lo estás pensando?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Tú tienes negocio'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿TÚ TIENES NEGOCIO', 540, 220, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .1, .6, easeIO), max: 1000 }); tx(c, 'O LO ESTÁS PENSANDO?', 540, 320, { size: 74, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 + .3, .6, easeIO), max: 1000 });
    [['YA TENGO', t_q + .5, '#B8F0CF', 185], ['LO PIENSO', t_q + .9, C.goldL, 540], ['AÚN NO', t_q + 1.3, '#FFD3CB', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 9701 + i }); tx(c, w, 0, 4, { size: 48, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
    tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 && T > t_q ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: los 100 locales con 68 cerrados =================
function cover(c) { const t = As('gancho', 'cinco años después.'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('negocios-sobreviven', cover);
