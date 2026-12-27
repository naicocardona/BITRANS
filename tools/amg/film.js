// TITÁN · Reflexión «¿Tus amigos deciden cuánto vas a ganar?» · Short (sh) y TikTok (tk) · kit híbrido con varios personajes genéricos
// Tema tomado de una referencia de Lady (3 dic 2026); texto, escenas y visuales propios de TITÁN (sin reflector negro ni frases de la referencia).
// Dato: Chetty et al., «Social capital I», Nature 2022 (21.000 millones de amistades de Facebook, EE. UU.): +20 % de ingreso adulto ESTIMADO para niños
// de familias de bajos ingresos con la conexión económica del niño promedio de familia de ingresos altos.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function bubble(c, s, x, y, k, o = {}) { if (k <= 0) return; const w = tw(c, s, { size: o.size || 44, f: 'hand' }) + 70, h = (o.size || 44) * 1.9;
  c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, [[(o.tail ?? 0) - 18, h / 2 - 6], [(o.tail ?? 0) + 18, h / 2 - 6], [(o.tail ?? 0) * 1.4, h / 2 + 46]], o.bg || C.paper, { w: 4, lc: C.ink, seed: 8101 });
  shp(c, blob(0, 0, w / 2, h / 2, o.seed ?? 8102, { n: 30, amp: .03 }), o.bg || C.paper, { w: 4, lc: C.ink, seed: o.seed ?? 8102 });
  tx(c, s, 0, 3, { size: o.size || 44, f: 'hand', col: o.col || C.ink, sh: null }); c.restore(); }
function xMark(c, x, y, r, g, seed) { if (g <= 0) return; ln(c, [[x - r, y - r], [x - r + 2 * r * g, y - r + 2 * r * g]], { w: 14, col: C.red, straight: true, seed }); if (g > .5) ln(c, [[x + r, y - r], [x + r - 2 * r * (g - .5) * 2, y - r + 2 * r * (g - .5) * 2]], { w: 14, col: C.red, straight: true, seed: seed + 1 }); }
// red de amistades: puntos que se conectan (semilla fija, determinista)
const NET = Array.from({ length: 46 }, (_, i) => [90 + ((i * 137) % 900), 380 + ((i * 251) % 560), i % 5 === 0 ? 1 : 0]);
function network(c, T, t0, o = {}) { const k = pr(T, t0, 1.6, easeIO), n = Math.floor(k * NET.length);
  c.save(); c.globalAlpha = o.al ?? 1; for (let i = 1; i < n; i++) { const a = NET[i], b = NET[Math.max(0, i - 1 - (i % 3))]; ln(c, [a, b], { w: 2.5, col: '#9AA0B5', straight: true, seed: 8200 + i, taper: 0 }); }
  for (let i = 0; i < n; i++) { const [x, y, g] = NET[i]; c.fillStyle = g ? C.gold : C.navy2; c.beginPath(); c.arc(x, y + Math.sin(T * 2 + i) * 3, g ? 11 : 8, 0, TAU); c.fill(); } c.restore(); }
function stepCard(c, n, s, x, y, k, done, T, tDone) { card(c, x, y, 800, 130, { sc: k, rot: n % 2 ? .012 : -.012, seed: 8300 + n, draw: (cc) => {
  shp(cc, blob(-330, 0, 42, 42, 8310 + n, { n: 20, amp: .05 }), C.navy, { w: 4, lc: C.ink, seed: 8310 + n }); tx(cc, String(n), -330, 3, { size: 50, col: C.gold, sh: null });
  tx(cc, s, 40, 3, { size: 34, f: 'ui', col: C.ink, max: 600 });
  if (done) { const g = pr(T, tDone, .3); ln(cc, [[320, 0], [342, 26], [382, -30]], { w: 9, col: C.green, p: g, seed: 8320 + n }); } } }); }
function book(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shp(c, R4(-70, -90, 140, 180), C.vio, { sharp: true, w: 4, lc: C.ink, seed: 8400 }); shp(c, R4(-70, -90, 22, 180), '#4B3578', { sharp: true, w: 3, lc: C.ink, seed: 8401 });
  tx(c, 'INVERTIR', 12, -20, { size: 22, f: 'ui', col: C.paper }); tx(c, '101', 12, 20, { size: 30, f: 'ui', col: C.gold }); c.restore(); }
function miniChart(c, x, y, s, p) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-80, -60, 160, 120), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 8500 });
  ln(c, [[-60, 40], [-25, 15], [5, 25], [30, -10], [60, -40]], { w: 6, col: C.green, p, seed: 8501 }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: 21.000 millones de amistades; con amigos de más plata, +20 % (estimación)
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'veintiún mil millones'), t_i = As(s, 'algo incómodo:'), t_a = As(s, 'amigos de más plata'), t_v = As(s, 'veinte por ciento más.');
  hit(.05, 8, 'stamp'); hit(t_m + .1, 10, 'impact'); hit(t_i + .1, 14, 'impact'); hit(t_a + .1, 10, 'ping'); hit(t_v + .15, 18, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); const ph2 = pr(T, t_a - .3, .7, easeIO); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_i, 1.0], [t_i + .4, 1.05], [t_a, 1.0], [t_v, 1.0], [t_v + .5, 1.06]]) + .01 * Math.sin(L * 1.3));
    tx(c, '¿TUS AMIGOS DECIDEN', 540, 160, { size: 74, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'CUÁNTO VAS A GANAR?', 540, 250, { size: 74, col: C.goldD, sh: C.ink, sc: pb(T, .25), max: 1000 });
    if (ph2 < 1) { c.save(); c.globalAlpha = 1 - ph2; network(c, T, .2); const kc = pb(T, t_m); if (kc > 0) pill(c, '21.000 MILLONES DE AMISTADES', 540, 680, { size: 40, f: 'ui', sc: kc });
      if (T > t_i) stamp(c, 'ALGO INCÓMODO', 540, 820, T, t_i + .1, { size: 54, col: C.red, rot: -.04 }); c.restore(); }
    if (ph2 > 0) { c.save(); c.globalAlpha = ph2;
      // niño A: amigos del mismo ingreso; niño B: amigos de más ingresos
      const fr = (x0, gold) => { for (let k = 0; k < 4; k++) { const a = -2.6 + k * .55, fx = x0 + Math.cos(a) * 190, fy = 860 + Math.sin(a) * 190; ln(c, [[x0, 820], [fx, fy]], { w: 4, col: gold ? C.gold : '#9AA0B5', straight: true, seed: 8600 + k + (gold ? 10 : 0), p: pr(T, t_a, .6) });
        c.fillStyle = gold ? C.gold : '#7C8299'; c.beginPath(); c.arc(fx, fy, 22, 0, TAU); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 3; c.stroke(); } };
      fr(300, false); fr(780, true);
      person(c, 300, 1230, .78, { seed: 8, shirt: C.lav, ...idle(T), look: 0, mouth: 'flat' }); person(c, 780, 1230, .78, { seed: 5, shirt: YOU, ...idle(T, 1), look: 0, mouth: T > t_v ? 'grin' : 'smile' });
      tag(c, 'AMIGOS CON MÁS INGRESOS', 780, 585, { size: 24, bg: C.goldL, sc: pb(T, t_a + .2) });
      const kv = pb(T, t_v); if (kv > 0) { pill(c, '+20 %', 780, 1330, { size: 70, sc: kv }); burst(c, 780, 1330, T, t_v + .1, { R: 170 }); tag(c, 'ESTIMACIÓN · EE. UU.', 780, 1430, { size: 24, bg: C.paper, sc: kv }); }
      c.restore(); }
    src(c, 'Chetty y otros, «Social capital I», Nature, 2022 · niños de familias de bajos ingresos · estimación del estudio', 345);
  }); }

// 2 · El estudio: Nature, 2022, EE. UU. · lo que más pesó fue con quién se juntaban
if (has('estudio')) { const s = 'estudio', t_n = As(s, 'Nature'), t_e = As(s, 'Estados Unidos.'), t_m = As(s, 'lo que más pesó'), t_j = As(s, 'con quién se juntaban.');
  hit(t_n + .1, 10, 'impact'); hit(t_e + .1, 8, 'ping'); hit(t_m + .1, 10, 'impact'); hit(t_j + .1, 16, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); const zm = pr(T, t_m - .2, .8, easeIO); camS(c, T, 540, lerp(960, 1000, zm), 1.0 + .06 * zm + .012 * Math.sin(L));
    tx(c, 'EL ESTUDIO', 540, 200, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    card(c, 540, 470, 760, 260, { sc: pb(T, sec(s).t0), band: C.navy, seed: 8700, rot: -.015, draw: (cc) => { tx(cc, 'REVISTA CIENTÍFICA', 0, -95, { size: 28, f: 'ui', col: C.chalk });
      tx(cc, 'Nature · 2022', 0, -5, { size: 64, f: 'hand', col: C.ink, sh: null, sc: pb(T, t_n) }); tx(cc, 'DATOS DE ESTADOS UNIDOS', 0, 70, { size: 30, f: 'ui', col: C.goldD, al: pb(T, t_e) }); } });
    // la lupa recorre un grupo de amigos
    const gx = lerp(250, 760, .5 + .5 * Math.sin(T * .9)); for (let k = 0; k < 6; k++) person(c, 140 + k * 160, 1250, .55, { seed: 50 + k, shirt: [C.vio, C.lav, '#3B4466', C.navy, YOU, C.lav][k], ...idle(T, k), look: k < 3 ? 1 : -1, mouth: 'smile' });
    for (let k = 0; k < 5; k++) ln(c, [[140 + k * 160, 1010], [300 + k * 160, 1010]], { w: 4, col: k === 3 ? C.gold : '#9AA0B5', seed: 8710 + k, p: pr(T, t_m, .5) });
    c.save(); c.translate(gx, 1060); ring(c, 0, 0, 120, 120, 1, { col: C.ink, w: 9, seed: 8720 }); ln(c, [[85, 85], [170, 170]], { w: 18, col: C.ink, straight: true, seed: 8721 }); c.restore();
    stamp(c, 'CON QUIÉN SE JUNTABAN', 540, 760, T, t_j + .1, { size: 56, col: C.goldD, rot: -.03 });
    src(c, 'Entre las medidas de amistad del estudio, la conexión con personas de más ingresos fue la que más predijo la movilidad', 1400);
  }); }

// 3 · Lo normal se aprende de quien te rodea · en tu casa nadie invierte
if (has('normal')) { const s = 'normal', t_n = As(s, 'te parece normal'), t_r = As(s, 'quien te rodea.'), t_c = TK ? As(s, 'nadie invierte,') : As(s, 'en tu casa'), t_o = As(s, 'cosa de otros.');
  hit(t_n + .1, 10, 'impact'); hit(t_r + .1, 12, 'ping'); hit(t_c + .1, 10, 'impact'); hit(t_o + .1, 14, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.0], [t_o, 1.0], [t_o + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'LO NORMAL', 540, 190, { size: 100, col: C.ink, sc: pb(T, sec(s).t0 - .3) }); tx(c, 'SE APRENDE', 540, 290, { size: 70, col: C.goldD, sh: C.ink, sc: pb(T, t_n) });
    // círculo de personas alrededor de «tú»
    const kr = pr(T, sec(s).t0, Math.max(.8, t_r - sec(s).t0), easeIO); ring(c, 540, 870, 380 * kr + 1, 300 * kr + 1, kr, { col: C.gold, w: 8, seed: 8800 });
    const PP = [[220, 760], [860, 760], [260, 1060], [820, 1060], [540, 600]]; PP.forEach(([x, y], i) => { const k = pb(T, sec(s).t0 + .2 + i * .35); if (k > 0) person(c, x, y + 120, .42 * k, { seed: 60 + i, shirt: ['#3B4466', C.lav, C.vio, C.navy, '#3B4466'][i], flip: x > 540, ...idle(T, i), look: x > 540 ? -1 : 1, mouth: 'flat' }); });
    person(c, 540, 1050, .6, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_o ? 'flat' : 'smile' });
    if (T > t_c) tag(c, 'EN TU CASA: NADIE INVIERTE', 540, 1260, { size: 30, bg: C.paper, sc: pb(T, t_c) });
    bubble(c, 'eso es de otros', 800, 560, pb(T, t_o), { tail: -40, rot: .04, seed: 8810, bg: '#FFD9D1' });
  }); }

// 4 · TikTok · El plan de todos: cuota, tarjeta, prima para gastar
if (has('cuota')) { const s = 'cuota', t_q = As(s, 'la cuota,'), t_t = As(s, 'la tarjeta'), t_p = As(s, 'la prima'), t_n = As(s, 'lo normal.'), t_f = As(s, 'otra forma.');
  hit(t_q + .1, 10, 'impact'); hit(t_t + .1, 10, 'impact'); hit(t_p + .1, 10, 'impact'); hit(t_n + .1, 14, 'stamp'); hit(t_f + .1, 10, 'ping');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'EL PLAN DE TODOS', 540, 200, { size: 88, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    [['LA CUOTA', t_q, 250, 470, -.05, '#FFD3CB'], ['LA TARJETA', t_t, 800, 520, .05, C.lav], ['LA PRIMA… PARA GASTARLA', t_p, 540, 690, -.02, C.goldL]].forEach(([w, t, x, y, r, bgc], i) => {
      const k = pr(T, t - .1, .5, easeOutBack); if (k <= 0) return; tag(c, w, x, lerp(y - 300, y, k), { size: 40, bg: bgc, rot: r }); });
    for (let k = 0; k < 4; k++) person(c, 180 + k * 240, 1300, .7, { seed: 70 + k, shirt: [C.vio, '#3B4466', C.lav, C.navy][k], ...idle(T, k), look: 0, mouth: 'smile', prop: k % 2 ? (cc, hL, hR) => { shp(cc, R4(hR[0], hR[1] - 40, 90, 56), C.navy, { sharp: true, w: 3, lc: C.ink, seed: 8900 + k }); } : undefined });
    stamp(c, 'LO NORMAL', 540, 870, T, t_n + .1, { size: 80, col: C.red, rot: -.04 });
    if (T > t_f) tx(c, '¿Y LA OTRA FORMA?', 540 + 6 * Math.sin(T * 5), 1010, { size: 60, col: C.vio, sh: C.ink, sc: pb(T, t_f) });
  }); }

// 5 · TikTok · Ojo: no es alejarte de tu familia ni buscar amigos millonarios
if (has('ojo')) { const s = 'ojo', t_o = As(s, 'Ojo:'), t_f = As(s, 'tu familia,'), t_m = As(s, 'amigos millonarios.');
  hit(t_o + .05, 16, 'stamp'); hit(t_f + .2, 12, 'impact'); hit(t_m + .2, 12, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    stamp(c, 'OJO', 540, 230, T, Math.max(sec(s).t0, t_o - .1), { size: 120, col: C.goldD, rot: -.03 });
    card(c, 300, 760, 420, 520, { sc: pb(T, Math.min(t_f - .4, sec(s).t0 + .3)), seed: 8950, rot: -.02, draw: (cc) => { tx(cc, 'ALEJARTE DE', 0, -200, { size: 32, f: 'ui', col: C.ink }); tx(cc, 'TU FAMILIA', 0, -158, { size: 32, f: 'ui', col: C.ink });
      for (let k = 0; k < 3; k++) { cc.save(); cc.translate(-120 + k * 120, 210); person(cc, 0, 0, .5, { seed: 80 + k, shirt: [C.vio, C.lav, '#3B4466'][k], old: k === 1, look: 0, mouth: 'smile' }); cc.restore(); } } });
    card(c, 780, 760, 420, 520, { sc: pb(T, t_m - .4), seed: 8951, rot: .02, draw: (cc) => { tx(cc, 'BUSCAR AMIGOS', 0, -200, { size: 32, f: 'ui', col: C.ink }); tx(cc, 'MILLONARIOS', 0, -158, { size: 32, f: 'ui', col: C.ink });
      cc.save(); cc.translate(0, 210); person(cc, 0, 0, .6, { seed: 9, shirt: C.navy, look: 0, mouth: 'grin' }); cc.restore(); pill(cc, '$$$', 0, -60, { size: 50 }); } });
    xMark(c, 300, 760, 170, pr(T, t_f + .3, .5), 8960); xMark(c, 780, 760, 170, pr(T, t_m + .3, .5), 8962);
    tag(c, 'NO ES ESO', 540, 1180, { size: 40, bg: '#FFD3CB', sc: pb(T, t_m + .6) });
  }); }

// 6 · Cambiar la conversación: alguien que ahorre, un libro, quien ya lo hace sin promesas
if (has('cambia')) { const s = 'cambia', t_c = As(s, 'cambiar la conversación'), t_1 = TK ? As(s, 'alguien que ahorre') : As(s, 'alguien que ahorre,'), t_2 = TK ? As(s, 'Lee un libro') : As(s, 'un buen libro,'), t_3 = TK ? As(s, 'sin promesas.') : As(s, 'sin promesas.');
  hit(t_c + .1, 12, 'stamp'); hit(t_1 + .1, 10, 'impact'); hit(t_2 + .1, 10, 'impact'); hit(t_3 + .1, 12, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'CAMBIA LA', 540, 190, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) }); tx(c, 'CONVERSACIÓN', 540, 300, { size: 96, col: C.goldD, sh: C.ink, sc: pb(T, t_c) });
    stepCard(c, 1, 'ALGUIEN QUE AHORRE Y HABLE SIN PENA', 540, 460, pb(T, t_1 - .3), T > t_1 + .4, T, t_1 + .4);
    stepCard(c, 2, 'UN LIBRO DE INVERSIÓN', 540, 620, pb(T, t_2 - .3), T > t_2 + .4, T, t_2 + .4);
    stepCard(c, 3, 'QUIEN YA LO HACE, SIN PROMESAS', 540, 780, pb(T, t_3 - .6), T > t_3 + .3, T, t_3 + .3);
    person(c, 330, 1330, .9, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'smile', armR: T > t_2 ? [1.6, .9] : undefined, prop: T > t_2 ? (cc, hL, hR) => book(cc, hR[0] + 30, hR[1] - 40, .7, .1) : undefined });
    person(c, 760, 1330, .9, { seed: 12, shirt: C.vio, flip: true, ...idle(T, 1), look: -1, mouth: Math.sin(T * 9) > 0 && T > t_1 ? 'o' : 'smile' });
    bubble(c, '¿y tú cómo ahorras?', 330, 920, pb(T, t_1 + .2) * (T < t_2 + 1.5 ? 1 : 0), { tail: 30, rot: -.03, seed: 9001, size: 40 });
    bubble(c, 'poquito, cada mes', 780, 920, pb(T, t_2 + 1.5), { tail: -30, rot: .03, seed: 9002, size: 40, bg: C.goldL });
  }); }

// 7 · TikTok · Puedes ser la primera persona de tu casa que lo hace bien
if (has('primera')) { const s = 'primera', t_n = As(s, 'nadie invierte,'), t_p = As(s, 'la primera persona'), t_b = As(s, 'lo hace bien.');
  hit(t_n + .1, 8, 'impact'); hit(t_p + .1, 16, 'stamp'); hit(t_b + .1, 12, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); const st = pr(T, t_p - .2, .8, easeIO); camS(c, T, 540, lerp(960, 1000, st), 1.0 + .07 * st + .012 * Math.sin(L));
    tx(c, 'LA PRIMERA PERSONA', 540, 200, { size: 84, col: C.ink, sc: pb(T, t_p - .2), max: 1000 });
    if (st > 0) { c.save(); const gr = c.createRadialGradient(540, 1050, 20, 540, 1050, 420); gr.addColorStop(0, `rgba(233,217,174,${.8 * st})`); gr.addColorStop(1, 'rgba(233,217,174,0)'); c.fillStyle = gr; c.fillRect(0, 500, 1080, 1000); c.restore(); }
    [[180, 90, C.vio], [340, 91, '#3B4466'], [740, 92, C.lav], [900, 93, C.navy]].forEach(([x, sd, sh], i) => person(c, x, 1300, .68, { seed: sd, shirt: sh, old: i === 3, flip: x > 540, ...idle(T, i), look: x > 540 ? -1 : 1, mouth: T > t_b ? 'smile' : 'flat' }));
    person(c, 540, 1300 - 60 * st, .8 + .12 * st, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: 'grin', armR: [1.6, .8], prop: (cc, hL, hR) => miniChart(cc, hR[0] + 60, hR[1] - 50, .8, pr(T, t_b - .2, .8)) });
    tag(c, 'EN TU CASA', 540, 330, { size: 30, bg: C.goldL, sc: pb(T, t_n) });
    stamp(c, 'Y LO HACE BIEN', 540, 520, T, t_b + .1, { size: 64, col: C.goldD, rot: -.03 });
  }); }

// 8 · Cierre (noche): tu entorno no te define, pero sí te entrena · pregunta para comentarios
if (has('cierre')) { const s = 'cierre', t_d = As(s, 'no te define,'), t_e = As(s, 'sí te entrena.'), t_q = As(s, 'Alguien en tu familia'), t_c = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_d + .1, 10, 'impact'); hit(t_e + .1, 14, 'stamp'); hit(t_q + .1, 14, 'stamp'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, 'TU ENTORNO NO TE DEFINE', 540, 230, { size: 66, col: C.chalk, sh: C.goldD, clipP: pr(T, t_d - .4, .6, easeIO), max: 1000 });
    tx(c, 'PERO SÍ TE ENTRENA', 540, 330, { size: 74, col: C.gold, sh: null, clipP: pr(T, t_e - .3, .6, easeIO), max: 1000 });
    // ronda de personas conversando alrededor de «tú», con chispas doradas entre ellas
    const RR = [[300, 1300], [780, 1300], [180, 1180], [900, 1180]]; RR.forEach(([x, y], i) => { INKC = C.ink; person(c, x, y, .55, { seed: 95 + i, shirt: [C.lav, C.vio, '#3B4466', C.lav][i], flip: x > 540, ...idle(T, i), look: x > 540 ? -1 : 1, mouth: Math.sin(T * 7 + i) > .3 ? 'o' : 'smile' }); });
    person(c, 540, 1330, .7, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: 'smile' });
    for (let k = 0; k < 6; k++) { const u = (T * .6 + k / 6) % 1, x = lerp(300, 780, (k % 2) ? u : 1 - u), y = 1000 - Math.sin(u * Math.PI) * 90; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 6, 0, TAU); c.fill(); }
    const kq = pb(T, t_q); if (kq > 0) card(c, 540, 640 + 8 * Math.sin(T * 1.7), 900, 300, { sc: kq, rot: .01 * Math.sin(T * 1.3), bg: C.paper, band: C.gold, seed: 9100, draw: (cc) => { tx(cc, 'CUÉNTAME EN LOS COMENTARIOS', 0, -115, { size: 30, f: 'ui', col: C.ink });
      tx(cc, '¿Alguien en tu familia', 0, -10, { size: 62, f: 'hand', col: C.ink, sh: null }); tx(cc, 'invierte?', 0, 70, { size: 66, f: 'hand', col: C.goldD, sh: null }); } });
    const ke = pr(T, Math.max(t_c, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada =================
function cover(c) { const k = SC.findIndex(x => x.id === 'gancho'), t = As('gancho', 'veinte por ciento más.'); drawScene(c, SC[k], Math.min(t + .9, SC[k].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('tus-amigos', cover);
