// TITÁN · «Lotería: 99.000 años» · versión TikTok SIN MARCA (advertencia de TikTok, 1 dic 2026) · misma voz de Juan · sin tómbola, balotas ni tiquetes
// 1 en 15.401.568 = C(43,5) × 16 (Portafolio). 3 sorteos por semana (lun, mié, sáb) = 156 al año → ≈ 98.728 años en promedio.
// EJEMPLO HIPOTÉTICO: ~$6.000 por apuesta × 156 = $936.000 al año. Sin juzgar a quien juega.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
function src(c, s, y = 1312) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const BCOL = ['#E9C46A', '#F4A261', '#E76F51', '#8AB17D', '#B9A2E8', '#7FB7D9'];
const fmt = v => Math.round(v).toLocaleString('es-CO').replace(/,/g, '.');

// ---------- piezas ----------
function ball(c, x, y, r, n, col, seed) { shp(c, R4(x - r, y - r, 2 * r, 2 * r), col === '#E5E1D6' ? C.paper : col, { sharp: true, w: 3, lc: C.ink, seed });
  tx(c, String(n), x, y + 2, { size: r * .7, f: 'ui', col: C.ink, sh: null }); }
// tómbola: esfera transparente con balotas que rebotan
function drum(c, x, y, s, T, spin = 1) { c.save(); c.translate(x, y); c.scale(s, s);
  c.save(); c.globalAlpha = .3; shp(c, blob(0, 0, 220, 220, 7000, { n: 36, amp: .01 }), '#DCEFF5', { line: false }); c.restore();
  for (let k = 0; k < 14; k++) { const a = T * 3 * spin + k * 1.7, rr = 120 + 50 * Math.sin(k * 2.3 + T * 2 * spin); ball(c, Math.cos(a) * rr * .8, Math.sin(a * 1.1) * rr * .7, 30, (k * 7) % 43 + 1, BCOL[k % 6], 7010 + k); }
  ln(c, blob(0, 0, 220, 220, 7000, { n: 36, amp: .01 }).concat([blob(0, 0, 220, 220, 7000, { n: 36, amp: .01 })[0]]), { w: 6, seed: 7001 });
  shp(c, R4(-40, 215, 80, 90), '#3B4466', { sharp: true, w: 4, lc: C.ink, seed: 7002 }); shp(c, R4(-160, 300, 320, 40), '#3B4466', { sharp: true, w: 4, lc: C.ink, seed: 7003 }); c.restore(); }
function calStack(c, x, y, s, T, t9) { c.save(); c.translate(x, y); c.scale(s, s);
  const g = pr(T, t9 - .2, 1.6, easeIn), sp = 1 + 40 * g, yr = 2026 + Math.floor(T * .4) + Math.round(99000 * g);
  for (let k = 3; k >= 0; k--) { c.save(); c.translate(k * 14, k * 14); shp(c, R4(-200, -220, 400, 440), C.paper, { sharp: true, w: 5, lc: C.ink, seed: 7020 + k }); shp(c, R4(-200, -220, 400, 110), C.red, { sharp: true, w: 5, lc: C.ink, seed: 7030 + k }); c.restore(); }
  tx(c, 'AÑO', 0, -165, { size: 44, f: 'ui', col: C.paper, sh: null }); tx(c, fmt(yr), 0, 50, { size: 110, f: 'ui', col: C.ink, sh: null, max: 350, sc: 1 + .05 * Math.sin(T * 20) * pr(T, t9, .3) });
  const u = (T * sp) % 1; c.save(); c.translate(0, -220); c.rotate(-u * 1.2); c.globalAlpha = 1 - u; shp(c, R4(-200, 0, 400, 140), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 7040 }); c.restore();
  c.restore(); }
function ticket(c, x, y, s, rot, seed) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shp(c, R4(-90, -50, 180, 100), C.goldL, { sharp: true, w: 3, lc: C.ink, seed });
  tx(c, 'APUESTA', 0, -18, { size: 22, f: 'ui', col: C.ink, sh: null }); tx(c, '$6.000', 0, 22, { size: 26, f: 'ui', col: C.goldD, sh: null }); c.restore(); }
function hourglass(c, x, y, s, T) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(.15 * Math.sin(T * 1.5));
  shp(c, R4(-80, -130, 160, 20), '#8C5E31', { sharp: true, w: 4, lc: C.ink, seed: 7100 }); shp(c, R4(-80, 110, 160, 20), '#8C5E31', { sharp: true, w: 4, lc: C.ink, seed: 7101 });
  shp(c, [[-65, -110], [65, -110], [8, 0], [65, 110], [-65, 110], [-8, 0]], '#DCEFF5', { w: 4, lc: C.ink, seed: 7102 });
  const u = (T * .3) % 1; shp(c, [[-50 + 45 * u, -100 + 90 * u], [50 - 45 * u, -100 + 90 * u], [6, -5], [-6, -5]], C.gold, { line: false, sharp: true });
  shp(c, [[-55, 105], [55, 105], [55 * u, 105 - 60 * u], [-55 * u, 105 - 60 * u]], C.gold, { line: false, sharp: true }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: 99.000 años · la persona envejece esperando frente a la tómbola
if (has('gancho')) { const s = 'gancho', t_t = As(s, 'tres veces'), t_9 = As(s, 'noventa y nueve mil');
  hit(.05, 8, 'stamp'); hit(t_t + .1, 8, 'ping'); hit(t_9 + .3, 18, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 960], [t_9, 960], [t_9 + .6, 920]]), key(T, [[0, 1.0], [t_9, 1.0], [t_9 + .6, 1.07]]) + .01 * Math.sin(L * 1.3));
    tx(c, 'SI JUEGAS LOTERÍA', 540, 180, { size: 88, col: C.ink, sc: 1 + settle(T, .05, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'TODOS LOS SORTEOS…', 540, 285, { size: 70, col: C.goldD, sh: C.ink, sc: pb(T, .3), max: 1000 });
    calStack(c, 380, 720, 1.0, T, t_9);
    // contador de años que corre
    const yrs = Math.round(98728 * pr(T, t_9 - .2, 1.4, easeIO)); if (T > t_9 - .2) { pill(c, fmt(yrs >= 98700 ? 99000 : yrs) + ' AÑOS', 540, 1130, { size: 84, f: 'ui', col: C.gold, sc: pb(T, t_9 - .2) }); burst(c, 540, 1130, T, t_9 + 1.0, { R: 220 }); }
    hourglass(c, 830, 640, .9 * pb(T, t_t), T);
    const old = T > t_9 + .6; person(c, 860, 1460, .75, { seed: 5, shirt: C.gold, flip: true, ...idle(T), old, look: -1, mouth: T > t_9 ? 'o' : 'smile', brow: T > t_9 ? 1 : 0, sweat: T > t_9 && !old ? T : 0 });
    tag(c, 'EN PROMEDIO', 540, 1240, { size: 30, bg: C.paper, sc: pb(T, t_9 + .8) });
  }); }

// 2 · La probabilidad: 1 en 15.401.568 = 5 de 43 × superbalota de 16 · Short: el acumulado no la cambia
if (has('prob')) { const s = 'prob', t_1 = As(s, 'una en quince'), t_c = TK ? As(s, 'Cinco números') : null, t_s = TK ? As(s, 'superbalota') : null, t_a = TK ? null : As(s, 'el acumulado');
  hit(t_1 + .3, 16, 'stamp'); if (t_c) { hit(t_c + .1, 8, 'ping'); hit(t_s + .1, 10, 'impact'); } if (t_a) hit(t_a + .2, 12, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_1, 1.0], [t_1 + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'PREMIO MAYOR', 540, 200, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    stamp(c, '1 EN 15.401.568', 540, 340, T, t_1 + .3, { size: 80, col: C.red, rot: -.03 });
    // 43 balotas en grilla y se eligen 5 · 16 superbalotas
    for (let k = 0; k < 43; k++) { const g = pb(T, sec(s).t0 + .1 + k * .02); if (g <= 0) continue; const x = 150 + (k % 9) * 97, y = 500 + Math.floor(k / 9) * 92, pick = [6, 13, 21, 30, 38].includes(k) && T > (t_c ?? t_1) + .4;
      c.save(); c.translate(x, y); c.scale(g * (pick ? 1.25 : 1), g * (pick ? 1.25 : 1)); ball(c, 0, 0, 34, k + 1, pick ? C.gold : '#E5E1D6', 7200 + k); c.restore(); }
    if (t_s && T > t_s - .2) { pill(c, '5 DE 43  ×  1 DE 16', 540, 1000, { size: 34, f: 'ui', sc: pb(T, t_s) }); }
    if (t_a) { pill(c, 'EL ACUMULADO NO LA CAMBIA', 540, 1000, { size: 36, f: 'ui', col: C.gold, sc: pb(T, t_a + .1) }); }
    src(c, 'Portafolio · cálculo: C(43,5) × 16 = 15.401.568', 1090);
    person(c, 950, 1470, .6, { seed: 9, shirt: C.vio, flip: true, ...idle(T), look: -1, mouth: 'o', brow: 1 });
  }); }

// 3 · TikTok · Tamaño: una sola persona entre casi dos Bogotás
if (has('tamano')) { const s = 'tamano', t_p = As(s, 'una sola persona'), t_b = As(s, 'Bogotá.');
  hit(t_p + .2, 12, 'impact'); hit(t_b + .1, 14, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); const z = key(T, [[sec(s).t0, 1.0], [t_b, 1.0], [t_b + 1.2, 2.2]]); camS(c, T, key(T, [[sec(s).t0, 540], [t_b, 540], [t_b + 1.2, 702]]), key(T, [[sec(s).t0, 900], [t_b, 900], [t_b + 1.2, 812]]), z);
    tx(c, 'ES COMO ENCONTRAR', 540, 200, { size: 80, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 }); tx(c, 'A UNA PERSONA', 540, 300, { size: 80, col: C.goldD, sh: C.ink, sc: pb(T, t_p), max: 1000 });
    // dos «ciudades» de puntos (multitud)
    for (const [ox, sd] of [[300, 1], [780, 2]]) { const g = pr(T, sec(s).t0 + .2 * sd, .8); c.save(); c.globalAlpha = g; c.fillStyle = C.ink;
      for (let k = 0; k < 900; k++) { const a = k * 2.399, rr = 200 * Math.sqrt(k / 900); c.globalAlpha = g * (.25 + .35 * ((k * 7) % 5) / 5); c.beginPath(); c.arc(ox + Math.cos(a) * rr, 820 + Math.sin(a) * rr * .9, 3.2, 0, TAU); c.fill(); } c.restore();
      tag(c, 'BOGOTÁ', ox, 1080, { size: 30, bg: C.paper, sc: pb(T, t_b - .3 + sd * .2), rot: 0 }); }
    if (T > t_p) { const b = .6 + .4 * Math.abs(Math.sin(T * 6)); c.save(); c.globalAlpha = b; c.fillStyle = C.gold; c.beginPath(); c.arc(702, 812, 7, 0, TAU); c.fill(); c.restore(); ring(c, 702, 812, 24, 24, pr(T, t_p + .3, .5), { seed: 7301, w: 4 }); }
    src(c, 'Bogotá: ~7,9 millones de habitantes (DANE, proyección) · 15,4 millones ≈ 2 Bogotás', 1160);
  }); }

// 4 · Ejemplo hipotético: ~$6.000 × 156 sorteos = $936.000 al año
if (has('plata')) { const s = 'plata', t_e = As(s, 'Ejemplo hipotético:'), t_6 = As(s, 'seis mil'), t_9 = As(s, 'novecientos cuarenta');
  hit(t_e + .1, 12, 'stamp'); hit(t_6 + .2, 8, 'ping'); hit(t_9 + .3, 18, 'impact');
  scene(s, TK ? 'drop' : 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 940], [t_9, 940], [t_9 + .6, 980]]), key(T, [[0, 1.0], [t_9, 1.0], [t_9 + .6, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'TODO EL AÑO', 540, 200, { size: 96, col: C.ink, sc: pb(T, sec(s).t0 - .3) }); tag(c, 'EJEMPLO HIPOTÉTICO', 540, 310, { size: 26, bg: C.paper });
    pill(c, '≈ $6.000 POR APUESTA', 540, 420, { size: 44, f: 'ui', col: C.gold, sc: pb(T, t_6) });
    tag(c, 'LUN · MIÉ · SÁB = 156 SORTEOS', 540, 510, { size: 30, bg: C.goldL, sc: pb(T, t_6 + .6) });
    // tiquetes que caen y se apilan
    const n = Math.floor(40 * pr(T, t_6 + .4, Math.max(1.2, t_9 - t_6), x => x));
    for (let k = 0; k < n; k++) ticket(c, 260 + (k % 5) * 140 + Math.sin(k) * 8, 1000 - Math.floor(k / 5) * 46, .75, (k % 3 - 1) * .08, 7400 + k);
    if (T > t_9) { pill(c, '$936.000 AL AÑO', 540, 1140, { size: 70, f: 'ui', col: '#FFB4A6', sc: pb(T, t_9 + .2) }); burst(c, 540, 1140, T, t_9 + .3, { R: 220, col: C.red }); }
    src(c, 'Precio aproximado reportado por la prensa (jul. 2026); puede variar', 1240);
    person(c, 950, 1470, .6, { seed: 8, shirt: C.lav, flip: true, ...idle(T), look: -1, mouth: T > t_9 ? 'o' : 'flat', brow: T > t_9 ? 1 : 0 });
  }); }

// 5 · TikTok · El acumulado crece… la probabilidad no
if (has('acum')) { const s = 'acum', t_a = As(s, 'el acumulado'), t_n = As(s, 'no cambia'), t_s = As(s, 'Sigue siendo');
  hit(t_a + .1, 10, 'impact'); hit(t_n + .1, 14, 'stamp'); hit(t_s + .1, 10, 'ping');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, 1.0 + .012 * Math.sin(L));
    tx(c, 'OJO', 540, 200, { size: 120, col: C.red, sh: C.ink, sc: pb(T, sec(s).t0 - .3) });
    // valla del acumulado que crece (sin cifra real: «ACUMULADO» con signos)
    const g = 1 + .5 * pr(T, t_a, 1.6, easeIO); c.save(); c.translate(540, 560); c.scale(g, g); shp(c, R4(-220, -90, 440, 180), C.navy, { sharp: true, w: 5, lc: C.ink, seed: 7500 });
    tx(c, 'EL PREMIO', 0, -40, { size: 40, f: 'ui', col: C.gold, sh: null }); tx(c, 'CRECE', 0, 30, { size: 60, f: 'ui', col: C.goldL, sh: null }); c.restore();
    pill(c, '1 EN 15.401.568', 540, 920, { size: 60, f: 'ui', col: '#FFB4A6', sc: pb(T, t_n) });
    stamp(c, 'IGUAL', 800, 1030, T, t_s + .1, { size: 60, col: C.red, rot: .05 });
    person(c, 160, 1470, .7, { seed: 3, shirt: C.gold, ...idle(T), look: 1, mouth: 'o', brow: 1 });
  }); }

// 6 · TikTok · Lección: entretenimiento, no un plan
if (has('leccion')) { const s = 'leccion', t_d = As(s, 'por diversión'), t_f = As(s, 'no te haga falta.'), t_e = As(s, 'Es entretenimiento,'), t_p = As(s, 'no un plan.');
  hit(t_d + .1, 8, 'ping'); hit(t_f + .1, 10, 'impact'); hit(t_e + .1, 12, 'stamp'); hit(t_p + .1, 14, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 940, key(T, [[0, 1.0], [t_p, 1.0], [t_p + .5, 1.05]]) + .012 * Math.sin(L));
    tx(c, '¿NO JUGAR NUNCA?', 540, 200, { size: 90, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'POR DIVERSIÓN', 300, 380, { size: 34, bg: '#CFE8D5', sc: pb(T, t_d), rot: -.04 });
    tag(c, 'CON PLATA QUE NO TE HAGA FALTA', 600, 470, { size: 30, bg: C.goldL, sc: pb(T, t_f), rot: .03 });
    ticket(c, 330, 780, 1.6 * pb(T, sec(s).t0 + .2), -.08, 7600); tx(c, 'ENTRETENIMIENTO', 330, 920, { size: 32, f: 'ui', col: C.green, al: pr(T, t_e) });
    c.save(); c.translate(760, 780); c.scale(pb(T, sec(s).t0 + .5), pb(T, sec(s).t0 + .5)); shp(c, R4(-150, -100, 300, 200), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 7610 }); tx(c, 'PLAN DE', 0, -30, { size: 34, f: 'ui', col: C.ink, sh: null }); tx(c, 'AHORRO', 0, 20, { size: 34, f: 'ui', col: C.ink, sh: null });
    if (T > t_p + .2) { const q = pr(T, t_p + .2, .3); ln(c, [[-130, -80], [-130 + 260 * q, 80]], { w: 12, col: C.red, straight: true, seed: 7611 }); ln(c, [[-130, 80], [-130 + 260 * q, -80]], { w: 12, col: C.red, straight: true, seed: 7612 }); } c.restore();
    person(c, 540, 1470, .75, { seed: 5, shirt: C.gold, ...idle(T), mouth: 'smile', armL: [2.4, .4] });
  }); }

// 7 · Cierre (noche): pregunta para comentarios
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Tú juegas'), t_g = As(s, 'Cuánto crees'), t_end = DD.words[DD.words.length - 1][2], t_d = TK ? null : As(s, 'por diversión,');
  hit(t_q + .1, 14, 'stamp'); hit(t_g + .1, 12, 'impact'); sfx(t_end + .2, 'ping'); if (t_d) hit(t_d + .1, 8, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 420 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (t_d) tx(c, 'POR DIVERSIÓN, NO COMO PLAN', 540, 250, { size: 54, col: C.lav, sh: null, clipP: pr(T, t_d - .2, .6, easeIO), max: 1000 });
    tx(c, '¿TÚ JUEGAS LOTERÍA?', 540, 420, { size: 86, col: C.gold, sh: null, sc: pb(T, t_q), max: 1000 });
    tx(c, '¿CUÁNTO TE HAS GASTADO', 540, 560, { size: 58, col: C.chalk, sh: C.goldD, clipP: pr(T, t_g, .6, easeIO), max: 1000 });
    tx(c, 'ESTE AÑO?', 540, 640, { size: 58, col: C.chalk, sh: C.goldD, clipP: pr(T, t_g + .4, .6, easeIO), max: 1000 });
    // burbuja de comentario
    const kb = pb(T, t_g + .8); if (kb > 0) { c.save(); c.translate(540, 860); c.scale(kb, kb); shp(c, blob(0, 0, 200, 80, 7700, { n: 24, amp: .03 }), C.paper, { w: 4, lc: C.chalk, seed: 7700 });
      shp(c, [[-30, 70], [10, 70], [-50, 120]], C.paper, { w: 4, lc: C.chalk, seed: 7701 }); tx(c, 'CUÉNTALO ABAJO', 0, 4, { size: 44, f: 'ui', col: C.ink, sh: null }); c.restore(); }
    const ke = pr(T, t_end + .15, .5); if (ke > 0) { tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1380, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 }); tx(c, 'TITÁN HOLDING', 540, 1450, { size: 50, col: C.gold, sh: null, al: ke }); }
  }, true); }

// ================= portada =================
function cover(c) { const t = As('gancho', 'noventa y nueve mil'); drawScene(c, SC[0], Math.min(t + 2.2, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('loteria-probabilidad', cover);
