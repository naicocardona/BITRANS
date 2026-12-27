// TITÁN · «Las 10 más grandes del mundo hace 20 años: solo una sigue arriba» · Short (sh) y TikTok (tk) · kit híbrido
// Datos: Wikipedia, «List of public corporations by market capitalization»: 4.º trim. 2006 (Financial Times) y 3.er trim. 2026 (al 1 oct 2026, CompaniesMarketCap).
// Citigroup: TARP, 45.000 millones de dólares (Tesoro de EE. UU., 2008). Valores en miles de millones de US$.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const L06 = [['ExxonMobil', 'EE. UU.', 447, 'oil'], ['General Electric', 'EE. UU.', 384, 'fab'], ['Microsoft', 'EE. UU.', 294, 'tec'], ['Citigroup', 'EE. UU.', 274, 'bank'], ['Gazprom', 'RUSIA', 271, 'oil'],
  ['ICBC', 'CHINA', 255, 'bank'], ['Toyota', 'JAPÓN', 241, 'fab'], ['Bank of America', 'EE. UU.', 240, 'bank'], ['Royal Dutch Shell', 'P. BAJOS / R. U.', 226, 'oil'], ['BP', 'R. UNIDO', 219, 'oil']];
const L26 = [['Nvidia', 'EE. UU.', 5514], ['Apple', 'EE. UU.', 4860], ['Alphabet', 'EE. UU.', 4167], ['Microsoft', 'EE. UU.', 3808], ['Amazon', 'EE. UU.', 2687],
  ['TSMC', 'TAIWÁN', 2366], ['SpaceX', 'EE. UU.', 1987], ['Meta', 'EE. UU.', 1847], ['Broadcom', 'EE. UU.', 1676], ['Tesla', 'EE. UU.', 1401]];
const num = v => v.toLocaleString('es-CO');
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// iconos de sector, chiquitos
function icon(c, kind, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  if (kind === 'oil') { shp(c, R4(-16, -22, 32, 44), '#3B4466', { sharp: true, w: 3, lc: C.ink, seed: 701 }); ln(c, [[-16, -6], [16, -6]], { w: 3, straight: true, seed: 702 }); ln(c, [[-16, 8], [16, 8]], { w: 3, straight: true, seed: 703 }); }
  else if (kind === 'bank') { shp(c, [[-24, -8], [0, -26], [24, -8]], C.goldL, { w: 3, lc: C.ink, seed: 711 }); for (const k of [-14, 0, 14]) shp(c, R4(k - 4, -6, 8, 24), C.paper, { sharp: true, w: 2.5, lc: C.ink, seed: 712 + k }); shp(c, R4(-26, 18, 52, 6), C.ink, { sharp: true, line: false }); }
  else if (kind === 'fab') { shp(c, [[-26, 24], [-26, -4], [-10, 6], [-10, -4], [6, 6], [6, -24], [18, -24], [18, 24]], '#A8743F', { sharp: true, w: 3, lc: C.ink, seed: 721 }); }
  else { shp(c, R4(-22, -16, 44, 30), C.navy, { sharp: true, w: 3, lc: C.ink, seed: 731 }); shp(c, R4(-28, 14, 56, 6), C.ink, { sharp: true, line: false }); tx(c, '</>', 0, -1, { size: 14, f: 'ui', col: C.gold }); }
  c.restore(); }
// fila de ranking con barra: rank, nombre, país, barra proporcional
const RY0 = 330, RH = 78, BX0 = 470, BX1 = 960;
function row(c, i, name, ctry, v, vmax, k, o = {}) { if (k <= 0) return; const y = RY0 + i * RH; c.save(); c.globalAlpha = o.al ?? 1; c.translate(lerp(-300, 0, easeOutQuint(Math.min(1, k * 1.4))), 0);
  shp(c, blob(70, y, 24, 24, 800 + i, { n: 18, amp: .05 }), o.hl ? C.gold : C.navy, { w: 3, lc: C.ink, seed: 800 + i }); tx(c, String(i + 1), 70, y + 2, { size: 26, f: 'ui', col: o.hl ? C.ink : C.gold });
  if (o.icon) icon(c, o.icon, 128, y, .8);
  tx(c, name, o.icon ? 160 : 112, y - 8, { size: 34, f: 'ui', col: o.hl ? C.goldD : C.ink, align: 'left', max: 290 }); tx(c, ctry, o.icon ? 160 : 112, y + 22, { size: 17, f: 'ui', col: C.ink, al: .55, align: 'left' });
  const w = (BX1 - BX0) * v / vmax * cl01(k); shp(c, R4(BX0, y - 18, Math.max(6, w), 36), o.hl ? C.gold : (o.col || C.lav), { sharp: true, w: 3, lc: C.ink, seed: 820 + i });
  if (k > .6) tx(c, num(v), Math.min(BX0 + w + 14, 1000), y + 1, { size: 24, f: 'ui', col: C.ink, align: o.vin ? 'right' : 'left', al: .85 });
  c.restore(); }
function xmark(c, x, y, p, s = 1) { if (p <= 0) return; ln(c, [[x - 30 * s, y - 24 * s], [x + 30 * s, y + 24 * s]], { w: 8, col: C.red, p: cl01(p * 2), seed: 901 }); ln(c, [[x + 30 * s, y - 24 * s], [x - 30 * s, y + 24 * s]], { w: 8, col: C.red, p: cl01(p * 2 - 1), seed: 902 }); }
function moneyBag(c, x, y, s, label) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, blob(0, 20, 80, 70, 951, { n: 26, amp: .05 }), '#C9A86A', { w: 5, lc: C.ink, seed: 951 });
  shp(c, [[-26, -50], [26, -50], [14, -30], [-14, -30]], '#C9A86A', { w: 5, lc: C.ink, seed: 952 }); ln(c, [[-30, -32], [30, -32]], { w: 6, straight: true, seed: 953 }); tx(c, '$', 0, 28, { size: 70, col: C.ink, sh: null }); c.restore();
  if (label) tag(c, label, x, y + 120 * s, { size: 26, bg: C.goldL }); }
function tower(c, x, y, w, h, col, seed, crack = 0) { shp(c, R4(x - w / 2, y - h, w, h), col, { sharp: true, w: 4, lc: C.ink, seed });
  const nx = Math.max(1, Math.floor(w / 34)), ny = Math.max(1, Math.floor(h / 46)); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) c.fillStyle = 'rgba(220,239,245,.8)', c.fillRect(x - w / 2 + 10 + i * (w - 14) / nx, y - h + 12 + j * (h - 16) / ny, (w - 14) / nx - 8, (h - 16) / ny - 12);
  if (crack > 0) ln(c, [[x - 8, y - h], [x + 10, y - h * .7], [x - 6, y - h * .45], [x + 12, y - h * .2], [x, y]], { w: 6, col: C.red, p: crack, seed: seed + 5 }); }

// ================= escenas =================
// 1 · Gancho: las 10 de 2006 en tarjetas; 9 se tachan, sólo Microsoft queda
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'del mundo'), t_h = As(s, 'hoy solo una'), t_t = As(s, 'top diez.'), t_u = As(s, 'Una sola.');
  hit(.05, 10, 'stamp'); hit(t_m + .1, 8, 'ping'); hit(t_h + .1, 14, 'impact'); hit(t_t + .2, 10, 'impact'); hit(t_u + .1, 18, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * 1.2));
    tx(c, 'LAS 10 MÁS GRANDES', 540, 165, { size: 74, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'DEL MUNDO EN 2006', 540, 250, { size: 58, col: C.goldD, sh: null, clipP: pr(T, .1, .6, easeIO), max: 1000 });
    L06.forEach(([n, ct, v, ic], i) => { const col = i % 2, rw = Math.floor(i / 2), x = 290 + col * 500, y = 400 + rw * 150, k = pb(T, -.4 + i * .05); if (k <= 0) return;
      const dead = i !== 2, px = pr(T, t_h + .1 + (i > 2 ? i - 1 : i) * .14, .35), fall = dead ? pr(T, t_u + .75, .9, easeIn) : 0;
      c.save(); c.translate(x, y + fall * 900); c.rotate(dead ? fall * (col ? .6 : -.6) : 0); c.scale(k * (!dead && T > t_u ? 1 + .06 * Math.sin(T * 6) : 1), k);
      card(c, 0, 0, 440, 120, { bg: !dead && T > t_h ? C.goldL : C.paper, seed: 840 + i, draw: (cc) => { icon(cc, ic, -170, 0, 1.1); tx(cc, n, 30, -10, { size: 36, f: 'ui', col: C.ink, max: 330 }); tx(cc, ct, 30, 30, { size: 18, f: 'ui', col: C.ink, al: .6 }); } });
      if (dead) { c.save(); c.globalAlpha = .35 * px; c.fillStyle = C.paper; c.fillRect(-220, -60, 440, 120); c.restore(); xmark(c, 170, 0, px, .8); }
      c.restore(); });
    if (T > t_u) { ring(c, 290, 550, 250, 80, pr(T, t_u, .5), { w: 9 }); stamp(c, 'SOLO 1 SIGUE ARRIBA', 500, 1280, T, t_u + .1, { size: 56, col: C.red, rot: -.04 }); }
    person(c, 1000, 1345, .4, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_h ? 'o' : 'smile', brow: T > t_h ? 1 : 0 });
    src(c, 'Financial Times vía Wikipedia (fin de 2006) y CompaniesMarketCap (1 oct. 2026) · valor en bolsa', 1400);
  }); }

// 2 · 2006: petróleo, bancos y fábricas (ranking con barras)
if (has('antes')) { const s = 'antes', t_p = As(s, 'el petróleo'), t_b = As(s, 'los bancos');
  const names = TK ? ['Exxon,', 'General Electric,', 'Microsoft,', 'Citigroup,', 'Gazprom,', 'bancos chinos,', 'Toyota', null, 'petroleras europeas.', null] : null;
  const tr = []; if (TK) { let last = sec(s).t0; names.forEach((n, i) => { const t = n ? As(s, n) : last + .3; tr.push(t); last = t; }); }
  else { const a = As(s, 'Exxon,'), b = sec(s).t1; L06.forEach((_, i) => tr.push(a + (b - a) * .8 * i / 9)); }
  hit(t_p + .1, 8, 'impact'); hit(t_b + .1, 8, 'impact'); tr.forEach((t, i) => i % 2 === 0 && sfx(t, 'ping'));
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '2006', 540, 170, { size: 120, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    [['PETRÓLEO', 'oil', 240, t_p], ['BANCOS', 'bank', 540, t_b], ['FÁBRICAS', 'fab', 840, TK ? As(s, 'las fábricas:') : t_b + .4]].forEach(([w, ic, x, t]) => { const k = pb(T, t); if (k <= 0) return; c.save(); c.translate(x, 265); c.scale(k, k); icon(c, ic, -88, 0, .9); tag(c, w, 20, 0, { size: 28, bg: C.goldL }); c.restore(); });
    L06.forEach(([n, ct, v, ic], i) => row(c, i, n, ct, v, 447, pr(T, tr[i] - .1, .7), { icon: ic, col: C.lav, hl: i === 2 && T > tr[2] }));
    tx(c, 'VALOR EN BOLSA · MILES DE MILLONES DE US$', 715, 1135, { size: 20, f: 'ui', al: .6 });
    person(c, 960, 1345, .42, { seed: 12, shirt: C.vio, ...idle(T), look: -1, mouth: 'smile' });
    src(c, 'Financial Times vía Wikipedia, «List of public corporations by market capitalization», 4.º trimestre 2006', 1400);
  }); }

// 3 · Hoy: Nvidia, Apple, Alphabet… casi todas tecnología
if (has('hoy')) { const s = 'hoy', nm = TK ? ['Envidia,', 'Apple,', 'Alphabet,', 'Microsoft,', 'Amazon,', 'TSMC,', 'SpaceX,', 'Meta,', 'Broadcom', 'Tesla.'] : ['Envidia,', 'Apple,', 'Alphabet,', null, 'Amazon', null, null, 'Meta.', null, null];
  const tr = []; let last = sec(s).t0; nm.forEach(n => { const t = n ? As(s, n) : last + .25; tr.push(t); last = t; });
  const t_x = TK ? As(s, 'Casi todas') : As(s, 'solo Microsoft');
  tr.forEach((t, i) => i % 2 === 0 && sfx(t, 'ping')); hit(t_x + .1, 14, TK ? 'impact' : 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, '2026', 540, 170, { size: 120, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    tag(c, 'HOY MANDA LA TECNOLOGÍA', 540, 265, { size: 30, bg: C.goldL, sc: pb(T, TK ? t_x : tr[0]) });
    L26.forEach(([n, ct, v], i) => row(c, i, n, ct, v, 5514, pr(T, tr[i] - .1, .7), { col: C.vio, hl: i === 3 && T > tr[3] + .2 }));
    if (!TK && T > t_x) stamp(c, 'SOLO MICROSOFT EN LAS DOS', 540, 1200, T, t_x + .1, { size: 46, col: C.red, rot: -.03 });
    tx(c, 'VALOR EN BOLSA · MILES DE MILLONES DE US$', 715, 1135, { size: 20, f: 'ui', al: .6 });
    if (TK) person(c, 960, 1345, .42, { seed: 7, shirt: YOU, ...idle(T), look: -1, mouth: T > t_x ? 'o' : 'smile' });
    src(c, 'CompaniesMarketCap vía Wikipedia, 3.er trimestre 2026 (al 1 oct. 2026)', 1400);
  }); }

// 4 · TikTok · ¿Cuál aguantó? Solo Microsoft (dos columnas unidas)
if (has('sola')) { const s = 'sola', t_c = As(s, 'aguantó?'), t_m = As(s, 'Solo Microsoft.');
  hit(t_c + .1, 8, 'ping'); hit(t_m + .1, 18, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_m, 1.0], [t_m + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, '¿CUÁL AGUANTÓ?', 540, 190, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    tx(c, '2006', 270, 320, { size: 56, col: C.goldD, sh: null }); tx(c, '2026', 810, 320, { size: 56, col: C.goldD, sh: null });
    L06.forEach(([n], i) => { const y = 400 + i * 78, hl = i === 2 && T > t_m; tag(c, n, 270, y, { size: 26, bg: hl ? C.gold : C.paper, sc: pb(T, sec(s).t0 - .3 + i * .04), seed: 960 + i }); if (!hl && T > t_m) xmark(c, 270, y, pr(T, t_m + i * .05, .3), .6); });
    L26.forEach(([n], i) => { const y = 400 + i * 78, hl = i === 3 && T > t_m; tag(c, n, 810, y, { size: 26, bg: hl ? C.gold : C.lav, sc: pb(T, sec(s).t0 - .1 + i * .04), seed: 980 + i }); });
    if (T > t_m) { ln(c, [[400, 556], [540, 600], [690, 634]], { w: 9, col: C.gold, p: pr(T, t_m, .5), seed: 990 }); burst(c, 540, 600, T, t_m + .3, { R: 140 }); stamp(c, 'SOLO MICROSOFT', 540, 1250, T, t_m + .1, { size: 70, col: C.red, rot: -.04 }); }
  }); }

// 5 · TikTok · Tamaño: 447 vs 5.514 → 12 veces
if (has('tamano')) { const s = 'tamano', t_a = As(s, 'cuatrocientos cuarenta y siete'), t_h = As(s, 'La más grande de hoy'), t_c = As(s, 'cinco billones'), t_d = As(s, 'Doce veces');
  hit(t_a + .1, 10, 'impact'); hit(t_c + .1, 16, 'impact'); hit(t_d + .1, 18, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); const z = key(T, [[0, 1.0], [t_c, 1.0], [t_c + .6, .97]]); camS(c, T, 540, 960, z + .012 * Math.sin(L));
    tx(c, 'MIRA EL TAMAÑO', 540, 190, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    const base = 1230, Hmax = 860, h1 = Hmax * 447 / 5514 * pr(T, t_a, .6), h2 = Hmax * pr(T, t_h + .2, Math.max(.8, t_c - t_h), easeIO);
    ln(c, [[120, base + 4], [960, base + 4]], { w: 6, straight: true, seed: 1001 });
    if (h1 > 0) { tower(c, 300, base, 200, h1, '#3B4466', 1010); pill(c, '447.000 M US$', 300, base - h1 - 70, { size: 34, f: 'ui', sc: pb(T, t_a + .2), top: '2006 · EXXONMOBIL', topc: C.ink }); }
    if (h2 > 0) { tower(c, 760, base, 260, h2, C.navy, 1020); pill(c, '5,5 BILLONES US$', 760, Math.max(330, base - h2 - 70), { size: 38, f: 'ui', sc: pb(T, t_c), top: '2026 · NVIDIA', topc: C.ink }); }
    if (T > t_d) stamp(c, '×12', 330, 560, T, t_d + .1, { size: 130, col: C.red, rot: -.06 });
    person(c, 520, 1340, .45, { seed: 3, shirt: YOU, ...idle(T), look: 1, mouth: T > t_c ? 'o' : 'smile', brow: T > t_c ? 1 : 0 });
    src(c, 'Valor en bolsa: ExxonMobil 446.943 M (fin de 2006, FT) · Nvidia 5,514 billones (1 oct. 2026)', 1400);
  }); }

// 6 · Citigroup: rescate de 45.000 millones en 2008
if (has('citi')) { const s = 'citi', t_q = As(s, 'cuarta más grande,'), t_8 = As(s, 'dos mil ocho'), t_g = As(s, 'el gobierno'), t_m = As(s, 'cuarenta y cinco mil millones');
  hit(t_q + .1, 10, 'impact'); hit(t_8 + .1, 14, 'impact'); hit(t_g + .1, 8, 'ping'); hit(t_m + .2, 18, 'stamp');
  scene(s, TK ? 'wipe' : 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, TK ? 'CAÍDAS QUE ASUSTAN' : 'CITIGROUP, 2008', 540, 190, { size: 84, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    pill(c, 'N.º 4 DEL MUNDO EN 2006', 540, 320, { size: 34, f: 'ui', sc: pb(T, t_q) });
    const sh = T > t_8 && T < t_8 + 1 ? Math.sin(T * 50) * 6 : 0, lean = pr(T, t_8, 1.2) * .06;
    c.save(); c.translate(380 + sh, 1180); c.rotate(-lean); tower(c, 0, 0, 280, 620, '#3B4466', 1100, pr(T, t_8, .8)); shp(c, [[-160, -620], [0, -700], [160, -620]], C.goldL, { w: 4, lc: C.ink, seed: 1105 }); tx(c, 'CITIGROUP', 0, -650, { size: 26, f: 'ui', col: C.ink }); c.restore();
    if (T > t_8) tag(c, 'CRISIS DE 2008', 380, 470, { size: 30, bg: '#FFD3CB', sc: pb(T, t_8), rot: -.05 });
    if (T > t_g) { const k = pb(T, t_g); card(c, 810, 520, 300, 120, { sc: k, band: C.navy, seed: 1120, draw: (cc) => { tx(cc, 'GOBIERNO', 0, -26, { size: 24, f: 'ui', col: C.chalk }); tx(cc, 'EE. UU.', 0, 30, { size: 40, f: 'hand', col: C.ink, sh: null }); } }); }
    if (T > t_m) { const u = pr(T, t_m, .8, easeOutBack); moneyBag(c, lerp(810, 640, u), lerp(620, 900, u), .9, null); arrow(c, [760, 600], [620, 820], pr(T, t_m, .5), { col: C.gold, w: 8, bend: 30 });
      pill(c, '45.000 MILLONES US$', 700, 1080, { size: 40, f: 'ui', sc: pb(T, t_m + .3), top: 'RESCATE (TARP)', topc: C.ink }); }
    src(c, 'Tesoro de EE. UU. y SIGTARP: 25.000 M (oct. 2008) + 20.000 M (nov. 2008); luego los recuperó con ganancia', 1400);
  }); }

// 7 · TikTok · La lección: ni las gigantes son eternas
if (has('leccion')) { const s = 'leccion', t_e = As(s, 'son eternas.'), t_a = As(s, 'apuestas todo'), t_s = As(s, 'sobrevive.'), t_d = As(s, 'Diversificar');
  hit(t_e + .1, 14, 'stamp'); hit(t_a + .1, 10, 'impact'); hit(t_s + .1, 10, 'impact'); hit(t_d + .1, 12, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'LA LECCIÓN', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    stamp(c, 'NI LAS GIGANTES SON ETERNAS', 540, 330, T, t_e + .1, { size: 46, col: C.red, rot: -.03 });
    // izquierda: una sola torre que se tambalea; derecha: muchas torres pequeñas
    const ka = pb(T, t_a - .2); if (ka > 0) { c.save(); c.translate(270, 1150); c.rotate(T > t_s ? Math.sin(T * 5) * .05 * pr(T, t_s, .4) : 0); c.scale(ka, ka); tower(c, 0, 0, 170, 560, '#3B4466', 1200, T > t_s ? pr(T, t_s, .6) : 0); c.restore(); tag(c, 'TODO EN UNA', 270, 1235, { size: 26, bg: '#FFD3CB', sc: ka }); }
    const kd = pb(T, t_d - .2); if (kd > 0) { [[640, 300, C.navy], [720, 380, C.vio], [800, 240, '#3B4466'], [880, 330, C.lav], [960, 270, C.navy]].forEach(([x, h, col], i) => { const k = pb(T, t_d - .2 + i * .1); if (k <= 0) return; c.save(); c.translate(x, 1150); c.scale(k, k); tower(c, 0, 0, 70, h, col, 1210 + i); c.restore(); });
      tag(c, 'DIVERSIFICADO', 800, 1235, { size: 26, bg: C.goldL, sc: kd }); }
    if (T > t_s) tx(c, '¿CUÁL SOBREVIVE?', 280, 480, { size: 44, col: C.vio, sh: null, sc: pb(T, t_s), rot: -.04 });
    if (T > t_d) tx(c, 'NO TIENES QUE ADIVINAR', 780, 480, { size: 40, col: C.goldD, sh: null, sc: pb(T, t_d + .3), max: 520 });
  }); }

// 8 · Cierre (noche): ¿cuál de las 10 de hoy no estará en 20 años?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Cuál de las'), t_v = As(s, 'veinte años?'), t_c = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  const t_g = TK ? null : As(s, 'son eternas.'), t_u = TK ? null : As(s, 'a una sola.');
  hit(t_q + .1, 12, 'impact'); hit(t_v + .1, 14, 'stamp'); if (!TK) { hit(t_g + .1, 12, 'stamp'); hit(t_u + .1, 8, 'ping'); } sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (!TK) { tx(c, 'NI LAS GIGANTES', 540, 220, { size: 76, col: C.chalk, sh: C.goldD, clipP: pr(T, t_g - .4, .6, easeIO) }); tx(c, 'SON ETERNAS', 540, 310, { size: 70, col: C.gold, sh: null, clipP: pr(T, t_g, .6, easeIO) }); }
    else { tx(c, 'EN 20 AÑOS…', 540, 250, { size: 90, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO) }); }
    L26.forEach(([n], i) => { const k = pb(T, t_q + i * .06); if (k <= 0) return; const a = i / 10 * TAU + T * .25, x = 540 + Math.cos(a) * 380, y = 1050 + Math.sin(a) * 170; tag(c, n, x, y, { size: 24, bg: i === 3 ? C.gold : C.lav, sc: k, seed: 1300 + i }); });
    tx(c, '?', 540, 1050, { size: 160, col: C.gold, sh: C.ink, sc: pb(T, t_v) * (1 + .05 * Math.sin(T * 4)) });
    const kq = pb(T, t_q - .3); if (kq > 0) card(c, 540, 600 + 8 * Math.sin(T * 1.7), 900, 290, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 1350, draw: (cc) => { tx(cc, 'CUÉNTAME EN LOS COMENTARIOS', 0, -110, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Cuál de las de hoy', 0, -10, { size: 60, f: 'hand', col: C.ink, sh: null }); tx(cc, 'ya no estará en 20 años?', 0, 68, { size: 56, f: 'hand', col: C.goldD, sh: null }); } });
    const ke = pr(T, Math.max(t_c, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'Una sola.'); drawScene(c, SC[k], Math.min(t + .62, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('gigantes-2006', cover);
