// TITÁN · Reflexión «Esa idea de invertir que no se te quita» · Short (sh) y TikTok (tk) · kit híbrido con varios personajes genéricos
// Tema tomado de una referencia de Lady (3 dic 2026); texto, escenas y visuales propios de TITÁN. Motivo propio: «la idea» es una matica con hoja dorada
// que brota, se marchita si se guarda «para después» y crece paso a paso.
// Dato: BVC, informe de renta variable (La República, 3 sep 2026): solo 10,97 % de las operaciones de compra son de personas naturales (≈ 11 de cada 100).
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1330) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function bubble(c, s, x, y, k, o = {}) { if (k <= 0) return; const w = tw(c, s, { size: o.size || 44, f: 'hand' }) + 70, h = (o.size || 44) * 1.9;
  c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, [[(o.tail ?? 0) - 18, h / 2 - 6], [(o.tail ?? 0) + 18, h / 2 - 6], [(o.tail ?? 0) * 1.4, h / 2 + 46]], o.bg || C.paper, { w: 4, lc: C.ink, seed: 6101 });
  shp(c, blob(0, 0, w / 2, h / 2, o.seed ?? 6102, { n: 30, amp: .03 }), o.bg || C.paper, { w: 4, lc: C.ink, seed: o.seed ?? 6102 });
  tx(c, s, 0, 3, { size: o.size || 44, f: 'hand', col: o.col || C.ink, sh: null }); c.restore(); }

// ---------- la idea: matica con hoja dorada ----------
// g: crecimiento 0..1 · wilt: marchita 0..1 · glow: brillo 0..1
function plant(c, x, y, s, g, o = {}) { const wilt = o.wilt ?? 0, glow = o.glow ?? 0, T = o.T ?? 0; c.save(); c.translate(x, y); c.scale(s, s);
  if (glow > 0) { c.save(); const gr = c.createRadialGradient(0, -120, 10, 0, -120, 230); gr.addColorStop(0, `rgba(233,217,174,${.75 * glow})`); gr.addColorStop(1, 'rgba(233,217,174,0)'); c.fillStyle = gr; c.beginPath(); c.arc(0, -120, 230, 0, TAU); c.fill(); c.restore(); }
  shp(c, [[-62, -70], [62, -70], [46, 30], [-46, 30]], '#B5683F', { w: 5, lc: C.ink, seed: 6200 }); shp(c, R4(-72, -92, 144, 28), '#C97B4E', { sharp: true, w: 5, lc: C.ink, seed: 6201 });
  if (g > 0) { const h = 40 + 170 * g, sway = Math.sin(T * 1.6) * 6 * (1 - wilt), top = [sway + wilt * 40, -92 - h * (1 - wilt * .35)];
    const stem = [[0, -92], [sway * .5 + wilt * 10, -92 - h * .5], top]; ln(c, stem, { w: 8, col: wilt > .5 ? '#8C8A6A' : '#3E8A5A', seed: 6202 });
    const leafCol = (k) => wilt > .5 ? '#A9A37C' : (k === 2 ? C.gold : '#4FA36B');
    [[.45, -1, .8], [.7, 1, .9], [1, -1, 1.2]].forEach(([f, side, sz], k) => { if (g < f * .8) return; const px = lerp(0, top[0], f), py = lerp(-92, top[1], f), kk = cl01((g - f * .8) / .25) * sz;
      c.save(); c.translate(px, py); c.rotate(side * (.7 + wilt * 1.2) + Math.sin(T * 2 + k) * .05); c.scale(kk, kk);
      shp(c, [[0, 0], [side * 30, -26], [side * 70, -10], [side * 30, 14]], leafCol(k), { w: 4, lc: C.ink, seed: 6210 + k }); c.restore(); }); }
  c.restore(); }
// cuadrícula de 100 compras (10×10): 11 se encienden (personas comunes)
const LIT = [3, 17, 22, 38, 41, 56, 63, 72, 85, 91, 99];
function grid100(c, T, t0, tLit, o = {}) { const X0 = 230, Y0 = o.y ?? 430, S = 62;
  for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), q = i % 10, k = pb(T, t0 + (r + q) * .03, .3); if (k <= 0) continue; const on = LIT.includes(i) && T > tLit + LIT.indexOf(i) * .06;
    c.save(); c.translate(X0 + q * S, Y0 + r * S); c.scale(k, k); shp(c, R4(-24, -24, 48, 48), on ? C.gold : (o.dim ? '#C9C6D6' : C.navy2), { sharp: true, w: 3, lc: C.ink, seed: 6300 + i });
    if (on) { c.fillStyle = C.ink; c.beginPath(); c.arc(0, -8, 7, 0, TAU); c.fill(); c.beginPath(); c.ellipse(0, 12, 12, 9, 0, Math.PI, TAU); c.fill(); } c.restore(); } }
function shop(c, x, y, s, T) { c.save(); c.translate(x, y); c.scale(s, s);
  shp(c, R4(-200, -260, 400, 260), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 6400 }); for (let k = 0; k < 6; k++) shp(c, [[-220 + k * 73, -300], [-147 + k * 73, -300], [-147 + k * 73, -240], [-220 + k * 73, -240]], k % 2 ? C.paper : C.lav, { sharp: true, w: 4, lc: C.ink, seed: 6401 + k });
  tx(c, 'TIENDA', 0, -330, { size: 40, f: 'ui', col: C.ink }); shp(c, R4(-160, -200, 150, 120), '#DCEFF5', { sharp: true, w: 4, lc: C.ink, seed: 6410 }); shp(c, R4(30, -200, 120, 200), '#A8743F', { sharp: true, w: 4, lc: C.ink, seed: 6411 });
  c.restore(); }
function bus(c, x, y, s, T) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-260, -190, 520, 170), C.vio, { sharp: true, w: 5, lc: C.ink, seed: 6500 });
  for (let k = 0; k < 4; k++) shp(c, R4(-235 + k * 120, -170, 95, 70), k === 1 ? '#FFF3C9' : '#DCEFF5', { sharp: true, w: 4, lc: C.ink, seed: 6501 + k });
  c.save(); c.translate(-115 + 47, -120); c.scale(.33, .33); person(c, 0, 80, 1, { seed: 5, shirt: YOU, look: 0, mouth: 'smile' }); c.restore();
  for (const wx of [-170, 170]) { c.fillStyle = C.ink; c.beginPath(); c.arc(wx, -20, 36, 0, TAU); c.fill(); c.fillStyle = '#9AA0B5'; c.beginPath(); c.arc(wx, -20, 14 + Math.sin(T * 9) , 0, TAU); c.fill(); }
  c.restore(); }
function bed(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-260, -110, 520, 110), '#3B4466', { sharp: true, w: 5, lc: C.chalk, seed: 6600 });
  shp(c, R4(-260, -200, 40, 200), '#2A3150', { sharp: true, w: 5, lc: C.chalk, seed: 6601 }); shp(c, R4(-215, -150, 130, 50), C.paper, { sharp: true, w: 4, lc: C.chalk, seed: 6602 }); shp(c, R4(-90, -140, 340, 40), C.lav, { sharp: true, w: 4, lc: C.chalk, seed: 6603 }); c.restore(); }
function building(c, x, y, s, label = 'BOLSA') { c.save(); c.translate(x, y); c.scale(s, s);
  shp(c, [[-300, -420], [0, -560], [300, -420]], C.paper, { w: 5, lc: C.ink, seed: 6700 }); shp(c, R4(-300, -420, 600, 40), C.goldL, { sharp: true, w: 5, lc: C.ink, seed: 6701 });
  for (let k = 0; k < 5; k++) shp(c, R4(-270 + k * 125, -380, 46, 340), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 6702 + k });
  shp(c, R4(-320, -40, 640, 40), C.goldL, { sharp: true, w: 5, lc: C.ink, seed: 6710 }); tx(c, label, 0, -470, { size: 44, f: 'ui', col: C.ink }); c.restore(); }
function stepCard(c, n, s, x, y, k, done, T, tDone) { card(c, x, y, 760, 130, { sc: k, rot: n % 2 ? .012 : -.012, seed: 6800 + n, draw: (cc) => {
  shp(cc, blob(-310, 0, 42, 42, 6810 + n, { n: 20, amp: .05 }), C.navy, { w: 4, lc: C.ink, seed: 6810 + n }); tx(cc, String(n), -310, 3, { size: 50, col: C.gold, sh: null });
  tx(cc, s, 40, 3, { size: 36, f: 'ui', col: C.ink, max: 560 });
  if (done) { const g = pr(T, tDone, .3); ln(cc, [[300, 0], [322, 26], [362, -30]], { w: 9, col: C.green, p: g, seed: 6820 + n }); } } }); }
function coin(c, x, y, r = 26) { c.fillStyle = C.gold; c.beginPath(); c.ellipse(x, y, r, r * .42, 0, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 3; c.stroke(); }

// ================= escenas =================
// 1 · Gancho: de cada 100 compras en la bolsa, solo 11 son de personas comunes
if (has('gancho')) { const s = 'gancho', t_c = As(s, 'cada cien compras,'), t_o = As(s, 'solo once'), t_n = As(s, 'Casi nadie piensa'), t_q = As(s, 'quédate.');
  hit(.05, 8, 'stamp'); hit(t_o + .15, 16, 'impact'); hit(t_n + .1, 8, 'ping'); hit(t_q, 12, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); const zq = pr(T, t_q - .1, .6, easeIO); camS(c, T, 540, lerp(960, 1000, zq), key(T, [[0, 1.0], [t_o, 1.0], [t_o + .5, 1.05], [t_n, 1.0]]) + .1 * zq + .01 * Math.sin(L * 1.3));
    tx(c, 'DE CADA 100 COMPRAS', 540, 175, { size: 78, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'EN LA BOLSA DE COLOMBIA', 540, 265, { size: 46, col: C.goldD, sh: C.ink, sc: pb(T, .25), max: 1000 });
    grid100(c, T, 0.1, t_o + .1, { y: 400 });
    stamp(c, 'SOLO 11 SON DE PERSONAS COMUNES', 540, 1050, T, t_o + .2, { size: 44, col: C.goldD, rot: -.03 });
    if (T > t_n) tag(c, 'CASI NADIE LO PIENSA EN SERIO', 540, 1140, { size: 30, bg: C.paper, sc: pb(T, t_n) });
    person(c, 540, 1420, .55 + .1 * zq, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_q ? 'grin' : 'o', brow: T > t_o && T < t_q ? 1 : 0, armR: T > t_q ? [2.7, .2] : undefined });
    if (T > t_q) tx(c, '¿Y TÚ?', 760, 1250, { size: 70, col: C.vio, sh: C.ink, sc: pb(T, t_q), rot: .05 });
    src(c, 'BVC · operaciones de compra 2026: 10,97 % de personas naturales (La República, 3 sep. 2026)', 345);
  }); }

// 2 · TikTok · El resto: extranjeros, comisionistas y fondos. Tú te asomas
if (has('quienes')) { const s = 'quienes', t_e = As(s, 'extranjeros,'), t_c = As(s, 'comisionistas'), t_f = As(s, 'fondos.'), t_a = As(s, 'se asoma.');
  hit(t_e + .1, 10, 'impact'); hit(t_c + .1, 10, 'impact'); hit(t_f + .1, 10, 'impact'); hit(t_a + .1, 12, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_a, 1.0], [t_a + .6, 1.07]]) + .012 * Math.sin(L));
    tx(c, '¿Y LAS OTRAS 89?', 540, 200, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    building(c, 540, 1330, 1.15);
    [['EXTRANJEROS', 300, t_e, C.navy, 11], ['COMISIONISTAS', 540, t_c, C.vio, 12], ['FONDOS', 780, t_f, '#3B4466', 13]].forEach(([w, x, t, sh, sd], i) => { const k = pb(T, t); if (k <= 0) return;
      person(c, x, 1330 - (1 - k) * 40, .72, { seed: sd, shirt: sh, ...idle(T, i), look: 0, mouth: 'flat' }); tag(c, w, x, 980 - i * 0, { size: 26, bg: C.goldL, sc: k, rot: i % 2 ? .03 : -.03 }); });
    // tú, asomado detrás de la columna
    const ka = pr(T, t_a - .4, .6); if (ka > 0) { c.save(); c.beginPath(); c.rect(860, 600, 400, 800); c.clip(); person(c, lerp(1080, 960, ka), 1330, .7, { seed: 5, shirt: YOU, ...idle(T), flip: true, look: -1, mouth: 'o', lean: -.15 * ka }); c.restore();
      tag(c, 'TÚ', 960, 940, { size: 30, bg: C.gold, sc: pb(T, t_a) }); }
    src(c, 'Principales actores según el informe de la BVC citado por La República', 1400);
  }); }

// 3 · La idea aparece: tienda llena (TK: y el celular) · Short: vuelve en la noche, en el bus y en la tienda
if (has('idea')) { const s = 'idea';
  if (TK) { const t_a = As(s, 'aparece sola.'), t_t = As(s, 'tienda llena'), t_g = As(s, 'cuánto se gana.'), t_c = As(s, 'Pagas el celular'), t_p = As(s, 'un pedacito');
    hit(t_a + .1, 12, 'ping'); hit(t_t + .1, 8, 'impact'); hit(t_g + .1, 10, 'ping'); hit(t_c + .1, 8, 'impact'); hit(t_p + .1, 14, 'stamp');
    scene(s, 'whip', (c, T, L) => {
      bg(c, T); const sw = pr(T, t_c - .2, .7, easeIO); camS(c, T, lerp(540, 600, sw), 960, key(T, [[0, 1.05], [t_a, 1.0], [t_p, 1.0], [t_p + .5, 1.06]]) + .012 * Math.sin(L));
      tx(c, 'LA IDEA APARECE SOLA', 540, 200, { size: 80, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
      plant(c, 220, 520, .8, pr(T, t_a, 1.2, easeIO), { T, glow: pb(T, t_a) * (.6 + .3 * Math.sin(T * 3)) }); tag(c, 'LA IDEA', 220, 300, { size: 28, bg: C.goldL, sc: pb(T, t_a + .2) });
      c.save(); c.globalAlpha = 1 - sw; shop(c, 700, 1200, .9, T);
      for (let k = 0; k < 4; k++) person(c, 520 + k * 110, 1340, .5, { seed: 30 + k, shirt: [C.lav, C.vio, '#3B4466', C.navy][k], ...idle(T, k), look: 1, mouth: 'smile' });
      c.restore(); if (sw < .5) bubble(c, '¿cuánto se gana?', 680, 610, pb(T, t_g) * (1 - sw * 2), { tail: -60, rot: .03, seed: 6901 });
      if (sw > 0) { c.save(); c.globalAlpha = sw; card(c, 720, 820, 400, 520, { band: C.navy, seed: 6910, draw: (cc) => { tx(cc, 'PAGO CELULAR', 0, -225, { size: 30, f: 'ui', col: C.chalk });
        tx(cc, '¿Y si yo tuviera', 0, -100, { size: 40, f: 'hand', col: C.ink, sh: null }); tx(cc, 'un pedacito', 0, -45, { size: 44, f: 'hand', col: C.goldD, sh: null }); tx(cc, 'de esa empresa?', 0, 10, { size: 40, f: 'hand', col: C.ink, sh: null });
        const kp = pb(T, t_p); if (kp > 0) { cc.save(); cc.translate(0, 140); cc.scale(kp, kp); shp(cc, blob(0, 0, 90, 90, 6911, { n: 30, amp: .02 }), C.navy2, { w: 4, lc: C.ink, seed: 6911 });
          shp(cc, [[0, 0], [0, -90], [64, -64]], C.gold, { w: 4, lc: C.ink, seed: 6912 }); cc.restore(); } } }); c.restore(); }
      person(c, 330, 1340, .95, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_p ? 'grin' : 'smile', brow: T > t_g ? -1 : 0 });
    });
  } else { const t_v = As(s, 'vuelve sola:'), t_n = As(s, 'la noche,'), t_b = As(s, 'el bus,'), t_t = As(s, 'tienda llena'), t_g = As(s, 'cuánto se gana.');
    hit(t_v + .1, 10, 'ping'); hit(t_n + .1, 8, 'impact'); hit(t_b + .1, 10, 'impact'); hit(t_t + .1, 8, 'impact'); hit(t_g + .1, 12, 'ping');
    scene(s, 'whip', (c, T, L) => {
      const nt = T > t_n - .1 && T < t_b - .1; bg(c, T, { night: nt }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L)); INKC = nt ? C.chalk : C.ink;
      tx(c, 'ESA IDEA VUELVE SOLA', 540, 200, { size: 78, col: nt ? C.chalk : C.ink, sh: nt ? C.goldD : undefined, sc: pb(T, sec(s).t0 - .3), max: 1000 }); INKC = C.ink;
      if (nt) { c.fillStyle = C.goldL; c.beginPath(); c.arc(860, 420, 60, 0, TAU); c.fill(); bed(c, 540, 1330, 1.1); person(c, 470, 1230, .5, { seed: 5, shirt: YOU, look: 1, mouth: 'flat', lean: -1.45 });
        plant(c, 850, 1220, .55, 1, { T, glow: .8 }); tag(c, 'EN LA NOCHE', 540, 560, { size: 34, bg: C.goldL, sc: pb(T, t_n) }); }
      else if (T < t_t - .1 && T >= t_b - .1) { const u = pr(T, t_b - .3, 1.2, x => x); bus(c, lerp(-300, 540, easeOutQuint(u)), 1250, 1.2, T); tag(c, 'EN EL BUS', 540, 560, { size: 34, bg: C.lav, sc: pb(T, t_b) });
        plant(c, lerp(-300, 540, easeOutQuint(u)) - 100, 860, .5, 1, { T, glow: .7 }); }
      else if (T >= t_t - .1) { shop(c, 700, 1200, .9, T); for (let k = 0; k < 3; k++) person(c, 560 + k * 120, 1340, .5, { seed: 30 + k, shirt: [C.lav, C.vio, '#3B4466'][k], ...idle(T, k), look: 1 });
        person(c, 300, 1340, .95, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'smile' }); bubble(c, '¿cuánto se gana?', 400, 640, pb(T, t_g), { tail: -60, rot: .03, seed: 6901 }); plant(c, 160, 900, .55, 1, { T, glow: .7 }); }
      else { plant(c, 540, 1000, 1.3, pr(T, sec(s).t0, .9, easeIO), { T, glow: .5 + .3 * Math.sin(T * 3) }); tag(c, 'LA IDEA', 540, 640, { size: 34, bg: C.goldL, sc: pb(T, t_v) }); }
    }); } }

// 4 · TikTok · De noche, en el bus, en la fila del banco. No es codicia
if (has('noche')) { const s = 'noche', t_n = As(s, 'la noche,'), t_b = As(s, 'el bus,'), t_f = As(s, 'fila del banco.'), t_c = As(s, 'No es codicia:'), t_o = As(s, 'algo de otros.');
  hit(t_n + .1, 8, 'ping'); hit(t_b + .1, 10, 'impact'); hit(t_f + .1, 10, 'impact'); hit(t_c + .1, 14, 'stamp'); hit(t_o + .1, 12, 'impact');
  scene(s, 'iris', (c, T, L) => {
    const nt = T < t_b - .1; bg(c, T, { night: nt }); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_c, 1.0], [t_c + .5, 1.05]]) + .012 * Math.sin(L)); INKC = nt ? C.chalk : C.ink;
    tx(c, 'VUELVE Y VUELVE', 540, 200, { size: 92, col: nt ? C.chalk : C.ink, sh: nt ? C.goldD : undefined, sc: pb(T, sec(s).t0 - .3) }); INKC = C.ink;
    if (nt) { c.fillStyle = C.goldL; c.beginPath(); c.arc(860, 420, 60, 0, TAU); c.fill(); bed(c, 540, 1330, 1.1); person(c, 470, 1230, .5, { seed: 5, shirt: YOU, look: 1, mouth: 'flat', lean: -1.45 });
      plant(c, 850, 1220, .55, 1, { T, glow: .8 + .2 * Math.sin(T * 3) }); tag(c, 'EN LA NOCHE', 540, 560, { size: 34, bg: C.goldL, sc: pb(T, t_n) }); }
    else if (T < t_f - .1) { const u = pr(T, t_b - .3, 1.2, x => x); bus(c, lerp(-300, 540, easeOutQuint(u)), 1250, 1.2, T); tag(c, 'EN EL BUS', 540, 560, { size: 34, bg: C.lav, sc: pb(T, t_b) });
      plant(c, lerp(-300, 540, easeOutQuint(u)) - 100, 860, .5, 1, { T, glow: .7 }); }
    else { for (let k = 0; k < 5; k++) person(c, 180 + k * 150, 1340, .62, { seed: 40 + k, shirt: k === 3 ? YOU : ['#3B4466', C.lav, C.vio, YOU, C.navy][k], ...idle(T, k), look: k === 3 ? -1 : 1, mouth: 'flat' });
      tag(c, 'EN LA FILA DEL BANCO', 540, 560, { size: 34, bg: C.paper, sc: pb(T, t_f) }); plant(c, 630, 900, .5, 1, { T, glow: .7 });
      if (T > t_c) { stamp(c, 'CODICIA', 540, 720, T, t_c + .1, { size: 70, col: C.red, rot: -.04 }); const g = pr(T, t_c + .4, .3); ln(c, [[340, 690], [340 + 400 * g, 760]], { w: 12, col: C.red, straight: true, seed: 6950 }); }
      if (T > t_o) tag(c, 'YA NO ES «ALGO DE OTROS»', 540, 1100, { size: 32, bg: C.gold, sc: pb(T, t_o) }); }
  }); }

// 5 · TikTok · En la casa: «eso es para ricos», «muy arriesgado», «no te compliques»
if (has('familia')) { const s = 'familia', t_r = As(s, 'para ricos.'), t_a = As(s, 'muy arriesgado.'), t_m = As(s, 'no te compliques.');
  hit(t_r + .1, 10, 'impact'); hit(t_a + .1, 10, 'impact'); hit(t_m + .1, 12, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_m, 1.0], [t_m + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'Y EN LA CASA…', 540, 200, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    [[160, 9, C.vio, false], [920, 3, C.navy, true], [700, 7, C.lav, true]].forEach(([x, sd, sh, f], i) => person(c, x, 1340, .8, { seed: sd, shirt: sh, flip: f, old: i === 1, ...idle(T, i), look: f ? -1 : 1, mouth: 'flat', brow: 1 }));
    person(c, 420, 1340, .85, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_m ? 'flat' : 'o', sweat: T > t_a ? T : 0 });
    shp(c, R4(100, 1200, 880, 40), '#A8743F', { sharp: true, w: 5, lc: C.ink, seed: 7000 }); shp(c, R4(140, 1240, 30, 100), '#8A5A2B', { sharp: true, w: 4, lc: C.ink, seed: 7004 }); shp(c, R4(910, 1240, 30, 100), '#8A5A2B', { sharp: true, w: 4, lc: C.ink, seed: 7005 });
    plant(c, 560, 1200, .45, 1, { T, wilt: .6 * pr(T, t_r, 2.5, easeIO) });
    bubble(c, 'eso es para ricos', 300, 520, pb(T, t_r), { tail: 20, rot: -.03, seed: 7001 }); bubble(c, 'muy arriesgado', 780, 640, pb(T, t_a), { tail: -20, rot: .04, seed: 7002, bg: '#FFD9D1' });
    bubble(c, 'no te compliques', 600, 840, pb(T, t_m), { tail: 30, rot: -.02, seed: 7003 });
  }); }

// 6 · El problema: la guardan para después (y la matica se marchita)
if (has('despues')) { const s = 'despues', t_g = TK ? As(s, 'para después.') : As(s, 'para después.'), t_1 = As(s, 'Cuando gane más.'), t_2 = As(s, 'Cuando entienda.'), t_3 = TK ? As(s, 'el mercado baje.') : null, t_n = As(s, 'nunca llega.');
  hit(t_g + .1, 10, 'impact'); hit(t_1 + .1, 8, 'ping'); hit(t_2 + .1, 8, 'ping'); if (t_3) hit(t_3 + .1, 8, 'ping'); hit(t_n + .1, 16, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_n, 1.0], [t_n + .6, 1.07]]) + .012 * Math.sin(L));
    tx(c, 'PARA DESPUÉS', 540, 200, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    // caja «DESPUÉS» donde se guarda la idea
    shp(c, R4(150, 900, 380, 260), '#A8743F', { sharp: true, w: 5, lc: C.ink, seed: 7100 }); tx(c, 'DESPUÉS', 340, 1030, { size: 50, f: 'ui', col: C.paper });
    const kin = pr(T, t_g, .7, easeIO); plant(c, lerp(700, 340, kin), lerp(1220, 890, kin) - Math.sin(kin * Math.PI) * 160, .7, 1, { T, wilt: pr(T, t_1, Math.max(1, t_n - t_1), easeIO) });
    shp(c, [[150, 900], [530, 900], [560 - 40 * kin, 860 - 120 * (1 - kin)], [180, 860]], '#C98E57', { w: 5, lc: C.ink, seed: 7101 });
    [['CUANDO GANE MÁS', t_1, 460], ['CUANDO ENTIENDA', t_2, 600], ['CUANDO EL MERCADO BAJE', t_3, 740]].forEach(([w, t, y], i) => { if (t == null) return; tag(c, w, 760, y + (TK ? 0 : 40), { size: 30, bg: i === 1 ? C.lav : C.goldL, sc: pb(T, t), rot: i % 2 ? .04 : -.04 }); });
    person(c, 820, 1340, .9, { seed: 5, shirt: YOU, ...idle(T), flip: true, look: -1, mouth: T > t_n ? 'o' : 'flat', brow: T > t_n ? 1 : 0 });
    stamp(c, 'NUNCA LLEGA', 540, 1220, T, t_n + .1, { size: 72, col: C.red, rot: -.04 });
  }); }

// 7 · Pasos: aprende qué es diversificar, aparta tu primer ahorro (TK: y entiende qué compras); la matica revive y crece
if (has('pasos')) { const s = 'pasos', t_1 = As(s, 'qué es diversificar.'), t_2 = As(s, 'primer ahorro,'), t_3 = TK ? As(s, 'entiende qué estás comprando.') : null, t_q = TK ? As(s, 'no la dejes quieta.') : sec(s).t0;
  if (TK) hit(t_q + .1, 10, 'stamp'); hit(t_1 + .1, 12, 'impact'); hit(t_2 + .1, 12, 'ping'); if (t_3) hit(t_3 + .1, 12, 'impact');
  const tEnd = t_3 ?? t_2;
  scene(s, TK ? 'whip' : 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, TK ? 'NO LA DEJES QUIETA' : 'ESTA SEMANA', 540, 200, { size: 88, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    if (TK) tag(c, 'ESTA SEMANA', 540, 300, { size: 30, bg: C.goldL, sc: pb(T, t_q + .3) });
    stepCard(c, 1, 'APRENDE QUÉ ES DIVERSIFICAR', 540, 450, pb(T, t_1 - .3), T > t_1 + .3, T, t_1 + .3);
    stepCard(c, 2, 'APARTA TU PRIMER AHORRO', 540, 610, pb(T, t_2 - .3), T > t_2 + .3, T, t_2 + .3);
    if (t_3) stepCard(c, 3, 'ENTIENDE QUÉ ESTÁS COMPRANDO', 540, 770, pb(T, t_3 - .5), T > t_3 + .5, T, t_3 + .5);
    const gr = pr(T, t_1, Math.max(1, tEnd - t_1 + .8), easeIO); plant(c, 760, 1340, .9 + .35 * gr, .35 + .65 * gr, { T, wilt: TK ? 0 : 0, glow: gr });
    if (T > t_2) { const u = ((T - t_2) % .7) / .7; coin(c, 300, lerp(980, 1150, easeIn(u)), 24); }
    person(c, 330, 1340, .95, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'smile', armR: [1.5, .8] });
  }); }

// 8 · Cierre (noche): paso a paso, la pregunta para comentarios
if (has('cierre')) { const s = 'cierre', t_s = As(s, 'no se cumple sola:'), t_p = As(s, 'paso a paso.'), t_h = As(s, 'Hace cuánto'), t_c = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_s + .1, 8, 'ping'); hit(t_p + .1, 12, 'impact'); hit(t_h + .1, 14, 'stamp'); sfx(t_end + .2, 'ping');
  const ST = [[200, 1380], [360, 1300], [520, 1225], [680, 1150], [840, 1075]];
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, 'NO SE CUMPLE SOLA', 540, 240, { size: 76, col: C.chalk, sh: C.goldD, clipP: pr(T, t_s - .3, .6, easeIO), max: 1000 });
    tx(c, 'SE CUMPLE PASO A PASO', 540, 340, { size: 66, col: C.gold, sh: null, clipP: pr(T, t_p - .4, .6, easeIO), max: 1000 });
    const lit = Math.max(0, Math.min(ST.length, Math.floor((T - t_p + .4) / .22)));
    ST.forEach(([x, y], i) => shp(c, blob(x, y, 70, 22, 7200 + i, { n: 20, amp: .06 }), i < lit ? C.gold : '#3B4466', { w: 4, lc: C.chalk, seed: 7200 + i }));
    const pi = Math.min(ST.length - 1, lit), pp = ST[Math.max(0, pi - 1)]; INKC = C.ink;
    person(c, pp[0], pp[1] - 10, .75, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'smile', walk: lit < ST.length && T > t_p ? T * 7 : undefined, prop: (cc, hL, hR) => plant(cc, hR[0] + 30, hR[1] + 40, .35, 1, { T, glow: .8 }) });
    const kq = pb(T, t_h); if (kq > 0) { card(c, 540, 650 + 8 * Math.sin(T * 1.7), 900, 300, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 7300, draw: (cc) => { tx(cc, 'TE LEO EN LOS COMENTARIOS', 0, -115, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Hace cuánto tienes', 0, -10, { size: 62, f: 'hand', col: C.ink, sh: null }); tx(cc, 'esa idea en la cabeza?', 0, 70, { size: 62, f: 'hand', col: C.goldD, sh: null }); } }); }
    const ke = pr(T, Math.max(t_c, t_end - 1.5) , .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); }
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'Casi nadie piensa'); drawScene(c, SC[k], Math.min(t + .6, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('idea-invertir', cover);
