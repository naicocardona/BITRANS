// TITÁN · Dato curioso de temporada · «Papá Noel no llegó a la bolsa 3 años seguidos» (para el 19 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/papa_noel_bolsa/guiones.py (Stock Trader's Almanac, Motley Fool, Kiplinger, CNBC). Sin predecir el mercado.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
const SRED = '#C8423A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// gorro genérico de temporada (en coordenadas locales de la persona; bob = idle().bob)
function hat(bob = 0) { return (cc) => { const hy = -334 + bob;
  shp(cc, [[-50, hy - 30], [50, hy - 30], [30, hy - 110], [70, hy - 95]], SRED, { w: 4, lc: C.ink, seed: 8801 });
  shp(cc, R4(-56, hy - 42, 112, 26), '#FFFFFF', { w: 4, lc: C.ink, seed: 8802 });
  shp(cc, blob(74, hy - 96, 15, 15, 8803, { n: 14 }), '#FFFFFF', { w: 3.5, lc: C.ink, seed: 8803 }); }; }
function dayTile(c, x, y, k, top, num, bgc, sd, big) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k * (big || 1), k * (big || 1));
  shp(c, R4(-58, -70, 116, 140), bgc, { sharp: true, w: 4, lc: C.ink, seed: sd }); shp(c, R4(-58, -70, 116, 36), C.navy, { sharp: true, w: 4, lc: C.ink, seed: sd + 1 });
  tx(c, top, 0, -50, { size: 20, f: 'ui', col: C.chalk, sh: null }); tx(c, num, 0, 18, { size: 50, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function bar(c, x, base, w, h, col, p, sd) { if (p <= 0) return; const hh = h * p; shp(c, R4(x - w / 2, base - hh, w, hh), col, { sharp: true, w: 4, lc: C.ink, seed: sd }); }

// ================= escenas =================
// 1 · Gancho: 7 días en los que la bolsa casi siempre sube… pero 3 años sin Papá Noel
if (has('gancho')) { const s = 'gancho', t_s = As(s, 'casi siempre sube'), t_r = As(s, 'el rally'), t_p = As(s, 'Pero los'), t_n = As(s, 'no llegó.');
  hit(.05, 14, 'stamp'); hit(t_s + .2, 12, 'ping'); hit(t_r + .1, 12, 'whoosh'); hit(t_p + .1, 10, 'whoosh'); hit(t_n + .05, 22, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_r, 1.0], [t_n, 1.0], [t_n + .4, 1.08]]) + .012 * Math.sin(L * 1.3));
    const fail = T > t_n;
    const tsc = fail ? pb(T, t_n) * (1 + settle(T, t_n + .1, { amp: .12, freq: 3, decay: 5 })) : 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 });
    tx(c, fail ? 'NO LLEGÓ' : '7 DÍAS EN LOS QUE', 540, 180, { size: fail ? 96 : 74, col: fail ? SRED : C.ink, sh: C.goldL, sc: tsc, max: 980 });
    tx(c, fail ? '3 AÑOS SEGUIDOS' : 'LA BOLSA CASI SIEMPRE SUBE', 540, 270, { size: fail ? 80 : 66, col: fail ? SRED : GRN, sh: C.goldL, sc: tsc, max: 980 });
    // 7 casillas de calendario desde el cuadro 0
    const D = [['DIC', '24'], ['DIC', '28'], ['DIC', '29'], ['DIC', '30'], ['DIC', '31'], ['ENE', '4'], ['ENE', '5']];
    D.forEach(([m, d], i) => { const x = 130 + (i % 4) * 273, y = i < 4 ? 450 : 640, xx = i < 4 ? x : 266 + (i - 4) * 273;
      dayTile(c, xx, y + 30 + 6 * Math.sin(T * 2 + i), Math.min(1, .55 + .45 * pb(T, i * .08)), m, d, fail ? '#FFD3CB' : (T > t_s + i * .1 ? '#B8F0CF' : C.paper), 8100 + i * 3); });
    if (T > t_r && !fail) pill(c, 'EL RALLY DE PAPÁ NOEL', 540, 860, { size: 52, f: 'ui', sc: pb(T, t_r) * (1 + settle(T, t_r + .2, { amp: .1, freq: 4, decay: 5 })), col: C.goldL });
    if (fail) { stamp(c, 'NO LLEGÓ', 540, 860, T, t_n + .05, { size: 120, col: SRED, rot: -.05 }); burst(c, 540, 860, T, t_n + .1, { R: 380, col: C.gold }); }
    // persona con gorro esperando; a «no llegó» se desilusiona
    const id = idle(T); person(c, 900, 1345, .58, { seed: 5, shirt: YOU, ...id, look: -1, mouth: fail ? 'o' : 'smile', brow: fail ? 1 : 0, sweat: fail ? T : 0, jump: T > t_r && T < t_r + .6 ? 26 * Math.sin((T - t_r) / .6 * Math.PI) : 0, prop: hat(id.bob - (T > t_r && T < t_r + .6 ? 26 * Math.sin((T - t_r) / .6 * Math.PI) : 0)) });
    person(c, 160, 1345, .52, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: 1, mouth: fail ? 'flat' : 'smile', armR: T > t_s && !fail ? [2.6, .5] : undefined });
    src(c, 'Rally de Papá Noel: últimos 5 días hábiles del año + 2 primeros de enero (Stock Trader\'s Almanac)', 1430);
  }); }

// 2 · El dato: últimos 5 días + 2 de enero; desde 1950 subió 78 de cada 100 veces
if (has('dato')) { const s = 'dato', t_u = As(s, 'Son los últimos'), t_d = As(s, 'dos primeros'), t_50 = As(s, 'Desde mil'), t_78 = As(s, 'setenta y ocho');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_d + .1, 12, 'ping'); hit(t_50 + .1, 14, 'stamp'); hit(t_78 + .2, 20, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_50, 1.0], [t_78, 1.0], [t_78 + .4, 1.06]]) + .012 * Math.sin(L));
    const ph2 = T > t_50 - .15;
    if (!ph2) {
      tx(c, '¿CUÁLES SON?', 540, 200, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
      for (let i = 0; i < 5; i++) dayTile(c, 140 + i * 200, 520, pb(T, t_u + i * .1), 'DIC', ['24', '28', '29', '30', '31'][i], C.goldL, 8200 + i * 3);
      tag(c, 'ÚLTIMOS 5 DÍAS DE BOLSA DEL AÑO', 540, 660, { size: 30, bg: C.goldL, sc: pb(T, t_u + .5) });
      for (let i = 0; i < 2; i++) dayTile(c, 420 + i * 240, 860, pb(T, t_d + i * .12), 'ENE', ['4', '5'][i], '#D9CCF5', 8220 + i * 3, 1.1);
      if (T > t_d) tag(c, '+ LOS 2 PRIMEROS DE ENERO', 540, 1010, { size: 30, bg: '#D9CCF5', sc: pb(T, t_d + .2) });
    } else {
      tx(c, 'DESDE 1950', 540, 200, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, t_50 - .15) * (1 + settle(T, t_50, { amp: .1, freq: 3, decay: 5 })), max: 1000 });
      // 100 puntos: 78 verdes (subió), 22 rojos (bajó)
      for (let k = 0; k < 100; k++) { const i = k % 10, j = Math.floor(k / 10), x = 270 + i * 60, y = 330 + j * 60, on = T > t_50 + .2 + k * Math.max(.012, (t_78 - t_50 - .4) / 100);
        const up = k < 78; c.save(); c.fillStyle = on ? (up ? GRN : SRED) : '#E3DED3'; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, on ? 22 : 18, 0, TAU); c.fill(); c.stroke(); c.restore(); }
      if (T > t_78) { pill(c, 'SUBIÓ 78 DE CADA 100 VECES', 540, 990, { size: 50, f: 'ui', sc: pb(T, t_78 + .5) * (1 + settle(T, t_78 + .7, { amp: .1, freq: 4, decay: 5 })), col: '#B8F0CF' }); burst(c, 540, 990, T, t_78 + .6, { R: 300, col: C.gold }); }
      tag(c, 'S&P 500 · EN ESOS 7 DÍAS', 540, 1090, { size: 28, bg: C.paper, sc: pb(T, t_50) });
    }
    person(c, 120, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_78 ? 'o' : 'smile', armR: T > t_78 ? [2.6, .5] : undefined, prop: hat(idle(T).bob) });
    person(c, 960, 1345, .48, { seed: 23, shirt: C.lav, ...idle(T, 2), look: -1, mouth: 'smile' });
    src(c, 'S&P 500, 1950–2025: positivo el 78 % de las veces en esa ventana (Motley Fool, con datos del Stock Trader\'s Almanac)', 1430);
  }); }

// 3 · Tres veces seguidas en rojo, algo que no pasaba desde al menos 1950
if (has('tres')) { const s = 'tres', t_r = As(s, 'en rojo,'), t_a = As(s, 'algo que'), t_m = As(s, 'al menos');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(sec(s).t0 + .45, 12, 'impact'); hit(sec(s).t0 + .85, 12, 'impact'); hit(t_r + .05, 14, 'impact'); hit(t_m + .1, 22, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_r, 1.0], [t_m, 1.0], [t_m + .4, 1.07]]) + 8 * 0 + .012 * Math.sin(L));
    tx(c, '3 VECES SEGUIDAS', 540, 195, { size: 88, col: SRED, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    [['ENE 2024', '−0,9 %'], ['ENE 2025', '−0,3 %'], ['ENE 2026', '−0,1 %']].forEach(([y, p], i) => { const t0 = sec(s).t0 - .1 + i * .4, k = pb(T, t0); if (k <= 0) return;
      card(c, 205 + i * 335, 560, 290, 320, { sc: k * (1 + settle(T, t0 + .1, { amp: .12, freq: 4, decay: 5 })), rot: (i - 1) * .04, band: C.navy, seed: 8301 + i * 10, draw: (cc) => {
        tx(cc, y, 0, -110, { size: 34, f: 'ui', col: C.chalk });
        shp(cc, [[-26, -40], [26, -40], [26, 10], [52, 10], [0, 70], [-52, 10], [-26, 10]], SRED, { w: 4, lc: C.ink, seed: 8302 + i * 10 });
        tx(cc, p, 0, 120, { size: 56, f: 'ui', col: SRED, sh: null }); } }); });
    if (T > t_a) { stamp(c, 'NO PASABA DESDE 1950', 540, 900, T, t_m, { size: 64, col: SRED, rot: -.04 }); burst(c, 540, 900, T, t_m + .05, { R: 360, col: C.gold }); }
    const id = idle(T); person(c, 540, 1345, .55, { seed: 5, shirt: YOU, ...id, look: 0, mouth: 'o', brow: 1, sweat: T > t_m ? T : 0, prop: hat(id.bob) });
    person(c, 150, 1345, .48, { seed: 21, shirt: C.navy2, ...idle(T, 1), look: 1, mouth: 'flat' });
    person(c, 930, 1345, .48, { seed: 24, shirt: C.lav, ...idle(T, 2), look: -1, mouth: T > t_m ? 'o' : 'flat' });
    src(c, 'Ventanas que terminaron en ene 2024, 2025 y 2026: −0,9 %, −0,3 % y −0,1 % · «first time since at least 1950» (Motley Fool, 9 ene 2026)', 1430);
  }); }

// 4 · ¿Y la bolsa esos años? 2024 +23 %, 2025 +16 %, 2026 +5 % (hasta 17 dic)
if (has('paso')) { const s = 'paso', t_23 = As(s, 'veintitrés'), t_16 = As(s, 'dieciséis.'), t_5 = As(s, 'cinco por ciento.'), t_e = As(s, 'este año,');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_23 + .1, 18, 'impact'); hit(t_16 + .1, 16, 'impact'); hit(t_e + .1, 10, 'whoosh'); hit(t_5 + .1, 16, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_23, 1.0], [t_23 + .4, 1.05], [t_16, 1.0], [t_5 + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, '¿Y LA BOLSA ESOS AÑOS?', 540, 195, { size: 72, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const base = 1080; ln(c, [[110, base], [970, base]], { w: 5, straight: true, seed: 8401 });
    [['2024', '+23 %', 23, t_23 - .2, 260], ['2025', '+16 %', 16, t_16 - .2, 540], ['2026*', '+5 %', 5, t_5 - .3, 820]].forEach(([y, p, v, t0, x], i) => {
      tag(c, y, x, base + 50, { size: 34, bg: C.paper, sc: pb(T, sec(s).t0 + i * .1) });
      const g = pr(T, t0, .7, easeIO); if (g < 1) { c.save(); c.setLineDash([14, 10]); c.strokeStyle = C.ink; c.globalAlpha = .45 * pb(T, sec(s).t0 + i * .1); c.lineWidth = 4; c.strokeRect(x - 95, base - 300, 190, 300); c.restore(); tx(c, '?', x, base - 150, { size: 110, f: 'ui', col: C.goldD, al: (1 - g) * pb(T, sec(s).t0 + i * .1), sh: null }); }
      bar(c, x, base, 190, v * 26, '#B8F0CF', g, 8410 + i);
      if (g > .5) { pill(c, p, x, base - v * 26 * g - 60, { size: 54, f: 'ui', sc: pb(T, t0 + .3), col: '#B8F0CF' }); burst(c, x, base - v * 26 - 60, T, t0 + .4, { R: 200, col: GRN }); } });
    if (T > t_e) tag(c, '*HASTA EL 17 DE DICIEMBRE', 820, 1205, { size: 24, bg: C.goldL, sc: pb(T, t_e) });
    const id = idle(T), jp = T > t_23 && T < t_23 + .6 ? 30 * Math.sin((T - t_23) / .6 * Math.PI) : 0;
    person(c, 115, 1345, .46, { seed: 5, shirt: YOU, ...id, look: 1, mouth: T > t_23 ? 'grin' : 'flat', jump: jp, prop: hat(id.bob - jp) });
    src(c, 'S&P 500: 2024 +23 % (Motley Fool) · 2025 +16,4 % (Kiplinger) · 2026: 6.845,50 → 7.196,60 al 17 dic (CNBC)', 1430);
  }); }

// 5 · La lección: 7 días no deciden tu año; no adivines, invierte constante y diversifica
if (has('leccion')) { const s = 'leccion', t_n = As(s, 'no deciden'), t_a = As(s, 'adivinar'), t_p = As(s, 'perderse'), t_i = As(s, 'invertir constante'), t_d = As(s, 'diversificar.');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_n + .1, 12, 'impact'); hit(t_a + .1, 10, 'whoosh'); hit(t_p + .1, 14, 'impact'); hit(t_i + .1, 12, 'ping'); hit(t_d + .1, 14, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_n, 1.0], [t_a, 1.0], [t_p + .3, 1.05], [t_i, 1.0]]) + .012 * Math.sin(L));
    const ph2 = T > t_a - .1;
    tx(c, ph2 ? (T > t_i - .1 ? 'LO QUE SÍ HA FUNCIONADO' : 'NO ADIVINES') : '7 DÍAS NO DECIDEN TU AÑO', 540, 195, { size: ph2 ? 76 : 70, col: C.ink, sh: C.goldL, sc: pb(T, ph2 ? (T > t_i - .1 ? t_i - .1 : t_a - .1) : sec(s).t0 - .3), max: 1000 });
    if (!ph2) { // año = 52 × 7 cuadritos; solo 7 en dorado
      for (let k = 0; k < 364; k++) { const i = k % 26, j = Math.floor(k / 26), x = 150 + i * 31, y = 330 + j * 40, kk = pb(T, sec(s).t0 + (k % 26) * .01);
        if (kk <= 0) continue; const g = k >= 357; c.save(); c.globalAlpha = g ? 1 : .8; c.fillStyle = g ? C.gold : '#DDF1E5'; c.strokeStyle = C.ink; c.lineWidth = g ? 3 : 1.5; c.fillRect(x - 12 * kk, y - 15 * kk, 24 * kk, 30 * kk); c.strokeRect(x - 12 * kk, y - 15 * kk, 24 * kk, 30 * kk); c.restore(); }
      if (T > t_n) { tag(c, '7 DE 365', 820, 960, { size: 40, bg: C.goldL, sc: pb(T, t_n) }); arrow(c, [820, 920], [890, 900], pr(T, t_n, .4), { bend: -40, col: C.goldD, seed: 8501 }); }
    } else if (T < t_i - .1) { // bola de cristal tachada + días buenos que se escapan
      const kb = pb(T, t_a - .1); c.save(); c.translate(320, 640); c.scale(kb, kb); c.fillStyle = '#C9B8F0'; c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, 120, 0, TAU); c.fill(); c.stroke();
      shp(c, R4(-95, 110, 190, 42), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 8510 }); c.restore();
      if (T > t_a + .5) ln(c, [[190, 510], [450, 770]], { w: 12, col: SRED, p: pr(T, t_a + .5, .3), straight: true, seed: 8511 });
      tag(c, 'LA SEMANA PERFECTA', 320, 860, { size: 30, bg: C.paper, sc: kb });
      if (T > t_p) { for (let q = 0; q < 4; q++) { const tt = T - t_p - q * .15; if (tt < 0) continue; const x = 620 + q * 80 + Math.min(tt, 1.4) * 120, y = 560 + q * 70;
          dayTile(c, x, y, Math.min(1, tt * 3), 'DÍA', 'BUENO'.slice(0, 0) + '+', '#B8F0CF', 8520 + q * 3, .7); }
        tag(c, 'TE PIERDES LOS DÍAS BUENOS', 760, 860, { size: 28, bg: '#FFD3CB', sc: pb(T, t_p + .2) }); }
    } else { // constancia + diversificar: escalera mes a mes y 4 frascos
      const pts = []; for (let q = 0; q <= 12; q++) pts.push([170 + q * 60, 820 - q * 28 - 18 * Math.sin(q * 1.7)]);
      ln(c, [[160, 830], [900, 830]], { w: 4, straight: true, seed: 8530 }); ln(c, pts, { w: 9, col: GRN, p: pr(T, t_i - .1, 1.2, easeIO), seed: 8531 });
      for (let q = 0; q < 12; q++) { const k = pb(T, t_i + q * .08); if (k <= 0) continue; c.save(); c.translate(pts[q][0], pts[q][1] - 30); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 14, 0, TAU); c.fill(); c.stroke(); c.restore(); }
      tag(c, 'MES A MES', 520, 880, { size: 30, bg: C.goldL, sc: pb(T, t_i) });
      if (T > t_d - .2) { ['ACCIONES', 'ÍNDICES', 'BONOS', 'OTROS'].forEach((w, i) => { const k = pb(T, t_d - .2 + i * .1); if (k <= 0) return; const x = 210 + i * 220;
          c.save(); c.translate(x, 1050); c.scale(k, k); shp(c, R4(-75, -70, 150, 140), [C.goldL, '#D9CCF5', '#B8F0CF', '#FFE9C9'][i], { w: 4, lc: C.ink, seed: 8540 + i }); shp(c, R4(-60, -95, 120, 28), C.navy, { sharp: true, w: 3, lc: C.ink, seed: 8545 + i });
          tx(c, w, 0, 10, { size: 26, f: 'ui', col: C.ink, sh: null, max: 140 }); c.restore(); });
        pill(c, 'DIVERSIFICAR', 540, 1180, { size: 50, f: 'ui', sc: pb(T, t_d) * (1 + settle(T, t_d + .2, { amp: .1, freq: 4, decay: 5 })), col: C.lav }); }
    }
    const id = idle(T); person(c, ph2 && T < t_i - .1 ? 950 : 960, 1345, .48, { seed: 5, shirt: YOU, ...id, look: -1, mouth: T > t_i ? 'smile' : 'flat', brow: T > t_p && T < t_i ? 1 : 0, prop: hat(id.bob) });
    src(c, 'Ilustrativo · no es una recomendación de inversión', 1430);
  }); }

// 6 · Cierre (noche): ventana 24 dic → 5 ene, nadie sabe · ¿llega Papá Noel? SÍ / NO
if (has('cierre')) { const s = 'cierre', t_v = As(s, 'la ventana'), t_24 = As(s, 'veinticuatro'), t_5 = As(s, 'cinco de enero,'), t_n = As(s, 'nadie sabe'),
  t_q = As(s, '¿Tú crees'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_v + .05, 12, 'whoosh'); hit(t_24 + .1, 12, 'ping'); hit(t_5 + .1, 12, 'ping'); hit(t_n + .1, 16, 'stamp');
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 22; k++) { const x = (k * 197) % 1040 + 20, y = ((k * 131) % 380 + 80 + T * 40 * (1 + k % 3)) % 1300, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k));
      c.save(); c.globalAlpha = a; c.fillStyle = k % 2 ? '#FFFFFF' : C.gold; c.beginPath(); c.arc(x, y, k % 2 ? 5 : 3, 0, TAU); c.fill(); c.restore(); } // nieve y estrellas
    if (T < t_q) {
      tx(c, 'ESTE AÑO', 540, 210, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
      dayTile(c, 300, 560, pb(T, t_24 - .1), 'DIC', '24', C.goldL, 8601, 1.4);
      if (T > t_24) arrow(c, [400, 560], [680, 560], pr(T, t_24 + .1, .6), { bend: -50, col: C.gold, seed: 8604 });
      dayTile(c, 780, 560, pb(T, t_5 - .1), 'ENE', '5', '#D9CCF5', 8605, 1.4);
      if (T > t_n) { pill(c, 'NADIE SABE QUÉ PASARÁ', 540, 860, { size: 54, f: 'ui', sc: pb(T, t_n) * (1 + settle(T, t_n + .2, { amp: .1, freq: 4, decay: 5 })), col: C.lav }); }
      const id = idle(T); person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...id, look: 0, mouth: T > t_n ? 'o' : 'smile', armR: T > t_n ? [2.6, .5] : undefined, prop: hat(id.bob) });
    } else {
      tx(c, '¿LLEGA PAPÁ NOEL?', 540, 220, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 });
      [['SÍ', t_q + .5, '#B8F0CF', 320], ['NO', t_q + .9, '#FFD3CB', 760]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 1.6 && Math.floor((T - t_q) * 1.5) % 2 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 480 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp);
        shp(c, R4(-160, -90, 320, 180), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 8701 + i }); tx(c, w, 0, 6, { size: 96, f: 'ui', col: C.ink, max: 280 }); c.restore(); });
      tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 700, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
      [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => { const id = idle(T, i); person(c, x, 1250, .55, { seed: sd, shirt: sh, ...id, look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined, prop: i === 1 ? hat(id.bob) : undefined }); });
    }
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: sello «NO LLEGÓ» sobre el calendario =================
function cover(c) { const t = As('gancho', 'no llegó.'); drawScene(c, SC[0], Math.min(t + .9, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('papa_noel_bolsa', cover);
