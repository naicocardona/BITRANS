// TITÁN · Línea A · «Tu cuenta en rojo» · Short (sh) y TikTok (tk) · kit híbrido
// Fuente: J.P. Morgan AM, Guide to the Markets – U.S. (datos al 30 sep 2026), pág. 16: caída promedio dentro del año 14,2 %; positivo 35 de 46 años (1980–2025);
// 2020: −34 % dentro del año, +16 % al cierre; 2025: −19 % y +16 %. Solo precio, sin dividendos. «−900.000» es un ejemplo.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// celular con la app de inversión
function phone(c, x, y, s, T, o = {}) { c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(s, s);
  shp(c, R4(-170, -320, 340, 640), C.navy, { sharp: true, w: 6, lc: C.ink, seed: 6001 }); shp(c, R4(-150, -290, 300, 560), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 6002 });
  tx(c, 'MI CUENTA', 0, -250, { size: 26, f: 'ui', col: C.ink }); if (o.draw) o.draw(c); c.restore(); }
// curva de un año: cae hasta dd (fracción) y termina en fin
function yearPath(x, y, w, h, dd, fin, tLow = .25) { const P = []; for (let i = 0; i <= 40; i++) { const u = i / 40; let v;
  if (u < tLow) v = Math.sin(u / tLow * Math.PI * .5) * .04 - (u / tLow) * dd; else v = -dd + (fin + dd) * Math.pow((u - tLow) / (1 - tLow), .9);
  v += .015 * Math.sin(u * 37); P.push([x + u * w, y - v * h]); } return P; }
function yearChart(c, T, t0, x, y, w, h, dd, fin, lab, o = {}) { const p = pr(T, t0, o.dur ?? 2.2, x => x); if (p <= 0) return;
  ln(c, [[x, y], [x + w, y]], { w: 3, col: '#B9B2A2', straight: true, seed: 6010 }); tx(c, '0 %', x - 50, y, { size: 22, f: 'ui', col: C.ink });
  const P = yearPath(x, y, w, h, dd, fin, o.tLow ?? .22), n = Math.max(2, Math.round(P.length * p)), cut = P.slice(0, n), iL = Math.round((P.length - 1) * (o.tLow ?? .22)), up = n - 1 > iL;
  ln(c, cut.slice(0, Math.min(n, iL + 1)), { w: 8, col: C.red, seed: 6011 }); if (up) ln(c, cut.slice(iL), { w: 8, col: C.green, seed: 6013 }); const [ex, ey] = cut[cut.length - 1]; shp(c, blob(ex, ey, 12, 12, 6012), up ? C.green : C.red, { w: 3, lc: C.ink, seed: 6012 });
  if (lab) tag(c, lab, x + w / 2, y + h * .55 + 40, { size: 30, bg: C.goldL, sc: pb(T, t0) }); return P; }

// ================= escenas =================
// 1 · Gancho: −900.000 en rojo → 2020: −34 % y cerró +16 %
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'menos novecientos mil,'), t_p = As(s, 'perdiste.'), t_20 = As(s, 'dos mil veinte'), t_34 = As(s, 'treinta y cuatro por ciento,'), t_16 = As(s, 'ganando dieciséis.');
  hit(.05, 14, 'stamp'); hit(t_p + .1, 10, 'impact'); hit(t_20 + .1, 12, 'whoosh'); hit(t_34 + .1, 18, 'impact'); hit(t_16 + .1, 18, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); const zz = key(T, [[0, 1.06], [t_20 - .3, 1.0], [t_34, 1.0], [t_34 + .4, 1.05], [t_16, 1.0]]); camS(c, T, 540, 960, zz + .01 * Math.sin(L * 1.2));
    tx(c, 'TU CUENTA EN ROJO', 540, 165, { size: 86, col: C.red, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    if (T < t_20 + .2) { const k = 1 - pr(T, t_20 - .2, .4);
      phone(c, 540, 720, .95 * k + .001, T, { rot: -.03 + .02 * Math.sin(T * 9) * Math.exp(-T * 1.5), draw: (cc) => { const blink = .7 + .3 * Math.abs(Math.sin(T * 5));
        tx(cc, '−$900.000', 0, -120, { size: 42, f: 'ui', col: C.red, al: blink }); const P = []; for (let i = 0; i <= 20; i++) P.push([-120 + i * 12, -10 + i * 9 + 10 * Math.sin(i * 1.7)]); ln(cc, P, { w: 7, col: C.red, p: pr(T, 0, .8), seed: 6020 });
        tag(cc, 'EJEMPLO', 0, 200, { size: 24, bg: '#FFD3CB' }); } });
      person(c, 900, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'o', brow: 1, sweat: T });
      if (T > t_p) stamp(c, '¿PERDÍ TODO?', 540, 1180, T, t_p + .1, { size: 64, col: C.red, rot: -.05 }); }
    else { tx(c, '2020 · S&P 500', 540, 270, { size: 46, f: 'ui', col: C.ink, sc: pb(T, t_20) });
      const P = yearChart(c, T, t_20 + .1, 150, 740, 780, 600, .34, .16, null, { dur: Math.max(1.5, t_16 - t_20 + .3), tLow: .3 });
      if (T > t_34) { const lo = P[Math.round(.3 * 40)]; pill(c, '−34 %', lo[0] + 40, lo[1] + 90, { size: 70, f: 'ui', sc: pb(T, t_34), col: '#FFB4A6' }); burst(c, lo[0], lo[1], T, t_34 + .1, { R: 220, col: C.red }); }
      if (T > t_16) { pill(c, '+16 % AL CIERRE', 720, 520, { size: 54, f: 'ui', sc: pb(T, t_16), col: '#B8F0CF' }); burst(c, 930, 650, T, t_16 + .1, { R: 240, col: C.green }); }
      person(c, 900, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_16 ? 'grin' : 'o', brow: T > t_16 ? 0 : 1, jump: T > t_16 ? Math.max(0, Math.sin((T - t_16) * 8)) * 24 * Math.exp(-(T - t_16) * 1.5) : 0 }); }
    src(c, 'S&P 500, solo precio · J.P. Morgan Guide to the Markets (datos al 30 sep 2026)', 1400);
  }); }

// 2 · Cada año cae en algún momento: 14 % promedio (Short: + 35 de 46)
if (has('normal')) { const s = 'normal', t_r = As(s, 'raro.'), t_80 = As(s, 'mil novecientos ochenta,'), t_14 = As(s, 'catorce por ciento'), t_35 = TK ? null : As(s, 'treinta y cinco');
  hit(t_r + .1, 8, 'ping'); hit(t_80 + .1, 10, 'impact'); hit(t_14 + .1, 18, 'stamp'); if (t_35) hit(t_35 + .1, 18, 'stamp');
  scene(s, TK ? 'whip' : 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'NO ES RARO', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    tag(c, 'LA MAYOR CAÍDA DE CADA AÑO · 1980–2025', 540, 300, { size: 28, bg: C.goldL, sc: pb(T, t_80) });
    // 46 flechas rojas hacia abajo, una por año (cada año tuvo una caída; sin magnitudes por año)
    for (let i = 0; i < 46; i++) { const k = pb(T, t_80 + i * .035); if (k <= 0) continue; const x = 140 + (i % 12) * 73, y = 420 + Math.floor(i / 12) * 105;
      c.save(); c.translate(x, y); c.scale(k, k); shp(c, [[-16, -28], [16, -28], [16, 4], [28, 4], [0, 34], [-28, 4], [-16, 4]], C.red, { w: 3, lc: C.ink, seed: 6100 + i }); c.restore();
      if (i === 0 || i === 45) tx(c, i ? '2025' : '1980', x, y + 56, { size: 20, f: 'ui', col: C.ink, al: k }); }
    if (T > t_14) { pill(c, 'CAÍDA PROMEDIO −14,2 %', 540, 900, { size: 54, f: 'ui', sc: pb(T, t_14 + .1), col: '#FFB4A6' }); burst(c, 540, 900, T, t_14 + .1, { R: 280, col: C.red }); }
    if (t_35 && T > t_35) pill(c, '35 DE 46 AÑOS EN VERDE', 470, 1050, { size: 46, f: 'ui', sc: pb(T, t_35), col: '#B4F0C8' });
    person(c, 900, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_14 ? 'o' : 'flat', brow: 1 });
    src(c, 'J.P. Morgan Guide to the Markets, pág. 16: mayor caída de pico a valle de cada año · S&P 500, solo precio', 1400);
  }); }

// 3 · TikTok · 35 de 46 años en verde
if (has('verde')) { const s = 'verde', t_a = As(s, 'Aun así,'), t_35 = As(s, 'treinta y cinco'), t_46 = As(s, 'cuarenta y seis años.');
  const NEG = [1981, 1990, 2000, 2001, 2002, 2008, 2011, 2015, 2018, 2022, 1994]; // años con cierre ≤ 0 en el gráfico de J.P. Morgan (11)
  hit(t_a + .1, 8, 'ping'); hit(t_35 + .1, 16, 'impact'); hit(t_46 + .1, 18, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_46, 1.0], [t_46 + .5, 1.04]]) + .012 * Math.sin(L));
    tx(c, 'AUN ASÍ…', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    for (let i = 0; i < 46; i++) { const yr = 1980 + i, k = pb(T, t_a + .2 + i * .04); if (k <= 0) continue; const x = 150 + (i % 8) * 112, y = 360 + Math.floor(i / 8) * 112, neg = NEG.includes(yr);
      c.save(); c.translate(x, y); c.scale(k, k); shp(c, R4(-48, -42, 96, 84), neg ? '#FFD3CB' : '#B8F0CF', { sharp: true, w: 3, lc: C.ink, seed: 6200 + i }); tx(c, "'" + String(yr).slice(2), 0, 2, { size: 28, f: 'ui', col: neg ? C.red : C.ink }); c.restore(); }
    if (T > t_35) pill(c, '35 DE 46 AÑOS EN VERDE', 540, 1120, { size: 54, f: 'ui', sc: pb(T, t_35), col: '#B8F0CF' });
    if (T > t_46) burst(c, 540, 1120, T, t_46 + .1, { R: 300, col: C.green });
    person(c, 920, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_35 ? 'grin' : 'flat' });
    src(c, 'Cierres anuales del S&P 500, solo precio, 1980–2025 · J.P. Morgan Guide to the Markets · rosado = año en 0 % o negativo', 1400);
  }); }

// 4 · TikTok · El año pasado: −19 % en abril, cerró +16 %
if (has('pasado')) { const s = 'pasado', t_o = As(s, 'otra vez:'), t_19 = As(s, 'diecinueve por ciento'), t_ab = As(s, 'abril,'), t_16 = As(s, 'arriba dieciséis.');
  hit(t_o + .1, 10, 'impact'); hit(t_19 + .1, 18, 'impact'); hit(t_ab + .1, 8, 'ping'); hit(t_16 + .1, 18, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '2025: OTRA VEZ', 540, 190, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    const P = yearChart(c, T, sec(s).t0, 150, 720, 780, 700, .19, .16, null, { dur: Math.max(1.5, t_16 - sec(s).t0 + .3), tLow: .27 });
    if (P && T > t_19) { const lo = P[Math.round(.27 * 40)]; pill(c, '−19 %', lo[0] + 30, lo[1] + 90, { size: 66, f: 'ui', sc: pb(T, t_19), col: '#FFB4A6' }); if (T > t_ab) tag(c, 'ABRIL', lo[0] + 30, lo[1] + 190, { size: 30, bg: C.goldL, sc: pb(T, t_ab) }); }
    if (T > t_16) { pill(c, '+16 % AL CIERRE', 720, 440, { size: 54, f: 'ui', sc: pb(T, t_16), col: '#B8F0CF' }); burst(c, 930, 610, T, t_16 + .1, { R: 240, col: C.green }); }
    person(c, 900, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_16 ? 'grin' : 'o', brow: T > t_16 ? 0 : 1 });
    src(c, 'S&P 500 en 2025, solo precio: mayor caída −19 %, cierre +16 % · J.P. Morgan Guide to the Markets', 1400);
  }); }

// 5 · TikTok · Rojo no es perder: vender en el peor momento
if (has('rojo')) { const s = 'rojo', t_r = As(s, 'Estar en rojo'), t_p = As(s, 'perder.'), t_v = As(s, 'cuando vendes,'), t_m = As(s, 'peor momento.');
  hit(t_r + .1, 10, 'impact'); hit(t_p + .1, 14, 'stamp'); hit(t_v + .1, 12, 'impact'); hit(t_m + .1, 16, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'ROJO ≠ PERDER', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    card(c, 300, 520, 400, 260, { sc: pb(T, t_r), band: C.red, seed: 6301, draw: (cc) => { tx(cc, 'EN ROJO', 0, -90, { size: 26, f: 'ui', col: C.chalk }); tx(cc, 'baja en papel', 0, 20, { size: 46, f: 'hand', col: C.red, sh: null }); } });
    card(c, 780, 520, 400, 260, { sc: pb(T, t_v - .1), band: C.navy, seed: 6302, draw: (cc) => { tx(cc, 'VENDISTE', 0, -90, { size: 26, f: 'ui', col: C.chalk }); tx(cc, 'pérdida real', 0, 20, { size: 46, f: 'hand', col: C.ink, sh: null }); } });
    // curva que cae y un botón VENDER en el fondo
    const P = yearPath(150, 1000, 780, 500, .3, .1, .4), p = pr(T, t_v, 2.2, x => x); ln(c, P.slice(0, Math.max(2, Math.round(P.length * p))), { w: 7, col: C.red, seed: 6310 });
    if (T > t_m) { const lo = P[16]; c.save(); c.translate(lo[0], lo[1] + 40); c.scale(pb(T, t_m), pb(T, t_m)); shp(c, R4(-90, -34, 180, 68), C.red, { sharp: true, w: 4, lc: C.ink, seed: 6320 }); tx(c, 'VENDER', 0, 2, { size: 32, f: 'ui', col: C.paper }); c.restore(); tag(c, 'EL PEOR MOMENTO', lo[0] + 40, lo[1] + 130, { size: 28, bg: '#FFD3CB', sc: pb(T, t_m + .2) }); }
    person(c, 930, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_m ? 'o' : 'flat', brow: 1 });
  }); }

// 6 · Ojo: índice de 500 empresas ≠ una sola acción
if (has('ojo')) { const s = 'ojo', t_o = As(s, 'ojo:'), t_5 = As(s, 'quinientas empresas'), t_1 = As(s, 'Una sola acción'), t_n = As(s, 'no volver');
  hit(t_o + .1, 10, 'ping'); hit(t_5 + .1, 14, 'impact'); hit(t_1 + .1, 12, 'impact'); hit(t_n + .1, 16, 'stamp');
  scene(s, TK ? 'drop' : 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * 1.3));
    tx(c, 'OJO', 540, 190, { size: 120, col: C.red, sc: pb(T, sec(s).t0 - .3) });
    // canasta de 500 puntos
    const kb = pb(T, sec(s).t0 - .1); if (kb > 0) { c.save(); c.translate(290, 640); c.scale(kb, kb); shp(c, [[-190, -60], [190, -60], [150, 180], [-150, 180]], C.goldL, { w: 5, lc: C.ink, seed: 6401 });
      for (let i = 0; i < 120; i++) { const a = (i * 2.39996) % TAU, r = 12 * Math.sqrt(i); c.fillStyle = [C.navy, C.vio, C.lav, C.gold][i % 4]; c.beginPath(); c.arc(Math.cos(a) * r * 1.1, -60 + Math.sin(a) * r * .5 - 30, 7, 0, TAU); c.fill(); }
      c.restore(); tag(c, 'ÍNDICE · 500 EMPRESAS', 290, 880, { size: 28, bg: C.goldL, sc: kb }); }
    // una sola acción que cae al vacío
    const k1 = pb(T, t_1 - .1); if (k1 > 0) { const f = pr(T, t_n, 1.2, easeIn), y = 560 + f * 520; c.save(); c.globalAlpha = 1 - f * .7; shp(c, blob(790, y, 60, 60, 6410), C.red, { w: 5, lc: C.ink, seed: 6410 }); tx(c, '1', 790, y + 2, { size: 54, f: 'ui', col: C.paper }); c.restore();
      tag(c, 'UNA SOLA ACCIÓN', 790, 460, { size: 28, bg: '#FFD3CB', sc: k1 }); if (T > t_n) arrow(c, [790, 640], [790, 1080], pr(T, t_n, .6), { col: C.red, bend: 0, w: 7 }); }
    if (T > t_n + .5) stamp(c, 'PUEDE NO VOLVER', 760, 1180, T, t_n + .5, { size: 46, col: C.red, rot: .04 });
    person(c, 300, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_n ? 'o' : 'flat', brow: T > t_1 ? 1 : 0 });
  }); }

// 7 · TikTok · Tres preguntas antes de una caída
if (has('plan')) { const s = 'plan', t_3 = As(s, 'tres preguntas:'), Q = [['necesitar esa plata', '¿LA NECESITAS PRONTO?'], ['una sola cosa?', '¿TODO EN UNA SOLA COSA?'], ['contaba con caídas?', '¿TU PLAN CONTABA CON CAÍDAS?']], tq = Q.map(([w]) => As(s, w));
  hit(t_3 + .1, 12, 'stamp'); tq.forEach(t => hit(t + .05, 12, 'impact'));
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '3 PREGUNTAS', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) }); if (T < tq[0]) { const P = yearPath(200, 760, 680, 500, .25, -.05, .6); ln(c, P.slice(0, Math.max(2, Math.round(P.length * pr(T, sec(s).t0, 1.6, x => x)))), { w: 8, col: C.red, seed: 6510 }); tag(c, 'ANTES DE UNA CAÍDA', 540, 980, { size: 34, bg: '#FFD3CB', sc: pb(T, sec(s).t0 + .3) }); }
    Q.forEach(([, q], i) => { const k = pb(T, tq[i] - .3); if (k <= 0) return; card(c, 540, 400 + i * 230, 900, 180, { sc: k, rot: (i - 1) * .01, band: [C.gold, C.lav, C.vio][i], seed: 6501 + i, draw: (cc) => { tx(cc, (i + 1) + '', -385, 24, { size: 80, f: 'ui', col: C.goldD }); tx(cc, q, 40, 10, { size: 40, f: 'ui', col: C.ink, max: 680 }); } }); });
    person(c, 540, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: 'flat', armR: T > tq[2] ? [2.4, .3] : undefined });
  }); }

// 8 · Cierre (noche): ¿qué es lo más rojo que has visto tu cuenta?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Qué es lo más rojo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  const t_r = TK ? null : As(s, 'Estar en rojo'), t_pl = TK ? null : As(s, 'tu plan');
  hit(t_q + .1, 14, 'stamp'); if (!TK) { hit(t_r + .1, 10, 'impact'); hit(t_pl + .1, 12, 'impact'); } sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (!TK) { tx(c, 'ROJO ≠ PERDER', 540, 230, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, t_r - .3, .6, easeIO) }); tag(c, '¿TU PLAN CONTABA CON CAÍDAS?', 540, 330, { size: 32, bg: C.goldL, sc: pb(T, t_pl) }); }
    else tx(c, 'TU TURNO', 540, 240, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO) });
    [[230, YOU, 1], [540, C.lav, 0], [850, C.vio, -1]].forEach(([x, sh, lk], i) => person(c, x, 1250, .55, { seed: 70 + i, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile' }));
    const kq = pb(T, t_q - .3); if (kq > 0) card(c, 540, 680 + 8 * Math.sin(T * 1.7), 900, 290, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 6650, draw: (cc) => { tx(cc, 'CUÉNTAME EN LOS COMENTARIOS', 0, -110, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Qué es lo más rojo', 0, -10, { size: 60, f: 'hand', col: C.ink, sh: null }); tx(cc, 'que has visto tu cuenta?', 0, 68, { size: 56, f: 'hand', col: C.red, sh: null }); } });
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'ganando dieciséis.'); drawScene(c, SC[k], Math.min(t + 1.2, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('cuenta-en-rojo', cover);
