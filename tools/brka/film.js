// TITÁN · Línea A · «La acción que cuesta casi 3.000 millones de pesos» · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: Yahoo Finance (cierre 11 dic 2026: BRK-A US$841.420; BRK-B US$560,72; dólar/peso 3.538,68); Decreto 0159 de 2026 (mínimo $1.750.905);
// CNBC 17 mar 2022, Yahoo Finance, Motley Fool (A nunca dividida; B creada en 1996; split 50 a 1 en 2010; 1 A = 1.500 B; razones de Buffett). Nunca se dibuja a Buffett.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function cert(c, x, y, s, rot, sd, lab = 'ACCIÓN A', sub = 'BERKSHIRE HATHAWAY') { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  shp(c, R4(-300, -180, 600, 360), '#F3EAD2', { sharp: true, w: 6, lc: C.ink, seed: sd }); shp(c, R4(-270, -150, 540, 300), null, { sharp: true, w: 3, lc: C.goldD, seed: sd + 1 });
  for (let k = 0; k < 2; k++) shp(c, blob(-210 + k * 420, 110, 34, 34, sd + 2 + k), C.gold, { w: 3, lc: C.goldD, seed: sd + 2 + k });
  tx(c, lab, 0, -50, { size: 70, f: 'ui', col: C.goldD }); tx(c, sub, 0, 30, { size: 36, f: 'ui', col: C.ink }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: una acción = US$841.420 ≈ casi 3.000 millones de pesos
if (has('gancho')) { const s = 'gancho', t_d = As(s, 'ochocientos cuarenta'), t_p = As(s, 'Casi tres mil');
  hit(.05, 14, 'stamp'); hit(t_d + .2, 14, 'impact'); hit(t_p + .2, 20, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.08], [t_d, 1.0], [t_p, 1.0], [t_p + .4, 1.06]]) + .012 * Math.sin(L * 1.3));
    tx(c, 'UNA SOLA ACCIÓN', 540, 190, { size: 96, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .14, freq: 3, decay: 5 }) });
    pill(c, 'US$841.420', 540, 320, { size: 76, f: 'ui', sc: 1 + settle(T, .1, { amp: .16, freq: 3, decay: 5 }) + settle(T, t_d, { amp: .1, freq: 3, decay: 5 }), col: C.goldL });
    const fl = 8 * Math.sin(T * 2); cert(c, 540, 640 + fl, .95 * pb(T, -.5 + .01), -.03 + .02 * Math.sin(T * 1.3), 8101, '?', 'UNA SOLA ACCIÓN');
    if (T > t_p) { stamp(c, '≈ $3.000 MILLONES DE PESOS', 540, 940, T, t_p + .1, { size: 54, col: C.red, rot: -.04 }); burst(c, 540, 640, T, t_p + .15, { R: 400, col: C.gold }); }
    person(c, 900, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_p ? 'o' : 'flat', brow: T > t_p ? 1 : 0, sweat: T > t_p ? T : 0 });
    src(c, 'Cierre 11 dic 2026 (Yahoo Finance) · US$841.420 × $3.538,68 ≈ $2.977 millones (cálculo propio)', 1430);
  }); }

// 2 · 142 años de salario mínimo sin gastar un peso
if (has('minimos')) { const s = 'minimos', t_m = As(s, 'Con el salario mínimo'), t_a = As(s, 'ciento cuarenta y dos'), t_g = As(s, 'sin gastar'), t_u = As(s, 'comprar una sola.');
  hit(t_m + .05, 10, 'whoosh'); hit(t_a + .3, 20, 'impact'); hit(t_g + .1, 10, 'ping'); hit(t_u + .1, 12, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_a, 1.0], [t_a + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'CON EL SALARIO MÍNIMO', 540, 190, { size: 76, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, '$1.750.905 AL MES · DECRETO 0159 DE 2026', 540, 290, { size: 30, bg: C.goldL, sc: pb(T, t_m) });
    // contador de años
    const n = Math.round(142 * pr(T, t_m + .2, Math.max(.8, t_a + .2 - t_m), easeIO)); tx(c, n + '', 540, 560, { size: 260, col: C.red, sh: C.ink, sc: 1 + settle(T, t_a + .2, { amp: .12, freq: 3, decay: 5 }) }); tx(c, 'AÑOS', 540, 730, { size: 90, col: C.ink });
    // hojas de calendario que vuelan
    for (let k = 0; k < 10; k++) { const u = ((T - t_m) * .9 + k / 10) % 1; if (T < t_m) break; const x = 140 + (k * 97) % 800, y = 900 - u * 520; card(c, x, y, 100, 110, { sc: Math.sin(u * Math.PI) * .9, rot: (k - 5) * .1 + u, band: C.red, seed: 8200 + k, draw: (cc) => { tx(cc, (2026 + k * 14) + '', 0, 18, { size: 22, f: 'ui', col: C.ink }); } }); }
    if (T > t_g) pill(c, 'SIN GASTAR UN PESO', 540, 990, { size: 46, f: 'ui', sc: pb(T, t_g), col: '#FFD3CB' });
    if (T > t_u) stamp(c, '1.700 SALARIOS MÍNIMOS', 540, 1130, T, t_u, { size: 56, col: C.red, rot: -.04 });
    person(c, 920, 1370, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'o', brow: 1, sweat: T > t_a ? T : 0 });
    src(c, '$2.977.516.126 ÷ $1.750.905 ≈ 1.700 mínimos ≈ 141,7 años (cálculo propio)', 1440);
  }); }

// 3 · Es la acción A de Berkshire Hathaway; nunca la ha dividido
if (has('quien')) { const s = 'quien', t_a = As(s, 'Es la acción A'), t_w = As(s, 'la empresa de Warren'), t_n = As(s, 'nunca la ha dividido.');
  hit(t_a + .1, 14, 'impact'); hit(t_w + .1, 8, 'ping'); hit(t_n + .2, 18, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_n, 1.0], [t_n + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, '¿DE QUIÉN ES?', 540, 190, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    cert(c, 540, 560, .95 * pb(T, t_a - .1), -.02 + .015 * Math.sin(T * 1.5), 8301);
    if (T > t_w) tag(c, 'LA EMPRESA DE WARREN BUFFETT', 540, 810, { size: 36, bg: C.goldL, sc: pb(T, t_w) });
    // tijeras que no cortan
    if (T > t_n - .4) { const k = pb(T, t_n - .4), o = .3 + .25 * Math.sin(T * 10); c.save(); c.translate(540, 1000); c.scale(k, k);
      for (const sd of [-1, 1]) { c.save(); c.rotate(sd * o); ln(c, [[-140, 0], [120, 0]], { w: 10, col: C.ink, straight: true, seed: 8310 + sd }); shp(c, blob(-170, sd * 18, 34, 26, 8312 + sd), C.paper, { w: 5, lc: C.ink, seed: 8312 + sd }); c.restore(); } c.restore();
      stamp(c, '✗ NUNCA DIVIDIDA', 540, 1150, T, t_n, { size: 60, col: C.red, rot: -.05 }); }
    person(c, 920, 1370, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_n ? 'o' : 'smile' });
    src(c, 'Berkshire Hathaway, acción clase A (BRK-A) · CNBC, 17 mar 2022', 1440);
  }); }

// 4 · ¿Por qué? Precio alto: atrae dueños que se quedan, espanta al que entra y sale
if (has('porque')) { const s = 'porque', t_q = As(s, 'Por qué?'), t_d = As(s, 'atrae a dueños'), t_e = As(s, 'y espanta');
  hit(t_q + .05, 12, 'stamp'); hit(t_d + .1, 10, 'ping'); hit(t_e + .1, 14, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '¿POR QUÉ TAN CARA?', 540, 190, { size: 88, col: C.ink, sh: C.goldL, sc: pb(T, t_q - .2), max: 1000 });
    pill(c, 'BUFFETT: UN PRECIO ALTO...', 540, 310, { size: 40, f: 'ui', sc: pb(T, t_q + .3) });
    // izquierda: dueño que se queda (planta que crece)
    const kd = pb(T, t_d - .1); if (kd > 0) { const g = pr(T, t_d, 2.5, easeIO); ln(c, [[300, 1020], [300, 1020 - 260 * g]], { w: 8, col: C.green, straight: true, seed: 8401 });
      for (let k = 0; k < 4; k++) if (g > k * .25) shp(c, blob(300 + (k % 2 ? 40 : -40), 1000 - k * 65 * g, 34, 18, 8402 + k), C.green, { w: 3, lc: C.ink, seed: 8402 + k });
      shp(c, [[240, 1020], [360, 1020], [340, 1100], [260, 1100]], C.goldD, { w: 4, lc: C.ink, seed: 8410 }); person(c, 300, 1360, .48, { seed: 71, shirt: C.lav, ...idle(T, 1), look: 1, mouth: 'smile', nod: T });
      tag(c, '✓ ATRAE AL QUE SE QUEDA AÑOS', 300, 560, { size: 26, bg: '#B8F0CF', sc: kd }); }
    // derecha: el que entra y sale rápido (rebota contra el precio)
    const ke = pb(T, t_e - .1); if (ke > 0) { const run = Math.sin((T - t_e) * 5), x = 780 + 70 * run; shp(c, R4(880, 650, 40, 460), C.red, { sharp: true, w: 4, lc: C.ink, seed: 8420 }); tx(c, '$$$', 900, 620, { size: 40, f: 'ui', col: C.red });
      person(c, x, 1360, .48, { seed: 72, shirt: C.vio, ...idle(T, 2), look: run > 0 ? 1 : -1, mouth: 'o', walk: T * 6 }); tag(c, '✗ ESPANTA AL QUE ENTRA Y SALE', 760, 560, { size: 26, bg: '#FFD3CB', sc: ke }); }
    src(c, 'Buffett sobre el precio de la acción A · CNBC, 17 mar 2022 (carta de 1995)', 1440);
  }); }

// 5 · La acción B (1996): 1 A = 1.500 B; una B ≈ US$560 ≈ $2 millones
if (has('acb')) { const s = 'acb', t_96 = As(s, 'mil novecientos noventa'), t_15 = As(s, 'mil quinientas acciones'), t_b = As(s, 'Una B vale'), t_2 = As(s, 'cerca de dos millones');
  hit(t_96 + .1, 12, 'whoosh'); hit(t_15 + .3, 16, 'impact'); hit(t_b + .1, 10, 'ping'); hit(t_2 + .2, 16, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_2, 1.0], [t_2 + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'LA ACCIÓN B', 540, 190, { size: 100, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    pill(c, 'CREADA EN 1996', 540, 310, { size: 44, f: 'ui', sc: pb(T, t_96) });
    // la A se rompe en 1.500 cuadritos (30 × 50)
    const sp = pr(T, t_15 - .2, 1.2, easeIO);
    if (sp < .05) cert(c, 540, 640, .75, 0, 8501); else { for (let k = 0; k < 1500; k++) { const i = k % 50, j = Math.floor(k / 50), x0 = 540 - 225 + i * 9 + 4, y0 = 640 - 135 + j * 9 + 4, d = sp * (1 + ((k * 37) % 13) / 13);
      const x = x0 + (i - 25) * 4 * d, y = y0 + (j - 15) * 4 * d; c.fillStyle = (k % 7) ? '#E9D9AE' : C.gold; c.fillRect(x - 3, y - 3, 7, 7); } }
    if (T > t_15) pill(c, '1 ACCIÓN A = 1.500 ACCIONES B', 540, 960, { size: 44, f: 'ui', sc: pb(T, t_15 + .3), col: C.goldL });
    if (T > t_b - .1) { card(c, 340, 1180, 380, 220, { sc: pb(T, t_b - .1), rot: -.03, band: C.green, seed: 8510, draw: (cc) => { tx(cc, 'UNA B', 0, -40, { size: 36, f: 'ui', col: C.ink }); tx(cc, '≈ US$560', 0, 30, { size: 62, f: 'ui', col: C.green }); } });
      if (T > t_2) { tag(c, '≈ $2 MILLONES DE PESOS', 340, 1320, { size: 32, bg: '#B8F0CF', sc: pb(T, t_2) }); burst(c, 340, 1180, T, t_2 + .1, { R: 240, col: C.green }); } }
    person(c, 880, 1370, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_2 ? 'smile' : 'o', armR: T > t_2 ? [2.6, .5] : undefined });
    src(c, 'B creada en 1996; split 50 a 1 en 2010 · BRK-B US$560,72 × $3.538,68 ≈ $1.984.000 (Yahoo Finance, 11 dic 2026)', 1440);
  }); }

// 6 · La lección: el precio no dice si es cara; importa el negocio y qué parte compras (pizza)
if (has('leccion')) { const s = 'leccion', t_p = As(s, 'El precio de una acción'), t_c = As(s, 'cara o barata.'), t_i = As(s, 'Lo que importa'), t_pt = As(s, 'qué parte');
  hit(t_p + .05, 10, 'whoosh'); hit(t_c + .1, 12, 'stamp'); hit(t_i + .1, 10, 'ping'); hit(t_pt + .1, 14, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'EL PRECIO NO LO DICE TODO', 540, 190, { size: 70, col: C.ink, sc: pb(T, t_p - .2), max: 1000 });
    // la misma pizza: una porción grande (A) y una porción diminuta (B)
    const kp = pb(T, t_p); if (kp > 0) { c.save(); c.translate(540, 640); c.scale(kp, kp); shp(c, blob(0, 0, 280, 280, 8601, { n: 40, amp: .02 }), '#F2C26B', { w: 6, lc: C.ink, seed: 8601 });
      shp(c, blob(0, 0, 240, 240, 8602, { n: 40, amp: .03 }), '#E8735A', { w: 3, lc: C.ink, seed: 8602 }); for (let k = 0; k < 8; k++) ln(c, [[0, 0], [280 * Math.cos(k * TAU / 8), 280 * Math.sin(k * TAU / 8)]], { w: 3, straight: true, seed: 8610 + k });
      for (let k = 0; k < 9; k++) shp(c, blob(150 * Math.cos(k * 1.7), 150 * Math.sin(k * 2.3), 22, 22, 8620 + k), '#B33B2E', { w: 2, lc: C.ink, seed: 8620 + k }); c.restore();
      tag(c, 'EL NEGOCIO COMPLETO', 540, 950, { size: 34, bg: C.goldL, sc: kp }); }
    if (T > t_c) stamp(c, '¿CARA O BARATA?', 540, 380, T, t_c, { size: 52, col: C.red, rot: -.05 });
    if (T > t_pt) { pill(c, 'IMPORTA: CUÁNTO VALE Y QUÉ PARTE COMPRAS', 540, 1070, { size: 34, f: 'ui', sc: pb(T, t_pt), col: C.goldL }); ring(c, 640, 560, 130, 110, pr(T, t_pt, .5), { col: C.gold, w: 9, seed: 8630 }); }
    person(c, 900, 1370, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'smile', nod: T > t_pt ? T : 0 });
  }); }

// 7 · Cierre (noche): ¿sabías que existía?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Sabías que existía'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .5, 'ping'); sfx(t_q + .9, 'ping'); sfx(t_q + 1.3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿SABÍAS QUE EXISTÍA?', 540, 240, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO), max: 1000 });
    [['SÍ, YA SABÍA', t_q + .4, '#B8F0CF', 185], ['NI IDEA', t_q + .8, C.goldL, 540], ['¡QUÉ LOCURA!', t_q + 1.2, '#FFD3CB', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_q + 1.8 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 8701 + i }); tx(c, w, 0, 4, { size: 44, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
    tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    [[230, C.lav, 1, 71], [540, YOU, 0, 5], [850, C.vio, -1, 72]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: i === 1 ? 'o' : 'smile', armR: i === 1 && T > t_q ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: la acción con el sello =================
function cover(c) { const t = As('gancho', 'Casi tres mil'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('accion-3000-millones', cover);
