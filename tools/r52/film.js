// TITÁN · «El reto de las 52 semanas» (lunes 21 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Cuentas: entregas/titan/reto_52_semanas/guiones.py · inflación 6,62 % (DANE, nov 2026).
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
const RED2 = '#C8423A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = n => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
function coin(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }
// cuadrícula de 52 semanas (13 × 4); n = semanas marcadas; rev = orden al revés
function weeks(c, x0, y0, n, o = {}) { const w = o.w ?? 70, h = o.h ?? 62, cols = o.cols ?? 13;
  for (let i = 0; i < 52; i++) { const col = i % cols, row = Math.floor(i / cols), x = x0 + col * w, y = y0 + row * h, wk = o.rev ? 52 - i : i + 1, on = i < n;
    shp(c, R4(x, y, w - 8, h - 8), on ? (o.hot && wk >= 49 ? '#FFD3CB' : C.goldL) : '#FFFFFF', { sharp: true, w: 3, lc: C.ink, seed: 7000 + i });
    tx(c, String(wk), x + (w - 8) / 2, y + (h - 8) / 2 + 2, { size: 24, f: 'ui', col: C.ink, sh: null }); } }
function jar(c, x, y, s, fill, sd) { c.save(); c.translate(x, y); c.scale(s, s);
  const h = 220 * Math.min(1, fill); c.save(); c.fillStyle = C.gold; c.globalAlpha = .9; c.fillRect(-88, 110 - h, 176, h); c.restore();
  shp(c, [[-100, -120], [100, -120], [100, 120], [-100, 120]], 'rgba(255,255,255,0)', { w: 6, lc: C.ink, seed: sd }); shp(c, R4(-80, -150, 160, 32), C.goldD, { sharp: true, w: 4, lc: C.ink, seed: sd + 1 }); c.restore(); }

// 1 · Gancho: $1.000, $2.000… hasta la semana 52 → $1.378.000
if (has('gancho')) { const s = 'gancho', t_2 = As(s, 'Dos mil'), t_52 = As(s, 'semana cincuenta'), t_q = As(s, '¿Sabes cuánto'), t_m = As(s, 'Un millón');
  hit(.05, 14, 'stamp'); hit(t_2 + .1, 10, 'ping'); hit(t_52 + .1, 12, 'whoosh'); hit(t_q + .1, 12, 'ping'); hit(t_m + .3, 24, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.07], [t_q, 1.0], [t_m, 1.0], [t_m + .4, 1.08]]) + .012 * Math.sin(L * 1.3));
    tx(c, '$1.000 ESTA SEMANA', 540, 185, { size: 80, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, T > t_2 ? '$2.000 LA SIGUIENTE…' : 'Y SUBE CADA SEMANA', 540, 285, { size: 62, col: GRN, sh: C.goldL, sc: T > t_2 ? pb(T, t_2) : 1, max: 1000 });
    const n = Math.round(52 * pr(T, .1, Math.max(1, t_q - .2), easeIO)); weeks(c, 85, 380, n);
    if (T > t_q - .1) tx(c, '¿CUÁNTO TIENES EN DICIEMBRE?', 540, 680, { size: 50, col: C.ink, sh: C.goldL, sc: pb(T, t_q - .1), max: 1000 });
    const v = 1378000 * pr(T, t_m, .8, easeIO); if (T > t_m) { pill(c, fmt(v), 540, 830, { size: 90, f: 'ui', sc: pb(T, t_m) * (1 + settle(T, t_m + .8, { amp: .14, freq: 4, decay: 5 })), col: C.gold }); burst(c, 540, 830, T, t_m + .8, { R: 420, col: C.gold }); }
    for (let i = 0; i < 6; i++) coin(c, 230 + i * 125, 1010 - 40 * Math.abs(Math.sin(T * 3 + i)), 28, pb(T, t_m + .3 + i * .06));
    person(c, 150, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_m ? 'o' : 'smile', brow: T > t_m ? 1 : 0 });
    person(c, 930, 1345, .5, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'smile', armR: T > t_q ? [2.6, .5] : undefined });
    src(c, '$1.000 × (1 + 2 + … + 52) = $1.378.000', 1430);
  }); }

// 2 · La cuenta: primeras 5 semanas = $15.000
if (has('cuenta')) { const s = 'cuenta', t_r = As(s, 'el reto'), t_ni = As(s, 'ni se siente:'), t_5 = As(s, 'cinco semanas'), t_15 = As(s, 'quince mil');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_ni + .1, 12, 'ping'); hit(t_15 + .2, 18, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_5, 1.0], [t_15, 1.0], [t_15 + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'EL RETO DE LAS', 540, 175, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, '52 SEMANAS', 540, 270, { size: 104, col: C.goldD, sh: C.goldL, sc: pb(T, sec(s).t0 - .2) * (1 + settle(T, t_r, { amp: .08, freq: 4, decay: 5 })), max: 1000 });
    if (T > t_ni - .2) tag(c, 'AL PRINCIPIO NI SE SIENTE', 540, 370, { size: 34, bg: '#B8F0CF', sc: pb(T, t_ni - .2) });
    // semanas 1 a 5 como tarjetas que caen
    for (let i = 0; i < 5; i++) { const k = pb(T, Math.min(t_5 - .2, sec(s).t0 + .3) + i * .14); if (k <= 0) continue; const x = 140 + i * 200, y = 560 + 8 * Math.sin(T * 2 + i);
      card(c, x, y, 170, 170, { sc: k, rot: i % 2 ? .05 : -.05, band: C.navy, seed: 7100 + i * 10, draw: (cc) => { tx(cc, 'SEM ' + (i + 1), 0, -34, { size: 26, f: 'ui', col: C.chalk }); tx(cc, '$' + (i + 1) + '.000', 0, 34, { size: 40, f: 'ui', col: C.ink, sh: null }); } }); }
    if (T > t_15) { pill(c, '= $15.000 EN TOTAL', 540, 800, { size: 64, f: 'ui', sc: pb(T, t_15) * (1 + settle(T, t_15 + .2, { amp: .12, freq: 4, decay: 5 })), col: C.goldL }); burst(c, 540, 800, T, t_15 + .1, { R: 380, col: GRN }); }
    const id = idle(T); person(c, 540, 1345, .55, { seed: 5, shirt: YOU, ...id, look: 0, mouth: 'grin', armR: T > t_ni ? [2.6, .5] : undefined });
    src(c, '$1.000 + $2.000 + $3.000 + $4.000 + $5.000 = $15.000', 1430);
  }); }

// 3 · La trampa: últimas 4 semanas = $202.000, en diciembre
if (has('trampa')) { const s = 'trampa', t_t = As(s, 'la trampa:'), t_4 = As(s, 'últimas cuatro'), t_200 = As(s, 'doscientos mil'), t_d = As(s, 'justo en diciembre,'), t_g = As(s, 'más gastas.'), t_ab = As(s, 'lo abandonan.');
  hit(sec(s).t0 + .05, 16, 'stamp'); hit(t_4 + .1, 10, 'whoosh'); hit(t_200 + .2, 22, 'impact'); hit(t_d + .1, 12, 'ping'); hit(t_ab + .1, 16, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_4, 1.0], [t_200, 1.0], [t_200 + .4, 1.07], [t_d, 1.0]]) + .012 * Math.sin(L) + (T > t_200 && T < t_200 + .4 ? .01 * Math.sin(T * 80) : 0));
    stamp(c, 'OJO CON LA TRAMPA', 540, 190, T, sec(s).t0, { size: 70, col: RED2, rot: -.03 });
    // escalera que sube: semanas 49–52
    [[49, 49000], [50, 50000], [51, 51000], [52, 52000]].forEach(([w, v], i) => { const k = pb(T, Math.min(t_4 - .2, sec(s).t0 + .3) + i * .15); if (k <= 0) return; const x = 210 + i * 220, hh = 140 + i * 70;
      shp(c, R4(x - 90, 860 - hh * k, 180, hh * k), '#FFD3CB', { sharp: true, w: 4, lc: C.ink, seed: 7200 + i }); tx(c, 'SEM ' + w, x, 900, { size: 28, f: 'ui', col: C.ink, sh: null }); tx(c, fmt(v), x, 860 - hh * k - 30, { size: 36, f: 'ui', col: C.ink, sh: null, al: k }); });
    if (T > t_200) pill(c, '+ DE $200.000', 540, 360, { size: 74, f: 'ui', sc: pb(T, t_200) * (1 + settle(T, t_200 + .2, { amp: .12, freq: 4, decay: 5 })), col: '#FFD3CB' });
    if (T > t_d - .1) tag(c, 'JUSTO EN DICIEMBRE', 540, 470, { size: 36, bg: C.paper, sc: pb(T, t_d - .1) });
    if (T > t_ab) stamp(c, 'MUCHOS LO ABANDONAN', 540, 1040, T, t_ab, { size: 56, col: RED2, rot: -.04 });
    person(c, 150, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_200 ? 'o' : 'flat', brow: T > t_200 ? 1 : 0, sweat: T > t_g ? T : 0 });
    src(c, 'Semanas 49 + 50 + 51 + 52 = $202.000', 1430);
  }); }

// 4 · Al revés: empieza con $52.000 y termina con $1.000 → mismo $1.378.000
if (has('reves')) { const s = 'reves', t_r = As(s, 'al revés.'), t_e = As(s, 'Empieza en'), t_g = As(s, 'termina guardando'), t_ll = As(s, 'Llegas al'), t_m = As(s, 'millón', t_ll);
  hit(sec(s).t0 + .05, 14, 'ping'); hit(t_e + .1, 12, 'whoosh'); hit(t_g + .1, 10, 'whoosh'); hit(t_m + .3, 22, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_e, 1.0], [t_m, 1.0], [t_m + .4, 1.07]]) + .012 * Math.sin(L));
    tx(c, 'EL TRUCO:', 540, 175, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, 'HAZLO AL REVÉS', 540, 270, { size: 96, col: GRN, sh: C.goldL, sc: pb(T, t_r - .2) * (1 + settle(T, t_r, { amp: .1, freq: 4, decay: 5 })), max: 1000 });
    // cuadrícula al revés: 52, 51, 50…
    const n = Math.round(52 * pr(T, t_e - .1, Math.max(1, t_ll - t_e), easeIO)); weeks(c, 85, 380, n, { rev: true });
    if (T > t_e) tag(c, 'ENERO: $52.000', 300, 680, { size: 34, bg: C.goldL, sc: pb(T, t_e) });
    if (T > t_g) tag(c, 'DICIEMBRE: $1.000', 780, 680, { size: 34, bg: '#B8F0CF', sc: pb(T, t_g) });
    if (T > t_m) { pill(c, 'MISMO $1.378.000', 540, 830, { size: 76, f: 'ui', sc: pb(T, t_m) * (1 + settle(T, t_m + .2, { amp: .12, freq: 4, decay: 5 })), col: C.gold }); burst(c, 540, 830, T, t_m + .1, { R: 400, col: C.gold }); }
    const jp = T > t_m && T < t_m + .6 ? 28 * Math.sin((T - t_m) / .6 * Math.PI) : 0;
    person(c, 930, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_m ? 'grin' : 'smile', jump: jp });
    person(c, 150, 1345, .5, { seed: 22, shirt: C.lav, ...idle(T, 1), look: 1, mouth: 'smile', armR: T > t_r ? [2.6, .5] : undefined });
    src(c, 'Al revés se suma lo mismo: $1.378.000', 1430);
  }); }

// 5 · No lo dejes quieto: inflación 6,6 % (DANE, nov 2026)
if (has('rendir')) { const s = 'rendir', t_q = As(s, 'no lo dejes'), t_i = As(s, 'la inflación'), t_6 = As(s, 'seis coma'), t_p = As(s, 'pierde valor;'), t_r = As(s, 'ponerla a rendir'), t_v = As(s, 'valga más.');
  hit(sec(s).t0 + .05, 16, 'stamp'); hit(t_6 + .2, 18, 'impact'); hit(t_p + .1, 12, 'whoosh'); hit(t_r + .1, 14, 'ping'); hit(t_v + .1, 12, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_i, 1.0], [t_6 + .3, 1.06], [t_p, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'NO LO DEJES QUIETO', 540, 185, { size: 82, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) * (1 + settle(T, t_q, { amp: .08, freq: 4, decay: 5 })), max: 1000 });
    if (T > t_6) { pill(c, 'INFLACIÓN 6,6 %', 540, 330, { size: 66, f: 'ui', sc: pb(T, t_6) * (1 + settle(T, t_6 + .2, { amp: .12, freq: 4, decay: 5 })), col: '#FFD3CB' }); tag(c, 'COLOMBIA · NOVIEMBRE 2026', 540, 430, { size: 28, bg: C.paper, sc: pb(T, t_6 + .2) }); }
    // dos frascos: quieto (se encoge) vs. a rendir (crece)
    const shrink = 1 - .25 * pr(T, t_p, 1.2, easeIO), grow = pr(T, t_r, 1.5, easeIO);
    { jar(c, 300, 760, 1.1 * shrink, .7, 7301); tag(c, 'QUIETA', 300, 1000, { size: 32, bg: '#FFD3CB', sc: pb(T, sec(s).t0 + .1) }); }
    { jar(c, 780, 760, 1.1, .5 + .45 * grow, 7311); tag(c, 'A RENDIR', 780, 1000, { size: 32, bg: '#B8F0CF', sc: pb(T, sec(s).t0 + .3) }); arrow(c, [660, 900], [900, 560], grow, { col: GRN, w: 8, seed: 7320 }); }
    if (T > t_p) stamp(c, 'PIERDE VALOR', 300, 560, T, t_p, { size: 40, col: RED2, rot: -.06 });
    person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: T > t_r ? 1 : -1, mouth: T > t_r ? 'grin' : 'flat' });
    src(c, 'Inflación anual 6,62 % a noviembre de 2026 · DANE · rendir no está garantizado', 1430);
  }); }

// 6 · Cierre (noche): ¿te le mides al reto en 2027?
if (has('cierre')) { const s = 'cierre', t_l = As(s, '¿Lo harías'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(sec(s).t0 + .05, 14, 'whoosh'); hit(t_l + .1, 14, 'stamp'); sfx(t_l + .5, 'ping'); sfx(t_l + .9, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿TE LE MIDES', 540, 200, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
    tx(c, 'AL RETO EN 2027?', 540, 300, { size: 84, col: C.gold, sh: C.goldD, clipP: pr(T, sec(s).t0 + .3, .6, easeIO), max: 1000 });
    [['DE MENOS A MÁS', t_l + .3, C.goldL, 290], ['AL REVÉS', t_l + .7, '#B8F0CF', 790]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_l + 1.4 && Math.floor((T - t_l) * 1.5) % 2 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 520 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp);
      shp(c, R4(-210, -80, 420, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 7401 + i }); tx(c, w, 0, 4, { size: 44, f: 'ui', col: C.ink, max: 390 }); c.restore(); });
    if (T > t_cm) tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 720, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    for (let q = 0; q < 8; q++) { const k = pb(T, sec(s).t0 + q * .1); for (let m = 0; m <= q; m++) coin(c, 200 + q * 95, 980 - m * 26, 22, k * (.9 + .1 * Math.sin(T * 3 + q))); }
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1300, .5, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// portada: la cuadrícula completa y $1.378.000
function cover(c) { const t = As('gancho', 'Un millón'); drawScene(c, SC[0], Math.min(t + 1.3, SC[0].t1 - .05)); resetT(c); INKC = C.ink; }
startFilm('reto_52_semanas', cover);
