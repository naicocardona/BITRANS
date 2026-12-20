// TITÁN · Noticia · «Hace una semana caían 9 de cada 10. Hoy la bolsa voló» (17 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/rebote_17dic/guiones.py (CNBC y Yahoo Finance, cierre del 17 dic 2026). Sin predecir el mercado.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function phone(c, x, y, s, T, up) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-55, -95, 110, 190), C.ink, { w: 4, lc: C.ink, seed: 9120 });
  c.fillStyle = up ? '#E9F4EE' : '#FBE3DE'; c.fillRect(-45, -80, 90, 150);
  ln(c, up ? [[-35, 45], [-10, 15], [10, 25], [35, -45 + 4 * Math.sin(T * 6)]] : [[-35, -40], [-10, -5 + 4 * Math.sin(T * 6)], [10, -15], [35, 45]], { w: 5, col: up ? GRN : C.red, seed: 9121 }); c.restore(); }
// 100 cuadritos: el 10 dic, 9 de cada 10 en rojo
const GREEN = new Set([3, 17, 26, 38, 41, 55, 62, 79, 84, 96]);
function tiles(c, T, x0, y0, sz, flipT) { for (let k = 0; k < 100; k++) { const i = k % 10, j = Math.floor(k / 10), x = x0 + i * (sz + 8), y = y0 + j * (sz + 8);
  const tf = flipT + ((k * 37) % 100) * .008, g = T > tf ? pr(T, tf, .18) : 0, sy = Math.abs(1 - 2 * g) * .9 + .1, red = !GREEN.has(k) && g < .5;
  c.save(); c.translate(x + sz / 2, y + sz / 2); c.scale(1, sy); shp(c, R4(-sz / 2, -sz / 2, sz, sz), red ? C.red : '#9FD8B9', { sharp: true, w: 2.5, lc: C.ink, seed: 9200 + k }); c.restore(); } }
function chart(c, T, t0, x0, y0, w, h, pts, col, sd) { const p = pr(T, t0, 1.2, easeIO); if (p <= 0) return; const P = pts.map(([u, v]) => [x0 + u * w, y0 - v * h]);
  ln(c, [[x0, y0], [x0 + w, y0]], { w: 4, straight: true, seed: sd }); ln(c, P, { w: 9, col, p, seed: sd + 1 }); return P; }

// ================= escenas =================
// 1 · Gancho: hace una semana, 9 de 10 en rojo → hoy una de las mejores subidas del año (los cuadros se voltean a verde)
if (has('gancho')) { const s = 'gancho', t_9 = As(s, 'nueve de cada diez'), t_v = As(s, 'vender todo.'), t_h = As(s, 'Hoy,'), t_m = As(s, 'mejores subidas');
  hit(.05, 14, 'stamp'); hit(t_9 + .2, 14, 'impact'); hit(t_v + .05, 10, 'whoosh'); hit(t_h + .1, 12, 'whoosh'); hit(t_m + .1, 22, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_h, 1.0], [t_m, 1.0], [t_m + .4, 1.07]]) + .012 * Math.sin(L * 1.3));
    const up = T > t_h;
    tx(c, up ? 'HOY: LA BOLSA VOLÓ' : 'HACE 1 SEMANA: 9 DE 10', 540, 215, { size: 66, col: up ? GRN : C.red, sh: C.ink, sc: up ? pb(T, t_h) * (1 + settle(T, t_h + .1, { amp: .12, freq: 3, decay: 5 })) : 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tiles(c, T, 194, 350, 62, t_h);
    tag(c, up ? 'S&P 500 · 17 DIC 2026' : 'S&P 500 · 10 DIC 2026 · ROJO = CAYÓ', 540, 1090, { size: 26, bg: C.goldL, sc: 1 });
    if (!up && T > t_v - .3) stamp(c, 'PÁNICO', 540, 720, T, t_v - .3, { size: 110, col: C.red, rot: -.05 });
    if (T > t_m) { stamp(c, '+3,19 %', 540, 720, T, t_m + .05, { size: 130, col: GRN, rot: -.04 }); burst(c, 540, 720, T, t_m + .1, { R: 380, col: C.gold }); }
    person(c, 965, 1345, .58, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: up ? 'o' : 'flat', brow: 1, sweat: !up && T > t_9 ? T : 0, armR: [1.5, .9], jump: T > t_m && T < t_m + .6 ? 30 * Math.sin((T - t_m) / .6 * Math.PI) : 0, prop: (cc, hL, hR) => phone(cc, hR[0] + 10, hR[1] - 60, .45, T, up) });
    person(c, 115, 1345, .52, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: 1, mouth: up ? 'smile' : 'o' });
    src(c, '10 dic: 9 de cada 10 acciones del S&P 500 cayeron (Yahoo Finance) · 17 dic: S&P 500 +3,19 % (CNBC)', 1430);
  }); }

// 2 · Las cifras: S&P +3,19 % (2.ª mayor subida de 2026), Nasdaq +4,14 %
if (has('cifras')) { const s = 'cifras', t_3 = As(s, 'tres coma'), t_2 = As(s, 'segunda mayor'), t_n = As(s, 'El Nasdaq,');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_3 + .3, 18, 'impact'); hit(t_2 + .1, 14, 'stamp'); hit(t_n + .3, 16, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_3, 1.0], [t_2, 1.0], [t_2 + .4, 1.05], [t_n, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'EN UN SOLO DÍA', 540, 190, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    [['S&P 500', '+3,19 %', '7.196,60', sec(s).t0 - .1, 300], ['NASDAQ', '+4,14 %', '24.420,18', t_n - .2, 780]].forEach(([nm, pc, lv, t0, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      card(c, x, 620, 360, 380, { sc: k, rot: i ? .03 : -.03, band: C.navy, seed: 5101 + i * 10, draw: (cc) => {
        tx(cc, nm, 0, -140, { size: 40, f: 'ui', col: C.chalk }); shp(cc, [[-30, 60], [30, 60], [30, 0], [60, 0], [0, -70], [-60, 0], [-30, 0]], GRN, { w: 4, lc: C.ink, seed: 5102 + i * 10 });
        tx(cc, pc, 0, 115, { size: 66, f: 'ui', col: GRN, sh: null }); tx(cc, 'CIERRE ' + lv, 0, 165, { size: 24, f: 'ui', col: C.ink }); } });
      burst(c, x, 620, T, t0 + .3, { R: 260, col: C.gold }); });
    if (T > t_2) pill(c, '2.ª MAYOR SUBIDA DE 2026', 540, 920, { size: 52, f: 'ui', sc: pb(T, t_2) * (1 + settle(T, t_2 + .2, { amp: .1, freq: 4, decay: 5 })), col: C.goldL });
    person(c, 160, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_3 ? 'o' : 'flat', armR: T > t_2 ? [2.6, .5] : undefined });
    person(c, 920, 1345, .5, { seed: 23, shirt: C.lav, ...idle(T, 2), look: -1, mouth: T > t_n ? 'smile' : 'flat' });
    src(c, 'Cierre 17 dic 2026: S&P 500 7.196,60 (+3,19 %) · Nasdaq 24.420,18 (+4,14 %) · «second largest one-day gain of the year» (CNBC)', 1430);
  }); }

// 3 · Nvidia: del nivel más bajo desde mayo de 2025 a +11 %
if (has('envidia')) { const s = 'envidia', t_b = As(s, 'nivel más bajo'), t_s = As(s, 'saltó'), t_11 = As(s, 'once por ciento');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_b + .2, 14, 'impact'); hit(t_s + .1, 12, 'whoosh'); hit(t_11 + .2, 22, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_b, 1.04], [t_s, 1.0], [t_11 + .4, 1.07]]) + .012 * Math.sin(L));
    pill(c, 'NVIDIA', 540, 185, { size: 70, f: 'ui', sc: pb(T, sec(s).t0 - .2), col: '#B8F0CF' });
    // gráfico: baja hasta el mínimo y salta al final
    const pts = [[0, .70], [.15, .62], [.3, .55], [.45, .40], [.6, .28], [.72, .12], [.80, .05], [1, .45]];
    const P = chart(c, T, sec(s).t0 - .1, 140, 1060, 800, 600, pts.slice(0, T > t_s ? 8 : 7), T > t_s ? GRN : C.red, 5201);
    if (T > t_b && P) { const m = P[6]; c.save(); c.strokeStyle = C.red; c.lineWidth = 6; c.beginPath(); c.arc(m[0], m[1], 40 * pb(T, t_b), 0, TAU); c.stroke(); c.restore();
      tag(c, 'MÍNIMO DESDE MAYO 2025', 520, 1130, { size: 30, bg: '#FFD3CB', sc: pb(T, t_b) }); }
    if (T > t_11) { pill(c, '+11 %', 820, 470, { size: 96, f: 'ui', sc: pb(T, t_11) * (1 + settle(T, t_11 + .2, { amp: .15, freq: 4, decay: 5 })), col: '#B8F0CF' }); burst(c, 820, 470, T, t_11 + .2, { R: 320, col: GRN }); }
    person(c, 120, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_11 ? 'o' : 'flat', brow: T > t_11 ? 1 : 0 });
    src(c, 'Nvidia y AMD «up more than 11%» (CNBC, 17 dic 2026) · mínimo previo: «lowest level since May 2025» (Yahoo Finance)', 1430);
  }); }

// 4 · La lección: quien vendió por pánico se perdió este día; los mejores días llegan cerca de los peores
if (has('leccion')) { const s = 'leccion', t_v = As(s, 'vendió por pánico'), t_p = As(s, 'se perdió'), t_f = As(s, 'más fuertes'), t_n = As(s, 'nadie sabe');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_v + .1, 10, 'whoosh'); hit(t_p + .1, 16, 'impact'); hit(t_f + .1, 10, 'ping'); hit(t_n + .1, 14, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_p, 1.0], [t_p + .4, 1.05], [t_n, 1.0]]) + .012 * Math.sin(L));
    tx(c, '¿LA LECCIÓN?', 540, 190, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // calendario de días: rojos y un verde gigante; quien vendió quedó afuera
    const days = [-1, -1, -1, 1, -1, 1, 1]; const lab = ['10', '11', '14', '15', '16', '17'];
    days.slice(0, 6).forEach((d, i) => { const x = 160 + i * 152, k = pb(T, sec(s).t0 + i * .12); if (k <= 0) return; const big = i === 5;
      c.save(); c.translate(x, 470); c.scale(k * (big ? 1.25 : 1), k * (big ? 1.25 : 1)); shp(c, R4(-62, -70, 124, 140), i === 5 ? '#B8F0CF' : [0, 1, 2].includes(i) ? '#FFD3CB' : '#DDF1E5', { sharp: true, w: 4, lc: big ? C.gold : C.ink, seed: 5301 + i });
      tx(c, lab[i], 0, -20, { size: 44, f: 'ui', col: C.ink }); tx(c, 'DIC', 0, 30, { size: 22, f: 'ui', col: C.ink }); c.restore(); });
    if (T > t_v) { const kk = pb(T, t_v); person(c, 300 - 170 * pr(T, t_v + .3, 1.2, easeIO), 1000, .48, { seed: 21, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'flat', walk: T < t_v + 1.5 ? T : 0 });
      tag(c, 'VENDIÓ POR PÁNICO', 300, 760, { size: 28, bg: '#FFD3CB', sc: kk }); }
    if (T > t_p) stamp(c, 'SE PERDIÓ ESTE DÍA', 640, 900, T, t_p + .05, { size: 46, col: C.red, rot: -.05 });
    if (T > t_f) tag(c, 'LOS DÍAS MÁS FUERTES SUELEN LLEGAR CERCA DE LOS PEORES', 540, 1110, { size: 24, bg: C.goldL, sc: pb(T, t_f) });
    if (T > t_n) pill(c, 'NADIE SABE CUÁNDO', 540, 1210, { size: 50, f: 'ui', sc: pb(T, t_n) * (1 + settle(T, t_n + .2, { amp: .1, freq: 4, decay: 5 })), col: C.lav });
    person(c, 900, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_n ? 'o' : 'flat', brow: T > t_p ? 1 : 0 });
    src(c, 'Días hábiles de diciembre 2026 · ilustrativo', 1430);
  }); }

// 5 · Ojo: no significa que ya pasó lo peor; sigue ~8 % por debajo del récord
if (has('ojo')) { const s = 'ojo', t_o = As(s, 'Ojo:'), t_n = As(s, 'no significa'), t_8 = As(s, 'ocho por ciento'), t_r = As(s, 'su récord');
  hit(t_o + .05, 16, 'stamp'); hit(t_n + .1, 10, 'whoosh'); hit(t_8 + .2, 18, 'impact'); hit(t_r + .1, 10, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_8, 1.0], [t_8 + .4, 1.06]]) + .012 * Math.sin(L));
    stamp(c, 'OJO', 540, 200, T, sec(s).t0, { size: 110, col: C.red, rot: -.04 });
    if (T > t_n) tag(c, 'NO SIGNIFICA QUE YA PASÓ LO PEOR', 540, 330, { size: 34, bg: C.paper, sc: pb(T, t_n) });
    // escalera hacia el récord con una brecha de 8 %
    const rx = 780, ry = 520, cx0 = 330, cy0 = 860;
    const kr = pb(T, sec(s).t0 - .1); if (kr > 0) { ln(c, [[rx - 160, ry], [rx + 160, ry]], { w: 6, col: C.gold, straight: true, seed: 5401 }); tag(c, 'RÉCORD', rx, ry - 55, { size: 32, bg: C.goldL, sc: kr }); }
    const kp = pb(T, sec(s).t0); if (kp > 0) { ln(c, [[cx0 - 160, cy0], [cx0 + 160, cy0]], { w: 6, col: GRN, straight: true, seed: 5402 }); tag(c, 'HOY: 7.196,60', cx0, cy0 + 55, { size: 30, bg: '#B8F0CF', sc: kp }); }
    if (T > t_8) { arrow(c, [cx0 + 120, cy0 - 20], [rx - 120, ry + 20], pr(T, t_8, .7), { bend: -60, col: C.red, seed: 5410 });
      pill(c, '≈ −8 %', 560, 700, { size: 80, f: 'ui', sc: pb(T, t_8) * (1 + settle(T, t_8 + .2, { amp: .12, freq: 4, decay: 5 })), col: '#FFD3CB' }); }
    person(c, cx0, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'flat', brow: T > t_8 ? 1 : 0 });
    src(c, '«the S&P 500 remains off about 8% from its record close» (CNBC, 17 dic 2026)', 1430);
  }); }

// 6 · Cierre (noche): plan + constancia · ¿vendiste, compraste o te quedaste quieto?
if (has('cierre')) { const s = 'cierre', t_a = As(s, 'adivinar el mercado'), t_pl = As(s, 'tener un plan'), t_c = As(s, 'con constancia'),
  t_q = As(s, 'Y tú,'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_a + .05, 12, 'whoosh'); hit(t_pl + .1, 14, 'stamp'); hit(t_c + .1, 10, 'ping');
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) {
      tx(c, 'NO ADIVINES', 540, 210, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
      // bola de cristal tachada
      const kb = pb(T, sec(s).t0); if (kb > 0) { c.save(); c.translate(300, 620); c.scale(kb, kb); c.fillStyle = '#C9B8F0'; c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 110, 0, TAU); c.fill(); c.stroke();
        shp(c, R4(-90, 100, 180, 40), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 5601 }); c.restore();
        if (T > t_a) ln(c, [[180, 500], [420, 740]], { w: 12, col: C.red, p: pr(T, t_a, .3), straight: true, seed: 5602 }); }
      if (T > t_pl) { tag(c, 'TEN UN PLAN', 780, 520, { size: 40, bg: C.goldL, sc: pb(T, t_pl) }); }
      if (T > t_c) { const kt = pr(T, t_c, 1.2, easeIO); const pts = []; for (let q = 0; q <= 24; q++) { const u = q / 24; pts.push([620 + 340 * u, 900 - 230 * u + 40 * Math.sin(u * 12) * (1 - u)]); }
        ln(c, [[620, 910], [970, 910]], { w: 4, col: C.chalk, straight: true, seed: 5610 }); ln(c, pts, { w: 8, col: C.gold, p: kt, seed: 5611 }); tag(c, 'CON CONSTANCIA', 790, 960, { size: 28, bg: C.goldL, sc: pb(T, t_c) }); }
      person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_c ? 'smile' : 'flat', armR: T > t_pl ? [2.6, .5] : undefined });
    } else {
      tx(c, 'CUANDO CAYÓ…', 540, 220, { size: 88, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 });
      [['VENDÍ', t_q + .5, '#FFD3CB', 185], ['COMPRÉ', t_q + .9, '#B8F0CF', 540], ['QUIETO', t_q + 1.3, C.goldL, 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 470 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-145, -80, 290, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 5701 + i }); tx(c, w, 0, 4, { size: 50, f: 'ui', col: C.ink, max: 260 }); c.restore(); });
      tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 680, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
      [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    }
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: cuadros en verde con el sello +3,19 % =================
function cover(c) { const t = As('gancho', 'mejores subidas'); drawScene(c, SC[0], Math.min(t + .9, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('rebote_17dic', cover);
