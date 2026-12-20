// TITÁN · Noticia · «Hoy cayeron 9 de cada 10» (10 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: Yahoo Finance (cierres ^GSPC −2,91 %, ^IXIC −3,03 %; 465 de 494 integrantes del S&P 500 en rojo; NVDA −5,46 %), Motley Fool 10 dic 2026 (Dow −3,13 %, Nscale),
// BLS USDL-26-1764 (CPI nov 2026 +3,7 % anual), Fed 9 dic 2026 (+¼ punto, 4–4¼ %). Sin predecir el mercado.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function phone(c, x, y, s, T, red) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-55, -95, 110, 190), C.ink, { w: 4, lc: C.ink, seed: 9120 });
  c.fillStyle = red ? '#FBE3DE' : '#E9F4EE'; c.fillRect(-45, -80, 90, 150); ln(c, [[-35, -40], [-10, -5 + 4 * Math.sin(T * 6)], [10, -15], [35, 45]], { w: 5, col: C.red, seed: 9121 }); c.restore(); }
// 100 cuadritos (10×10): 9 de cada 10 se voltean a rojo, en cascada
const GREEN = new Set([3, 17, 26, 38, 41, 55, 62, 79, 84, 96]);
function tiles(c, T, t0, x0, y0, sz) { for (let k = 0; k < 100; k++) { const i = k % 10, j = Math.floor(k / 10), x = x0 + i * (sz + 8), y = y0 + j * (sz + 8);
  const tf = t0 + ((k * 37) % 100) * .012, red = !GREEN.has(k) && T > tf, f = red ? pr(T, tf, .18) : 0, sy = Math.abs(1 - 2 * f) * .9 + .1;
  c.save(); c.translate(x + sz / 2, y + sz / 2); c.scale(1, sy); shp(c, R4(-sz / 2, -sz / 2, sz, sz), red && f > .5 ? C.red : '#9FD8B9', { sharp: true, w: 2.5, lc: C.ink, seed: 9200 + k }); c.restore(); } }
function fedHouse(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, [[-170, -60], [0, -150], [170, -60]], C.goldL, { w: 5, lc: C.ink, seed: 9301 });
  for (let k = 0; k < 5; k++) shp(c, R4(-140 + k * 64, -50, 24, 150), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 9302 + k }); shp(c, R4(-180, 100, 360, 30), C.goldD, { sharp: true, w: 4, lc: C.ink, seed: 9310 });
  tx(c, 'FED', 0, -88, { size: 40, f: 'ui', col: C.ink }); c.restore(); }
function idxCard(c, x, y, name, val, k, T, sd) { if (k <= 0) return; card(c, x, y, 300, 330, { sc: k, rot: (sd % 2 ? .03 : -.03), band: C.navy, seed: sd, draw: (cc) => {
  tx(cc, name, 0, -130, { size: 34, f: 'ui', col: C.chalk }); shp(cc, [[-30, -60], [30, -60], [30, 0], [60, 0], [0, 70], [-60, 0], [-30, 0]], C.red, { w: 4, lc: C.ink, seed: sd + 1 });
  tx(cc, val, 0, 120, { size: 60, f: 'ui', col: C.red, sh: null }); } }); }

// ================= escenas =================
// 1 · Gancho: ayer la Fed subió; hoy 9 de cada 10 cayeron (cuadritos que se voltean a rojo)
if (has('gancho')) { const s = 'gancho', t_f = As(s, 'subió la tasa.'), t_h = As(s, 'Hoy,'), t_9 = As(s, 'nueve de cada diez'), t_c = As(s, 'cayeron.');
  hit(.05, 12, 'stamp'); hit(t_f + .05, 10, 'impact'); hit(t_h + .1, 8, 'whoosh'); hit(t_9 + .2, 16, 'impact'); hit(t_c + .05, 20, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_h, 1.0], [t_c, 1.0], [t_c + .3, 1.06]]) + .012 * Math.sin(L * 1.3));
    tx(c, T < t_h ? 'AYER: LA FED SUBIÓ' : 'HOY: 9 DE CADA 10', 540, 215, { size: 88, col: T < t_h ? C.ink : C.red, sh: T < t_h ? C.goldL : C.ink, sc: T < t_h ? 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }) : pb(T, t_h) });
    if (T < t_h + .2) { const k = 1 - pr(T, t_h - .1, .3); fedHouse(c, 540, 620, .95 * k + .001); pill(c, '+¼ PUNTO · 9 DIC', 540, 900, { size: 50, f: 'ui', sc: pb(T, t_f - .4) * k }); }
    else { tiles(c, T, t_9 - .1, 194, 350, 62); tag(c, 'CADA CUADRO = 5 ACCIONES DEL S&P 500 · ROJO = CAYÓ HOY', 540, 1090, { size: 24, bg: C.goldL, sc: pb(T, t_9) }); }
    if (T > t_c) { stamp(c, 'CAYERON', 540, 720, T, t_c, { size: 110, col: C.red, rot: -.05 }); burst(c, 540, 720, T, t_c + .05, { R: 360, col: C.red }); }
    person(c, 965, 1345, .58, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_9 ? 'o' : 'flat', brow: T > t_h ? 1 : 0, sweat: T > t_c ? T : 0, armR: [1.5, .9], prop: (cc, hL, hR) => phone(cc, hR[0] + 10, hR[1] - 60, .45, T, T > t_h) });
    src(c, '10 dic 2026 · 465 de 494 integrantes revisados del S&P 500 cerraron en rojo (Yahoo Finance)', 1400);
  }); }

// 2 · El golpe: tres índices, más de 3 % en un solo día
if (has('golpe')) { const s = 'golpe', t_i = As(s, 'El índice'), t_d = As(s, 'un solo día.'), t_n = As(s, 'Nasdaq'), t_w = As(s, 'Dow,');
  hit(t_i + .1, 14, 'impact'); hit(t_d + .05, 12, 'stamp'); hit(t_n + .05, 14, 'impact'); hit(t_w + .05, 14, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_w + .3, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'EN UN SOLO DÍA', 540, 200, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    idxCard(c, 200, 560, 'S&P 500', '−2,91 %', pb(T, t_i), T, 9401); idxCard(c, 540, 600, 'NASDAQ', '−3,03 %', pb(T, t_n - .1), T, 9411); idxCard(c, 880, 560, 'DOW', '−3,13 %', pb(T, t_w - .1), T, 9421);
    // velas que caen
    for (let k = 0; k < 7; k++) { const u = pr(T, t_d - .2 + k * .12, 1.4, easeIn); if (u <= 0 || u >= 1) continue; const x = 120 + k * 140, y = lerp(820, 1450, u); shp(c, R4(x - 16, y - 50, 32, 100), C.red, { sharp: true, w: 3, lc: C.ink, seed: 9430 + k }); ln(c, [[x, y - 80], [x, y + 80]], { w: 3, straight: true, seed: 9440 + k }); }
    person(c, 540, 1345, .58, { seed: 5, shirt: YOU, ...idle(T), mouth: 'o', brow: 1, armL: [2.7, .4], armR: [2.7, .4] });
    src(c, 'Cierres del 10 dic 2026 · Yahoo Finance (S&P 500, Nasdaq Composite) · Motley Fool (Dow Jones)', 1400);
  }); }

// 3 · Tres golpes: tasa, inflación 3,7 %, Nscale frena obra → Nvidia −5,5 %
if (has('razones')) { const s = 'razones', t_3 = As(s, 'tres golpes'), t_1 = As(s, 'Uno:'), t_2 = As(s, 'Dos:'), t_37 = As(s, 'tres coma siete'), t_t = As(s, 'Tres: Nscale'), t_o = As(s, 'frenó una obra'), t_nv = As(s, 'Y Envidia cayó');
  hit(t_3 + .05, 10, 'stamp'); hit(t_1 + .05, 12, 'impact'); hit(t_2 + .05, 12, 'impact'); hit(t_37 + .2, 14, 'stamp'); hit(t_t + .05, 12, 'whoosh'); hit(t_o + .1, 14, 'impact'); hit(t_nv + .3, 18, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_t, 1.0], [t_t + .5, 1.03]]) + .012 * Math.sin(L));
    tx(c, '3 GOLPES SEGUIDOS', 540, 190, { size: 88, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const rows = [['TASA MÁS ALTA', '4–4¼ %', t_1, C.gold], ['INFLACIÓN EE. UU. · NOV', '3,7 %', t_2, C.lav], ['IA: NSCALE FRENA UNA OBRA', 'PAUSA', t_t, C.vio]];
    rows.forEach(([a, b, t0, band], i) => { const k = pb(T, t0 - .2), act = (i === 2 ? T >= t_t : T >= t0 && T < rows[i + 1][2]); if (k <= 0) return;
      card(c, 540, 360 + i * 175, 900, 150, { sc: k * (act ? 1.04 : 1), rot: (i - 1) * .01, band, seed: 9501 + i, draw: (cc) => { tx(cc, (i + 1) + '', -390, 24, { size: 72, f: 'ui', col: C.goldD }); tx(cc, a, -60, 26, { size: 34, f: 'ui', col: C.ink, max: 560 });
        const show = i === 1 ? T > t_37 : true; if (show) tx(cc, b, 330, 26, { size: 46, f: 'ui', col: C.red }); } }); });
    // ilustración grande del golpe activo (cambia con cada número)
    if (T >= t_1 - .2 && T < t_2 - .1) { const k = pb(T, t_1 - .1); fedHouse(c, 380, 1000, .8 * k + .001); const a = pr(T, t_1 + .2, .6); if (a > 0) { arrow(c, [700, 1150], [700, 860 - 40 * Math.sin(T * 3)], a, { col: C.red, bend: 0, w: 12 }); pill(c, '+¼ PUNTO', 700, 790, { size: 44, f: 'ui', sc: a }); } }
    if (T >= t_2 - .1 && T < t_t - .1) { const k = pb(T, t_2), lvl = pr(T, t_2 + .3, Math.max(.6, t_37 - t_2), easeIO); if (k > 0) { c.save(); c.translate(400, 1000); c.scale(k, k);
      shp(c, R4(-34, -220, 68, 330), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 9540 }); shp(c, blob(0, 140, 62, 62, 9541), C.red, { w: 5, lc: C.ink, seed: 9541 }); shp(c, R4(-18, 110 - 300 * lvl, 36, 300 * lvl), C.red, { sharp: true, w: 0, line: false, seed: 9542 });
      for (let q = 0; q < 6; q++) ln(c, [[34, 80 - q * 50], [54, 80 - q * 50]], { w: 3, straight: true, seed: 9543 + q }); c.restore();
      if (T > t_37) { pill(c, '3,7 % ANUAL', 760, 900, { size: 58, f: 'ui', sc: pb(T, t_37 + .1), col: '#FFB4A6' }); burst(c, 760, 900, T, t_37 + .2, { R: 220, col: C.red }); } tag(c, 'IPC EE. UU. · NOVIEMBRE 2026', 760, 1010, { size: 26, bg: C.goldL, sc: pb(T, t_2 + .3) }); } }
    if (T > t_t - .1) { const kk = pb(T, t_t); c.save(); c.translate(320, 1160); c.scale(kk, kk);
      for (let r = 0; r < 3; r++) shp(c, R4(-120, -r * 70, 240, 66), r < 2 ? C.paper : '#E6E0D2', { sharp: true, w: 4, lc: C.ink, seed: 9520 + r }); ln(c, [[170, 60], [170, -260], [-60, -260]], { w: 8, straight: true, col: C.goldD, seed: 9524 });
      ln(c, [[-40, -260], [-40, -150 + 10 * Math.sin(T * 2)]], { w: 3, straight: true, seed: 9525 }); c.restore(); tag(c, 'CENTRO DE DATOS DE IA', 320, 1250, { size: 26, bg: C.goldL, sc: kk });
      if (T > t_o) { stamp(c, '❚❚ PAUSA', 760, 860, T, t_o, { size: 50, col: C.red, rot: -.05 }); } }
    if (T > t_nv) { pill(c, 'NVIDIA −5,5 %', 740, 1040, { size: 60, f: 'ui', sc: pb(T, t_nv + .2), col: '#FFB4A6' }); burst(c, 740, 1040, T, t_nv + .3, { R: 260, col: C.red }); }
    person(c, 900, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_nv ? 'o' : 'flat', brow: 1 });
    src(c, 'Fed 9 dic 2026 · BLS, CPI nov 2026 (+3,7 % anual) · Motley Fool 10 dic 2026 (Nscale) · Nvidia −5,46 % (Yahoo Finance)', 1400);
  }); }

// 4 · Qué significa: nadie sabe si sigue o rebota; un día rojo no es un plan
if (has('significa')) { const s = 'significa', t_q = As(s, 'Qué significa'), t_p = As(s, 'plata cara'), t_n = As(s, 'Nadie sabe'), t_r = As(s, 'rebota.'), t_d = As(s, 'Un día rojo'), t_v = As(s, 'vender por miedo');
  hit(t_q + .05, 10, 'stamp'); hit(t_n + .05, 10, 'whoosh'); hit(t_r + .05, 12, 'impact'); hit(t_d + .1, 16, 'stamp'); hit(t_v + .1, 14, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '¿QUÉ SIGNIFICA PARA TI?', 540, 190, { size: 76, col: C.ink, sc: pb(T, t_q - .2), max: 1000 });
    pill(c, 'PLATA CARA + DUDAS CON LA IA', 540, 310, { size: 40, f: 'ui', sc: pb(T, t_p) });
    if (T < t_n + .2) { const fo = 1 - pr(T, t_n - .2, .4); ln(c, [[120, 820], [960, 820]], { w: 7, col: C.ink, straight: true, seed: 9620, al: fo });
      [['TASAS ↑', 330, t_p, C.navy], ['DUDAS IA', 750, t_p + .6, C.vio]].forEach(([w, x, t0, col], i) => { const d = pr(T, t0, .5, easeIn); if (d <= 0) return; const y = lerp(380, 700, d) + (d >= 1 ? 6 * Math.sin((T - t0) * 14) * Math.exp(-(T - t0 - .5) * 4) : 0);
        c.save(); c.globalAlpha = fo; shp(c, [[x - 110, y + 110], [x + 110, y + 110], [x + 80, y - 40], [x - 80, y - 40]], col, { w: 5, lc: C.ink, seed: 9630 + i }); ln(c, [[x - 40, y - 40], [x - 30, y - 90], [x + 30, y - 90], [x + 40, y - 40]], { w: 7, seed: 9634 + i }); tx(c, w, x, y + 40, { size: 36, f: 'ui', col: C.chalk }); c.restore(); if (d >= 1) burst(c, x, y + 110, T, t0 + .5, { R: 140, col: C.ink }); }); }
    // bifurcación: ¿sigue cayendo o rebota? (nadie sabe)
    if (T > t_n - .2) { const p = pr(T, t_n - .2, 1.2, easeIO); ln(c, [[540, 860], [540, 700]], { w: 9, col: C.ink, seed: 9601, p }); ln(c, [[540, 700], [220, 520], [160, 600]], { w: 9, col: C.red, seed: 9602, p }); ln(c, [[540, 700], [860, 480], [940, 420]], { w: 9, col: C.green, seed: 9603, p });
      tag(c, '¿SIGUE CAYENDO?', 250, 440, { size: 36, bg: '#FFD3CB', sc: pb(T, t_n + .3) }); tag(c, '¿REBOTA?', 830, 380, { size: 36, bg: '#B8F0CF', sc: pb(T, t_r - .2) });
      tx(c, '?', 540 + 8 * Math.sin(T * 5), 640, { size: 110, col: C.goldD, sh: C.ink, al: pr(T, t_n, .4) }); }
    if (T > t_d) stamp(c, 'UN DÍA ROJO NO ES UN PLAN', 540, 960, T, t_d, { size: 52, col: C.goldD, rot: -.03 });
    if (T > t_v) { const k = pb(T, t_v); c.save(); c.translate(540, 1110); c.scale(k, k); shp(c, R4(-180, -40, 360, 80), C.red, { sharp: true, w: 4, lc: C.ink, seed: 9610 }); tx(c, 'VENDER POR MIEDO', 0, 3, { size: 34, f: 'ui', col: C.paper }); ln(c, [[-200, 50], [200, -50]], { w: 9, col: C.ink, seed: 9611, p: pr(T, t_v + .3, .3) }); c.restore(); }
    person(c, 900, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_d ? 'smile' : 'flat', brow: T > t_d ? 0 : 1, armR: T > t_n && T < t_d ? [2.6, .5] : undefined });
  }); }

// 5 · Cierre (noche): ¿qué hiciste hoy?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'qué hiciste:'), t_v = As(s, 'vendiste,'), t_c = As(s, 'compraste'), t_n = As(s, 'no tocaste nada?'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .05, 12, 'stamp'); hit(t_v + .05, 8, 'ping'); hit(t_c + .05, 8, 'ping'); hit(t_n + .05, 10, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿Y TÚ QUÉ HICISTE HOY?', 540, 240, { size: 78, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO), max: 1000 });
    [['VENDÍ', t_v, '#FFD3CB', 185], ['COMPRÉ', t_c, '#B8F0CF', 540], ['NO TOQUÉ NADA', t_n, C.goldL, 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0 - .1); if (k <= 0) return;
      const on = T > t_n + .6 && Math.floor((T - t_n) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 600 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 9701 + i }); tx(c, w, 0, 4, { size: i === 2 ? 36 : 50, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
    tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 790, { size: 32, bg: C.gold, sc: pb(T, t_n + .5) });
    [[230, C.lav, 1, 71], [540, YOU, 0, 5], [850, C.vio, -1, 72]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [1.5, .9] : undefined,
      prop: i === 1 ? (cc, hL, hR) => phone(cc, hR[0] + 10, hR[1] - 60, .45, T, true) : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: los cuadritos en rojo y el sello CAYERON =================
function cover(c) { const t = As('gancho', 'cayeron.'); drawScene(c, SC[0], Math.min(t + .9, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('caida-10dic', cover);
