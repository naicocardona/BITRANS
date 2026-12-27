// TITÁN · Línea A/B · «2026: ¿dónde rindió tu plata?» · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: Yahoo Finance (31 dic 2025 → 11 dic 2026: bitcoin −45,48 %, oro −13,76 %, dólar/peso −5,39 %, S&P 500 +3,22 %; en pesos −2,35 %, cálculo propio);
// bolsa colombiana ≈ +13 % (iColcap +13,6 % en Yahoo; MSCI Colcap 2.343,94 al 4 dic, Valora Analitik); inflación Colombia 6,62 % (DANE, nov 2026). Sin predecir.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r, lab, split, T, sd) { for (const side of [-1, 1]) { c.save(); c.translate(x + side * split * 90, y + split * 60 * (side > 0 ? 1 : .6)); c.rotate(side * split * .35);
  c.beginPath(); c.rect(side < 0 ? -r - 10 : 0, -r - 10, r + 10, 2 * r + 20); c.clip(); shp(c, blob(0, 0, r, r, sd, { n: 36, amp: .02 }), C.gold, { w: 6, lc: C.ink, seed: sd });
  shp(c, blob(0, 0, r * .78, r * .78, sd + 1, { n: 36, amp: .02 }), C.goldL, { w: 3, lc: C.goldD, seed: sd + 1 }); tx(c, lab, 0, 6, { size: r * .5, f: 'ui', col: C.goldD }); c.restore(); }
  if (split > 0) ln(c, [[x, y - r - 10], [x - 18, y - 30], [x + 14, y + 10], [x - 10, y + r + 10]], { w: 5, col: C.ink, seed: sd + 2, p: Math.min(1, split * 3) }); }
// barra horizontal desde un eje central (x0) · escala px por punto %
function hbar(c, y, lab, v, g, col, x0, k, sd) { if (g <= 0) return; const w = v * k * g; shp(c, R4(Math.min(x0, x0 + w), y - 40, Math.abs(w) + .01, 80), col, { sharp: true, w: 4, lc: C.ink, seed: sd });
  tx(c, lab, x0 - 10, y - 64, { size: 30, f: 'ui', col: C.ink, align: 'right' });
  if (g > .85) tx(c, (v > 0 ? '+' : '−') + Math.abs(v).toLocaleString('de-DE') + ' %', x0 + w + (v < 0 ? 20 : -20), y + 2, { size: 46, f: 'ui', col: C.ink, align: v < 0 ? 'left' : 'right' }); }

// ================= escenas =================
// 1 · Gancho: bitcoin −45 % (la moneda se parte)
if (has('gancho')) { const s = 'gancho', t_b = As(s, 'en bitcoin,'), t_m = As(s, 'casi la mitad.'), t_n = As(s, 'Y no fue lo único');
  hit(.05, 12, 'stamp'); hit(t_b + .1, 10, 'impact'); hit(t_m + .1, 20, 'impact'); hit(t_n + .1, 12, 'whoosh');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_b, 1.0], [t_m, 1.0], [t_m + .4, 1.06]]) + .012 * Math.sin(L * 1.3));
    tx(c, '2026: ¿DÓNDE RINDIÓ', 540, 180, { size: 80, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 }); tx(c, 'TU PLATA?', 540, 280, { size: 90, col: C.goldD, sh: C.ink, sc: 1 + settle(T, .2, { amp: .12, freq: 3, decay: 5 }) });
    pill(c, 'BITCOIN: −45 %', 540, 410, { size: 60, f: 'ui', sc: 1 + settle(T, .1, { amp: .15, freq: 3, decay: 5 }) + settle(T, t_m, { amp: .15, freq: 3, decay: 5 }), col: '#FFB4A6' });
    const sp = pr(T, t_m, .5, easeOutBack); coin(c, 540, 760, 200, 'BTC', sp, T, 7101);
    if (T > t_m) { stamp(c, 'CASI LA MITAD', 540, 1060, T, t_m + .1, { size: 64, col: C.red, rot: -.05 }); burst(c, 540, 760, T, t_m + .1, { R: 320, col: C.red }); }
    if (T > t_n) for (let k = 0; k < 5; k++) { const u = pr(T, t_n + k * .15, 1.2, easeIn); if (u <= 0 || u >= 1) continue; const x = 160 + k * 190, y = lerp(500, 1500, u); shp(c, R4(x - 14, y - 45, 28, 90), C.red, { sharp: true, w: 3, lc: C.ink, seed: 7120 + k }); }
    person(c, 920, 1360, .52, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_m ? 'o' : 'flat', brow: T > t_m ? 1 : 0, sweat: T > t_m ? T : 0 });
    src(c, 'Bitcoin: 87.508 → 47.705 dólares (31 dic 2025 → 12 dic 2026) · Yahoo Finance', 1430);
  }); }

// 2 · Ranking de caídas: bitcoin −45, oro −14, dólar −5
if (has('ranking')) { const s = 'ranking', t_a = As(s, 'En lo que va'), t_b = As(s, 'el bitcoin,'), t_o = As(s, 'El oro,'), t_d = As(s, 'El dólar frente');
  hit(t_a + .05, 10, 'whoosh'); hit(t_b + .3, 16, 'impact'); hit(t_o + .2, 12, 'impact'); hit(t_d + .3, 12, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_b + .5, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'LO QUE CAYÓ EN 2026', 540, 190, { size: 82, col: C.red, sh: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, '31 DIC 2025 → 11 DIC 2026', 540, 300, { size: 32, bg: C.goldL, sc: pb(T, t_a) });
    const X0 = 900, K = 16; ln(c, [[X0, 380], [X0, 1120]], { w: 6, straight: true, seed: 7201 });
    hbar(c, 500, 'BITCOIN', -45, pr(T, Math.min(t_b, t_a + .6), .9, easeIO), C.red, X0, K, 7210); hbar(c, 750, 'ORO', -14, pr(T, t_o, .8, easeIO), '#F29A8B', X0, K, 7220); hbar(c, 1000, 'DÓLAR VS. PESO', -5, pr(T, t_d, .8, easeIO), '#FFD3CB', X0, K, 7230);
    person(c, 200, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'o', brow: 1 });
    src(c, 'Yahoo Finance: bitcoin −45,48 % · oro (futuros) −13,76 % · dólar/peso −5,39 %', 1430);
  }); }

// 3 · S&P 500: +3 % en dólares… −2 % en pesos
if (has('sp')) { const s = 'sp', t_s = As(s, 'subió tres'), t_o = As(s, 'Pero ojo'), t_db = As(s, 'el dólar bajó'), t_m = As(s, 'menos dos.');
  hit(t_s + .2, 14, 'impact'); hit(t_o + .05, 10, 'stamp'); hit(t_db + .1, 12, 'whoosh'); hit(t_m + .1, 18, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_m, 1.0], [t_m + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'S&P 500', 540, 190, { size: 100, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    card(c, 300, 520, 420, 280, { sc: pb(T, t_s - .1), rot: -.03, band: C.green, seed: 7301, draw: (cc) => { tx(cc, 'EN DÓLARES', 0, -60, { size: 34, f: 'ui', col: C.ink }); tx(cc, '+3 %', 0, 40, { size: 96, f: 'ui', col: C.green }); } });
    if (T > t_o) card(c, 780, 520, 420, 280, { sc: pb(T, t_o), rot: .03, band: C.red, seed: 7302, draw: (cc) => { tx(cc, 'EN PESOS', 0, -60, { size: 34, f: 'ui', col: C.ink }); tx(cc, T > t_m - .2 ? '−2 %' : '?', 0, 40, { size: 96, f: 'ui', col: C.red }); } });
    // billete de dólar que se encoge
    if (T > t_db - .2) { const sh = 1 - .25 * pr(T, t_db, .8, easeIO), kk = pb(T, t_db - .2); c.save(); c.translate(400, 930); c.scale(kk * sh, kk * sh); shp(c, R4(-170, -80, 340, 160), '#CDEBD8', { sharp: true, w: 5, lc: C.ink, seed: 7310 });
      shp(c, blob(0, 0, 55, 55, 7311), C.paper, { w: 3, lc: C.ink, seed: 7311 }); tx(c, 'US$', 0, 4, { size: 40, f: 'ui', col: C.ink }); c.restore(); tag(c, 'DÓLAR −5 % FRENTE AL PESO', 400, 1060, { size: 28, bg: '#FFD3CB', sc: kk }); }
    if (T > t_m) { stamp(c, 'TU CUENTA: −2 %', 760, 930, T, t_m + .1, { size: 56, col: C.red, rot: .05 }); }
    person(c, 900, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_m ? 'o' : 'smile', brow: T > t_m ? 1 : 0 });
    src(c, 'S&P 500 +3,22 % · dólar/peso −5,39 % (Yahoo Finance) · en pesos: 1,0322 × 0,9461 − 1 ≈ −2,35 % (cálculo propio)', 1430);
  }); }

// 4 · El que más subió: bolsa colombiana ≈ +13 % (podio)
if (has('colcap')) { const s = 'colcap', t_q = As(s, 'el que más subió'), t_b = As(s, 'La bolsa colombiana'), t_13 = As(s, 'trece por ciento');
  hit(t_q + .05, 12, 'whoosh'); hit(t_b + .1, 12, 'impact'); hit(t_13 + .2, 20, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_13, 1.0], [t_13 + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, '¿EL QUE MÁS SUBIÓ?', 540, 190, { size: 86, col: C.ink, sh: C.goldL, sc: pb(T, t_q - .2), max: 1000 });
    const P = [[540, 1050, 380, 'COLCAP', '≈ +13 %', t_b, C.gold], [230, 1050, 230, 'S&P 500', '+3 %', t_q + .2, C.goldL], [850, 1050, 140, 'DÓLAR', '−5 %', t_q + .4, '#FFD3CB']];
    P.forEach(([x, B, h, lab, val, t0, col], i) => { const g = pr(T, t0, .7, easeOutBack); if (g <= 0) return; shp(c, R4(x - 140, B - h * g, 280, h * g), col, { sharp: true, w: 5, lc: C.ink, seed: 7401 + i });
      tx(c, (i === 0 ? '1' : i === 1 ? '2' : '3'), x, B - h * g + 60, { size: 70, f: 'ui', col: C.ink }); tag(c, lab, x, B + 45, { size: 30, bg: C.goldL, sc: pb(T, t0) });
      if (i > 0 || T > t_13) pill(c, val, x, B - h * g - 60, { size: i ? 40 : 56, f: 'ui', sc: pb(T, i ? t0 + .2 : t_13), col: i === 0 ? '#B8F0CF' : i === 1 ? '#B8F0CF' : '#FFB4A6' }); });
    if (T > t_13) burst(c, 540, 600, T, t_13 + .2, { R: 380, col: C.gold });
    person(c, 950, 1360, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_13 ? 'smile' : 'o', armR: T > t_13 ? [2.6, .5] : undefined, jump: T > t_13 && T < t_13 + .8 ? pr(T, t_13, .4) : 0 });
    src(c, 'Bolsa colombiana: iColcap +13,6 % (Yahoo Finance) · MSCI Colcap 2.343,94 al 4 dic 2026 (Valora Analitik)', 1430);
  }); }

// 5 · La vara: inflación 6,62 % (lo que no le ganó perdió poder de compra)
if (has('inflacion')) { const s = 'inflacion', t_i = As(s, 'la inflación en Colombia'), t_6 = As(s, 'seis coma seis dos.'), t_n = As(s, 'Lo que no le ganó'), t_p = As(s, 'poder de compra.');
  hit(t_i + .05, 10, 'whoosh'); hit(t_6 + .1, 16, 'impact'); hit(t_n + .1, 10, 'ping'); hit(t_p + .1, 14, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'LA VARA: INFLACIÓN', 540, 190, { size: 82, col: C.ink, sh: C.goldL, sc: pb(T, t_i - .2), max: 1000 });
    const X0 = 600, K = 13, rows = [['COLCAP ≈ +13 %', 13], ['S&P EN PESOS −2 %', -2.35], ['DÓLAR −5 %', -5.39], ['ORO −14 %', -13.76], ['BITCOIN −45 %', -45.48]];
    rows.forEach(([lab, v], i) => { const y = 400 + i * 150, g = pr(T, sec(s).t0 + .1 + i * .12, .6, easeIO), w = Math.max(-430, v * K) * g, col = v > 6.62 ? '#B8F0CF' : '#FFB4A6';
      if (g <= 0) return; shp(c, R4(Math.min(X0, X0 + w), y - 36, Math.abs(w) + .01, 72), col, { sharp: true, w: 4, lc: C.ink, seed: 7501 + i, fa: T > t_n && v < 6.62 ? .55 : 1 });
      tx(c, lab, 80, y - 54, { size: 28, f: 'ui', col: C.ink, align: 'left' }); });
    ln(c, [[X0, 340], [X0, 1110]], { w: 5, straight: true, seed: 7510 });
    if (T > t_6 - .3) { const xi = X0 + 6.62 * K, p = pr(T, t_6 - .3, .6); ln(c, [[xi, 330], [xi, 1120]], { w: 7, col: C.goldD, straight: true, seed: 7511, p }); pill(c, 'INFLACIÓN 6,62 %', xi + 40, 1170, { size: 40, f: 'ui', sc: pb(T, t_6), col: C.goldL }); }
    if (T > t_p) stamp(c, 'PERDIÓ PODER DE COMPRA', 360, 1280, T, t_p, { size: 44, col: C.red, rot: -.04 });
    person(c, 930, 1360, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_p ? 'o' : 'flat', brow: T > t_n ? 1 : 0 });
  }); }

// 6 · La lección: en enero nadie sabía; no todo en un solo lugar
if (has('leccion')) { const s = 'leccion', t_e = As(s, 'En enero nadie'), t_a = As(s, 'no se trata de adivinar'), t_u = As(s, 'en un solo lugar.');
  hit(t_e + .05, 10, 'whoosh'); hit(t_a + .1, 12, 'stamp'); hit(t_u + .1, 14, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'EN ENERO, NADIE SABÍA', 540, 190, { size: 76, col: C.ink, sc: pb(T, t_e - .2), max: 1000 });
    // cinco cartas boca abajo que se barajan
    ['BITCOIN', 'ORO', 'DÓLAR', 'S&P', 'COLCAP'].forEach((w, i) => { const sh = T < t_a ? Math.sin(T * 4 + i * 1.3) * 120 * (1 - pr(T, t_a - .4, .4)) : 0, x = 150 + i * 195 + sh, y = 520 + 30 * Math.sin(T * 3 + i);
      card(c, x, y, 170, 240, { sc: pb(T, t_e + i * .1), rot: (i - 2) * .05, band: C.navy, seed: 7601 + i, draw: (cc) => { tx(cc, T > t_a ? w : '?', 0, 10, { size: T > t_a ? 30 : 90, f: 'ui', col: T > t_a ? C.ink : C.goldD, max: 150 }); } }); });
    if (T > t_a) stamp(c, 'NO SE TRATA DE ADIVINAR', 540, 820, T, t_a, { size: 54, col: C.red, rot: -.04 });
    if (T > t_u - .3) { pill(c, 'NO TODO EN UN SOLO LUGAR', 540, 1000, { size: 46, f: 'ui', sc: pb(T, t_u - .2), col: C.goldL }); burst(c, 540, 1000, T, t_u, { R: 300, col: C.gold }); }
    person(c, 900, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'smile', nod: T > t_u ? T : 0 });
  }); }

// 7 · Cierre (noche): ¿dónde tenías la plata este año?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'dónde tenías'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .5, 'ping'); sfx(t_q + .9, 'ping'); sfx(t_q + 1.3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿DÓNDE TENÍAS', 540, 220, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .6, easeIO), max: 1000 }); tx(c, 'LA PLATA EN 2026?', 540, 320, { size: 80, col: C.gold, sh: C.ink, clipP: pr(T, t_q, .6, easeIO), max: 1000 });
    [['AHORROS', t_q + .4, C.goldL, 185], ['DÓLARES', t_q + .8, '#B8F0CF', 540], ['BOLSA', t_q + 1.2, '#FFD3CB', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_q + 1.8 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 7701 + i }); tx(c, w, 0, 4, { size: 50, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
    tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    [[230, C.lav, 1, 71], [540, YOU, 0, 5], [850, C.vio, -1, 72]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 && T > t_q ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: la moneda partida =================
function cover(c) { const t = As('gancho', 'casi la mitad.'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('donde-rindio-2026', cover);
