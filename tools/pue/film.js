// TITÁN · Línea B · «Cada puente te sale más caro de lo que crees» · Short (sh) y TikTok (tk) · kit híbrido
// Festivos 2026 (Ley 51 de 1983, Ley Emiliani; Pascua 5 abr 2026): 18 festivos, 15 fines de semana largos. Gasto por puente: EJEMPLO HIPOTÉTICO.
// Salario mínimo 2026: $1.750.905 (Decreto 0159 de 2026).
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const FEST = [[0, 1], [0, 12], [2, 23], [3, 2], [3, 3], [4, 1], [4, 18], [5, 8], [5, 15], [5, 29], [6, 20], [7, 7], [7, 17], [9, 12], [10, 2], [10, 16], [11, 8], [11, 25]];   // [mes 0-11, día]
const MES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
const isF = (m, d) => FEST.some(([a, b]) => a === m && b === d);
const dow = (m, d) => (new Date(2026, m, d).getDay() + 6) % 7;   // 0 = lunes
const dim = m => new Date(2026, m + 1, 0).getDate();
// ¿el día es parte de un fin de semana largo? (festivo pegado a sábado/domingo, o sábado/domingo pegado a festivo)
function inBridge(m, d) { const t = new Date(2026, m, d), w = (t.getDay() + 6) % 7, f = (k) => { const u = new Date(2026, m, d + k); return isF(u.getMonth(), u.getDate()) && u.getFullYear() === 2026; };
  if (isF(m, d)) return w === 0 || w === 4 || (w === 3 && f(1));
  if (w === 5) return f(-1) || f(2); if (w === 6) return f(1) || f(-2); return false; }
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function miniMonth(c, m, x, y, k, T, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-140, -100, 280, 200), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 1500 + m }); tx(c, MES[m], 0, -78, { size: 24, f: 'ui', col: C.ink });
  const n = dim(m), off = dow(m, 1); for (let d = 1; d <= n; d++) { const i = off + d - 1, cx0 = -120 + (i % 7) * 34, cy0 = -58 + Math.floor(i / 7) * 26, f = isF(m, d), b = o.bridges && inBridge(m, d);
    c.fillStyle = f ? C.red : b ? C.gold : (i % 7 >= 5 ? '#DCD6C6' : '#EFEBE2'); c.fillRect(cx0, cy0, 30, 22); }
  c.restore(); }
function weekRow(c, x, y, w, labels, hl) { const cw = w / 7; labels.forEach((l, i) => { const col = hl[i] || (i >= 5 ? '#DCD6C6' : C.paper); shp(c, R4(x + i * cw, y, cw - 8, 110), col, { sharp: true, w: 4, lc: C.ink, seed: 1600 + i }); tx(c, l, x + i * cw + cw / 2 - 4, y + 55, { size: 40, f: 'ui', col: C.ink }); }); }
function coin(c, x, y, r, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); shp(c, blob(0, 0, r, r, 1700, { n: 22, amp: .03 }), C.gold, { w: 4, lc: C.ink, seed: 1700 }); tx(c, '$', 0, 3, { size: r * 1.1, col: C.ink, sh: null }); c.restore(); }
function spendIcon(c, kind, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'plato') { shp(c, blob(0, 10, 70, 30, 1801, { n: 24, amp: .03 }), C.paper, { w: 4, lc: C.ink, seed: 1801 }); shp(c, blob(-14, -4, 26, 16, 1802), '#D9604F', { w: 3, lc: C.ink, seed: 1802 }); shp(c, blob(20, 0, 20, 12, 1803), C.green, { w: 3, lc: C.ink, seed: 1803 }); }
  else if (kind === 'moto') { shp(c, R4(-40, -60, 80, 60), C.red, { sharp: true, w: 4, lc: C.ink, seed: 1811 }); for (const wx of [-40, 40]) { shp(c, blob(wx, 30, 22, 22, 1812 + wx), C.ink, { line: false }); } ln(c, [[-40, 30], [0, 10], [40, 30]], { w: 7, seed: 1814 }); }
  else if (kind === 'gas') { shp(c, R4(-36, -70, 72, 130), C.navy, { sharp: true, w: 4, lc: C.ink, seed: 1821 }); shp(c, R4(-24, -56, 48, 34), '#DCEFF5', { sharp: true, w: 3, lc: C.ink, seed: 1822 }); ln(c, [[36, -30], [64, -10], [60, 40]], { w: 6, seed: 1823 }); }
  else if (kind === 'peaje') { shp(c, R4(-60, -60, 40, 120), C.goldL, { sharp: true, w: 4, lc: C.ink, seed: 1831 }); for (let k = 0; k < 4; k++) shp(c, R4(-20 + k * 26, -20, 26, 16), k % 2 ? C.red : C.paper, { sharp: true, w: 3, lc: C.ink, seed: 1832 + k }); }
  else if (kind === 'antojo') { shp(c, [[-26, -10], [26, -10], [0, 70]], '#C9A86A', { w: 4, lc: C.ink, seed: 1841 }); shp(c, blob(0, -30, 32, 28, 1842), C.lav, { w: 4, lc: C.ink, seed: 1842 }); }
  else { shp(c, R4(-46, -40, 92, 90), C.vio, { sharp: true, w: 4, lc: C.ink, seed: 1851 }); ln(c, [[-20, -40], [-20, -66], [20, -66], [20, -40]], { w: 5, seed: 1852 }); }
  c.restore(); }
function bridge(c, x, y, w, p = 1) { ln(c, [[x - w / 2, y], [x + w / 2, y]], { w: 10, p, straight: true, seed: 1901 }); const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([x - w / 2 + w * u, y - Math.sin(u * Math.PI) * w * .22]); } ln(c, pts, { w: 7, col: C.goldD, p, seed: 1902 });
  for (let i = 1; i < 8; i++) { const u = i / 8, px = x - w / 2 + w * u; if (u <= p) ln(c, [[px, y], [px, y - Math.sin(u * Math.PI) * w * .22]], { w: 3, straight: true, seed: 1903 + i }); } }
function jar(c, x, y, s, fill, label, col) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-90, -230, 180, 230), 'rgba(220,239,245,.55)', { sharp: true, w: 5, lc: C.ink, seed: 1950 + (col ? 1 : 0) });
  if (fill > 0) shp(c, R4(-84, -6 - 216 * fill, 168, 216 * fill), col || C.gold, { sharp: true, line: false }); ln(c, [[-100, -230], [100, -230]], { w: 8, straight: true, seed: 1955 }); c.restore(); if (label) tag(c, label, x, y + 40 * s, { size: 26, bg: C.goldL }); }

// ================= escenas =================
// 1 · Gancho: el calendario 2026 con 18 festivos y 15 fines de semana largos
if (has('gancho')) { const s = 'gancho', t_18 = As(s, 'dieciocho festivos'), t_15 = As(s, 'quince fines de semana'), t_c = As(s, 'más caro');
  hit(.05, 10, 'stamp'); hit(t_18 + .1, 14, 'impact'); hit(t_15 + .1, 14, 'impact'); hit(t_c + .1, 18, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * 1.2));
    tx(c, 'TU PUENTE CUESTA', 540, 165, { size: 80, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'MÁS DE LO QUE CREES', 540, 250, { size: 60, col: C.red, sh: null, clipP: pr(T, .1, .6, easeIO), max: 1000 });
    for (let m = 0; m < 12; m++) miniMonth(c, m, 225 + (m % 3) * 315, 400 + Math.floor(m / 3) * 215, pb(T, -.8 + m * .04), T, { bridges: T > t_15 });
    pill(c, '18 FESTIVOS', 300, 1290, { size: 46, f: 'ui', sc: pb(T, t_18), col: '#FFB4A6' });
    pill(c, '15 PUENTES', 780, 1290, { size: 46, f: 'ui', sc: pb(T, t_15) });
    if (T > t_c) { stamp(c, '¿Y LA PLATA?', 540, 820, T, t_c + .1, { size: 90, col: C.red, rot: -.05 }); for (let k = 0; k < 8; k++) { const u = pr(T, t_c + k * .08, 1.2, x => x); if (u > 0 && u < 1) coin(c, 540 + Math.cos(k * 2.1) * 400 * u, 820 + Math.sin(k * 2.1) * 300 * u + 300 * u * u, 26, u * 8); } }
    src(c, 'Festivos 2026 en Colombia: Ley 51 de 1983 (Ley Emiliani) · rojo = festivo · dorado = fin de semana largo', 1400);
  }); }

// 2 · TikTok · Ley Emiliani: el festivo pasa al lunes
if (has('emiliani')) { const s = 'emiliani', t_y = As(s, 'mil novecientos ochenta y tres,'), t_l = As(s, 'para el lunes.'), t_p = As(s, 'tantos puentes.');
  hit(t_y + .1, 10, 'impact'); hit(t_l + .1, 14, 'impact'); hit(t_p + .1, 12, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '¿POR QUÉ TANTOS?', 540, 190, { size: 88, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    card(c, 540, 360, 760, 130, { sc: pb(T, t_y - .2), band: C.navy, seed: 2001, draw: (cc) => { tx(cc, 'LEY 51 DE 1983', 0, -32, { size: 30, f: 'ui', col: C.chalk }); tx(cc, '«Ley Emiliani»', 0, 32, { size: 44, f: 'hand', col: C.ink, sh: null }); } });
    const mv = pr(T, t_l - .5, .9, easeIO), hl = ['', '', '', '', '', '', '']; const xF = lerp(3, 0, mv);
    weekRow(c, 90, 620, 900, ['L', 'M', 'M', 'J', 'V', 'S', 'D'], { 0: mv > .95 ? C.red : null, 5: T > t_l + .4 ? C.gold : null, 6: T > t_l + .4 ? C.gold : null });
    const fx = 90 + xF * (900 / 7) + 60, fy = 600 - Math.sin(mv * Math.PI) * 160; if (mv < 1) { shp(c, R4(fx - 55, fy - 10, 110, 70), C.red, { sharp: true, w: 4, lc: C.ink, seed: 2010 }); tx(c, 'FESTIVO', fx, fy + 25, { size: 20, f: 'ui', col: C.paper }); }
    if (T > t_l - .5) arrow(c, [90 + 3 * 900 / 7 + 60, 560], [150, 560], pr(T, t_l - .5, .7), { col: C.red, bend: 80, w: 7 });
    if (T > t_l + .3) { ln(c, [[90 + 5 * 900 / 7, 760], [990, 760]], { w: 8, col: C.gold, p: pr(T, t_l + .3, .4), seed: 2020 }); ln(c, [[90, 760], [210, 760]], { w: 8, col: C.gold, p: pr(T, t_l + .3, .4), seed: 2021 }); tag(c, 'FIN DE SEMANA DE 3 DÍAS', 540, 830, { size: 32, bg: C.goldL, sc: pb(T, t_l + .4) }); }
    if (T > t_p) stamp(c, 'PUENTE', 540, 1000, T, t_p + .1, { size: 96, col: C.goldD, rot: -.04 });
    for (let k = 0; k < 3; k++) person(c, 300 + k * 240, 1340, .45, { seed: 20 + k, shirt: [YOU, C.lav, C.vio][k], ...idle(T, k), look: k - 1, mouth: T > t_p ? 'grin' : 'smile', jump: T > t_p ? Math.max(0, Math.sin((T - t_p) * 8 + k)) * 30 * Math.exp(-(T - t_p)) : 0 });
    src(c, 'Ley 51 de 1983: varios festivos se trasladan al lunes siguiente', 1400);
  }); }

// 3 · Gastos que no son el paseo
if (has('gastos')) { const s = 'gastos', K = TK ? [['almuerzo', 'plato', 'ALMUERZO'], ['domicilio,', 'moto', 'DOMICILIO'], ['gasolina,', 'gas', 'GASOLINA'], ['peajes,', 'peaje', 'PEAJES'], ['antojo', 'antojo', 'ANTOJO'], ['ya que estamos.', 'bolsa', '«YA QUE ESTAMOS»']]
    : [['almuerzo', 'plato', 'ALMUERZO'], ['domicilio,', 'moto', 'DOMICILIO'], ['gasolina,', 'gas', 'GASOLINA'], ['peajes', 'peaje', 'PEAJES'], ['ya que estamos.', 'bolsa', '«YA QUE ESTAMOS»']];
  const t_p = As(s, 'paseo'), tk = K.map(([w]) => As(s, w)); hit(t_p + .1, 8, 'ping'); tk.forEach((t, i) => hit(t + .05, i === K.length - 1 ? 16 : 8, i === K.length - 1 ? 'stamp' : 'impact'));
  scene(s, TK ? 'whip' : 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'NO ES SOLO EL PASEO', 540, 190, { size: 80, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    K.forEach(([, ic, lab], i) => { const k = pb(T, tk[i] - .1); if (k <= 0) return; const x = 200 + (i % 3) * 340, y = 430 + Math.floor(i / 3) * 330; c.save(); c.translate(x, y); c.scale(k, k);
      shp(c, blob(0, 0, 130, 120, 2100 + i, { n: 26, amp: .05 }), i === K.length - 1 ? C.goldL : C.paper, { w: 4, lc: C.ink, seed: 2100 + i }); spendIcon(c, ic, 0, -10, 1); c.restore();
      tag(c, lab, x, y + 150, { size: 24, bg: i === K.length - 1 ? C.gold : C.paper, sc: k, seed: 2120 + i });
      const u = pr(T, tk[i] + .2, 1.0, x => x); if (u > 0 && u < 1) { c.save(); c.globalAlpha = 1 - u; tx(c, '−$', x + 90, y - 80 - u * 90, { size: 46, col: C.red, sh: null }); c.restore(); } });
    const lost = tk.filter(t => T > t).length; person(c, 540, 1350, .5, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: lost >= K.length ? 'o' : 'smile', brow: lost >= 3 ? 1 : 0, sweat: lost >= K.length ? T : 0,
      prop: (cc, hL, hR) => { shp(cc, R4(hR[0] - 6, hR[1] - 18, 70 * (1 - lost / (K.length + 2)) + 20, 44), '#7A4E2B', { sharp: true, w: 4, lc: C.ink, seed: 2150 }); } });
  }); }

// 4 · La cuenta de ejemplo: 200.000 × 15 = 3.000.000
if (has('cuenta')) { const s = 'cuenta', t_e = TK ? As(s, 'cuenta de ejemplo:') : As(s, 'Ejemplo:'), t_2 = As(s, 'doscientos mil pesos'), t_15 = As(s, 'quince puentes'), t_3 = As(s, 'tres millones'), t_s = TK ? null : As(s, 'dos salarios mínimos.');
  hit(t_e + .1, 8, 'ping'); hit(t_2 + .1, 10, 'impact'); hit(t_15 + .1, 10, 'impact'); hit(t_3 + .1, 18, 'stamp'); if (t_s) hit(t_s + .1, 14, 'impact');
  scene(s, TK ? 'iris' : 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_3, 1.0], [t_3 + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'HAGAMOS LA CUENTA', 540, 190, { size: 84, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'EJEMPLO HIPOTÉTICO', 540, 290, { size: 30, bg: '#FFD3CB', sc: pb(T, t_e) });
    pill(c, '$200.000', 300, 440, { size: 56, f: 'ui', sc: pb(T, t_2), top: 'POR PUENTE', topc: C.ink });
    tx(c, '×', 540, 440, { size: 90, col: C.ink, sc: pb(T, t_15 - .2) });
    pill(c, '15', 760, 440, { size: 56, f: 'ui', sc: pb(T, t_15), top: 'PUENTES', topc: C.ink });
    // 15 monedas que caen en una pila
    for (let k = 0; k < 15; k++) { const t = t_15 + k * .09, u = pr(T, t, .45, easeIn); if (u <= 0) continue; coin(c, 300 + (k % 5) * 120, lerp(520, 760 + Math.floor(k / 5) * -60, u), 44, u * 3 + k); }
    if (T > t_3) { pill(c, '$3.000.000 AL AÑO', 540, 990, { size: 70, f: 'ui', sc: pb(T, t_3), col: '#FFB4A6' }); burst(c, 540, 990, T, t_3 + .1, { R: 260, col: C.red }); }
    if (t_s && T > t_s) stamp(c, 'CASI 2 SALARIOS MÍNIMOS', 540, 1170, T, t_s + .1, { size: 50, col: C.red, rot: -.03 });
    person(c, 960, 1345, .42, { seed: 7, shirt: C.vio, ...idle(T), look: -1, mouth: T > t_3 ? 'o' : 'smile', brow: T > t_3 ? 1 : 0 });
    src(c, TK ? 'Cifras de ejemplo, no son un promedio medido' : 'Cifras de ejemplo · salario mínimo 2026: $1.750.905 (Decreto 0159 de 2026)', 1400);
  }); }

// 5 · TikTok · Casi dos salarios mínimos, y casi nadie lo anota
if (has('salario')) { const s = 'salario', t_s = As(s, 'dos salarios mínimos.'), t_n = As(s, 'casi nadie lo anota.');
  hit(t_s + .1, 16, 'stamp'); hit(t_n + .1, 12, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'ESO ES CASI…', 540, 190, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    const f = pr(T, t_s - .2, 1.2, easeIO) * 1.71; [0, 1].forEach(i => { const fi = cl01(f - i); card(c, 300 + i * 480, 560, 400, 260, { sc: pb(T, t_s - .4 + i * .2), seed: 2201 + i, band: C.navy, draw: (cc) => { tx(cc, 'SALARIO MÍNIMO', 0, -96, { size: 24, f: 'ui', col: C.chalk });
      shp(cc, R4(-170, -40, 340 * fi, 150), C.gold, { sharp: true, line: false }); tx(cc, '$1.750.905', 0, 40, { size: 44, f: 'ui', col: C.ink }); } }); });
    if (T > t_s + .6) stamp(c, '1,7 SALARIOS', 540, 790, T, t_s + .6, { size: 70, col: C.red, rot: -.04 });
    // libreta vacía: casi nadie lo anota
    const kn = pb(T, t_n - .2); if (kn > 0) { c.save(); c.translate(360, 1080); c.rotate(-.05); c.scale(kn, kn); shp(c, R4(-150, -130, 300, 260), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 2230 });
      for (let k = 0; k < 5; k++) ln(c, [[-120, -80 + k * 44], [120, -80 + k * 44]], { w: 2, col: '#9FB4D8', straight: true, seed: 2231 + k }); tx(c, '¿GASTOS DEL PUENTE?', 0, -105, { size: 22, f: 'ui', col: C.ink }); tx(c, '?', 0, 30, { size: 120, col: C.vio, sh: null }); c.restore(); }
    person(c, 780, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_n ? 'flat' : 'o', brow: 1 });
    src(c, 'Salario mínimo 2026: $1.750.905 (Decreto 0159 de 2026) · $3.000.000 ÷ $1.750.905 = 1,71', 1400);
  }); }

// 6 · TikTok · Decidir antes: tope y apartar ese mismo día
if (has('tope')) { const s = 'tope', t_n = As(s, 'no descansar.'), t_d = As(s, 'decidir antes:'), t_t = As(s, 'ponle un tope'), t_a = As(s, 'apártalo');
  hit(t_n + .1, 8, 'ping'); hit(t_d + .1, 12, 'impact'); hit(t_t + .1, 12, 'impact'); hit(t_a + .1, 14, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'DECIDE ANTES', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    tag(c, 'DESCANSAR SÍ', 540, 300, { size: 32, bg: C.green, col: C.paper, sc: pb(T, t_n) });
    const spent = pr(T, t_t + .3, 1.6) * .7; jar(c, 320, 1080, 1.2, .9 - spent * .9 * .75, 'PUENTE', C.lav);
    if (T > t_t) { ln(c, [[190, 1080 - 276 * .35], [450, 1080 - 276 * .35]], { w: 6, col: C.red, p: pr(T, t_t, .4), seed: 2301, straight: true }); tag(c, 'TOPE', 500, 1080 - 276 * .35, { size: 28, bg: '#FFD3CB', sc: pb(T, t_t + .1) }); }
    const sv = pr(T, t_a, 1.2); jar(c, 780, 1080, 1.2, sv * .45, 'APARTADO', C.gold);
    if (T > t_a) { for (let k = 0; k < 5; k++) { const u = pr(T, t_a + k * .15, .6, x => x); if (u > 0 && u < 1) coin(c, lerp(400, 760, u), 760 - Math.sin(u * Math.PI) * 180, 30, u * 6); } tag(c, 'ESE MISMO DÍA', 780, 560, { size: 30, bg: C.goldL, sc: pb(T, t_a + .3) }); }
  }); }

// 7 · TikTok · El puente también trabaja para ti
if (has('invertir')) { const s = 'invertir', t_p = As(s, 'separas'), t_i = As(s, 'invertir,'), t_t = As(s, 'trabaja para ti.');
  hit(t_p + .1, 10, 'impact'); hit(t_i + .1, 10, 'impact'); hit(t_t + .1, 14, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'Y SI UNA PARTE…', 540, 190, { size: 88, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    bridge(c, 540, 1060, 860, pr(T, sec(s).t0, 1.2, easeIO));
    tag(c, 'AHORRAR', 330, 420, { size: 34, bg: C.goldL, sc: pb(T, t_p) }); tag(c, 'O INVERTIR', 750, 420, { size: 34, bg: C.lav, sc: pb(T, t_i) });
    // pila de monedas que crece sobre el puente
    const g = pr(T, t_p, Math.max(1.5, t_t - t_p + .5)); for (let k = 0; k < Math.round(g * 8); k++) coin(c, 540, 1010 - k * 26, 42, 0);
    if (T > t_t) stamp(c, 'EL PUENTE TRABAJA PARA TI', 540, 640, T, t_t + .1, { size: 46, col: C.goldD, rot: -.03 });
    person(c, 300, 1050, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'smile', walk: T < t_p ? T * 8 : undefined });
    src(c, 'Ahorrar o invertir es una decisión personal: haz tu propia cuenta', 1400);
  }); }

// 8 · Cierre (noche): ¿cuánto se te va en un puente?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Cuánto se te va'), t_c = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  const t_n = TK ? null : As(s, 'no descansar:'), t_t = TK ? null : As(s, 'ponle un tope'), t_a = TK ? null : As(s, 'apártalo.');
  hit(t_q + .1, 14, 'stamp'); if (!TK) { hit(t_n + .1, 8, 'ping'); hit(t_t + .1, 10, 'impact'); hit(t_a + .1, 10, 'impact'); } sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (!TK) { tx(c, 'DESCANSA, PERO', 540, 220, { size: 76, col: C.chalk, sh: C.goldD, clipP: pr(T, t_n - .3, .6, easeIO) }); [['PONLE TOPE', t_t, 330], ['APARTA LO QUE SOBRE', t_a, 750]].forEach(([w, t, x]) => tag(c, w, x, 320, { size: 30, bg: C.goldL, sc: pb(T, t) })); }
    else tx(c, 'TU TURNO', 540, 240, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO) });
    INKC = C.chalk; bridge(c, 540, 1180, 800, 1); INKC = C.chalk;
    [[340, YOU, 1], [560, C.lav, -1], [760, C.vio, 1]].forEach(([x, sh, lk], i) => person(c, x, 1170, .42, { seed: 70 + i, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile' }));
    const kq = pb(T, t_q - .3); if (kq > 0) card(c, 540, 620 + 8 * Math.sin(T * 1.7), 900, 290, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 2450, draw: (cc) => { tx(cc, 'CUÉNTAME EN LOS COMENTARIOS', 0, -110, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Cuánto se te va a ti', 0, -10, { size: 62, f: 'hand', col: C.ink, sh: null }); tx(cc, 'en un puente?', 0, 68, { size: 62, f: 'hand', col: C.goldD, sh: null }); } });
    const ke = pr(T, Math.max(t_c, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'crees.'); drawScene(c, SC[k], Math.min(t + .6, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('puentes-festivos', cover);
