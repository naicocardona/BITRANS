// TITÁN · «¿Cuánto tiene que vender una tienda para pagar un mínimo?» (14 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Costo de un mínimo para el negocio: $2.715.573/mes (cálculo propio, ver entregas/titan/minimo_descuentos/guiones.py).
// EJEMPLO HIPOTÉTICO: margen del 20 % → ventas $13.577.865/mes ≈ $452.596/día. La etiqueta «HIPOTÉTICO» queda visible en las escenas de la cuenta.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold, GR = '#1E7A4A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => '$' + Math.round(v).toLocaleString('de-DE');
function hypo(c, T, t0, y = 300) { tag(c, 'EJEMPLO HIPOTÉTICO', 540, y, { size: 28, bg: '#FFE9A8', sc: pb(T, t0), rot: -.02 }); }
// fachada de tienda de barrio (genérica, sin marcas)
function storefront(c, x, y, k, sd, open = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-260, -330, 520, 330), C.paper, { sharp: true, w: 6, lc: C.ink, seed: sd });
  for (let i = 0; i < 6; i++) shp(c, R4(-260 + i * 86.6, -360, 86.6, 60), i % 2 ? C.lav : C.goldL, { sharp: true, w: 4, lc: C.ink, seed: sd + 1 + i });
  tx(c, 'TIENDA', 0, -385, { size: 46, f: 'ui', col: C.ink });
  shp(c, R4(-220, -270, 440, 210), '#F1E4C3', { sharp: true, w: 4, lc: C.ink, seed: sd + 8 });
  for (let r = 0; r < 3; r++) { ln(c, [[-220, -200 + r * 70], [220, -200 + r * 70]], { w: 3, straight: true, seed: sd + 9 + r });
    for (let j = 0; j < 7; j++) shp(c, R4(-205 + j * 60, -262 + r * 70, 36, 52), [C.red, C.gold, '#B8F0CF', C.lav][(j + r) % 4], { sharp: true, w: 2, lc: C.ink, seed: sd + 20 + r * 7 + j }); }
  shp(c, R4(-240, -60, 480, 60), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: sd + 50 }); c.restore(); }
function register(c, x, y, k, val, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-180, -90, 360, 160), C.navy, { sharp: true, w: 6, lc: C.ink, seed: sd }); shp(c, R4(-150, -70, 300, 70), '#0B2A1C', { sharp: true, w: 3, lc: C.ink, seed: sd + 1 });
  tx(c, val, 0, -32, { size: 44, f: 'ui', col: '#7CF2A9' }); for (let i = 0; i < 6; i++) shp(c, R4(-140 + i * 48, 15, 38, 30), C.paper, { sharp: true, w: 2, lc: C.ink, seed: sd + 2 + i }); c.restore(); }
function coin(c, x, y, r = 22, col = C.gold) { c.save(); c.fillStyle = col; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }

// ================= escenas =================
// 1 · Gancho: casi $14 millones al mes para pagar un mínimo · sin ganar nada el dueño
if (has('gancho')) { const s = 'gancho', t_v = As(s, 'casi catorce millones'), t_s = As(s, 'Y eso, sin ganar'), t_d = As(s, 'para el dueño.');
  hit(.05, 14, 'stamp'); hit(t_v + .2, 18, 'impact'); hit(t_s + .1, 10, 'whoosh'); hit(t_d + .1, 16, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_v, 1.0], [t_d, 1.0], [t_d + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿CUÁNTO TIENE QUE VENDER', 540, 160, { size: 70, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'PARA PAGAR UN MÍNIMO?', 540, 245, { size: 70, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .15, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    hypo(c, T, -1, 330);
    storefront(c, 540, 900, .95 + settle(T, .1, { amp: .1, freq: 3, decay: 5 }), 11001);
    const g = pr(T, .3, Math.max(.5, t_v + .6 - .3), easeIO); register(c, 540, 1060, 1, fmt(13600000 * g), 11060);
    for (let k = 0; k < 6; k++) { const ph = ((T * .9) + k / 6) % 1; coin(c, 340 + k * 80, 1040 - ph * 380, 18); }
    if (T > t_v) { pill(c, '≈ $13,6 MILLONES AL MES', 540, 1210, { size: 50, f: 'ui', sc: pb(T, t_v + .1), col: '#B8F0CF' }); burst(c, 540, 1060, T, t_v + .2, { R: 320, col: C.gold }); }
    if (T > t_d) stamp(c, 'Y EL DUEÑO: $0', 560, 440, T, t_d, { size: 52, col: C.red, rot: .05 });
    person(c, 160, 1370, .44, { seed: 41, shirt: C.navy2, ...idle(T), look: 1, mouth: T > t_d ? 'o' : 'smile', brow: T > t_d ? 1 : 0, sweat: T > t_d ? T : 0 });
    src(c, 'Ejemplo hipotético: margen del 20 % · costo de un mínimo $2.715.573 (cálculo propio)', 1430);
  }); }

// 2 · Costo: $2.715.573 al mes con aportes y prestaciones
if (has('costo')) { const s = 'costo', t_e = As(s, 'Un empleado'), t_v = As(s, 'dos millones setecientos'), t_a = As(s, 'con aportes');
  hit(t_e + .05, 10, 'whoosh'); hit(t_v + .2, 18, 'impact'); hit(t_a + .1, 12, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_e + .4, 1.0], [t_v, 1.0], [t_v + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'UN EMPLEADO DEL MÍNIMO', 540, 170, { size: 74, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'LE CUESTA AL NEGOCIO', 540, 270, { size: 34, bg: C.goldL, sc: pb(T, sec(s).t0 + .1) });
    // bloques que se apilan: salario + auxilio, aportes, prestaciones
    const B = [['SALARIO + AUXILIO', '$2.000.000', sec(s).t0 + .2, C.goldL], ['APORTES (PENSIÓN, CAJA, ARL)', '$289.285', t_v - .9, '#C9B8F0'], ['PRESTACIONES (PRIMA, CESANTÍAS…)', '$426.288', t_v - .4, '#B8F0CF']];
    B.forEach(([lab, val, t0, col], i) => { const u = pr(T, t0, .45, easeOutBack); if (u <= 0) return; const y = 900 - i * 150, yy = lerp(y - 400, y, Math.min(1, u));
      c.save(); c.translate(440, yy); shp(c, R4(-360, -60, 720, 125), col, { sharp: true, w: 5, lc: C.ink, seed: 11101 + i });
      tx(c, lab, -335, 2, { size: 30, f: 'ui', col: C.ink, align: 'left', max: 470 }); tx(c, val, 335, 2, { size: 40, f: 'ui', col: C.ink, align: 'right' }); c.restore(); });
    if (T > t_v) { pill(c, 'TOTAL ≈ $2.715.573 / MES', 540, 1080, { size: 50, f: 'ui', sc: pb(T, t_v + .1), col: C.goldL }); burst(c, 540, 1080, T, t_v + .2, { R: 300, col: C.gold }); }
    person(c, 920, 1370, .48, { seed: 33, shirt: C.lav, ...idle(T), look: -1, mouth: 'smile', armL: T > t_v ? [2.6, .5] : undefined });
    src(c, 'Empresa exonerada (art. 114-1 E.T.), ARL riesgo I · cálculo propio del 13 dic 2026', 1430);
  }); }

// 3 · Margen hipotético: de cada $100, $80 a la mercancía y $20 de ganancia
if (has('margen')) { const s = 'margen', t_h = As(s, 'un ejemplo hipotético:'), t_20 = As(s, 'veinte pesos'), t_m = As(s, 'Lo demás'), t_me = As(s, 'la mercancía.');
  hit(t_h + .05, 12, 'stamp'); hit(t_20 + .1, 16, 'impact'); hit(t_m + .1, 10, 'whoosh'); hit(t_me + .1, 12, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_me, 1.0], [t_me + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'DE CADA $100 QUE VENDE…', 540, 170, { size: 72, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 }); hypo(c, T, sec(s).t0 + .1, 270);
    // 10 monedas de $10: 8 se van a la caja de mercancía, 2 se quedan
    for (let k = 0; k < 10; k++) { const x0 = 150 + k * 87, y0 = 470, stay = k >= 8, u = stay ? pr(T, t_20, .6, easeIO) : pr(T, t_m + k * .08, .6, easeIO);
      const x = stay ? lerp(x0, 760 + (k - 8) * 120, u) : lerp(x0, 300 + (k % 4) * 50, u), y = stay ? lerp(y0, 860, u) : lerp(y0, 880 - Math.floor(k / 4) * 50, u);
      coin(c, x, y, 34, stay ? '#7CF2A9' : C.gold); tx(c, '$10', x, y + 2, { size: 22, f: 'ui', col: C.ink }); }
    // caja de mercancía y bolsa de ganancia
    const kb = pb(T, sec(s).t0 + .2); if (kb > 0) { c.save(); c.translate(320, 1000); c.scale(kb, kb); shp(c, R4(-180, -40, 360, 190), '#D9B26A', { sharp: true, w: 6, lc: C.ink, seed: 11201 }); ln(c, [[-180, 30], [180, 30]], { w: 4, straight: true, seed: 11202 }); tx(c, 'MERCANCÍA', 0, 100, { size: 34, f: 'ui', col: C.ink }); c.restore(); }
    if (T > t_m) pill(c, '$80', 320, 1240, { size: 56, f: 'ui', sc: pb(T, t_me), col: '#FFB4A6' });
    if (T > t_20) { pill(c, '$20 DE GANANCIA', 820, 1000, { size: 46, f: 'ui', sc: pb(T, t_20 + .3), col: '#B8F0CF' }); burst(c, 820, 900, T, t_20 + .4, { R: 220, col: C.green }); }
    person(c, 840, 1370, .46, { seed: 41, shirt: C.navy2, ...idle(T), look: -1, mouth: T > t_m ? 'flat' : 'smile' });
    src(c, 'Margen del 20 %: ejemplo hipotético, no es un dato de las tiendas de Colombia', 1430);
  }); }

// 4 · La cuenta: $2.715.573 ÷ 20 % = $13,6 M al mes = $450.000 al día
if (has('cuenta')) { const s = 'cuenta', t_p = As(s, 'Para sacar'), t_13 = As(s, 'trece millones'), t_o = As(s, 'O sea,'), t_d = As(s, 'cuatrocientos cincuenta mil'), t_t = As(s, 'todos los días.');
  hit(t_p + .05, 10, 'whoosh'); hit(t_13 + .2, 18, 'impact'); hit(t_o + .1, 10, 'ping'); hit(t_d + .2, 18, 'impact'); hit(t_t + .1, 12, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_p + .4, 1.0], [t_d, 1.0], [t_d + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'LA CUENTA', 540, 170, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) }); hypo(c, T, sec(s).t0 + .1, 270);
    const rows = [['$2.715.573', 'GANANCIA QUE NECESITA', sec(s).t0 + .2, C.goldL], ['÷ 20 %', 'MARGEN DEL EJEMPLO', t_p + .4, '#FFE9A8'], ['= $13.577.865', 'VENTAS AL MES', t_13 - .1, '#B8F0CF']];
    rows.forEach(([v, lab, t0, col], i) => { const k = pr(T, t0, .45, easeOutBack); if (k <= 0) return; const y = 420 + i * 170;
      c.save(); c.translate(lerp(i % 2 ? 1400 : -400, 540, Math.min(1, k)), y); shp(c, R4(-400, -65, 800, 135), col, { sharp: true, w: 5, lc: C.ink, seed: 11301 + i });
      tx(c, v, -370, 0, { size: 52, f: 'ui', col: C.ink, align: 'left' }); tx(c, lab, 370, 0, { size: 26, f: 'ui', col: C.goldD, align: 'right', max: 330 }); c.restore(); });
    if (T > t_o) { const k = pb(T, t_o); c.save(); c.translate(300, 1030); c.scale(k, k); shp(c, R4(-140, -120, 280, 240), C.paper, { sharp: true, w: 6, lc: C.ink, seed: 11320 }); shp(c, R4(-140, -120, 280, 70), C.red, { sharp: true, w: 6, lc: C.ink, seed: 11321 });
      tx(c, 'CADA DÍA', 0, -84, { size: 32, f: 'ui', col: C.chalk }); tx(c, '÷ 30', 0, 30, { size: 72, f: 'ui', col: C.ink }); c.restore(); }
    if (T > t_d) { pill(c, '≈ $450.000 DIARIOS', 720, 1000, { size: 52, f: 'ui', sc: pb(T, t_d + .1), col: '#B8F0CF' }); burst(c, 720, 1000, T, t_d + .2, { R: 300, col: C.gold }); }
    if (T > t_t) stamp(c, 'TODOS LOS DÍAS', 720, 1120, T, t_t, { size: 50, col: C.red, rot: -.04 });
    person(c, 920, 1370, .44, { seed: 41, shirt: C.navy2, ...idle(T), look: -1, mouth: T > t_d ? 'o' : 'flat', brow: T > t_13 ? 1 : 0 });
    src(c, '$2.715.573 ÷ 0,20 = $13.577.865 al mes · ÷ 30 = $452.596 al día (cálculo propio)', 1430);
  }); }

// 5 · Y todavía falta: arriendo, servicios, sueldo del dueño
if (has('falta')) { const s = 'falta', t_f = As(s, 'todavía falta'), t_a = As(s, 'el arriendo,'), t_s = As(s, 'los servicios'), t_d = As(s, 'el sueldo del dueño.');
  hit(t_f + .05, 12, 'whoosh'); hit(t_a + .1, 14, 'impact'); hit(t_s + .1, 14, 'impact'); hit(t_d + .1, 16, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_f + .4, 1.0], [t_d, 1.0], [t_d + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'Y TODAVÍA FALTA…', 540, 170, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    storefront(c, 540, 820, .7 * pb(T, sec(s).t0 + .1), 11401);
    [['ARRIENDO', t_a, 190, 420, -.12], ['SERVICIOS', t_s, 890, 450, .1], ['SUELDO DEL DUEÑO', t_d, 540, 1040, -.04]].forEach(([w, t0, x, y, r], i) => { const k = pr(T, t0 - .1, .45, easeOutBack); if (k <= 0) return;
      const yy = y + 10 * Math.sin(T * 3 + i); c.save(); c.translate(x, yy); c.rotate(r); c.scale(k, k); shp(c, R4(-170, -70, 340, 140), '#FFD3CB', { sharp: true, w: 5, lc: C.ink, seed: 11410 + i });
      tx(c, w, 0, -12, { size: i === 2 ? 34 : 40, f: 'ui', col: C.ink, max: 320 }); tx(c, '$ ¿?', 0, 38, { size: 34, f: 'ui', col: C.red }); c.restore(); });
    if (T > t_d) burst(c, 540, 1040, T, t_d + .1, { R: 260, col: C.red });
    person(c, 160, 1370, .44, { seed: 41, shirt: C.navy2, ...idle(T), look: 1, mouth: 'o', brow: 1, sweat: T > t_s ? T : 0 });
  }); }

// 6 · La familia atiende · antes de contratar, haz la cuenta
if (has('familia')) { const s = 'familia', t_m = As(s, 'muchas tiendas'), t_f = As(s, 'la misma familia.'), t_c = As(s, 'Antes de contratar,'), t_h = As(s, 'hacer la cuenta.');
  hit(t_m + .05, 10, 'whoosh'); hit(t_f + .1, 12, 'ping'); hit(t_c + .1, 10, 'ping'); hit(t_h + .1, 18, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_h, 1.0], [t_h + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'POR ESO…', 540, 170, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    storefront(c, 540, 880, .85 * pb(T, sec(s).t0 + .1), 11501);
    if (T > t_f) tag(c, 'LA ATIENDE LA FAMILIA', 540, 320, { size: 38, bg: '#B8F0CF', sc: pb(T, t_f) });
    [[260, C.navy2, 41, 1], [540, C.lav, 42, 0], [820, YOU, 43, -1]].forEach(([x, sh, sd, lk], i) => { const k = pb(T, t_m + i * .2); if (k <= 0) return; person(c, x, 1300, .5 * k, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 && T > t_f ? [2.6, .5] : undefined }); });
    if (T > t_h) stamp(c, 'ANTES DE CONTRATAR: HAZ LA CUENTA', 540, 1020, T, t_h, { size: 44, col: C.red, rot: -.03 });
  }); }

// 7 · Cierre (noche): ¿cuánto vende al día la tienda de tu barrio?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'cuánto crees'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿CUÁNTO VENDE AL DÍA', 540, 220, { size: 76, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .1, .6, easeIO), max: 1000 }); tx(c, 'LA TIENDA DE TU BARRIO?', 540, 320, { size: 72, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 + .3, .6, easeIO), max: 1000 });
    [['MENOS DE $300 MIL', t_q + .5, '#FFD3CB', 185], ['$300 A $600 MIL', t_q + .9, C.goldL, 540], ['MÁS DE $600 MIL', t_q + 1.3, '#B8F0CF', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 11701 + i }); tx(c, w, 0, 4, { size: 36, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
    tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    [[230, C.navy2, 1, 41], [540, YOU, 0, 5], [850, C.lav, -1, 42]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 && T > t_q ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: la tienda con la caja en $13,6 M y «el dueño: $0» =================
function cover(c) { const t = As('gancho', 'para el dueño.'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('tienda-minimo', cover);
