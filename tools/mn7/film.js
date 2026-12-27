// TITÁN · Línea B · «Mínimo 2027: ¿6,77 % o 16 %?» (para publicar el 11 dic 2026, primer día de mesa) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: Decreto 0159 de 2026 (mínimo $1.750.905); Infobae y El Universal, 10 dic 2026 (propuestas +6,77 % y 16 %; mesa 11, 14 y 15 dic; decreto a más tardar el 30);
// DANE, IPC nov 2026 (6,62 % anual). Cuenta propia: 118.536 ÷ 30 ≈ 3.951. Sin opinar qué cifra es la correcta.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// letrero en palo (lo sostiene la persona)
function sign(c, s, x, y, k, bgc, T, sd) { if (k <= 0) return; c.save(); c.translate(x, y + 6 * Math.sin(T * 3 + sd)); c.rotate(.04 * Math.sin(T * 2 + sd)); c.scale(k, k);
  ln(c, [[0, 60], [0, 440]], { w: 9, col: C.goldD, straight: true, seed: sd }); shp(c, R4(-170, -90, 340, 160), bgc, { sharp: true, w: 6, lc: C.ink, seed: sd + 1 });
  tx(c, s, 0, 4, { size: 76, f: 'ui', col: C.ink, max: 310 }); c.restore(); }
const fmt = v => '$' + Math.round(v).toLocaleString('de-DE');

// ================= escenas =================
// 1 · Gancho: dos letreros, 6,77 % y 16 %, y la mesa de esta semana
if (has('gancho')) { const s = 'gancho', t_e = As(s, 'Los empresarios'), t_6 = As(s, 'seis coma siete siete'), t_s = As(s, 'Los sindicatos'), t_16 = As(s, 'dieciséis.'), t_n = As(s, 'se sientan a negociar.');
  hit(.05, 12, 'stamp'); hit(t_6 + .1, 14, 'impact'); hit(t_16 + .05, 16, 'impact'); hit(t_n + .1, 12, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_s, 1.0], [t_n, 1.0], [t_n + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tx(c, 'SALARIO MÍNIMO 2027', 540, 190, { size: 84, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    pill(c, '¿+6,77 % O +16 %?', 540, 320, { size: 62, f: 'ui', sc: 1 + settle(T, .1, { amp: .15, freq: 3, decay: 5 }) });
    // letreros: aparecen con la voz (los dos ya se insinúan desde el cuadro 0)
    sign(c, '+6,77 %', 270, 660, pb(T, t_6 - .1), '#E9F4EE', T, 8101); sign(c, '+16 %', 810, 660, pb(T, t_16 - .15), '#FFD3CB', T, 8111);
    tag(c, 'EMPRESARIOS', 270, 520, { size: 32, bg: C.goldL, sc: pb(T, t_e) }); tag(c, 'SINDICATOS', 810, 520, { size: 32, bg: C.goldL, sc: pb(T, t_s) });
    if (T > t_16) burst(c, 810, 640, T, t_16 + .05, { R: 260, col: C.red });
    if (T > t_6) burst(c, 270, 640, T, t_6 + .1, { R: 220, col: C.green });
    // la mesa entra entre los dos
    const km = pr(T, t_n - .4, .6, easeOutBack); if (km > 0) { const y = lerp(1500, 1170, km); shp(c, R4(380, y, 320, 40), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 8121 }); ln(c, [[410, y + 40], [410, y + 180]], { w: 7, straight: true, seed: 8122 }); ln(c, [[670, y + 40], [670, y + 180]], { w: 7, straight: true, seed: 8123 }); }
    if (T > t_n) stamp(c, 'ESTA SEMANA, A LA MESA', 540, 1000, T, t_n, { size: 54, col: C.red, rot: -.04 });
    person(c, 200, 1345, .58, { seed: 21, shirt: C.navy2, ...idle(T), look: 1, mouth: T > t_16 ? 'o' : 'smile', brow: T > t_16 ? 1 : 0, armR: [2.75, .3] });
    person(c, 880, 1345, .58, { seed: 22, shirt: C.lav, ...idle(T, 1), look: -1, mouth: 'smile', armL: [2.75, .3], flip: true });
    src(c, 'Propuestas presentadas en la mesa de concertación · Infobae y El Universal, 10 dic 2026', 1420);
  }); }

// 2 · Las cifras: hoy, con empresarios y con sindicatos (barras desde cero)
if (has('cifras')) { const s = 'cifras', t_h = As(s, 'Hoy el mínimo'), t_e = As(s, 'Con la propuesta'), t_m = As(s, 'ciento dieciocho mil quinientos'), t_s = As(s, 'Con la de los sindicatos'), t_q = As(s, 'dos millones');
  hit(t_h + .1, 12, 'impact'); hit(t_e + .1, 10, 'whoosh'); hit(t_m + .2, 16, 'impact'); hit(t_s + .1, 10, 'whoosh'); hit(t_q + .2, 16, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_h + .5, 1.0], [t_q, 1.0], [t_q + .4, 1.04]]) + .012 * Math.sin(L));
    tx(c, '¿CUÁNTO SERÍA AL MES?', 540, 190, { size: 82, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const B = 1120, H = 560, M = 2031049;
    [[230, 1750905, t_h, '#E6E0D2', 'HOY (2026)'], [540, 1869441, t_e, '#B8F0CF', 'EMPRESARIOS'], [850, 2031049, t_s, '#FFD3CB', 'SINDICATOS']].forEach(([x, v, t0, col, lab], i) => {
      const g = pr(T, t0, 1.0, easeIO); if (g <= 0) return; const h = H * v / M * g, wob = i > 0 && T > t0 + 1 ? 3 * Math.sin(T * 3 + i) : 0;
      shp(c, R4(x - 110, B - h - wob, 220, h + wob), col, { sharp: true, w: 5, lc: C.ink, seed: 8201 + i });
      tag(c, lab, x, B + 50, { size: 30, bg: C.goldL, sc: pb(T, t0) });
      pill(c, fmt(v * Math.min(1, g * 1.02)), x, B - h - 60, { size: i ? 40 : 38, f: 'ui', sc: pb(T, t0 + .2), col: i === 2 ? '#FFB4A6' : i === 1 ? '#B8F0CF' : C.goldL }); });
    ln(c, [[90, B], [990, B]], { w: 7, straight: true, seed: 8210 });
    if (T > t_m) { pill(c, '+$118.536 AL MES', 540, 360, { size: 48, f: 'ui', sc: pb(T, t_m + .1), col: '#B8F0CF' }); burst(c, 540, 360, T, t_m + .2, { R: 240, col: C.green }); }
    if (T > t_q) { stamp(c, '+16 %', 850, 900, T, t_q + .1, { size: 64, col: C.red, rot: .05 }); }
    person(c, 960, 1470, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_q ? 'o' : 'smile', brow: T > t_q ? 1 : 0 });
    src(c, 'Mínimo 2026: Decreto 0159 de 2026 · +6,77 % = $1.869.441 · +16 % = $2.031.049 (cálculo propio)', 1520);
  }); }

// 3 · La cuenta que nadie hace: $118.000 al mes ≈ $3.950 al día
if (has('dia')) { const s = 'dia', t_c = As(s, 'La cuenta que nadie'), t_m = As(s, 'ciento dieciocho mil pesos'), t_d = As(s, 'tres mil novecientos'), t_al = As(s, 'al día.');
  hit(t_c + .05, 12, 'stamp'); hit(t_m + .1, 10, 'impact'); hit(t_d + .2, 18, 'impact'); hit(t_al + .1, 10, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_d, 1.0], [t_d + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'LA CUENTA QUE NADIE HACE', 540, 190, { size: 74, col: C.ink, sh: C.goldL, sc: pb(T, t_c - .2), max: 1000 });
    tag(c, '$118.000 AL MES ÷ 30 DÍAS', 540, 310, { size: 38, bg: C.goldL, sc: pb(T, t_m) });
    // calendario de 30 días: una moneda cae en cada día
    for (let k = 0; k < 30; k++) { const i = k % 6, j = Math.floor(k / 6), x = 165 + i * 150, y = 420 + j * 125; shp(c, R4(x - 65, y, 130, 110), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 8300 + k });
      tx(c, (k + 1) + '', x - 40, y + 26, { size: 22, f: 'ui', al: .7 }); const tk = t_m + .3 + k * Math.max(.03, (t_d - t_m - .5) / 30), u = pr(T, tk, .35, easeIn); if (u <= 0) continue;
      const cyy = lerp(y - 160, y + 66, u); c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.ellipse(x + 8, cyy, 30, 30 * (u < 1 ? .6 + .4 * Math.abs(Math.sin(T * 8 + k)) : 1), 0, 0, TAU); c.fill(); c.stroke(); c.restore(); }
    if (T > t_d) { pill(c, '≈ $3.950 AL DÍA', 540, 1110, { size: 78, f: 'ui', sc: pb(T, t_d + .1), col: C.goldL }); burst(c, 540, 1110, T, t_d + .2, { R: 380, col: C.gold }); }
    person(c, 960, 1470, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_d ? 'o' : 'flat', brow: T > t_d ? 1 : 0, armR: T > t_d ? [2.6, .5] : undefined });
    src(c, 'Cuenta propia: $118.536 ÷ 30 días ≈ $3.951 diarios', 1520);
  }); }

// 4 · Inflación: 6,62 % frente a 6,77 % (casi todo el aumento se lo comen los precios)
if (has('inflacion')) { const s = 'inflacion', t_i = As(s, 'Y la inflación'), t_6 = As(s, 'seis coma seis dos'), t_o = As(s, 'O sea que'), t_p = As(s, 'ya subieron los precios.');
  hit(t_i + .05, 10, 'whoosh'); hit(t_6 + .2, 16, 'impact'); hit(t_o + .1, 10, 'ping'); hit(t_p + .1, 16, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_6 + .5, 1.0]]) + .012 * Math.sin(L));
    tx(c, '¿Y LA INFLACIÓN?', 540, 190, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    const W = 780, x0 = 150;
    [['AUMENTO (EMPRESARIOS)', 6.77, sec(s).t0 + .2, '#B8F0CF', '6,77 %'], ['INFLACIÓN A NOVIEMBRE', 6.62, t_6 - .2, '#FFB4A6', '6,62 %']].forEach(([lab, v, t0, col, val], i) => {
      const g = pr(T, t0, .9, easeIO); if (g <= 0) return; const y = 380 + i * 190;
      tx(c, lab, x0, y - 30, { size: 32, f: 'ui', al: 1, align: 'left', col: C.ink }); shp(c, R4(x0, y, W * v / 6.77 * g, 90), col, { sharp: true, w: 5, lc: C.ink, seed: 8401 + i });
      if (g > .9) tx(c, val, x0 + W * v / 6.77 - 90, y + 50, { size: 46, f: 'ui', col: C.ink }); });
    if (T > t_o) { const x1 = x0 + W * 6.62 / 6.77, x2 = x0 + W; ln(c, [[x1, 360], [x1, 700]], { w: 4, col: C.goldD, straight: true, seed: 8410, p: pr(T, t_o, .4) }); ln(c, [[x2, 360], [x2, 700]], { w: 4, col: C.goldD, straight: true, seed: 8411, p: pr(T, t_o, .4) });
      pill(c, 'DIFERENCIA: 0,15 PUNTOS', 620, 790, { size: 42, f: 'ui', sc: pb(T, t_o + .3) }); }
    // canasta: las etiquetas de precio suben
    const kb = pb(T, t_i); if (kb > 0) { c.save(); c.translate(330, 1200); c.scale(kb, kb); shp(c, [[-150, -60], [150, -60], [115, 90], [-115, 90]], C.goldL, { w: 5, lc: C.ink, seed: 8420 }); ln(c, [[-110, -60], [0, -170], [110, -60]], { w: 7, seed: 8421 }); tx(c, 'PRECIOS', 0, 20, { size: 44, f: 'ui', col: C.ink }); c.restore();
      for (let k = 0; k < 5; k++) { const ph = ((T - t_i) * .6 + k / 5) % 1; if (T < t_i) break; const x = 200 + k * 65, y = 1120 - ph * 220; tag(c, '$ ↑', x, y - 40, { size: 44, bg: '#FFD3CB', sc: Math.sin(ph * Math.PI), rot: (k - 2) * .08 }); } }
    if (T > t_p) stamp(c, 'CASI TODO SE VA EN PRECIOS', 540, 960, T, t_p, { size: 50, col: C.red, rot: -.04 });
    person(c, 860, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_p ? 'o' : 'flat', brow: T > t_6 ? 1 : 0, sweat: T > t_p ? T : 0 });
    src(c, 'Inflación anual a noviembre 2026: 6,62 % (DANE, IPC, 7 dic 2026)', 1420);
  }); }

// 5 · Fechas: mesa el 11, 14 y 15 de diciembre; si no hay acuerdo, decreto a más tardar el 30
if (has('fechas')) { const s = 'fechas', t_f = As(s, 'Las fechas'), t_11 = As(s, 'el once'), t_14 = As(s, 'el catorce'), t_15 = As(s, 'el quince'), t_si = As(s, 'Si no hay acuerdo'), t_dc = As(s, 'por decreto'), t_30 = As(s, 'el treinta.');
  hit(t_f + .05, 10, 'stamp'); hit(t_11 + .1, 10, 'ping'); hit(t_14 + .1, 10, 'ping'); hit(t_15 + .1, 10, 'ping'); hit(t_dc + .1, 14, 'impact'); hit(t_30 + .1, 18, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_30, 1.0], [t_30 + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'LAS FECHAS', 540, 190, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, t_f - .2) });
    const k = pb(T, sec(s).t0); if (k <= 0) return; c.save(); c.translate(540, 700); c.scale(k, k); c.translate(-540, -700);
    shp(c, R4(110, 290, 860, 100), C.navy, { sharp: true, w: 5, lc: C.ink, seed: 8501 }); tx(c, 'DICIEMBRE 2026', 540, 342, { size: 46, f: 'ui', col: C.chalk });
    shp(c, R4(110, 390, 860, 600), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 8502 });
    'LMMJVSD'.split('').forEach((d, i) => tx(c, d, 170 + i * 120, 425, { size: 28, f: 'ui', al: .7 }));
    const pos = d => { const n = d + 1; return [170 + (n % 7) * 120, 495 + Math.floor(n / 7) * 105]; };   // 1 dic 2026 = martes
    for (let d = 1; d <= 31; d++) { const [x, y] = pos(d); tx(c, d + '', x, y, { size: 40, f: 'ui', col: d === 30 && T > t_30 ? C.red : C.ink }); }
    [[11, t_11], [14, t_14], [15, t_15]].forEach(([d, t0], i) => { if (T < t0) return; const [x, y] = pos(d); ring(c, x, y - 12, 52, 44, pr(T, t0, .4), { col: C.gold, w: 8, seed: 8510 + i }); tag(c, 'MESA', x, y + 40, { size: 20, bg: C.goldL, sc: pb(T, t0 + .1) }); });
    if (T > t_30) { const [x, y] = pos(30); ring(c, x, y - 12, 56, 48, pr(T, t_30, .4), { col: C.red, w: 9, seed: 8520 }); burst(c, x, y, T, t_30 + .1, { R: 160, col: C.red }); }
    c.restore();
    if (T > t_si) tag(c, 'SI NO HAY ACUERDO…', 540, 1060, { size: 36, bg: '#FFD3CB', sc: pb(T, t_si) });
    if (T > t_dc) { const kd = pb(T, t_dc); card(c, 700, 1230, 360, 250, { sc: kd, rot: .04, band: C.navy, seed: 8530, draw: (cc) => { tx(cc, 'DECRETO', 0, -5, { size: 48, f: 'ui', col: C.ink }); tx(cc, 'GOBIERNO', 0, 45, { size: 30, f: 'ui', col: C.goldD });
        if (T > t_30) tx(cc, 'MÁX. 30 DIC', 0, 92, { size: 30, f: 'ui', col: C.red }); } }); }
    person(c, 260, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_30 ? 'o' : 'smile', armR: [2.4, .6] });
    src(c, 'Calendario de la mesa de concertación · Infobae, 10 dic 2026', 1420);
  }); }

// 6 · Cierre (noche): lo que importa es cuánto te sobra · ¿cuánto debería subir?
if (has('cierre')) { const s = 'cierre', t_sc = As(s, 'Sea cual sea'), t_im = As(s, 'la cuenta que importa'), t_q = As(s, 'Cuánto crees'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_sc + .05, 10, 'whoosh'); hit(t_im + .1, 14, 'stamp'); hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) { pill(c, 'LO QUE IMPORTA:', 540, 300, { size: 44, f: 'ui', sc: pb(T, t_sc) }); tx(c, '¿CUÁNTO TE SOBRA?', 540, 470, { size: 92, col: C.chalk, sh: C.goldD, sc: pb(T, t_im - .3), max: 1000 }); }
    else { tx(c, '¿CUÁNTO DEBERÍA', 540, 220, { size: 82, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 }); tx(c, 'SUBIR EL MÍNIMO?', 540, 320, { size: 82, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q + .1, .6, easeIO), max: 1000 });
      [['6,77 %', t_q + .5, '#B8F0CF', 185], ['16 %', t_q + .9, '#FFD3CB', 540], ['OTRA CIFRA', t_q + 1.3, C.goldL, 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 8701 + i }); tx(c, w, 0, 4, { size: i === 2 ? 44 : 60, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
      tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) }); }
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 && T > t_q ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: los dos letreros con la mesa =================
function cover(c) { const t = As('gancho', 'se sientan a negociar.'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('minimo-2027', cover);
