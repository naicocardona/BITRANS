// TITÁN · Línea A · «Lo que nadie ve» · Short (sh) y TikTok (tk) · kit híbrido
// Fuente: Berkshire Hathaway, carta a los accionistas 2017, pág. 10 (copia en entregas/titan/lo_que_nadie_ve/datos/):
//   caídas de la acción: 1973–75 −59,1 % · oct 1987 −37,1 % (2 al 27 de octubre) · 1998–2000 −48,9 % · 2008–09 −50,7 %.
// Nunca se dibuja a Warren Buffett ni a una persona real: solo el iceberg, la tabla y personas genéricas.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold, ICE = '#EEF0FA', ICE2 = '#B9B4E6', SEA = '#1E2A5C';
function glow(c, x, y, r, a = .35) { c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(233,217,174,${a})`); g.addColorStop(1, 'rgba(233,217,174,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const DROPS = [['1973–75', '−59 %', .591], ['OCT 1987', '−37 %', .371], ['1998–2000', '−49 %', .489], ['2008–09', '−51 %', .507]];

// ---------- piezas ----------
// iceberg: punta sobre el agua (wy) y cuerpo enorme debajo; s = escala, a = opacidad del cuerpo
function berg(c, x, wy, s, o = {}) { const P = (pts) => pts.map(([dx, dy]) => [x + dx * s, wy + dy * s]);
  const under = P([[-190, 0], [-330, 150], [-450, 480], [-380, 800], [-160, 1000], [120, 960], [380, 760], [460, 420], [330, 120], [190, 0]]);
  c.save(); c.globalAlpha = o.a ?? 1; shp(c, under, ICE2, { w: 5, lc: C.ink, seed: 7001, hatch: shade(ICE2, .6), hal: .18, hg: 16 }); c.restore();
  const tip = P([[-170, 0], [-110, -150], [-40, -330], [20, -260], [70, -360], [130, -170], [190, 0]]);
  shp(c, tip, ICE, { w: 5, lc: C.ink, seed: 7002, hatch: ICE2, hal: .25, hg: 14 }); }
function sea(c, wy, T, al = .82) { c.save(); c.globalAlpha = al; c.fillStyle = SEA; c.fillRect(-200, wy, 1480, 2400); c.restore();
  const P = []; for (let i = 0; i <= 30; i++) P.push([-100 + i * 44, wy + 7 * Math.sin(i * .9 + T * 2.2)]); ln(c, P, { w: 6, col: C.lav, seed: 7010 }); }
function fish(c, x, y, s, dir, col, sd) { c.save(); c.translate(x, y); c.scale(dir * s, s); shp(c, blob(0, 0, 38, 20, sd, { n: 18 }), col, { w: 3, lc: C.ink, seed: sd });
  shp(c, [[-34, 0], [-62, -18], [-62, 18]], col, { w: 3, lc: C.ink, seed: sd + 1 }); c.fillStyle = C.ink; c.beginPath(); c.arc(20, -4, 4, 0, TAU); c.fill(); c.restore(); }
function bubbles(c, T, x0, y0, n, sd) { for (let k = 0; k < n; k++) { const u = ((T * .35 + k * .37 + sd) % 1), x = x0 + ((k * 137) % 700) - 350 + 10 * Math.sin(T * 3 + k), y = y0 - u * 700;
  c.save(); c.globalAlpha = .55 * (1 - u); c.strokeStyle = C.chalk; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 6 + (k % 3) * 4, 0, TAU); c.stroke(); c.restore(); } }
function trophy(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, [[-60, -90], [60, -90], [44, -10], [-44, -10]], C.gold, { w: 4, lc: C.ink, seed: 7020 });
  ln(c, [[-60, -78], [-92, -60], [-62, -30]], { w: 5, seed: 7021 }); ln(c, [[60, -78], [92, -60], [62, -30]], { w: 5, seed: 7022 });
  shp(c, R4(-12, -10, 24, 40), C.goldD, { sharp: true, w: 3, lc: C.ink, seed: 7023 }); shp(c, R4(-46, 30, 92, 22), C.goldD, { sharp: true, w: 3, lc: C.ink, seed: 7024 }); c.restore(); }
// gráfico genérico de una acción que sube con 4 caídas grandes (forma ilustrativa)
function crashPath(x, y, w, h) { const K = [[0, .05], [.12, .16], [.2, .07], [.34, .3], [.37, .2], [.52, .48], [.6, .26], [.75, .66], [.83, .4], [1, .95]], P = [];
  for (let i = 0; i < K.length - 1; i++) { const [u0, v0] = K[i], [u1, v1] = K[i + 1]; for (let k = 0; k < 6; k++) { const u = lerp(u0, u1, k / 6), v = lerp(v0, v1, k / 6) + .012 * Math.sin(u * 63); P.push([x + u * w, y - v * h]); } }
  P.push([x + w, y - .95 * h]); return P; }
function boat(c, x, y, T) { c.save(); c.translate(x, y + 6 * Math.sin(T * 2)); c.rotate(.04 * Math.sin(T * 1.6)); shp(c, [[-170, -10], [170, -10], [120, 60], [-120, 60]], C.vio, { w: 5, lc: C.ink, seed: 7030 }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: la acción que se cayó cerca de la mitad tres veces (+ TikTok: −37 % en 25 días)
if (has('gancho')) { const s = 'gancho', t_b = As(s, 'Báfet'), t_3 = As(s, 'tres veces.'), t_37 = TK ? As(s, 'treinta y siete por ciento') : null, t_25 = TK ? As(s, 'veinticinco días.') : null, t_n = As(s, 'nadie te muestra.');
  hit(.05, 16, 'impact'); hit(t_b + .1, 8, 'ping'); hit(t_3 + .05, 18, 'stamp'); if (TK) { hit(t_37 + .1, 16, 'impact'); hit(t_25 + .1, 10, 'stamp'); } hit(t_n + .1, 16, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.08], [t_3 - .2, 1.0], [t_3 + .3, 1.04], [t_n, 1.0], [t_n + .4, 1.05]]) + .01 * Math.sin(L * 1.2));
    tx(c, 'LA MITAD, 3 VECES', 540, 205, { size: 90, col: C.red, sh: C.ink, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tag(c, 'ACCIÓN DE BERKSHIRE HATHAWAY · LA EMPRESA DE BUFFETT', 540, 310, { size: 26, bg: C.goldL, sc: pb(T, t_b - .1) });
    const P = crashPath(120, 960, 840, 560), p = pr(T, .1, Math.max(1.5, t_3 - .3), x => x), n = Math.max(2, Math.round(P.length * p));
    ln(c, [[120, 960], [960, 960]], { w: 3, col: '#B9B2A2', straight: true, seed: 7040 }); ln(c, P.slice(0, n), { w: 9, col: C.navy, seed: 7041 });
    const [ex, ey] = P[n - 1]; shp(c, blob(ex, ey, 13, 13, 7042), C.gold, { w: 3, lc: C.ink, seed: 7042 });
    // las tres caídas de cerca de la mitad (o más) estallan con su cifra
    [[12, '−59 %', 0], [36, '−49 %', 1], [48, '−51 %', 2]].forEach(([i, lab, k]) => { const t0 = t_3 - .25 + k * .22, q = P[Math.min(i, P.length - 1)]; if (T < t0 || n <= i) return;
      pill(c, lab, q[0], q[1] + 80, { size: 50, f: 'ui', sc: pb(T, t0), col: '#FFB4A6' }); burst(c, q[0], q[1], T, t0 + .05, { R: 160, col: C.red, seed: 7050 + k }); });
    if (TK && T > t_37 - .1) { const q = P[24]; pill(c, '−37 %', q[0], q[1] + 80, { size: 50, f: 'ui', sc: pb(T, t_37), col: '#FFB4A6' }); burst(c, q[0], q[1], T, t_37 + .05, { R: 180, col: C.red });
      card(c, 300, 1110, 330, 150, { sc: pb(T, t_25 - .1), band: C.red, seed: 7060, rot: -.03, draw: (cc) => { tx(cc, 'OCTUBRE 1987', 0, -36, { size: 26, f: 'ui', col: C.chalk }); tx(cc, 'EN 25 DÍAS', 0, 30, { size: 46, f: 'hand', col: C.red, sh: null }); } }); }
    person(c, 880, 1345, .58, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_3 ? 'o' : 'flat', brow: T > t_3 ? 1 : 0, sweat: T > t_n ? T : 0 });
    if (T > t_n) stamp(c, 'LO QUE NADIE TE MUESTRA', 520, 1230, T, t_n + .05, { size: 54, col: C.red, rot: -.04 });
    src(c, 'Forma ilustrativa · cifras: carta de Berkshire Hathaway a los accionistas 2017, pág. 10', 1400);
  }); }

// 2 · Arriba: solo ves la punta (fortuna, fama, frases)
if (has('arriba')) { const s = 'arriba', t_ar = As(s, 'arriba:'), t_f = As(s, 'la fortuna,'), t_fa = As(s, 'la fama,'), t_fr = As(s, 'las frases');
  hit(t_ar + .1, 12, 'stamp'); hit(t_f + .1, 8, 'ping'); hit(t_fa + .1, 8, 'ping'); hit(t_fr + .1, 8, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[sec(s).t0, 900], [t_fr + .6, 960]]), key(T, [[sec(s).t0, 1.12], [t_fr + .6, 1.0]]) + .01 * Math.sin(L));
    tx(c, 'SOLO VES LA PUNTA', 540, 190, { size: 88, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    berg(c, 540, 1000, 1, { a: .18 }); sea(c, 1000, T);
    glow(c, 540, 560, 260, .5 + .15 * Math.sin(T * 3)); trophy(c, 540 + 30, 640, .8 + .05 * Math.sin(T * 4));
    [['FORTUNA', 250, 520, t_f, -.05], ['FAMA', 840, 470, t_fa, .05], ['«FRASES»', 830, 760, t_fr, .03]].forEach(([w, x, y, t0, r]) => { const k = pb(T, t0); if (k > 0) { pill(c, w, x, y + 6 * Math.sin(T * 2 + x), { size: 50, f: 'ui', sc: k, rot: r }); burst(c, x, y, T, t0 + .05, { R: 130 }); } });
    boat(c, 220, 1040, T);
    [[150, 3, C.vio], [280, 9, C.lav]].forEach(([x, sd, sh], i) => person(c, x, 1030 + 6 * Math.sin(T * 2), .42, { seed: sd, shirt: sh, ...idle(T, i), look: 1, mouth: 'o', armR: i ? [2.5, .2] : undefined }));
  }); }

// 3 · Abajo: el cuerpo del iceberg, las caídas (Short: 1973–75 y 2008; TikTok: 1973–75)
if (has('abajo')) { const s = 'abajo', t_d = As(s, 'debajo'), t_73 = As(s, 'mil novecientos setenta y tres'), t_59 = As(s, 'cincuenta y nueve por ciento.'), t_08 = TK ? null : As(s, 'dos mil ocho,'), t_51 = TK ? null : As(s, 'cincuenta y uno.');
  hit(t_d + .1, 14, 'impact'); hit(t_59 + .1, 18, 'stamp'); if (!TK) hit(t_51 + .1, 18, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[sec(s).t0, 700], [sec(s).t0 + 1.2, 960]]), 1.0 + .012 * Math.sin(L));
    berg(c, 540, 330, 1.12, { a: .25 + .75 * pr(T, t_d - .2, .8) }); sea(c, 330, T, .55);
    for (let k = 0; k < 4; k++) fish(c, ((T * (60 + k * 25) + k * 300) % 1400) - 160, 700 + k * 190, .7, k % 2 ? 1 : 1, [C.gold, C.lav, C.vio, C.goldL][k], 7100 + k * 3);
    bubbles(c, T, 540, 1400, 10, .2);
    tx(c, 'LO DE ABAJO', 540, 190, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, t_d - .2) });
    const kA = pb(T, t_73 - .1); if (kA > 0) card(c, 540, TK ? 820 : 720, 640, 220, { sc: kA, rot: -.02, band: C.red, seed: 7110, draw: (cc) => { tx(cc, 'ACCIÓN DE BERKSHIRE · 1973–75', 0, -76, { size: 26, f: 'ui', col: C.chalk }); tx(cc, T > t_59 ? '−59 %' : '?', 0, 40, { size: 96, f: 'ui', col: C.red, sh: null }); } });
    if (T > t_59) burst(c, 540, TK ? 860 : 760, T, t_59 + .05, { R: 260, col: C.red });
    if (!TK) { const kB = pb(T, t_08 - .1); if (kB > 0) card(c, 540, 1060, 640, 220, { sc: kB, rot: .02, band: C.red, seed: 7111, draw: (cc) => { tx(cc, 'CRISIS DE 2008–09', 0, -76, { size: 26, f: 'ui', col: C.chalk }); tx(cc, T > t_51 ? '−51 %' : '?', 0, 40, { size: 96, f: 'ui', col: C.red, sh: null }); } });
      if (T > t_51) burst(c, 540, 1100, T, t_51 + .05, { R: 260, col: C.red }); }
    tx(c, 'Carta de Berkshire Hathaway a los accionistas 2017, pág. 10 · precio de la acción, de máximo a mínimo', 540, 1400, { size: 22, f: 'ui', col: C.chalk, al: .85, max: 1000 });
  }); }

// 4 · TikTok · La tabla de las 4 caídas (la que él mismo publicó)
if (has('caidas')) { const s = 'caidas', tr = [As(s, 'octubre'), As(s, 'noventa y ocho'), As(s, 'crisis de dos mil ocho,')], t_37 = As(s, 'treinta y siete por ciento.'), t_49 = As(s, 'cuarenta y nueve.'), t_51 = As(s, 'cincuenta y uno.');
  hit(t_37 + .1, 14, 'stamp'); hit(t_49 + .1, 14, 'stamp'); hit(t_51 + .1, 18, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_51, 1.0], [t_51 + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'LAS 4 GRANDES CAÍDAS', 540, 190, { size: 82, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    card(c, 540, 760, 920, 860, { bg: C.navy, lc: C.ink, seed: 7200, draw: (cc) => {
      tx(cc, 'ACCIÓN DE BERKSHIRE · DE MÁXIMO A MÍNIMO', 0, -370, { size: 28, f: 'ui', col: C.goldL });
      DROPS.forEach(([yr, lab, v], i) => { const t0 = i === 0 ? sec(s).t0 - .3 : tr[i - 1], k = pb(T, t0); if (k <= 0) return; const y = -240 + i * 180;
        c.save(); c.translate(0, y); c.scale(k, k); tx(cc, yr, -260, 0, { size: 42, f: 'ui', col: C.chalk });
        const w = 360 * v / .6 * pr(T, t0 + .1, .8); shp(cc, R4(-70, -26, Math.max(4, w), 52), C.red, { sharp: true, w: 3, lc: C.ink, seed: 7210 + i });
        const tl = [null, t_37, t_49, t_51][i]; if (i === 0 || T > tl) tx(cc, lab, 370, 0, { size: 54, f: 'ui', col: '#FFB4A6' }); c.restore(); }); } });
    if (T > t_51) burst(c, 910, 1060, T, t_51 + .05, { R: 220, col: C.red });
    person(c, 900, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_51 ? 'o' : 'flat', brow: 1 });
    src(c, 'Carta 2017, pág. 10: −59,1 % (mar 1973–ene 1975) · −37,1 % (2–27 oct 1987) · −48,9 % (jun 1998–mar 2000) · −50,7 % (sep 2008–mar 2009)', 1400);
  }); }

// 5 · TikTok · Él mismo lo escribió: a veces va a cometer errores caros
if (has('errores')) { const s = 'errores', t_c = As(s, 'carta a los accionistas'), t_e = As(s, 'errores caros.');
  hit(t_c + .1, 10, 'ping'); hit(t_e + .1, 16, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_e, 1.08]]) + .01 * Math.sin(L));
    tx(c, 'ÉL MISMO LO ESCRIBIÓ', 540, 190, { size: 80, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const kc = pb(T, sec(s).t0); if (kc > 0) { c.save(); c.translate(540, 700); c.rotate(-.03 + .01 * Math.sin(T * 1.5)); c.scale(kc, kc); newspaper(c, 0, 0, 760, 620, 0, { title: 'CARTA A LOS ACCIONISTAS', seed: 7301 }); c.restore(); }
    tag(c, 'BERKSHIRE HATHAWAY · 2017', 540, 420, { size: 30, bg: C.gold, sc: pb(T, t_c) });
    const hp = pr(T, t_e - 1.2, .8, easeIO); if (hp > 0) { c.save(); c.globalAlpha = .55; c.fillStyle = C.gold; c.fillRect(200, 800, 680 * hp, 70); c.restore(); tx(c, '«a veces cometeré errores caros»', 540, 836, { size: 54, f: 'hand', col: C.red, sh: null, al: pr(T, t_e - .9, .4), max: 700 }); }
    if (T > t_e) stamp(c, 'ERRORES CAROS', 540, 1120, T, t_e + .05, { size: 70, col: C.red, rot: -.04 });
    person(c, 900, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_e ? 'o' : 'flat', brow: T > t_e ? 1 : 0 });
    src(c, 'Traducción de «And sometimes I will make expensive mistakes» · carta 2017, pág. 10', 1400);
  }); }

// 6 · TikTok · La advertencia: nunca con plata prestada
if (has('deuda')) { const s = 'deuda', t_a = As(s, 'advertencia:'), t_p = As(s, 'plata prestada.'), t_n = As(s, 'Nadie sabe'), t_c = As(s, 'poco tiempo.');
  hit(t_a + .1, 12, 'stamp'); hit(t_p + .1, 18, 'impact'); hit(t_n + .1, 10, 'whoosh'); hit(t_c + .1, 12, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[sec(s).t0, 960], [t_n, 960], [t_c + .5, 1010]]), 1.0 + .012 * Math.sin(L));
    tx(c, 'ADVERTENCIA', 540, 190, { size: 104, col: C.red, sh: C.ink, sc: pb(T, t_a - .1) });
    // acantilado y precipicio con medidor de profundidad «?»
    shp(c, [[-40, 900], [560, 900], [560, 1600], [-40, 1600]], C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 7401, hatch: shade(C.goldD, .6), hal: .2, hg: 14 });
    const dp = pr(T, t_n, 1.6, easeIO); if (dp > 0) { ln(c, [[700, 920], [700, 920 + 520 * dp]], { w: 6, col: C.red, seed: 7402 }); for (let k = 0; k < 6; k++) if (dp > k / 6) ln(c, [[680, 960 + k * 85], [720, 960 + k * 85]], { w: 4, col: C.red, seed: 7403 + k, straight: true });
      tx(c, '?', 800, 1180 + 20 * Math.sin(T * 4), { size: 160, col: C.red, sh: C.ink, al: dp }); }
    const fall = pr(T, t_p, 1.2, easeIn); person(c, 380, 900, .62, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_p ? 'o' : 'flat', brow: 1, lean: .1 * fall, sweat: T > t_p ? T : 0, armR: [1.3, .6],
      prop: (cc, hL, hR) => { if (fall >= 1) return; cc.save(); cc.translate(hR[0] + 30 + fall * 260, hR[1] + 30 + fall * 520); cc.rotate(fall * 2); shp(cc, blob(0, 0, 60, 52, 7410, { n: 18 }), C.vio, { w: 4, lc: C.ink, seed: 7410 }); tx(cc, 'PRESTADO', 0, 6, { size: 22, f: 'ui', col: C.chalk }); cc.restore(); } });
    if (T > t_p) stamp(c, 'NUNCA CON PLATA PRESTADA', 540, 420, T, t_p + .05, { size: 54, col: C.red, rot: -.03 });
    if (T > t_c) pill(c, '¿QUÉ TANTO PUEDE CAER?', 540, 560, { size: 46, f: 'ui', sc: pb(T, t_c), col: '#FFB4A6' });
    src(c, '«There is simply no telling how far stocks can fall in a short period» · carta 2017, pág. 10', 1400);
  }); }

// 7 · TikTok · Giro: siguió en el juego; lo de arriba se construyó encima de lo de abajo
if (has('giro')) { const s = 'giro', t_n = As(s, 'Ninguna'), t_j = As(s, 'sacó del juego.'), t_e = As(s, 'se construyó encima'), t_nv = As(s, 'nadie ve.');
  hit(t_j + .1, 16, 'stamp'); hit(t_e + .1, 10, 'whoosh'); hit(t_nv + .1, 14, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.1], [t_e, 1.0]]) + .01 * Math.sin(L));
    berg(c, 540, 760, .78); sea(c, 760, T, .55);
    trophy(c, 560, 560, .55); glow(c, 560, 520, 200, .4 + .3 * pr(T, t_nv, .5));
    DROPS.forEach(([yr, lab], i) => { const k = pb(T, t_n + i * .15); if (k > 0) pill(c, yr + '  ' + lab, [380, 700, 360, 690][i], 930 + i * 120, { size: 34, f: 'ui', sc: k, col: '#FFB4A6' }); });
    if (T > t_j) stamp(c, 'SIGUIÓ EN EL JUEGO', 540, 200, T, t_j + .05, { size: 70, col: C.goldD, rot: -.03 });
    if (T > t_e) { arrow(c, [860, 1250], [700, 600], pr(T, t_e, .7), { col: C.gold, w: 9, bend: 80 }); tag(c, 'ARRIBA SE CONSTRUYÓ SOBRE ESTO', 540, 340, { size: 32, bg: C.goldL, sc: pb(T, t_e + .2) }); }
  }); }

// 8 · Cierre (noche): ¿cuántas veces has estado a punto de tirar la toalla? (Short: + siguió en el juego)
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Cuántas veces'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2], t_j = TK ? null : As(s, 'sacó del juego.'), t_ng = TK ? null : As(s, 'Ninguna'), t_t = As(s, 'tirar la toalla');
  if (!TK) hit(t_j + .1, 14, 'stamp'); hit(t_q + .1, 14, 'stamp'); hit(t_t + .1, 8, 'whoosh'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (!TK) tx(c, 'SIGUIÓ EN EL JUEGO', 540, 240, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, t_ng - .2, .8, easeIO), max: 1000 });
    else tx(c, 'TU TURNO', 540, 240, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO) });
    // la toalla que casi se tira: la persona del centro la sostiene en alto
    const tl = pr(T, t_t, .5); [[230, C.lav, 1], [540, YOU, 0], [850, C.vio, -1]].forEach(([x, sh, lk], i) => person(c, x, 1250, .55, { seed: 70 + i, shirt: sh, ...idle(T, i), look: lk, mouth: i === 1 && T > t_t ? 'o' : 'smile',
      armR: i === 1 ? [lerp(.3, 2.7, tl), .2] : undefined, prop: i === 1 ? (cc, hL, hR) => { const sw = .15 * Math.sin(T * 6); shp(cc, [[hR[0] - 8, hR[1]], [hR[0] + 70, hR[1] + 10 + sw * 40], [hR[0] + 60, hR[1] + 130], [hR[0] - 14, hR[1] + 110]], C.chalk, { w: 4, lc: C.ink, seed: 7501 }); } : undefined }));
    const kq = pb(T, t_q - .3); if (kq > 0) card(c, 540, 680 + 8 * Math.sin(T * 1.7), 920, 300, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 7550, draw: (cc) => { tx(cc, TK ? 'CUÉNTAME EN LOS COMENTARIOS' : 'TU TURNO', 0, -115, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Cuántas veces casi', 0, -15, { size: 60, f: 'hand', col: C.ink, sh: null }); tx(cc, 'tiras la toalla?', 0, 65, { size: 62, f: 'hand', col: C.red, sh: null }); } });
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: el gráfico con las tres caídas y el sello =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'nadie te muestra.'); drawScene(c, SC[k], Math.min(t + 1.0, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('lo-que-nadie-ve', cover);
