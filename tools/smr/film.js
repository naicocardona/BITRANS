// TITÁN · Línea A · «La semana roja: no todas cayeron igual» (7–11 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: Yahoo Finance (cierres 4→11 dic 2026; S&P 500 −3,16 %; 425 de 503 integrantes en rojo, conteo propio; TSLA −14,97 %, NVDA −8,13 %, AVGO +10,60 %, META +9,85 %);
// Yahoo Finance / CNBC (Tesla y SpaceX terminan conversaciones de fusión; Broadcom supera resultados y sube su meta de IA). Cuenta de US$1.000: ejemplo hipotético. Sin predecir.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// 100 cuadritos: 84 se voltean a rojo (425 de 503 ≈ 84 %)
const GREEN = new Set([2, 9, 14, 21, 27, 33, 38, 45, 50, 57, 63, 66, 71, 78, 86, 93]);
function tiles(c, T, t0, x0, y0, sz) { for (let k = 0; k < 100; k++) { const i = k % 10, j = Math.floor(k / 10), x = x0 + i * (sz + 8), y = y0 + j * (sz + 8);
  const tf = t0 + ((k * 37) % 100) * .014, red = !GREEN.has(k) && T > tf, f = red ? pr(T, tf, .18) : 0, sy = Math.abs(1 - 2 * f) * .9 + .1;
  c.save(); c.translate(x + sz / 2, y + sz / 2); c.scale(1, sy); shp(c, R4(-sz / 2, -sz / 2, sz, sz), red && f > .5 ? C.red : '#9FD8B9', { sharp: true, w: 2.5, lc: C.ink, seed: 9200 + k }); c.restore(); } }
// tarjeta de acción con flecha
function stk(c, x, y, name, val, up, k, T, sd, w = 420) { if (k <= 0) return; card(c, x, y, w, 300, { sc: k, rot: (sd % 2 ? .03 : -.03), band: up ? C.green : C.red, seed: sd, draw: (cc) => {
  tx(cc, name, 0, -95, { size: 46, f: 'ui', col: C.ink });
  const a = up ? [[-30, 60], [30, 60], [30, 0], [60, 0], [0, -60], [-60, 0], [-30, 0]] : [[-30, -60], [30, -60], [30, 0], [60, 0], [0, 60], [-60, 0], [-30, 0]];
  cc.save(); cc.translate(-110, 30 + (up ? -1 : 1) * 6 * Math.sin(T * 4 + sd)); shp(cc, a, up ? C.green : C.red, { w: 4, lc: C.ink, seed: sd + 1 }); cc.restore();
  tx(cc, val, 70, 34, { size: 66, f: 'ui', col: up ? C.green : C.red }); } }); }

// ================= escenas =================
// 1 · Gancho: 425 de 503 cayeron; el índice −3 %; no todas cayeron igual
if (has('gancho')) { const s = 'gancho', t_4 = As(s, 'cuatrocientas veinticinco'), t_c = As(s, 'cayeron.'), t_i = As(s, 'El índice perdió'), t_n = As(s, 'Pero no todas');
  hit(.05, 12, 'stamp'); hit(t_4 + .1, 12, 'impact'); hit(t_c + .05, 18, 'stamp'); hit(t_i + .1, 12, 'impact'); hit(t_n + .1, 14, 'whoosh');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_4, 1.0], [t_n, 1.0], [t_n + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tag(c, '7 – 11 DIC 2026', 860, 120, { size: 24, bg: C.goldL }); tx(c, 'LA SEMANA ROJA', 540, 200, { size: 96, col: C.red, sh: C.ink, sc: 1 + settle(T, .05, { amp: .14, freq: 3, decay: 5 }) });
    pill(c, '425 DE 503 CAYERON', 540, 310, { size: 50, f: 'ui', sc: 1 + settle(T, .1, { amp: .15, freq: 3, decay: 5 }) + settle(T, t_4, { amp: .12, freq: 3, decay: 5 }), col: '#FFB4A6' });
    tiles(c, T, .15, 194, 400, 62);
    tag(c, 'CADA CUADRO ≈ 5 ACCIONES DEL S&P 500 · ROJO = CAYÓ EN LA SEMANA', 540, 1135, { size: 22, bg: C.goldL, sc: pb(T, .4) });
    if (T > t_i) { stamp(c, 'S&P 500: −3,16 %', 540, 760, T, t_i + .1, { size: 80, col: C.red, rot: -.05 }); }
    if (T > t_n) { pill(c, 'PERO NO TODAS CAYERON IGUAL', 540, 990, { size: 44, f: 'ui', sc: pb(T, t_n + .1), col: C.goldL }); burst(c, 540, 990, T, t_n + .2, { R: 300, col: C.gold }); }
    person(c, 960, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_c ? 'o' : 'flat', brow: T > t_c ? 1 : 0 });
    src(c, 'Cierres del 4 al 11 dic 2026 · Yahoo Finance · conteo propio de los 503 integrantes del S&P 500', 1430);
  }); }

// 2 · Las que más cayeron: Tesla −15 % (se cayó la fusión con SpaceX), Nvidia −8 %
if (has('caen')) { const s = 'caen', t_t = As(s, 'Tesla se desplomó'), t_sx = As(s, 'conversaciones'), t_nv = As(s, 'Envidia perdió');
  hit(t_t + .1, 18, 'impact'); hit(t_sx + .3, 14, 'stamp'); hit(t_nv + .1, 14, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_t + .5, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'LAS QUE SE HUNDIERON', 540, 190, { size: 82, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    stk(c, 330, 520, 'TESLA', '−15 %', false, pb(T, t_t - .1), T, 9401);
    // fusión rota: dos piezas que se separan
    if (T > t_sx - .2) { const u = pr(T, t_sx + .2, .6, easeIO), kk = pb(T, t_sx - .2); c.save(); c.translate(790, 520); c.scale(kk, kk);
      shp(c, R4(-150 - 40 * u, -60, 140, 120), C.goldL, { sharp: true, w: 4, lc: C.ink, seed: 9411 }); shp(c, R4(10 + 40 * u, -60, 140, 120), C.lav, { sharp: true, w: 4, lc: C.ink, seed: 9412 });
      tx(c, 'TESLA', -80 - 40 * u, 0, { size: 30, f: 'ui', col: C.ink }); tx(c, 'SPACEX', 80 + 40 * u, 0, { size: 30, f: 'ui', col: C.ink }); c.restore();
      if (u > .5) stamp(c, '✗ FUSIÓN', 790, 680, T, t_sx + .4, { size: 48, col: C.red, rot: .05 }); }
    stk(c, 540, 930, 'NVIDIA', '−8 %', false, pb(T, t_nv - .1), T, 9421);
    for (let k = 0; k < 6; k++) { const u = pr(T, t_t + k * .2, 1.3, easeIn); if (u <= 0 || u >= 1) continue; const x = 150 + k * 160, y = lerp(700, 1450, u); shp(c, R4(x - 14, y - 45, 28, 90), C.red, { sharp: true, w: 3, lc: C.ink, seed: 9430 + k }); }
    person(c, 920, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'o', brow: 1, sweat: T });
    src(c, 'Semana 4→11 dic 2026 (Yahoo Finance) · Tesla y SpaceX terminan conversaciones de fusión (Yahoo Finance / CNBC)', 1430);
  }); }

// 3 · Las que subieron: Broadcom +10,6 % (resultados + meta de IA), Meta +9,9 %
if (has('suben')) { const s = 'suben', t_m = As(s, 'mientras casi todo'), t_b = As(s, 'Broadcom subió'), t_v = As(s, 'vendió más'), t_me = As(s, 'Meta subió');
  hit(t_m + .05, 10, 'whoosh'); hit(t_b + .2, 18, 'impact'); hit(t_v + .1, 10, 'ping'); hit(t_me + .1, 14, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_me, 1.0], [t_me + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'LAS QUE SUBIERON', 540, 190, { size: 90, col: C.green, sh: C.ink, sc: pb(T, sec(s).t0 - .3) });
    // fondo de cuadritos rojos (casi todo caía) con dos verdes que crecen
    for (let k = 0; k < 24; k++) { const i = k % 6, j = Math.floor(k / 6), x = 150 + i * 156, y = 330 + j * 70; shp(c, R4(x - 28, y - 24, 56, 48), C.red, { sharp: true, w: 2, lc: C.ink, seed: 9500 + k, fa: .35 }); }
    stk(c, 540, 760, 'BROADCOM', '+10,6 %', true, pb(T, t_b), T, 9511, 520);
    if (T > t_b + .2) burst(c, 540, 760, T, t_b + .3, { R: 320, col: C.green });
    if (T > t_v) tag(c, 'VENDIÓ MÁS DE LO ESPERADO + META DE CHIPS DE IA ↑', 540, 960, { size: 28, bg: '#B8F0CF', sc: pb(T, t_v) });
    stk(c, 300, 1230, 'META', '+9,9 %', true, pb(T, t_me), T, 9521, 400);
    person(c, 860, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_b ? 'smile' : 'flat', armR: T > t_b ? [2.6, .5] : undefined, jump: T > t_b && T < t_b + .8 ? pr(T, t_b, .4) : 0 });
    src(c, 'Semana 4→11 dic 2026 (Yahoo Finance) · Broadcom: resultados del trimestre y meta de IA 2027', 1430);
  }); }

// 4 · La cuenta con US$1.000 (ejemplo): Tesla ≈ 850 · índice ≈ 968 · Broadcom ≈ 1.106
if (has('cuenta')) { const s = 'cuenta', t_h = As(s, 'Haz la cuenta'), t_t = As(s, 'Solo en Tesla'), t_b = As(s, 'Solo en Broadcom'), t_i = As(s, 'En el índice');
  hit(t_h + .05, 12, 'stamp'); hit(t_t + .3, 14, 'impact'); hit(t_b + .3, 14, 'impact'); hit(t_i + .3, 14, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'CON US$1.000', 540, 190, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, t_h - .2) });
    tag(c, 'EJEMPLO HIPOTÉTICO · UNA SEMANA', 540, 300, { size: 32, bg: C.lav, sc: pb(T, t_h) });
    const B = 1120, H = 600, M = 1106;
    ln(c, [[90, B], [990, B]], { w: 7, straight: true, seed: 9610 });
    const y0 = B - H * 1000 / M; ln(c, [[90, y0], [990, y0]], { w: 3, col: C.goldD, straight: true, seed: 9611, al: .8 }); tx(c, 'US$1.000', 150, y0 - 22, { size: 24, f: 'ui', col: C.goldD });
    [[230, 850, t_t, '#FFB4A6', 'SOLO TESLA'], [540, 968, t_i, C.goldL, 'ÍNDICE S&P 500'], [850, 1106, t_b, '#B8F0CF', 'SOLO BROADCOM']].forEach(([x, v, t0, col, lab], i) => {
      const g = pr(T, t0, .9, easeIO); if (g <= 0) return; const h = H * v / M * g; shp(c, R4(x - 110, B - h, 220, h), col, { sharp: true, w: 5, lc: C.ink, seed: 9601 + i });
      tag(c, lab, x, B + 50, { size: 26, bg: C.goldL, sc: pb(T, t0) }); pill(c, 'US$' + Math.round(v * Math.min(1, g * 1.02)).toLocaleString('de-DE'), x, B - h - 55, { size: 40, f: 'ui', sc: pb(T, t0 + .2) }); });
    person(c, 960, 1470, .45, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_i ? 'smile' : 'o' });
    src(c, 'Cálculo propio con cierres de Yahoo Finance (4→11 dic 2026): −14,97 %, +10,60 %, −3,16 %', 1520);
  }); }

// 5 · La lección: una sola acción salva o arruina la semana; el índice reparte el golpe
if (has('leccion')) { const s = 'leccion', t_u = As(s, 'Una sola acción'), t_ar = As(s, 'arruinarla.'), t_ix = As(s, 'El índice reparte'), t_l = As(s, 'nadie sabía');
  hit(t_u + .05, 10, 'whoosh'); hit(t_ar + .1, 14, 'impact'); hit(t_ix + .1, 14, 'stamp'); hit(t_l + .1, 12, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'UNA SOLA ACCIÓN', 540, 190, { size: 86, col: C.ink, sc: pb(T, t_u - .2) });
    // montaña rusa (una acción) vs línea suave (índice)
    const p1 = pr(T, t_u, 1.6, easeIO), pts = []; for (let k = 0; k <= 40; k++) { const u = k / 40; pts.push([120 + 840 * u, 560 - 170 * Math.sin(u * 9.5) * (0.4 + u)]); }
    ln(c, pts, { w: 9, col: C.red, seed: 9701, p: p1 }); tag(c, '1 ACCIÓN', 200, 380, { size: 30, bg: '#FFD3CB', sc: pb(T, t_u + .2) });
    if (T > t_ix - .2) { const p2 = pr(T, t_ix - .2, 1.2, easeIO), q = []; for (let k = 0; k <= 40; k++) { const u = k / 40; q.push([120 + 840 * u, 940 - 40 * Math.sin(u * 9.5) * .5 - 20 * u]); } ln(c, q, { w: 9, col: C.goldD, seed: 9702, p: p2 });
      tag(c, 'EL ÍNDICE: REPARTE EL GOLPE', 540, 1040, { size: 34, bg: C.goldL, sc: pb(T, t_ix) }); }
    if (T > t_l) stamp(c, 'EL LUNES, NADIE SABÍA CUÁL', 540, 760, T, t_l, { size: 52, col: C.red, rot: -.04 });
    person(c, 900, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_l ? 'o' : 'flat', brow: T > t_ar ? 1 : 0 });
  }); }

// 6 · Cierre (noche): ¿una sola acción o el índice completo?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Tú tienes'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .5, 'ping'); sfx(t_q + .9, 'ping'); sfx(t_q + 1.3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿Y TÚ QUÉ TIENES?', 540, 240, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO), max: 1000 });
    [['UNA SOLA', t_q + .4, '#FFD3CB', 185], ['EL ÍNDICE', t_q + .8, C.goldL, 540], ['LAS DOS', t_q + 1.2, '#B8F0CF', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_q + 1.8 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 9801 + i }); tx(c, w, 0, 4, { size: 50, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
    tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    [[230, C.lav, 1, 71], [540, YOU, 0, 5], [850, C.vio, -1, 72]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 && T > t_q ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: la grilla roja con el sello =================
function cover(c) { const t = As('gancho', 'Pero no todas'); drawScene(c, SC[0], Math.min(t + .9, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('semana-roja', cover);
