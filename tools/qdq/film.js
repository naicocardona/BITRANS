// TITÁN · Reflexión con varios personajes · «El que se queda» · Short (sh) y TikTok (tk) · kit híbrido (plantilla tools/env/)
// SITUACIÓN HIPOTÉTICA: cinco amigos genéricos. Sin cifras ni rentabilidades; no promete que la bolsa siempre se recupera.
'use strict';
const TK = MODE === 'tk';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
// [x, seed, camisa]; el del centro (dorado) es el que se queda
const FR = [[140, 9, C.vio], [335, 3, C.navy], [540, 5, YOU], [745, 7, C.lav], [940, 13, '#3B4466']];

// ---------- piezas ----------
function bubble(c, s, x, y, k, o = {}) { if (k <= 0) return; const w = tw(c, s, { size: o.size || 40, f: 'hand' }) + 70, h = (o.size || 40) * 1.9;
  c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, [[(o.tail ?? 0) - 18, h / 2 - 6], [(o.tail ?? 0) + 18, h / 2 - 6], [(o.tail ?? 0) * 1.4, h / 2 + 46]], o.bg || C.paper, { w: 4, lc: C.ink, seed: 8101 });
  shp(c, blob(0, 0, w / 2, h / 2, o.seed ?? 8102, { n: 30, amp: .03 }), o.bg || C.paper, { w: 4, lc: C.ink, seed: o.seed ?? 8102 });
  tx(c, s, 0, 3, { size: o.size || 40, f: 'hand', col: o.col || C.ink, sh: null }); c.restore(); }
function glow(c, x, y, r, a = .35, rgb = '233,217,174') { c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function hipo(c, y = 330) { tag(c, 'SITUACIÓN HIPOTÉTICA', 540, y, { size: 26, bg: C.paper }); }
function phone(c, x, y, s, red) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, R4(-55, -95, 110, 190), C.ink, { w: 4, lc: C.ink, seed: 8120 });
  c.fillStyle = red ? '#FBE3DE' : '#E9F4EE'; c.fillRect(-45, -80, 90, 150); ln(c, red ? [[-35, -40], [-10, -5], [10, -15], [35, 45]] : [[-35, 40], [-12, 15], [8, 25], [35, -30]], { w: 5, col: red ? C.red : C.green, seed: 8121 }); c.restore(); }
// gráfico de fondo que cae (forma ilustrativa, sin cifras)
function dropLine(c, T, t0, y0, depth, sd) { const P = []; for (let i = 0; i <= 30; i++) { const u = i / 30; P.push([80 + u * 920, y0 + depth * Math.pow(u, 1.4) + 18 * Math.sin(u * 23)]); }
  ln(c, P.slice(0, Math.max(2, Math.round(P.length * pr(T, t0, 1.4, x => x)))), { w: 9, col: C.red, seed: sd }); }
// los cinco amigos; gone(i) ∈ [0,1]: 0 presente, 1 ya se fue (camina hacia el borde y se desvanece)
function friends(c, T, Y, s, gone, m = () => ({})) { FR.forEach(([x, sd, sh], i) => { const g = gone(i); if (g >= 1) return; const dir = x < 540 ? -1 : 1, xx = x + dir * g * 520;
  c.save(); c.globalAlpha = 1 - g * .9; person(c, xx, Y, s, { seed: sd, shirt: sh, ...idle(T, i), walk: g > 0 ? T * 9 : undefined, flip: g > 0 && dir < 0, look: g > 0 ? dir : (i < 2 ? 1 : i > 2 ? -1 : 0), ...m(i) }); c.restore(); }); }
function check(c, s, ok, x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); shp(c, R4(-420, -52, 840, 104), ok ? '#E3F5EA' : '#FBE3DE', { sharp: true, w: 4, lc: C.ink, seed: 8150 + (ok ? 1 : 0) + Math.round(y) });
  tx(c, ok ? '✓' : '✗', -360, 4, { size: 64, col: ok ? C.green : C.red, sh: null }); tx(c, s, 40, 2, { size: 38, f: 'ui', col: C.ink, max: 680 }); c.restore(); }
function stars(c, T, n = 16, h = 380) { for (let k = 0; k < n; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % h + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); } }

// ================= escenas =================
// 1 · Gancho: cinco empezaron; hoy solo uno sigue; no es el más inteligente
if (has('gancho')) { const s = 'gancho', t_5 = As(s, 'Cinco amigos'), t_1 = As(s, 'solo uno sigue.'), t_i = As(s, 'más inteligente.');
  hit(.05, 14, 'stamp'); hit(t_1 + .1, 18, 'impact'); hit(t_i + .1, 14, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, key(T, [[0, 960], [t_1, 960], [t_1 + .6, 1000]]), key(T, [[0, 1.0], [t_1, 1.0], [t_1 + .6, 1.04]]) + .01 * Math.sin(L * 1.3));
    tx(c, '5 EMPEZARON', 540, 235, { size: 100, col: C.ink, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }) });
    if (T > t_1) tx(c, 'SOLO 1 SIGUE', 540, 560, { size: 104, col: C.goldD, sh: C.ink, sc: pb(T, t_1) });
    hipo(c, 345);
    const fade = pr(T, t_1, .5);
    const drawF = i => { const [x, sd, sh] = FR[i]; person(c, x, 1300, .7, { seed: sd, shirt: sh, ...idle(T, i), look: i < 2 ? 1 : i > 2 ? -1 : 0, mouth: i === 2 ? 'smile' : (T > t_1 ? 'flat' : 'grin'),
      jump: T < t_1 ? Math.max(0, Math.sin(T * 5 + i)) * 12 : 0, armR: [1.5, .9], prop: (cc, hL, hR) => phone(cc, hR[0] + 10, hR[1] - 60, .45, false) }); };
    [0, 1, 3, 4].forEach(drawF); if (fade > 0) { c.save(); const vg = c.createLinearGradient(0, 860, 0, 1380), va = .7 * fade; vg.addColorStop(0, 'rgba(246,244,239,0)'); vg.addColorStop(.12, `rgba(246,244,239,${va})`); vg.addColorStop(.85, `rgba(246,244,239,${va})`); vg.addColorStop(1, 'rgba(246,244,239,0)'); c.fillStyle = vg; c.fillRect(-100, 860, 1280, 520); c.restore(); }
    glow(c, 540, 1120, 300, .55 * fade + .1); drawF(2);
    if (T > t_i - .2) { pill(c, 'EL MÁS INTELIGENTE', 335, 760, { size: 40, f: 'ui', sc: pb(T, t_i - .2), col: C.goldL }); arrow(c, [335, 810], [335, 900], pr(T, t_i, .4), { col: C.gold, bend: 0, w: 7 });
      stamp(c, 'NO ES ÉL', 760, 800, T, t_i + .15, { size: 60, col: C.red, rot: .05 }); }
    pill(c, 'MISMO AÑO', 540, 420, { size: 40, f: 'ui', sc: pb(T, t_5 + .3) * (1 - pr(T, t_1 - .2, .2)) });
  }); }

// 2 · TikTok · Primera caída: dos venden («es un casino»)
if (has('caida1')) { const s = 'caida1', t_p = As(s, 'Primera caída:'), t_r = As(s, 'cuenta en rojo.'), t_v = As(s, 'Dos venden,'), t_c = As(s, 'un casino.');
  hit(t_p + .1, 16, 'impact'); hit(t_r + .1, 10, 'ping'); hit(t_v + .1, 14, 'whoosh'); hit(t_c + .1, 12, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L * 1.2));
    tx(c, 'PRIMERA CAÍDA', 540, 200, { size: 96, col: C.red, sh: C.ink, sc: pb(T, t_p - .1) }); hipo(c, 310);
    dropLine(c, T, t_p, 450, 420, 8201); if (T > t_r) pill(c, 'CUENTA EN ROJO', 540, 560, { size: 46, f: 'ui', sc: pb(T, t_r), col: '#FFB4A6' });
    const gv = i => i < 2 ? pr(T, t_v + .2 + i * .3, 2.2, easeIn) : 0;
    friends(c, T, 1250, .62, gv, i => ({ mouth: i < 2 && T > t_v ? 'o' : 'flat', brow: 1, sweat: T > t_r ? T : 0 }));
    bubble(c, '¡esto es un casino!', 300, 860, pb(T, t_c - .3) * (1 - pr(T, t_c + 1.2, .3)), { tail: -40, rot: -.04, seed: 8211, size: 50, bg: '#FFD9D1' });
    if (T > t_v) stamp(c, 'VENDEN 2', 760, 760, T, t_v + .1, { size: 60, col: C.red, rot: .04 });
  }); }

// 3 · TikTok · Segunda caída: se salen dos más (la necesitaba / no aguantó)
if (has('caida2')) { const s = 'caida2', t_s = As(s, 'Segunda caída:'), t_d = As(s, 'dos más.'), t_n = As(s, 'necesitaba esa plata;'), t_a = As(s, 'ver los números.');
  hit(t_s + .1, 16, 'impact'); hit(t_d + .1, 12, 'stamp'); hit(t_n + .1, 10, 'ping'); hit(t_a + .1, 12, 'whoosh');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L * 1.2));
    tx(c, 'SEGUNDA CAÍDA', 540, 200, { size: 96, col: C.red, sh: C.ink, sc: pb(T, t_s - .1) }); hipo(c, 310);
    dropLine(c, T, t_s, 430, 480, 8301);
    const gv = i => i < 2 ? 1 : i === 3 ? pr(T, t_n + .4, 2.0, easeIn) : i === 4 ? pr(T, t_a + .2, 1.6, easeIn) : 0;
    friends(c, T, 1250, .62, gv, i => i === 4 ? { mouth: 'o', brow: 1, armL: T < t_a ? [2.9, 1.2] : undefined, armR: T < t_a ? [2.9, 1.2] : undefined } : { mouth: i === 2 ? 'flat' : 'o', brow: 1 });
    card(c, 290, 700, 420, 170, { sc: pb(T, t_n - .2), rot: -.03, band: C.lav, seed: 8310, draw: (cc) => { tx(cc, 'UNO', 0, -56, { size: 26, f: 'ui', col: C.ink }); tx(cc, 'necesitaba la plata', 0, 26, { size: 44, f: 'hand', col: C.ink, sh: null }); } });
    card(c, 790, 860, 420, 170, { sc: pb(T, t_a - .6), rot: .03, band: '#3B4466', seed: 8311, draw: (cc) => { tx(cc, 'EL OTRO', 0, -56, { size: 26, f: 'ui', col: C.chalk }); tx(cc, 'no aguantó verla', 0, 26, { size: 44, f: 'hand', col: C.red, sh: null }); } });
    if (T > t_d) stamp(c, 'QUEDA 1', 540, 560, T, t_a + .8, { size: 70, col: C.goldD, rot: -.04 });
  }); }

// Short · las dos caídas juntas
if (has('caidas')) { const s = 'caidas', t_p = As(s, 'primera caída,'), t_v = As(s, 'dos vendieron.'), t_s = As(s, 'En la segunda,'), t_o = As(s, 'otros dos.');
  hit(t_p + .1, 16, 'impact'); hit(t_v + .1, 12, 'whoosh'); hit(t_s + .1, 16, 'impact'); hit(t_o + .1, 12, 'whoosh');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L * 1.2));
    tx(c, T < t_s ? '1.ª CAÍDA' : '2.ª CAÍDA', 540, 200, { size: 104, col: C.red, sh: C.ink, sc: T < t_s ? pb(T, t_p - .1) : pb(T, t_s - .1) }); hipo(c, 310);
    dropLine(c, T, t_p, 440, 300, 8401); if (T > t_s) dropLine(c, T, t_s, 560, 420, 8402);
    const gv = i => i < 2 ? pr(T, t_v - .2 + i * .2, 1.6, easeIn) : i > 2 ? pr(T, t_o - .2 + (i - 3) * .2, 1.6, easeIn) : 0;
    friends(c, T, 1250, .62, gv, i => ({ mouth: i === 2 ? 'flat' : 'o', brow: 1, sweat: T }));
    if (T > t_v) stamp(c, 'VENDEN 2', 300, 900, T, t_v, { size: 56, col: C.red, rot: -.05 });
    if (T > t_o) stamp(c, 'SE SALEN 2 MÁS', 760, 760, T, t_o, { size: 52, col: C.red, rot: .04 });
  }); }

// 4 · Queda uno: no adivinó nada; lo que sí hizo (lista)
if (has('queda')) { const s = 'queda';
  const L1 = TK ? [['No sabía más que los demás', false, 'No sabía más'], ['No adivinó cuándo iba a subir', false, 'tampoco adivinó'], ['Plata que no iba a necesitar pronto', true, 'necesitar pronto,'], ['Su plan contaba con caídas', true, 'contaba con caídas.']]
                : [['No adivinó nada', false, 'no adivinó nada.'], ['Plata que no iba a necesitar pronto', true, 'necesitar pronto,'], ['No la puso toda en una sola cosa', true, 'una sola cosa,'], ['Su plan contaba con caídas', true, 'contaba con caídas.']];
  const tl = L1.map(([, , a]) => As(s, a)), t_q = TK ? As(s, 'Queda uno.') : As(s, 'El que quedó');
  hit(t_q + .1, 12, 'stamp'); tl.forEach((t, i) => hit(t + .05, 10, L1[i][1] ? 'ping' : 'impact'));
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'QUEDA UNO', 540, 200, { size: 104, col: C.goldD, sh: C.ink, sc: pb(T, t_q - .1) });
    L1.forEach(([w, ok], i) => check(c, w, ok, 540, 400 + i * 135, pb(T, tl[i] - .35)));
    glow(c, 540, 1130, 260, .45 + .1 * Math.sin(T * 3));
    person(c, 540, 1345, .62, { seed: 5, shirt: YOU, ...idle(T), mouth: 'smile', armR: [1.5, .9], prop: (cc, hL, hR) => phone(cc, hR[0] + 10, hR[1] - 60, .5, Math.sin(T * 1.3) > 0) });
    // los que se fueron, chiquitos al fondo
    [[120, 9, C.vio], [230, 3, C.navy], [860, 7, C.lav], [960, 13, '#3B4466']].forEach(([x, sd, sh], i) => { c.save(); c.globalAlpha = .45; person(c, x, 1345, .38, { seed: sd, shirt: sh, ...idle(T, i), look: x < 540 ? 1 : -1, mouth: 'flat' }); c.restore(); });
  }); }

// 5 · Años después todos ven el resultado; nadie vio las noches en rojo
if (has('ves')) { const s = 'ves', t_a = As(s, 'Años después,'), t_r = As(s, 'su resultado.'), t_n = As(s, 'Nadie vio'), t_c = As(s, 'cuenta en rojo.');
  hit(t_a + .1, 10, 'whoosh'); hit(t_r + .1, 14, 'stamp'); hit(t_n + .1, 12, 'impact'); hit(t_c + .1, 10, 'ping');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_n, 1.0], [t_n + .5, 1.04]]) + .01 * Math.sin(L));
    // hojas de calendario que vuelan (pasan los años)
    for (let k = 0; k < 6; k++) { const u = pr(T, sec(s).t0 + k * .22, 1.1, easeIO); if (u <= 0 || u >= 1) continue; c.save(); c.translate(lerp(540, 1000 - k * 120, u), lerp(300, -100, u)); c.rotate(u * 3 * (k % 2 ? 1 : -1)); shp(c, R4(-60, -70, 120, 140), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 8500 + k }); shp(c, R4(-60, -70, 120, 34), C.red, { sharp: true, w: 3, lc: C.ink, seed: 8510 + k }); c.restore(); }
    tx(c, 'AÑOS DESPUÉS…', 540, 200, { size: 92, col: C.ink, sc: pb(T, t_a - .2) }); hipo(c, 300);
    // el resultado que «se ve»: una planta grande (sin cifras)
    const g = pr(T, t_r - .4, 1.0, easeIO); if (g > 0) { ln(c, [[300, 1250], [300, 1250 - 330 * g]], { w: 10, col: C.green, seed: 8520 }); for (let k = 0; k < 6; k++) if (g > k / 6) shp(c, blob(300 + (k % 2 ? 44 : -44), 1220 - k * 52 * g, 38, 18, 8521 + k, { n: 14 }), C.green, { w: 3, lc: C.ink, seed: 8521 + k }); shp(c, R4(255, 1220, 90, 40), C.goldD, { sharp: true, w: 3, lc: C.ink, seed: 8530 }); }
    person(c, 450, 1250, .62, { seed: 5, shirt: YOU, ...idle(T), mouth: 'smile', look: -1 });
    [[760, 9, C.vio], [880, 3, C.navy], [1000, 7, C.lav]].forEach(([x, sd, sh], i) => person(c, x, 1250, .5, { seed: sd, shirt: sh, ...idle(T, i), look: -1, mouth: T > t_r ? 'o' : 'flat', lean: T > t_r ? -.1 : 0 }));
    bubble(c, '¡qué suerte!', 840, 820, pb(T, t_r + .2) * (1 - pr(T, t_n - .2, .3)), { tail: -40, rot: .04, seed: 8540, size: 50 });
    // lo que nadie vio: la noche mirando el celular en rojo
    const kn = pb(T, t_n - .1); if (kn > 0) card(c, 690, 760, 620, 470, { sc: kn, rot: .02, bg: C.navy, lc: C.ink, seed: 8550, draw: (cc) => {
      for (let k = 0; k < 8; k++) { cc.save(); cc.globalAlpha = .4 + .5 * Math.abs(Math.sin(T * 2 + k)); cc.fillStyle = C.gold; cc.beginPath(); cc.arc(-260 + k * 70, -190 + (k % 3) * 18, 3, 0, TAU); cc.fill(); cc.restore(); }
      glow(cc, 30, 40, 200, .5, '217,96,79'); shp(cc, R4(-250, 110, 500, 60), C.vio, { sharp: true, w: 4, lc: C.ink, seed: 8551 });
      person(cc, -30, 140, .5, { seed: 5, shirt: YOU, ...idle(T), mouth: 'flat', brow: 1, armR: [1.6, .9], prop: (c2, hL, hR) => phone(c2, hR[0] + 10, hR[1] - 60, .55, true) });
      tx(cc, 'LAS NOCHES EN ROJO', 0, -150, { size: 36, f: 'ui', col: C.chalk }); } });
  }); }

// 6 · TikTok · La lección: el que llega es el que se queda (con dos condiciones)
if (has('leccion')) { const s = 'leccion', t_p = As(s, 'nunca pierde.'), t_q = As(s, 'el que se queda.'), t_o = As(s, 'Pero ojo:'), t_n = As(s, 'no vas a necesitar,'), t_1 = As(s, 'una sola cosa.');
  hit(t_p + .1, 12, 'impact'); hit(t_q + .1, 16, 'stamp'); hit(t_o + .1, 12, 'stamp'); hit(t_n + .1, 10, 'ping'); hit(t_1 + .1, 10, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'NO GANA EL QUE', 540, 190, { size: 76, col: C.ink, sc: pb(T, sec(s).t0 - .2) }); tx(c, 'NUNCA PIERDE', 540, 285, { size: 88, col: C.red, sh: C.ink, sc: pb(T, t_p - .3) });
    if (T > t_q) stamp(c, 'LLEGA EL QUE SE QUEDA', 540, 430, T, t_q - .2, { size: 54, col: C.goldD, rot: -.03 });
    // camino con baches que sube; el dorado sigue caminando
    const P = [[60, 1330], [250, 1250], [380, 1310], [560, 1150], [690, 1210], [880, 1020], [1030, 950]]; ln(c, P, { w: 7, col: C.goldD, seed: 8601 });
    const u = pr(T, sec(s).t0, sec(s).t1 - sec(s).t0, x => x), seg = Math.min(P.length - 2, Math.floor(u * (P.length - 1))), f = u * (P.length - 1) - seg, px = lerp(P[seg][0], P[seg + 1][0], f), py = lerp(P[seg][1], P[seg + 1][1], f);
    person(c, px, py, .5, { seed: 5, shirt: YOU, ...idle(T), walk: T * 8, mouth: 'smile', look: 1 });
    if (T > t_o) { tx(c, 'OJO', 540, 600, { size: 100, col: C.red, sh: C.ink, sc: pb(T, t_o) });
      check(c, 'Plata que no vas a necesitar', true, 540, 740, pb(T, t_n - .4)); check(c, 'No toda en una sola cosa', true, 540, 870, pb(T, t_1 - .4)); }
  }); }

// 7 · Cierre (noche): ¿te sales o te quedas?
if (has('cierre')) { const s = 'cierre', t_t = As(s, 'Tú serías'), t_s = As(s, 'se salen,'), t_q = As(s, 'se quedan?'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_t + .1, 12, 'stamp'); hit(t_s + .1, 10, 'whoosh'); hit(t_q + .1, 14, 'stamp'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9)); stars(c, T);
    tx(c, 'TU TURNO', 540, 230, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .3, .7, easeIO) });
    // dos letreros: ME SALGO ← | → ME QUEDO
    const kS = pb(T, t_s - .2), kQ = pb(T, t_q - .2);
    if (kS > 0) { c.save(); c.translate(290, 760); c.rotate(-.04 + .02 * Math.sin(T * 2)); c.scale(kS, kS); shp(c, [[-200, -70], [150, -70], [210, 0], [150, 70], [-200, 70]].map(([x, y]) => [-x, y]), '#FFD3CB', { w: 5, lc: C.ink, seed: 8701 }); tx(c, 'ME SALGO', 10, 4, { size: 48, f: 'ui', col: C.red }); c.restore(); }
    if (kQ > 0) { c.save(); c.translate(790, 760); c.rotate(.04 - .02 * Math.sin(T * 2)); c.scale(kQ, kQ); shp(c, [[-200, -70], [150, -70], [210, 0], [150, 70], [-200, 70]], C.goldL, { w: 5, lc: C.ink, seed: 8702 }); tx(c, 'ME QUEDO', -10, 4, { size: 48, f: 'ui', col: C.ink }); c.restore(); }
    tx(c, '¿Tú qué harías?', 540, 560, { size: 74, f: 'hand', col: C.goldL, sh: null, sc: pb(T, t_t) });
    if (TK) tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 940, { size: 32, bg: C.gold, sc: pb(T, t_q + .3) });
    FR.forEach(([x, sd, sh], i) => person(c, 160 + i * 190, 1250, .5, { seed: sd, shirt: sh, ...idle(T, i), look: i < 2 ? -1 : i > 2 ? 1 : 0, mouth: 'smile', armR: i === 2 && T > t_q ? [2.5, .2] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: «SOLO 1 SIGUE» con los cinco amigos =================
function cover(c) { const t = As('gancho', 'más inteligente.'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('el-que-se-queda', cover);
