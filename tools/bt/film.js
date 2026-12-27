// TITÁN · «El 97 % de la fortuna de Buffett llegó después de los 65» · Short (sh) y TikTok (tk) · kit híbrido · línea A · 2.º video del día de Buffett · cierra con pregunta
// Fuente: Morgan Housel, «La psicología del dinero» (2020): USD 84.500 M de patrimonio, USD 81.500 M después de los 65 (97 %). Hipotético del libro: empezar a los 30 y retirarse a los 60 → USD 11,9 M.
// La curva es ILUSTRATIVA del interés compuesto (no es la serie real del patrimonio); se marca en pantalla. Nunca se dibuja a Buffett: personas genéricas, pastel de cumpleaños, línea de vida.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
function src(c, s, y = 1312) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }

// ---------- piezas ----------
// línea de vida de 11 a 90 años con barra de patrimonio (ilustrativa: crece a ~22 % anual desde los 11; se normaliza a 84,5 mil M a los 90)
const AX0 = 140, AX1 = 940, AZ = 1100, AH = 620;
const axx = a => AX0 + (AX1 - AX0) * (a - 11) / (90 - 11);
const wealth = a => 84.5 * Math.pow(1.22, a - 90);   // miles de millones (ilustrativo)
function lifeBars(c, T, t0, d, o = {}) { ln(c, [[AX0 - 20, AZ + 10], [AX1 + 20, AZ + 10]], { w: 5, straight: true, seed: 9000 });
  [11, 30, 50, 65, 90].forEach(a => tx(c, a + ' AÑOS', axx(a), AZ + 50, { size: 20, f: 'ui', al: .75 }));
  const g = pr(T, t0, d, x => x), amax = 11 + 79 * g, bw = (AX1 - AX0) / 80 * .8;
  for (let a = 11; a <= amax; a++) { const h = AH * wealth(a) / 84.5, after = a >= 65; c.fillStyle = after ? C.gold : C.lav; c.fillRect(axx(a) - bw / 2, AZ - h, bw, Math.max(1.5, h)); }
  if (o.mark65 && T > o.mark65) { const x = axx(65), y0 = AZ - AH - 20; c.save(); c.setLineDash([12, 8]); c.strokeStyle = C.red; c.lineWidth = 4; c.beginPath(); c.moveTo(x, AZ + 10); c.lineTo(x, y0 + 60); c.stroke(); c.restore();
    tag(c, '65 AÑOS', x - 80, y0 + 40, { size: 28, bg: '#FFD3CB', sc: pb(T, o.mark65) }); } }
function cake(c, x, y, s, T, n, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  shp(c, R4(-140, -40, 280, 120), '#F2C9D6', { sharp: true, w: 5, lc: C.ink, seed: 9010 }); shp(c, R4(-110, -120, 220, 80), '#F7E1E8', { sharp: true, w: 5, lc: C.ink, seed: 9011 });
  tx(c, n, 0, 30, { size: 54, f: 'ui', col: C.ink, sh: null });
  for (let i = 0; i < 5; i++) { const x0 = -80 + i * 40; shp(c, R4(x0 - 6, -170, 12, 50), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 9020 + i });
    const f = 1 + .15 * Math.sin(T * 9 + i); c.save(); c.translate(x0, -180); c.scale(f, 1 / f); shp(c, [[0, -22], [9, -5], [0, 4], [-9, -5]], C.gold, { w: 2, lc: C.goldD, seed: 9030 + i }); c.restore(); } c.restore(); }
function calendarYears(c, x, y, s, T, t0, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  shp(c, R4(-160, -170, 320, 340), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 9040 }); shp(c, R4(-160, -170, 320, 90), C.red, { sharp: true, w: 5, lc: C.ink, seed: 9041 });
  tx(c, 'AÑOS INVIRTIENDO', 0, -125, { size: 26, f: 'ui', col: C.paper, sh: null }); const n = Math.min(85, Math.round(85 * pr(T, t0, 1.4, easeIO)));
  tx(c, '+' + n, 0, 40, { size: 120, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function hipo(c, y = 330, k = 1, txt = 'CUENTA HIPOTÉTICA DEL LIBRO') { tag(c, txt, 540, y, { size: 26, bg: C.paper, sc: k }); }

// ================= escenas =================
// 1 · Gancho: 97 % después de los 65 · pastel de 65 años
if (has('gancho')) { const s = 'gancho', t_9 = As(s, 'noventa y siete'), t_6 = As(s, 'sesenta y cinco');
  hit(.05, 10, 'stamp'); hit(t_9 + .3, 18, 'impact'); hit(t_6 + .2, 14, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 960], [t_6, 960], [t_6 + .6, 930]]), key(T, [[0, 1.0], [t_6, 1.0], [t_6 + .6, 1.06]]) + .01 * Math.sin(L * 1.3));
    tx(c, 'LA FORTUNA DE BUFFETT', 540, 180, { size: 76, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    stamp(c, '97 %', 540, 430, T, t_9 + .3, { size: 220, col: C.gold, rot: -.04 });
    tx(c, 'LLEGÓ DESPUÉS DE LOS 65', 540, 640, { size: 66, col: C.red, sh: C.ink, sc: pb(T, t_6 + .1), max: 1000 });
    cake(c, 540, 1010, 1.15, T, '65', pb(T, t_6 - .3));
    person(c, 150, 1480, .6, { seed: 9, shirt: C.lav, ...idle(T), look: 1, mouth: T > t_9 ? 'o' : 'flat', brow: T > t_9 ? 1 : 0 });
    person(c, 930, 1480, .6, { seed: 3, shirt: C.navy, flip: true, ...idle(T, 1), look: -1, mouth: T > t_6 ? 'o' : 'smile' });
    src(c, 'Morgan Housel, «La psicología del dinero» (2020)', 1230);
  }); }

// 2 · El dato: USD 84.500 M → USD 81.500 M después de los 65 (barra de vida)
if (has('dato')) { const s = 'dato', t_l = As(s, 'La psicología'), t_8 = As(s, 'ochenta y cuatro'), t_1 = As(s, 'ochenta y un');
  hit(t_l + .1, 8, 'ping'); hit(t_8 + .3, 12, 'impact'); hit(t_1 + .3, 16, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_1, 1.0], [t_1 + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'SU PATRIMONIO POR EDAD', 540, 190, { size: 70, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 }); hipo(c, 290, pb(T, sec(s).t0), 'CURVA ILUSTRATIVA');
    lifeBars(c, T, sec(s).t0 + .2, Math.max(1.2, t_1 - sec(s).t0), { mark65: t_1 - .2 });
    pill(c, 'TOTAL: USD 84.500 M', 380, 640, { size: 40, f: 'ui', col: C.lav, sc: pb(T, t_8 + .3) });
    pill(c, 'DESPUÉS DE LOS 65: USD 81.500 M', 420, 750, { size: 40, f: 'ui', col: C.gold, sc: pb(T, t_1 + .3) });
    src(c, 'Morgan Housel, «La psicología del dinero» (2020) · cifras de ese momento', 1230);
    person(c, 950, 1490, .5, { seed: 8, shirt: C.vio, flip: true, ...idle(T), look: -1, mouth: T > t_1 ? 'o' : 'flat' });
  }); }

// 3 · TikTok · Por qué: empezó a los 11 y nunca paró · más de 80 años de interés compuesto
if (has('porque')) { const s = 'porque', t_g = As(s, 'un genio.'), t_1 = As(s, 'once años'), t_8 = As(s, 'ochenta años');
  hit(t_g + .1, 10, 'impact'); hit(t_1 + .2, 12, 'stamp'); hit(t_8 + .2, 16, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_8, 1.0], [t_8 + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, '¿SOLO UN GENIO?', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    stamp(c, 'NO SOLO ESO', 540, 320, T, t_g + .1, { size: 54, col: C.red, rot: -.04 });
    pill(c, 'EMPEZÓ A LOS 11 AÑOS', 540, 470, { size: 44, f: 'ui', col: C.gold, sc: pb(T, t_1) });
    calendarYears(c, 540, 800, 1.0, T, t_1 + .4, pb(T, t_1 + .2));
    tag(c, 'MÁS DE 80 AÑOS DE INTERÉS COMPUESTO', 540, 1080, { size: 30, bg: C.goldL, sc: pb(T, t_8 + .2) });
    person(c, 160, 1480, .6, { seed: 15, shirt: C.gold, ...idle(T), look: 1, mouth: 'grin', armR: [1.4, .9] });
  }); }

// 4 · Hipotético del libro: empezar a los 30 y retirarse a los 60 → USD 11,9 M
if (has('hipo')) { const s = 'hipo', t_3 = As(s, 'treinta'), t_6 = As(s, 'sesenta,'), t_1 = As(s, 'once coma'), t_n = TK ? As(s, 'casi nada') : As(s, 'el tiempo.');
  hit(t_3 + .1, 10, 'ping'); hit(t_6 + .1, 10, 'impact'); hit(t_1 + .3, 16, 'stamp'); hit(t_n + .1, 12, 'impact');
  scene(s, TK ? 'drop' : 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_n, 1.0], [t_n + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, '¿Y SI HUBIERA EMPEZADO TARDE?', 540, 190, { size: 62, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 }); hipo(c, 290, pb(T, sec(s).t0));
    // dos barras: la real y la hipotética (de 30 a 60)
    const g = pr(T, t_1, .8, easeIO), hr = 560, hh = Math.max(6, hr * 11.9 / 84500 * 50);
    shp(c, R4(220, 1100 - hr * pr(T, sec(s).t0 + .3, .9, easeIO), 220, hr * pr(T, sec(s).t0 + .3, .9, easeIO)), C.gold, { sharp: true, w: 5, lc: C.ink, seed: 9050 });
    tx(c, 'REAL: USD 84.500 M', 330, 1150, { size: 26, f: 'ui', al: pr(T, sec(s).t0 + .6) });
    if (g > 0) shp(c, R4(640, 1100 - hh * g, 220, hh * g), C.lav, { sharp: true, w: 5, lc: C.ink, seed: 9051 });
    tx(c, 'DE 30 A 60 AÑOS', 750, 1150, { size: 26, f: 'ui', al: pr(T, t_6) });
    pill(c, 'USD 11,9 M', 750, 960, { size: 56, f: 'ui', col: C.lav, sc: pb(T, t_1 + .3) });
    stamp(c, TK ? 'CASI NADA AL LADO' : 'SU SECRETO: EL TIEMPO', 540, 450, T, t_n + .1, { size: 54, col: C.red, rot: -.03 });
    src(c, 'Morgan Housel, «La psicología del dinero» · barra hipotética ampliada para que se vea', 1230);
  }); }

// 5 · TikTok · Así funciona el interés compuesto: al principio no pasa nada; lo grande llega al final
if (has('curva')) { const s = 'curva', t_p = As(s, 'primeros años'), t_g = As(s, 'Lo grande');
  hit(t_p + .1, 10, 'ping'); hit(t_g + .2, 16, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 940], [t_g, 940], [t_g + .6, 880]]), key(T, [[0, 1.0], [t_g, 1.0], [t_g + .6, 1.07]]) + .012 * Math.sin(L));
    tx(c, 'INTERÉS COMPUESTO', 540, 190, { size: 84, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 }); hipo(c, 290, pb(T, sec(s).t0), 'CURVA ILUSTRATIVA');
    lifeBars(c, T, sec(s).t0 + .1, Math.max(1.5, t_g - sec(s).t0 + .6));
    tag(c, 'NO PASA NADA…', 300, 960, { size: 32, bg: C.paper, sc: pb(T, t_p + .3), rot: -.03 });
    stamp(c, 'LO GRANDE LLEGA AL FINAL', 600, 420, T, t_g + .3, { size: 48, col: C.goldD, rot: -.04 });
  }); }

// 6 · TikTok · Tú: empezar, ser constante y darle tiempo
if (has('tu')) { const s = 'tu', t_e = As(s, 'empezar,'), t_c = As(s, 'constante'), t_t = As(s, 'darle tiempo.');
  hit(t_e + .1, 10, 'stamp'); hit(t_c + .1, 10, 'stamp'); hit(t_t + .1, 14, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_t, 1.0], [t_t + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'NO NECESITAS SER BUFFETT', 540, 200, { size: 70, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    [['1 · EMPEZAR', t_e, C.goldL], ['2 · SER CONSTANTE', t_c, C.lav], ['3 · DARLE TIEMPO', t_t, '#CFE8D5']].forEach(([w, t, col], k) => {
      const g = pb(T, t - .1); if (g <= 0) return; c.save(); c.translate(540, 420 + k * 170); c.rotate((k - 1) * .02); c.scale(g, g);
      shp(c, R4(-330, -60, 660, 120), col, { w: 5, lc: C.ink, seed: 9060 + k }); tx(c, w, 0, 4, { size: 50, f: 'ui', col: C.ink, sh: null }); c.restore(); });
    person(c, 540, 1480, .7, { seed: 5, shirt: C.gold, ...idle(T), mouth: 'smile', armL: T > t_t ? [2.6, .3] : undefined, armR: T > t_t ? [2.6, .3] : undefined });
  }); }

// 7 · Cierre (noche): ¿a qué edad empezaste tú a invertir?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'A qué edad'), t_t = As(s, 'todavía no'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .1, 16, 'stamp'); hit(t_t + .1, 10, 'impact'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 420 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿A QUÉ EDAD EMPEZASTE', 540, 380, { size: 66, col: C.gold, sh: null, sc: pb(T, t_q), max: 1000 });
    tx(c, 'TÚ A INVERTIR?', 540, 480, { size: 76, col: C.gold, sh: null, sc: pb(T, t_q + .3), max: 1000 });
    tx(c, '¿O TODAVÍA NO HAS EMPEZADO?', 540, 620, { size: 50, col: C.lav, sh: null, clipP: pr(T, t_t - .2, .6, easeIO), max: 1000 });
    tx(c, 'CUÉNTALO EN LOS COMENTARIOS', 540, 760, { size: 40, col: C.chalk, sh: null, clipP: pr(T, t_t + .8, .6, easeIO), max: 1000 });
    cake(c, 540, 1060, .7, T, '¿?', pb(T, sec(s).t0 + .3));
    const ke = pr(T, t_end + .15, .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1380, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); tx(c, 'TITÁN HOLDING', 540, 1450, { size: 50, col: C.gold, sh: null, al: ke }); }
  }, true); }

// ================= portada =================
function cover(c) { const t = As('gancho', 'sesenta y cinco'); drawScene(c, SC[0], Math.min(t + 1.4, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('buffett-tiempo', cover);
