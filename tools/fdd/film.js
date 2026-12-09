// TITÁN · Noticia (seguimiento) · «La Fed ya decidió» · Short (sh) y TikTok (tk) · kit híbrido
// DEC se fija con el comunicado oficial del 9 dic 2026 (federalreserve.gov). Próxima reunión: 26–27 ene 2027 (calendario FOMC).
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const DEC = 'sube';          // 'sube' | 'quieta'  ← se ajusta con el dato oficial
const VOTO_TXT = '10 – 2';   // ← votación real
const RANGO = DEC === 'sube' ? '4 % – 4,25 %' : '3,75 % – 4 %';
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r, rot = 0, sym = '$') { c.save(); c.translate(x, y); c.rotate(rot); shp(c, blob(0, 0, r, r, 1700, { n: 22, amp: .03 }), C.gold, { w: 4, lc: C.ink, seed: 1700 }); tx(c, sym, 0, 3, { size: r * 1.1, col: C.ink, sh: null }); c.restore(); }
// reloj de pared: manecillas que corren hasta hh:mm
function clock(c, x, y, r, hh, mm, k = 1, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, blob(0, 0, r, r, 3001, { n: 36, amp: .02 }), o.face || C.paper, { w: 6, lc: o.lc || C.ink, seed: 3001 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ln(c, [[Math.sin(a) * r * .78, -Math.cos(a) * r * .78], [Math.sin(a) * r * .9, -Math.cos(a) * r * .9]], { w: i % 3 ? 3 : 6, col: o.lc || C.ink, straight: true, seed: 3002 + i }); }
  const ah = ((hh % 12) + mm / 60) / 12 * TAU, am = mm / 60 * TAU;
  ln(c, [[0, 0], [Math.sin(ah) * r * .5, -Math.cos(ah) * r * .5]], { w: 10, col: o.lc || C.ink, straight: true, seed: 3020 });
  ln(c, [[0, 0], [Math.sin(am) * r * .75, -Math.cos(am) * r * .75]], { w: 6, col: C.red, straight: true, seed: 3021 });
  shp(c, blob(0, 0, 10, 10, 3022), C.gold, { line: false }); c.restore(); }
// edificio con columnas (genérico, sin logos)
function temple(c, x, y, s, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k);
  shp(c, [[-260, -230], [0, -360], [260, -230]], C.goldL, { w: 5, lc: C.ink, seed: 3101 });
  shp(c, R4(-270, -235, 540, 40), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 3102 });
  for (let i = 0; i < 6; i++) shp(c, R4(-230 + i * 86, -190, 44, 190), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 3103 + i });
  shp(c, R4(-290, 0, 580, 44), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 3110 }); c.restore(); }
// mesa larga con 12 personas (6 por lado, vistas de frente en dos filas)
function table12(c, T, x, y, k, hand = -1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  for (let i = 0; i < 6; i++) person(c, -375 + i * 150, -40, .24, { seed: 40 + i, shirt: [C.lav, C.vio, C.navy, C.lav, C.vio, C.navy][i], ...idle(T, i), look: 0, mouth: 'flat', armR: hand > 0 && i < 2 ? [2.6, -.3] : undefined });
  shp(c, R4(-470, 0, 940, 70), '#7A4E2B', { sharp: true, w: 5, lc: C.ink, seed: 3201 });
  for (let i = 0; i < 6; i++) person(c, -375 + i * 150, 250, .28, { seed: 46 + i, shirt: [C.vio, C.navy, C.lav, C.vio, C.navy, C.lav][i], ...idle(T, i + 6), look: 0, mouth: 'flat' });
  c.restore(); }
// barra de tasa: rango actual y rango esperado
function rateBar(c, x, y, w, T, tA, tB) { const v2x = v => x - w / 2 + (v - 3) / 2 * w;
  ln(c, [[x - w / 2, y], [x + w / 2, y]], { w: 6, straight: true, seed: 3301 });
  [3, 3.5, 4, 4.5, 5].forEach((v, i) => { ln(c, [[v2x(v), y - 14], [v2x(v), y + 14]], { w: 4, straight: true, seed: 3302 + i }); tx(c, (v + '').replace('.', ',') + ' %', v2x(v), y + 72, { size: 26, f: 'ui', col: C.ink }); });
  const ka = pr(T, tA, .6, easeIO); if (ka > 0) { shp(c, R4(v2x(3.75), y - 40, (v2x(4) - v2x(3.75)) * ka, 80), C.gold, { sharp: true, w: 4, lc: C.ink, seed: 3310 }); }
  const kb = tB == null ? 0 : pr(T, tB, .6, easeIO); if (kb > 0) { c.save(); c.setLineDash([12, 10]); shp(c, R4(v2x(4), y - 40, (v2x(4.25) - v2x(4)) * kb, 80), 'rgba(217,96,79,.35)', { sharp: true, w: 4, lc: C.red, seed: 3311 }); c.restore(); }
  return v2x; }
function thermo(c, x, y, h, lvl, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-26, -h, 52, h), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 3401 }); shp(c, blob(0, 30, 44, 44, 3402), C.red, { w: 5, lc: C.ink, seed: 3402 });
  shp(c, R4(-14, -h * lvl, 28, h * lvl + 10), C.red, { sharp: true, line: false }); c.restore(); }
// gráfico de línea simple
function spark(c, x, y, w, h, pts, p, col) { const P = pts.map((v, i) => [x + i / (pts.length - 1) * w, y - v * h]); ln(c, P, { w: 7, col, p, seed: 3501 }); }
function jar(c, x, y, s, fill, label, col) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-90, -230, 180, 230), 'rgba(220,239,245,.55)', { sharp: true, w: 5, lc: C.ink, seed: 1950 });
  if (fill > 0) shp(c, R4(-84, -6 - 216 * fill, 168, 216 * fill), col || C.gold, { sharp: true, line: false }); ln(c, [[-100, -230], [100, -230]], { w: 8, straight: true, seed: 1955 }); c.restore(); if (label) tag(c, label, x, y + 40 * s, { size: 26, bg: C.goldL }); }

function calPage(c, x, y, k, mon, day, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, R4(-130, -150, 260, 300), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 7001 }); shp(c, R4(-130, -150, 260, 70), o.band || C.navy, { sharp: true, w: 5, lc: C.ink, seed: 7002 });
  tx(c, mon, 0, -114, { size: 34, f: 'ui', col: C.paper }); tx(c, day, 0, 40, { size: 110, f: 'ui', col: C.ink, sh: null }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: ya está — la decisión y el nuevo rango
if (has('gancho')) { const s = 'gancho', t_y = As(s, 'Ya está.'), t_r = As(s, 'Reserva Federal'), t_d = DEC === 'sube' ? As(s, 'un cuarto de punto.') : As(s, 'quieta.'), t_q = As(s, 'Ahora queda entre');
  hit(.05, 16, 'stamp'); hit(t_r + .1, 10, 'impact'); hit(t_d + .1, 20, 'stamp'); hit(t_q + .1, 14, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.05], [t_d, 1.0], [t_d + .4, 1.05], [t_q + .5, 1.0]]) + .012 * Math.sin(L * 1.2));
    tx(c, 'LA FED YA DECIDIÓ', 540, 165, { size: 84, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, DEC === 'sube' ? 'SUBIÓ LA TASA' : 'DEJÓ LA TASA QUIETA', 540, 255, { size: 62, col: DEC === 'sube' ? C.red : C.goldD, sh: null, clipP: pr(T, t_d - .2, .6, easeIO), max: 1000 });
    clock(c, 200, 460, 90, 14, Math.min(59, (T * 10) % 60), 1);
    temple(c, 680, 640, .75, 1);
    if (T > t_d) { stamp(c, DEC === 'sube' ? '+0,25' : 'SIN CAMBIO', 680, 520, T, t_d + .1, { size: 96, col: DEC === 'sube' ? C.red : C.goldD, rot: -.06 }); burst(c, 680, 520, T, t_d + .1, { R: 320, col: C.gold }); }
    const v2x = rateBar(c, 540, 860, 860, T, .2, DEC === 'sube' ? t_d : null);
    if (T > t_q) pill(c, RANGO, 540, 1080, { size: 64, f: 'ui', sc: pb(T, t_q), col: DEC === 'sube' ? '#FFB4A6' : C.gold });
    person(c, 900, 1400, .72, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_d ? 'o' : 'flat', brow: T > t_d ? 1 : 0, jump: T > t_d ? Math.max(0, Math.sin((T - t_d) * 8)) * 20 * Math.exp(-(T - t_d) * 2) : 0 });
    src(c, 'Reserva Federal, comunicado del 9 dic 2026 · rango objetivo de la tasa de fondos federales', 1545);
  }); }

// 2 · La votación y la razón
if (has('voto')) { const s = 'voto', t_v = As(s, 'La votación fue');
  hit(t_v + .1, 14, 'impact'); hit(t_v + 1.2, 10, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'ASÍ VOTARON', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    pill(c, VOTO_TXT, 540, 340, { size: 80, f: 'ui', sc: pb(T, t_v + .3) });
    const nNo = +(VOTO_TXT.split('–')[1] || 0);
    for (let i = 0; i < 12; i++) { const no = i >= 12 - nNo, k = pb(T, t_v + .1 + i * .06); person(c, 120 + (i % 6) * 168, 680 + Math.floor(i / 6) * 260, .4 * k + .001, { seed: 60 + i, shirt: no ? C.red : [C.lav, C.vio, C.navy][i % 3], ...idle(T, i), look: 0, mouth: no ? 'o' : 'smile', armR: no && T > t_v + 1 ? [2.6, -.3] : undefined }); }
    thermo(c, 900, 1310, 170, .3 + .5 * pr(T, t_v + 1.5, 1.2), pb(T, t_v + 1.2)); tag(c, 'INFLACIÓN', 690, 1290, { size: 30, bg: '#FFD3CB', sc: pb(T, t_v + 1.5) });
    src(c, 'Reserva Federal, comunicado del 9 dic 2026', 1545);
  }); }

// 3 · ¿Qué cambia para ti?
if (has('plata')) { const s = 'plata', t_q = TK ? As(s, 'Qué cambia para ti') : null, t_d = As(s, 'dólares'), t_x = DEC === 'sube' ? As(s, 'acciones') : As(s, 'sorpresa'), t_p = DEC === 'sube' ? As(s, 'frente al peso.') : As(s, 'las acciones.');
  if (t_q) hit(t_q + .1, 10, 'ping'); hit(t_d + .1, 12, 'impact'); hit(t_x + .1, 14, 'impact'); hit(t_p + .1, 12, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '¿Y A TI QUÉ?', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    tag(c, 'SI INVIERTES DESDE COLOMBIA', 540, 300, { size: 32, bg: C.goldL, sc: pb(T, sec(s).t0) });
    const f = DEC === 'sube' ? .3 + .45 * pr(T, t_d, 1.0) : .4; jar(c, 230, 720, .95, f, 'AHORRO EN US$', C.green);
    if (T > t_d) tag(c, DEC === 'sube' ? 'PAGA UN POCO MÁS' : 'PAGA LO MISMO', 230, 420, { size: 30, bg: DEC === 'sube' ? C.green : C.paper, col: DEC === 'sube' ? C.paper : C.ink, sc: pb(T, t_d) });
    const ka = pb(T, t_x - .3); if (ka > 0) card(c, 760, 600, 440, 300, { sc: ka, band: C.navy, seed: 7101, draw: (cc) => { tx(cc, 'ACCIONES', 0, -110, { size: 26, f: 'ui', col: C.chalk }); spark(cc, -170, 90, 340, 160, [.4, .6, .3, .7, .45, .65, .5], pr(T, t_x, 1.0), C.vio); tx(cc, 'PUEDEN MOVERSE', 0, 110, { size: 26, f: 'ui', col: C.vio, al: pr(T, t_x + .4, .4) }); } });
    const kp = pb(T, t_p - .6); if (kp > 0) { c.save(); c.translate(540, 1080); c.scale(kp, kp); const tilt = .14 * Math.sin(T * 2.4);
      ln(c, [[0, 0], [0, 140]], { w: 8, straight: true, seed: 7110 }); c.save(); c.rotate(tilt); ln(c, [[-300, 0], [300, 0]], { w: 8, straight: true, seed: 7111 });
      pill(c, 'US$', -300, -50, { size: 46, f: 'ui' }); pill(c, 'COP', 300, -50, { size: 46, f: 'ui', col: '#FFB4A6' }); c.restore(); c.restore(); }
    person(c, 900, 1400, .72, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_p ? 'o' : 'smile', brow: T > t_x ? 1 : 0 });
    src(c, 'Efectos posibles, no seguros · nadie sabe cómo va a reaccionar el mercado', 1545);
  }); }

// 4 · TikTok · Próxima reunión: 26–27 de enero
if (has('proxima')) { const s = 'proxima', t_p = As(s, 'próxima reunión'), t_26 = As(s, 'veintiséis'), t_i = As(s, 'inflación.');
  hit(t_p + .1, 10, 'impact'); hit(t_26 + .1, 16, 'stamp'); hit(t_i + .1, 10, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'LA PRÓXIMA', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    calPage(c, 380, 560, pb(T, t_p), 'ENERO 2027', '26', { rot: -.05 }); calPage(c, 700, 560, pb(T, t_26 + .2), 'ENERO 2027', '27', { rot: .05 });
    if (T > t_26) ring(c, 540, 600, 360, 200, pr(T, t_26 + .3, .6), { col: C.red, w: 8 });
    // datos de inflación que llegan como periódicos
    for (let k = 0; k < 4; k++) { const u = pr(T, t_i - .6 + k * .2, .8); if (u <= 0) continue; newspaper(c, lerp(-200, 200 + k * 220, u), 1010 + (k % 2) * 60, 180, 120, (k - 1.5) * .1, { seed: 7200 + k }); }
    if (T > t_i) tag(c, 'CADA DATO DE INFLACIÓN', 540, 1180, { size: 32, bg: '#FFD3CB', sc: pb(T, t_i) });
    person(c, 900, 1400, .72, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'flat' });
    src(c, 'Calendario FOMC 2027 (federalreserve.gov): fechas tentativas hasta confirmarse en la reunión anterior', 1545);
  }); }

// 5 · TikTok · Plan, no adivinanza
if (has('leccion')) { const s = 'leccion', t_a = As(s, 'Ayer lo dijimos:'), t_n = As(s, 'nadie sabe'), t_p = As(s, 'con un plan,'), t_ad = As(s, 'adivinando');
  hit(t_a + .1, 10, 'ping'); hit(t_n + .1, 12, 'impact'); hit(t_p + .1, 16, 'stamp'); hit(t_ad + .1, 10, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'NADIE SABE', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    for (let k = 0; k < 6; k++) { const u = ((T - sec(s).t0) * .35 + k / 6) % 1, x = lerp(-150, 1230, u), y = 420 + k * 95 + Math.sin(T * 2 + k) * 40; newspaper(c, x, y, 190, 130, Math.sin(T * 3 + k) * .4, { seed: 7300 + k }); }
    if (T > t_ad) stamp(c, 'NO ADIVINAR', 540, 330, T, t_ad + .1, { size: 60, col: C.red, rot: .04 });
    const kp = pb(T, t_p - .1); person(c, 540, 1330, .75, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_p ? 'grin' : 'flat',
      prop: (cc, hL, hR) => { if (kp > 0) { cc.save(); cc.translate(hR[0] + 30, hR[1] - 50); cc.scale(kp, kp); shp(cc, R4(-70, -90, 140, 180), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 7320 }); tx(cc, 'PLAN', 0, -50, { size: 34, f: 'ui', col: C.ink }); for (let k = 0; k < 3; k++) ln(cc, [[-45, -5 + k * 34], [45, -5 + k * 34]], { w: 3, col: C.goldD, straight: true, seed: 7321 + k }); cc.restore(); } } });
    if (T > t_p) ring(c, 540, 1080, 330, 330, pr(T, t_p, .6), { col: C.gold, w: 8 });
  }); }

// 6 · Cierre (noche)
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Esta decisión'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  const t_nb = TK ? null : As(s, 'Nadie sabe'), t_pl = TK ? null : As(s, 'con un plan,');
  hit(t_q + .1, 14, 'stamp'); if (!TK) { hit(t_nb + .1, 10, 'impact'); hit(t_pl + .1, 12, 'impact'); } sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (!TK) { tx(c, 'NADIE SABE', 540, 220, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, t_nb - .3, .6, easeIO) }); tag(c, 'CON UN PLAN', 330, 320, { size: 32, bg: C.goldL, sc: pb(T, t_pl) }); tag(c, 'NO ADIVINANDO', 750, 320, { size: 32, bg: '#FFD3CB', sc: pb(T, t_pl + .6) }); }
    else tx(c, 'TU TURNO', 540, 240, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO) });
    pill(c, RANGO, 540, 1010, { size: 46, f: 'ui', sc: pb(T, sec(s).t0) });
    [[230, YOU, 1], [850, C.lav, -1]].forEach(([x, sh, lk], i) => person(c, x, 1300, .7, { seed: 70 + i, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile' }));
    const kq = pb(T, t_q - .3); if (kq > 0) card(c, 540, 640 + 8 * Math.sin(T * 1.7), 900, 290, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 7450, draw: (cc) => { tx(cc, 'CUÉNTAME EN LOS COMENTARIOS', 0, -110, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Esta decisión', 0, -10, { size: 60, f: 'hand', col: C.ink, sh: null }); tx(cc, 'te cambia algo?', 0, 68, { size: 60, f: 'hand', col: C.goldD, sh: null }); } });
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'Ahora queda entre'); drawScene(c, SC[k], Math.min(t + 1.2, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('fed-decidio', cover);
