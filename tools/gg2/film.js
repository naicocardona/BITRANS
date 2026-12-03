// TITÁN · «Gota a gota, parte 2: el préstamo del "solo 20 %"» · Short (sh) y TikTok (tk) · kit híbrido · línea B · secuela · cierra con pregunta
// Usura dic. 2026: 29,27 % E.A. (Superfinanciera, Res. 1908 de 2026). 20 % mensual → 791,6 % E.A. EJEMPLO HIPOTÉTICO $500.000 → $600.000 en un mes; refinanciado 12 meses → $4.458.050. Código Penal art. 305.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
function src(c, s, y = 1312) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// ---------- piezas ----------
function bill(c, x, y, s, rot, seed) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  shp(c, R4(-70, -36, 140, 72), '#9CC79A', { sharp: true, w: 4, lc: C.ink, seed });
  ln(c, R4(-58, -25, 116, 50).concat([[-58, -25]]), { w: 2, col: '#4E7F55', straight: true, seed: seed + 1 });
  tx(c, '$', 0, 2, { size: 40, col: '#2F5E3A', sh: null }); c.restore(); }
function drop(c, x, y, r, col, seed) { const P = []; for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, k = Math.sin(a / 2); P.push([Math.sin(a) * r * k * 1.05, -Math.cos(a) * r * 1.35 + r * .35]); }
  c.save(); c.translate(x, y); shp(c, P, col, { w: 4, lc: C.ink, seed }); c.save(); c.globalAlpha = .55; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(-r * .35, r * .1, r * .14, r * .28, -.4, 0, TAU); c.fill(); c.restore(); c.restore(); }
function cedula(c, x, y, s, rot) { if (s <= 0) return; card(c, x, y, 360, 220, { sc: s, rot, band: C.navy, seed: 905, draw: cc => {
  tx(cc, 'CÉDULA', 0, -75, { size: 30, f: 'ui', col: C.gold });
  shp(cc, blob(-105, 30, 48, 56, 906, { n: 24 }), C.skin[1], { w: 3, lc: C.ink, seed: 906 });
  for (let k = 0; k < 3; k++) ln(cc, [[-30, -5 + k * 34], [140 - k * 30, -5 + k * 34]], { w: 6, col: '#8A8D9C', straight: true, seed: 907 + k }); } }); }
function moto(c, x, y, s, T, seed) { c.save(); c.translate(x, y); c.scale(s, s);
  for (const wx of [-95, 95]) { c.save(); c.translate(wx, 0); c.rotate(T * 9); shp(c, blob(0, 0, 44, 44, seed, { n: 22, amp: .02 }), C.ink, { w: 4, lc: C.ink, seed }); shp(c, blob(0, 0, 18, 18, seed + 1, { n: 14 }), '#8A8D9C', { w: 3, lc: C.ink, seed: seed + 1 }); ln(c, [[-30, 0], [30, 0]], { w: 3, col: '#8A8D9C', seed: seed + 2 }); c.restore(); }
  shp(c, [[-120, -30], [-40, -70], [60, -70], [110, -40], [95, 0], [-95, 0]], C.red, { w: 5, lc: C.ink, seed: seed + 3 });
  shp(c, [[-60, -78], [30, -78], [30, -62], [-60, -62]], C.ink, { sharp: true, w: 3, lc: C.ink, seed: seed + 4 });
  ln(c, [[95, -40], [120, -110], [150, -115]], { w: 7, col: C.ink, seed: seed + 5 });
  for (let k = 0; k < 3; k++) { const u = (T * 2.2 + k / 3) % 1; c.save(); c.globalAlpha = (1 - u) * .6; shp(c, blob(-150 - u * 120, -20 - k * 10, 16 + u * 22, 12 + u * 16, seed + 9 + k, { n: 14 }), '#C9C4B8', { line: false }); c.restore(); }
  c.restore(); }
function calendar(c, x, y, w, nOn, T, tStart, o = {}) { // 30 días, se tachan uno a uno
  const cols = 6, rows = 5, cw = w / cols, ch = cw * .78, h = rows * ch + 70;
  card(c, x, y, w + 30, h + 20, { band: C.red, seed: 911, draw: cc => {
    tx(cc, o.title || '30 CUOTAS DIARIAS', 0, -h / 2 + 12, { size: 30, f: 'ui', col: C.paper });
    for (let k = 0; k < 30; k++) { const cx = -w / 2 + (k % cols + .5) * cw, cy = -h / 2 + 70 + (Math.floor(k / cols) + .5) * ch;
      tx(cc, String(k + 1), cx, cy, { size: 30, f: 'ui', col: '#5C6075' });
      if (k < nOn) { const p = cl01((T - (tStart + k * (o.step ?? .1))) / .15); ln(cc, [[cx - cw * .3, cy - ch * .3], [cx + cw * .3, cy + ch * .3]], { w: 6, col: C.red, p, seed: 920 + k }); ln(cc, [[cx + cw * .3, cy - ch * .3], [cx - cw * .3, cy + ch * .3]], { w: 6, col: C.red, p, seed: 960 + k }); } } } }); }
function hipo(c, y = 330, k = 1) { tag(c, 'EJEMPLO HIPOTÉTICO', 540, y, { size: 28, bg: C.gold, sc: k }); }
function lender(c, T, x = 820, y = 1440, s = 1.0, o = {}) { person(c, x, y, s, { seed: 7, shirt: C.navy, flip: true, ...idle(T, 1), mouth: o.mouth || 'grin', armR: [1.3, .2], look: -1 }); tag(c, 'PRESTAMISTA', x, y + 50, { size: 24, bg: C.paper }); }
function scale2(c, x, y, s, T, a, b, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); // balanza: barras comparadas
  ln(c, [[0, -260], [0, 160]], { w: 8, straight: true, seed: 9700 }); shp(c, R4(-120, 160, 240, 30), C.ink, { sharp: true, line: false });
  const tilt = .25 * pr(T, b.t, .8, easeOutBack); c.save(); c.translate(0, -260); c.rotate(tilt); ln(c, [[-300, 0], [300, 0]], { w: 8, straight: true, seed: 9701 });
  for (const [sx, it] of [[-300, a], [300, b]]) { c.save(); c.translate(sx, 0); c.rotate(-tilt); ln(c, [[-60, 0], [0, 120], [60, 0]], { w: 3, straight: true, seed: 9702 + sx });
    shp(c, R4(-90, 120, 180, 20), it.col, { sharp: true, w: 4, lc: C.ink, seed: 9705 + sx }); pill(c, it.label, 0, 190, { size: 34, f: 'ui', col: it.pc, sc: pb(T, it.t) }); c.restore(); }
  c.restore(); c.restore(); }

// ================= escenas =================
// 1 · Gancho: parte 2 · $500.000 sin papeles → pagas $600.000 en un mes · «solo el 20 %»
if (has('gancho')) { const s = 'gancho', t_p = As(s, 'parte dos.'), t_5 = As(s, 'quinientos mil'), t_6 = As(s, 'seiscientos mil'), t_v = As(s, 'veinte por ciento');
  hit(.05, 10, 'stamp'); hit(t_p + .1, 12, 'stamp'); hit(t_5 + .2, 8, 'ping'); hit(t_6 + .2, 10, 'impact'); hit(t_v + .2, 12, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 940], [t_v, 940], [t_v + .6, 900]]), key(T, [[0, 1.0], [t_v, 1.0], [t_v + .6, 1.06]]) + .012 * Math.sin(L * 1.4));
    tx(c, 'GOTA A GOTA', 540, 190, { size: 110, col: C.red, sh: C.ink, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }) });
    stamp(c, 'PARTE 2', 540, 310, T, Math.min(t_p + .1, .4), { size: 70, col: C.navy, rot: -.05 });
    for (let k = 0; k < 6; k++) { const u = ((T * .9 + k / 6) % 1); drop(c, 160 + (k * 173) % 760, 400 + u * 420, 20, k % 2 ? C.red : C.gold, 930 + k); }
    for (let k = 0; k < 5; k++) { const u = pr(T, t_5 + k * .15, .7, easeOutQuint); if (u > 0) bill(c, lerp(760, 330, u), 1040 - Math.sin(u * Math.PI) * 160 + k * 12, .9, (k - 2) * .15 + u * .4, 940 + k * 3); }
    pill(c, 'TE PRESTAN $500.000', 540, 470, { size: 46, f: 'ui', col: C.gold, sc: pb(T, t_5) });
    pill(c, 'PAGAS $600.000 EN UN MES', 540, 570, { size: 42, f: 'ui', col: '#FFB4A6', sc: pb(T, t_6) });
    stamp(c, '«SOLO EL 20 %»', 540, 720, T, t_v + .2, { size: 70, col: C.red, rot: .04 });
    lender(c, T);
    person(c, 260, 1440, 1.0, { seed: 2, shirt: C.gold, ...idle(T), mouth: T > t_v ? 'o' : 'grin', brow: T > t_v ? 1 : 0, armR: [1.35, .1], look: 1 });
  }); }

// 2 · La cuenta: 20 % es AL MES → 791 % efectivo anual (Short: + usura 29,27 % y 27 veces)
if (has('cuenta')) { const s = 'cuenta', t_m = As(s, TK ? 'es al mes.' : 'es al mes.'), t_7 = As(s, 'setecientos noventa'), t_u = TK ? null : As(s, 'veintinueve coma'), t_27 = TK ? null : As(s, 'veintisiete veces');
  hit(t_m + .1, 12, 'stamp'); hit(t_7 + .3, 18, 'impact'); if (t_u) { hit(t_u + .2, 10, 'ping'); hit(t_27 + .2, 16, 'stamp'); }
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_7, 1.0], [t_7 + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'PERO ES AL MES', 540, 200, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .2), max: 1000 });
    // 12 meses que multiplican: 1,2 × 1,2 × …
    for (let k = 0; k < 12; k++) { const g = pb(T, Math.min(t_m, sec(s).t0 + .6) + k * .12); if (g <= 0) continue; const x = 160 + (k % 6) * 152, y = 360 + Math.floor(k / 6) * 120;
      c.save(); c.translate(x, y); c.scale(g, g); shp(c, R4(-62, -44, 124, 88), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 9600 + k }); tx(c, '×1,2', 0, 2, { size: 34, f: 'ui', col: C.red, sh: null }); c.restore(); }
    stamp(c, '791 % AL AÑO', 540, 690, T, t_7 + .3, { size: 100, col: C.red, rot: -.04 });
    tag(c, 'EFECTIVO ANUAL · (1,2¹² − 1)', 540, 820, { size: 28, bg: C.paper, sc: pb(T, t_7 + .8) });
    if (t_u) { pill(c, 'TASA MÁXIMA LEGAL (DIC.): 29,27 %', 540, 940, { size: 36, f: 'ui', col: C.gold, sc: pb(T, t_u) }); stamp(c, '27 VECES MÁS', 540, 1060, T, t_27 + .2, { size: 60, col: C.red, rot: .03 }); }
    person(c, 120, 1500, .5, { seed: 2, shirt: C.gold, ...idle(T), look: 1, mouth: 'o', brow: 1, sweat: T > t_7 ? T : 0 });
    src(c, TK ? 'Cálculo: 20 % mensual compuesto 12 meses' : 'Superfinanciera, Resolución 1908 de 2026 · usura dic. 29,27 % E.A.', 1200);
  }); }

// 3 · TikTok · Usura 29,27 % vs. 791 %: 27 veces (balanza)
if (has('usura')) { const s = 'usura', t_u = As(s, 'tasa de usura,'), t_2 = As(s, 'veintinueve coma'), t_27 = As(s, 'veintisiete veces');
  hit(t_u + .1, 10, 'stamp'); hit(t_2 + .2, 10, 'ping'); hit(t_27 + .2, 18, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_27, 1.0], [t_27 + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'LA TASA MÁXIMA LEGAL', 540, 200, { size: 80, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 }); tag(c, 'TASA DE USURA · DICIEMBRE 2026', 540, 310, { size: 28, bg: C.paper, sc: pb(T, t_u) });
    scale2(c, 540, 760, 1.0, T, { label: 'LEGAL: 29,27 %', col: C.green, pc: C.gold, t: t_2 }, { label: 'GOTA A GOTA: 791 %', col: C.red, pc: '#FFB4A6', t: t_27 - .4 }, pb(T, sec(s).t0 + .1));
    stamp(c, '27 VECES MÁS', 540, 1100, T, t_27 + .2, { size: 70, col: C.red, rot: -.03 });
    src(c, 'Superfinanciera, Resolución 1908 de 2026 · consumo y ordinario: usura 29,27 % E.A.', 1210);
  }); }

// 4 · TikTok · La bola de nieve: si se refinancia cada mes, $500.000 → $4.458.050 en un año
if (has('bola')) { const s = 'bola', t_e = As(s, 'Ejemplo hipotético:'), t_r = As(s, 'refinancian'), t_4 = As(s, 'cuatro millones');
  hit(t_e + .1, 12, 'stamp'); hit(t_r + .1, 10, 'impact'); hit(t_4 + .3, 18, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 940], [t_4, 940], [t_4 + .6, 980]]), key(T, [[0, 1.0], [t_4, 1.0], [t_4 + .6, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'LA BOLA DE NIEVE', 540, 200, { size: 90, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 }); hipo(c, 310);
    // barras mes a mes: 500.000 × 1,2^k
    const g = pr(T, t_r, Math.max(1.2, t_4 - t_r + .3), x => x), n = Math.floor(13 * g), MS = ['HOY', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'];
    ln(c, [[110, 1120], [970, 1120]], { w: 5, straight: true, seed: 9800 });
    for (let k = 0; k < n; k++) { const v = 500000 * Math.pow(1.2, k), h = 620 * v / 4458050, x = 140 + k * 64; c.fillStyle = k === 12 ? C.red : '#E7A39A'; c.fillRect(x, 1120 - h, 46, h); tx(c, MS[k], x + 23, 1150, { size: 16, f: 'ui', al: .7 }); }
    pill(c, '$500.000', 260, 1040, { size: 34, f: 'ui', col: C.gold, sc: pb(T, t_r) });
    if (T > t_4) { pill(c, '$4.458.050', 720, 420, { size: 70, f: 'ui', col: '#FFB4A6', sc: pb(T, t_4 + .2) }); burst(c, 900, 520, T, t_4 + .3, { R: 200, col: C.red }); }
    src(c, 'Cálculo: $500.000 × 1,2¹² · si cada mes se refinancia sin pagar', 1210);
    person(c, 120, 1500, .5, { seed: 2, shirt: C.gold, ...idle(T), look: 1, mouth: 'o', brow: 1, sweat: T > t_4 ? T : 0 });
  }); }

// 5 · Delito: cobrar por encima de la usura · art. 305 del Código Penal
if (has('delito')) { const s = 'delito', t_d = As(s, 'delito'), t_3 = As(s, 'trescientos cinco');
  hit(t_d + .2, 16, 'stamp'); hit(t_3 + .2, 12, 'impact');
  scene(s, TK ? 'wipe' : 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_d, 1.0], [t_d + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'OJO', 540, 200, { size: 120, col: C.red, sh: C.ink, sc: pb(T, sec(s).t0 - .3) });
    stamp(c, 'ES UN DELITO', 540, 380, T, t_d + .2, { size: 90, col: C.red, rot: -.05 });
    // libro del Código Penal genérico
    const g = pb(T, t_3 - .2); if (g > 0) { c.save(); c.translate(540, 700); c.scale(g, g); shp(c, R4(-230, -160, 460, 320), C.navy, { sharp: true, w: 6, lc: C.ink, seed: 9900 });
      shp(c, R4(-200, -130, 400, 260), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 9901 }); tx(c, 'CÓDIGO PENAL', 0, -70, { size: 40, f: 'ui', col: C.ink, sh: null });
      tx(c, 'ART. 305', 0, 10, { size: 70, f: 'ui', col: C.red, sh: null }); tx(c, 'USURA', 0, 80, { size: 34, f: 'ui', col: C.ink, sh: null }); c.restore(); }
    lender(c, T, 860, 1450, .7, { mouth: 'flat' });
    src(c, 'Ley 599 de 2000 (Código Penal), artículo 305', 1210);
  }); }

// 6 · TikTok · La salida: banco, cooperativa vigilada o entidad regulada · si te amenazan, denuncia
if (has('salida')) { const s = 'salida', t_b = As(s, 'un banco,'), t_c = As(s, 'cooperativa vigilada'), t_e = As(s, 'entidad regulada.'), t_d = As(s, 'denuncia.');
  hit(t_b + .1, 8, 'ping'); hit(t_c + .1, 8, 'ping'); hit(t_e + .1, 8, 'ping'); hit(t_d + .1, 14, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, 1.0 + .012 * Math.sin(L));
    tx(c, 'ANTES DE CAER AHÍ', 540, 200, { size: 86, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    [['BANCO', t_b, C.goldL], ['COOPERATIVA VIGILADA', t_c, C.lav], ['ENTIDAD REGULADA', t_e, '#CFE8D5']].forEach(([w, t, col], k) => { const g = pb(T, t - .1); if (g <= 0) return;
      c.save(); c.translate(540, 400 + k * 150); c.rotate((k - 1) * .02); c.scale(g, g); shp(c, R4(-320, -55, 640, 110), col, { w: 5, lc: C.ink, seed: 9950 + k }); tx(c, '✓ ' + w, 0, 4, { size: 44, f: 'ui', col: C.ink, sh: null, max: 600 }); c.restore(); });
    stamp(c, 'SI TE AMENAZAN, DENUNCIA', 540, 900, T, t_d + .1, { size: 54, col: C.red, rot: -.03 });
    person(c, 540, 1480, .7, { seed: 2, shirt: C.gold, ...idle(T), mouth: 'smile', armR: [2.4, .4] });
  }); }

// 7 · Cierre (noche): ¿te ofrecieron un gota a gota?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Alguna vez'), t_c = As(s, 'Cuéntalo'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .1, 16, 'stamp'); hit(t_c + .1, 10, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 420 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿ALGUNA VEZ TE OFRECIERON', 540, 360, { size: 60, col: C.chalk, sh: C.goldD, sc: pb(T, t_q), max: 1000 });
    tx(c, 'UN GOTA A GOTA?', 540, 470, { size: 90, col: C.gold, sh: null, sc: pb(T, t_q + .3), max: 1000 });
    tx(c, 'CUÉNTALO EN LOS COMENTARIOS', 540, 600, { size: 42, col: C.lav, sh: null, clipP: pr(T, t_c, .6, easeIO), max: 1000 });
    for (let k = 0; k < 5; k++) { const u = ((T * .7 + k / 5) % 1); drop(c, 250 + k * 140, 700 + u * 380, 18, k % 2 ? C.red : C.gold, 9990 + k); }
    const ke = pr(T, t_end + .15, .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1380, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); tx(c, 'TITÁN HOLDING', 540, 1450, { size: 50, col: C.gold, sh: null, al: ke }); }
  }, true); }

function cover(c) { const t = As('cuenta', 'setecientos noventa'); const k = SC.findIndex(x => x.id === 'cuenta'); drawScene(c, SC[k], Math.min(t + 1.4, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('gota-a-gota-2', cover);
