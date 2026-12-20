// TITÁN · Línea B · «¿Y si no te sobra nada? Por dónde empezar» (15 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/por_donde_empezar/guiones.py. Sin marcas de apps ni plataformas (Lady, 15 dic 2026). Personas genéricas.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r = 26) { if (r <= 0) return; c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); tx(c, '$', x, y + 2, { size: r * 1.1, f: 'ui', col: C.goldD }); c.restore(); }
// escalera de 4 pasos; on = cuántos están encendidos
const STEP_LAB = ['SALIR DE DEUDAS CARAS', 'RECLAMAR LO TUYO', 'COLCHÓN', 'INVERTIR'];
function stairs(c, x0, y0, k, on, T, sd, o = {}) { if (k <= 0) return; c.save(); c.translate(x0, y0); c.scale(k, k);
  for (let i = 0; i < 4; i++) { const lit = i < on, x = i * 190, h = 110 + i * 110;
    shp(c, R4(x, -h, 190, h), lit ? (i === 3 ? C.gold : C.goldL) : C.paper, { sharp: true, w: 5, lc: C.ink, seed: sd + i });
    tx(c, String(i + 1), x + 95, -h + 50, { size: 56, f: 'ui', col: C.ink });
    if (!o.noLab) tx(c, STEP_LAB[i], x + 95, -h + 100, { size: 18, f: 'ui', col: C.ink, max: 175, al: lit || o.allLab ? 1 : .45 }); }
  c.restore(); }
function card2(c, x, y, k, col, lab, sd, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shp(c, R4(-150, -95, 300, 190), col, { w: 5, lc: C.ink, seed: sd }); shp(c, R4(-150, -55, 300, 36), C.navy, { sharp: true, w: 3, lc: C.ink, seed: sd + 1 });
  shp(c, R4(-120, 15, 60, 42), C.goldL, { sharp: true, w: 3, lc: C.ink, seed: sd + 2 }); tx(c, lab, 40, 60, { size: 26, f: 'ui', col: C.ink, max: 200 }); c.restore(); }
function envelope(c, x, y, k, lab, col, sd, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shp(c, R4(-140, -90, 280, 180), col, { sharp: true, w: 5, lc: C.ink, seed: sd }); ln(c, [[-140, -90], [0, 10], [140, -90]], { w: 5, straight: true, seed: sd + 1 });
  tx(c, lab, 0, 55, { size: 30, f: 'ui', col: C.ink, max: 250 }); c.restore(); }
function tire(c, x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = C.ink; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.fillStyle = '#B5B9C9'; c.beginPath(); c.arc(0, 0, r * .45, 0, TAU); c.fill();
  c.strokeStyle = C.ink; c.lineWidth = 4; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * .42, Math.sin(a) * r * .42); c.stroke(); } c.restore(); }
function tooth(c, x, y, k, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shp(c, [[-50, -50], [-20, -62], [0, -50], [20, -62], [50, -50], [44, 10], [30, 70], [12, 20], [-12, 20], [-30, 70], [-44, 10]], '#FFFFFF', { w: 5, lc: C.ink, seed: 2401 }); c.restore(); }
function phone(c, x, y, k, draw, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-170, -300, 340, 600), C.navy, { w: 6, lc: C.ink, seed: sd }); shp(c, R4(-145, -260, 290, 520), C.paper, { sharp: true, w: 3, lc: C.ink, seed: sd + 1 }); draw(c); c.restore(); }

// ================= escenas =================
// 1 · Gancho: invertir no es el primer paso, es el cuarto
if (has('gancho')) { const s = 'gancho', t_t = As(s, 'Tranquilo:'), t_p = As(s, 'primer paso'), t_c = As(s, 'Es el cuarto');
  hit(.05, 14, 'stamp'); hit(t_t + .05, 10, 'whoosh'); hit(t_p + .1, 12, 'ping'); hit(t_c + .15, 20, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_t, 1.0], [t_c, 1.0], [t_c + .4, 1.06]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿NO TE SOBRA', 540, 170, { size: 96, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'NI UN PESO?', 540, 275, { size: 96, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .15, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    // billetera vacía con polilla
    if (T < t_t + .3) { const kw = 1 - pr(T, t_t, .3); c.save(); c.translate(540, 560); c.scale(kw, kw); shp(c, R4(-170, -110, 340, 220), '#8A6A4A', { w: 6, lc: C.ink, seed: 2101 }); shp(c, R4(-170, -110, 340, 70), '#6E5338', { w: 6, lc: C.ink, seed: 2102 });
      tx(c, '$0', 0, 40, { size: 90, f: 'ui', col: C.chalk }); const fy = -160 - 40 * Math.sin(T * 3); ln(c, [[-20, fy], [0, fy + 10], [20, fy]], { w: 5, seed: 2103 }); c.restore(); }
    const ks = pb(T, t_t - .1); stairs(c, 160, 1000, ks, T > t_c ? 4 : T > t_p ? 1 : 0, T, 2110, { allLab: true });
    if (T > t_c) { stamp(c, 'INVERTIR ES EL PASO 4', 540, 420, T, t_c + .1, { size: 56, col: C.red, rot: -.04 }); burst(c, 825, 600, T, t_c + .2, { R: 260, col: C.gold }); }
    const px = T < t_p ? 110 : lerp(110, 255, pr(T, t_p, .6, easeIO)), py = T < t_p ? 1345 : lerp(1345, 1235, pr(T, t_p, .6, easeIO));
    person(c, px, py, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_c ? 'smile' : 'o', brow: T < t_t ? 1 : 0, walk: T > t_p && T < t_p + .6 ? T * 8 : undefined });
  }); }

// 2 · Paso 1: salir de las deudas caras
if (has('deudas')) { const s = 'deudas', t_tj = As(s, 'Una tarjeta'), t_29 = As(s, 'veintinueve'), t_g = As(s, 'gota a gota'), t_m = As(s, 'muchísimo más'), t_d = As(s, 'Es muy difícil');
  hit(sec(s).t0 + .05, 12, 'stamp'); hit(t_tj + .1, 10, 'whoosh'); hit(t_29 + .2, 16, 'impact'); hit(t_g + .1, 10, 'whoosh'); hit(t_m + .1, 20, 'impact'); hit(t_d + .1, 12, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_tj, 1.0], [t_m, 1.0], [t_m + .5, 1.06]]) + .012 * Math.sin(L));
    pill(c, 'PASO 1', 540, 185, { size: 46, f: 'ui', sc: pb(T, sec(s).t0 - .3), col: C.goldL });
    tx(c, 'SALIR DE LAS DEUDAS CARAS', 540, 285, { size: 64, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .1), max: 1000 });
    card2(c, 290, 520, pb(T, Math.min(t_tj - .1, sec(s).t0 + .05)), '#C9B8F0', 'TARJETA', 2201, -.06);
    if (T > t_29) tag(c, 'HASTA 29 % AL AÑO', 290, 670, { size: 32, bg: C.goldL, sc: pb(T, t_29) });
    if (T > t_g) { const kg = pb(T, t_g - .05); c.save(); c.translate(790, 520); c.rotate(.05); c.scale(kg, kg); shp(c, R4(-160, -110, 320, 220), '#FFD3CB', { w: 5, lc: C.ink, seed: 2210 });
      tx(c, 'GOTA A GOTA', 0, -50, { size: 36, f: 'ui', col: C.ink }); tx(c, '20 % AL MES', 0, 10, { size: 40, f: 'ui', col: C.red }); tx(c, '≈ 791 % AL AÑO', 0, 65, { size: 32, f: 'ui', col: C.ink }); c.restore(); }
    if (T > t_m) { stamp(c, '¡MUCHÍSIMO MÁS!', 790, 700, T, t_m + .05, { size: 46, col: C.red, rot: .06 }); burst(c, 790, 520, T, t_m + .1, { R: 300, col: C.red }); }
    // barras: inversión vs deuda
    if (T > t_d) { const kb = pr(T, t_d, .8, easeOutBack); tx(c, 'LO QUE TE COBRAN', 330, 820, { size: 28, f: 'ui', col: C.ink, al: Math.min(1, kb) }); tx(c, 'LO QUE UNA INVERSIÓN', 750, 820, { size: 28, f: 'ui', col: C.ink, al: Math.min(1, kb), max: 380 });
      tx(c, 'SUELE DAR', 750, 855, { size: 28, f: 'ui', col: C.ink, al: Math.min(1, kb) });
      shp(c, R4(250, 1180 - 300 * Math.min(1, kb), 160, 300 * Math.min(1, kb)), C.red, { sharp: true, w: 5, lc: C.ink, seed: 2220 }); shp(c, R4(670, 1180 - 100 * Math.min(1, kb), 160, 100 * Math.min(1, kb)), C.green, { sharp: true, w: 5, lc: C.ink, seed: 2221 });
      tx(c, '?', 750, 1030, { size: 60, f: 'ui', col: C.ink, al: Math.min(1, kb) }); ln(c, [[200, 1180], [880, 1180]], { w: 6, straight: true, seed: 2222 }); }
    person(c, 120, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_m ? 'o' : 'flat', brow: T > t_29 ? 1 : 0, sweat: T > t_m ? T : 0 });
    src(c, 'Tasa de usura dic 2026: 29,27 % E.A. (Superfinanciera) · gota a gota: 20 % mensual ≈ 791 % E.A. (ejemplo)', 1430);
  }); }

// 3 · Paso 2: reclama lo que es tuyo
if (has('reclama')) { const s = 'reclama', t_r = As(s, 'reclama lo'), t_p = As(s, 'La prima,'), t_c = As(s, 'las cesantías'), t_i = As(s, 'los intereses');
  hit(sec(s).t0 + .05, 12, 'stamp'); hit(t_r + .1, 14, 'impact'); hit(t_p + .1, 10, 'ping'); hit(t_c + .1, 10, 'ping'); hit(t_i + .1, 14, 'ping');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_i, 1.0], [t_i + .6, 1.05]]) + .012 * Math.sin(L));
    pill(c, 'PASO 2', 540, 185, { size: 46, f: 'ui', sc: pb(T, sec(s).t0 - .3), col: C.goldL });
    tx(c, 'RECLAMA LO QUE ES TUYO', 540, 285, { size: 68, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .1), max: 1000 });
    [['PRIMA', Math.min(t_p, sec(s).t0 + .2), 260, 520, -.06, C.goldL, 'JUNIO Y DICIEMBRE'], ['CESANTÍAS', t_c, 800, 560, .05, '#C9B8F0', 'A TU FONDO'], ['INTERESES 12 %', t_i, 530, 820, -.02, '#B8F0CF', 'EN ENERO']].forEach(([lab, t0, x, y, r, col, sub], i) => {
      const k = pr(T, t0 - .15, .6, easeOutBack); if (k <= 0) return; const yy = lerp(-300, y, Math.min(1, k)); envelope(c, x, yy, 1, lab, col, 2301 + i * 3, r + .02 * Math.sin(T * 2 + i));
      tag(c, sub, x, yy + 130, { size: 24, bg: C.paper, sc: pb(T, t0 + .3) }); });
    if (T > t_i + .5) { stamp(c, 'ES TUYO', 540, 1080, T, t_i + .6, { size: 66, col: C.red, rot: -.05 }); burst(c, 540, 1080, T, t_i + .6, { R: 280, col: C.gold }); }
    person(c, 900, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_c ? 'smile' : 'flat', armR: T > t_i ? [2.6, .5] : undefined });
    src(c, 'Prima: CST art. 306 · cesantías: Ley 50 de 1990 · intereses del 12 %: Ley 52 de 1975, se pagan antes del 31 de enero', 1430);
  }); }

// 4 · Paso 3: un colchón para imprevistos
if (has('colchon')) { const s = 'colchon', t_co = As(s, 'arma un colchón'), t_p = As(s, 'de a poquito'), t_ll = As(s, 'una llanta'), t_mu = As(s, 'una muela'), t_d = As(s, 'no te devuelven');
  hit(sec(s).t0 + .05, 12, 'stamp'); hit(t_co + .1, 10, 'whoosh'); hit(t_ll + .2, 14, 'impact'); hit(t_mu + .2, 14, 'impact'); hit(t_d + .1, 12, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_ll, 1.0], [t_d, 1.0], [t_d + .5, 1.05]]) + .012 * Math.sin(L));
    pill(c, 'PASO 3', 540, 185, { size: 46, f: 'ui', sc: pb(T, sec(s).t0 - .3), col: C.goldL });
    tx(c, 'UN COLCHÓN PARA IMPREVISTOS', 540, 285, { size: 62, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .1), max: 1000 });
    // colchón que crece con monedas
    const g = .5 + .5 * pr(T, t_co, Math.max(1, t_ll - t_co), easeIO), kc = pb(T, t_co - .2);
    if (kc > 0) { c.save(); c.translate(540, 1020); c.scale(kc, kc); shp(c, blob(0, 0, 330 * g, 90 * g, 2401, { amp: .04, n: 30 }), C.lav, { w: 6, lc: C.ink, seed: 2402 });
      for (let i = 0; i < 4; i++) ln(c, [[-250 * g + i * 160 * g, -30 * g], [-250 * g + i * 160 * g + 20, 30 * g]], { w: 3, seed: 2403 + i }); c.restore(); }
    if (T > t_p) { for (let m = 0; m < 6; m++) { const ph = ((T - t_p) * .9 + m / 6) % 1; coin(c, 300 + m * 90, 600 + ph * 380, 24 * (1 - ph * .6)); } tag(c, 'DE A POQUITO', 540, 500, { size: 30, bg: C.goldL, sc: pb(T, t_p) }); }
    // imprevistos que rebotan en el colchón
    if (T > t_ll) { const u = T - t_ll, y = u < .5 ? lerp(380, 900, u / .5) : 900 - 300 * Math.sin(Math.min(1, (u - .5) / .8) * Math.PI) * Math.exp(-(u - .5)); tire(c, 300, y, 70, u * 6); tag(c, 'LLANTA', 300, y - 110, { size: 26, bg: '#FFD3CB', sc: pb(T, t_ll) }); }
    if (T > t_mu) { const u = T - t_mu, y = u < .5 ? lerp(380, 900, u / .5) : 900 - 300 * Math.sin(Math.min(1, (u - .5) / .8) * Math.PI) * Math.exp(-(u - .5)); tooth(c, 780, y, 1.1, Math.sin(u * 5) * .3); tag(c, 'MUELA', 780, y - 110, { size: 26, bg: '#FFD3CB', sc: pb(T, t_mu) }); }
    if (T > t_d) stamp(c, 'SIN VOLVER A ENDEUDARTE', 540, 1180, T, t_d + .1, { size: 46, col: C.green, rot: -.03 });
    person(c, 130, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_d ? 'smile' : T > t_ll ? 'o' : 'flat' });
    person(c, 950, 1345, .46, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_d ? 'smile' : 'flat' });
  }); }

// 5 · Paso 4: invertir con poquito; comisión cero no es costo cero (ejemplo hipotético)
if (has('empieza')) { const s = 'empieza', t_o = As(s, 'Pero ojo:'), t_cc = As(s, 'costo cero'), t_10 = As(s, 'diez dólares'), t_2 = As(s, 'cobran dos'), t_20 = As(s, 'veinte por ciento'), t_j = As(s, 'Mejor junta');
  hit(sec(s).t0 + .05, 12, 'stamp'); hit(t_o + .05, 10, 'whoosh'); hit(t_cc + .1, 14, 'stamp'); hit(t_10 + .1, 10, 'ping'); hit(t_2 + .2, 14, 'impact'); hit(t_20 + .2, 20, 'impact'); hit(t_j + .1, 12, 'ping');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_10, 1.0], [t_20, 1.0], [t_20 + .5, 1.06], [t_j, 1.0]]) + .012 * Math.sin(L));
    pill(c, 'PASO 4', 540, 185, { size: 46, f: 'ui', sc: pb(T, sec(s).t0 - .3), col: C.gold });
    tx(c, 'EMPIEZA CON POQUITO', 540, 285, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .1), max: 1000 });
    if (T < t_j) {
      phone(c, 300, 720, pb(T, sec(s).t0), (cc) => {
        tx(cc, 'COMPRAR', 0, -200, { size: 34, f: 'ui', col: C.ink }); tx(cc, 'COMISIÓN', 0, -120, { size: 30, f: 'ui', col: C.ink }); tx(cc, '$0', 0, -50, { size: 90, f: 'ui', col: C.green });
        if (T > t_10) { tx(cc, 'DEPÓSITO', 0, 60, { size: 28, f: 'ui', col: C.ink }); tx(cc, '10 USD', 0, 110, { size: 50, f: 'ui', col: C.ink }); }
        if (T > t_2) { tx(cc, 'COSTO: 2 USD', 0, 190, { size: 36, f: 'ui', col: C.red, sc: pb(T, t_2) }); } }, 2501);
      if (T > t_cc) stamp(c, '≠ COSTO CERO', 300, 380, T, t_cc + .05, { size: 46, col: C.red, rot: -.06 });
      if (T > t_2) { const kp = pb(T, t_2); c.save(); c.translate(790, 680); c.scale(kp, kp); c.fillStyle = C.goldL; c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 160, 0, TAU); c.fill(); c.stroke();
        const a = pr(T, t_20 - .2, .6) * .2 * TAU; c.fillStyle = C.red; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 160, -Math.PI / 2, -Math.PI / 2 + a); c.closePath(); c.fill(); c.stroke(); c.restore(); }
      if (T > t_20) { pill(c, '−20 % ANTES DE EMPEZAR', 790, 900, { size: 38, f: 'ui', sc: pb(T, t_20), col: '#FFD3CB' }); burst(c, 790, 680, T, t_20 + .1, { R: 280, col: C.red }); }
    } else {
      // alcancía que se llena y un solo depósito
      const kj = pb(T, t_j - .1); c.save(); c.translate(400, 760); c.scale(kj, kj); shp(c, blob(0, 0, 200, 150, 2510, { amp: .03, n: 30 }), '#FFC9D6', { w: 6, lc: C.ink, seed: 2511 }); shp(c, R4(-50, -170, 100, 20), C.ink, { sharp: true, w: 2, seed: 2512 });
      for (let m = 0; m < 5; m++) { const ph = ((T - t_j) * 1.4 + m / 5) % 1; coin(c, -30 + (m % 3) * 30, -420 + ph * 260, 24 * (1 - ph * .5)); } c.restore();
      tag(c, 'JUNTA', 400, 980, { size: 34, bg: C.goldL, sc: pb(T, t_j) });
      if (T > t_j + .8) { arrow(c, [600, 760], [840, 640], pr(T, t_j + .8, .5), { bend: 40, col: C.gold, seed: 2520 }); tag(c, 'Y DEPOSITA MENOS VECES', 760, 560, { size: 30, bg: C.lav, sc: pb(T, t_j + .9) }); }
    }
    tag(c, 'EJEMPLO HIPOTÉTICO', 540, 1110, { size: 26, bg: C.paper, sc: pb(T, t_o) });
    person(c, 900, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_20 && T < t_j ? 'o' : 'smile', brow: T > t_2 && T < t_j ? 1 : 0, armR: T > t_j ? [2.6, .5] : undefined });
    src(c, 'Depositar en apps para comprar acciones desde Colombia puede costar un mínimo de ~2 USD por depósito (Rankia, FinanzasPlus, 2026)', 1430);
  }); }

// 6 · Cierre (noche): constancia y tiempo; ¿en qué paso vas?
if (has('cierre')) { const s = 'cierre', t_n = As(s, 'Nadie empieza'), t_ct = As(s, 'la constancia'), t_q = As(s, '¿En qué paso'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_n + .05, 12, 'stamp'); hit(t_ct + .1, 12, 'ping'); hit(t_q + .05, 14, 'stamp'); sfx(t_q + .5, 'ping'); sfx(t_q + .8, 'ping'); sfx(t_q + 1.1, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) {
      tx(c, 'NADIE EMPIEZA CON MUCHO', 540, 220, { size: 70, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
      if (T > t_ct) tx(c, 'CONSTANCIA + TIEMPO', 540, 320, { size: 58, col: C.gold, sh: null, clipP: pr(T, t_ct, .6, easeIO), max: 1000 });
      const climb = pr(T, sec(s).t0 + .2, Math.max(1, t_q - sec(s).t0 - .3), easeIO), on = Math.min(4, Math.floor(climb * 4 + .01));
      INKC = C.ink; stairs(c, 160, 1100, 1, on, T, 2610, { allLab: true }); INKC = C.chalk;
      const st = Math.min(3, climb * 4), si = Math.floor(st), fr = st - si; const px = 255 + si * 190 + fr * 190, py = 1100 - (110 + si * 110) - (fr > .5 ? 110 * (fr - .5) * 2 : 0);
      person(c, px, py, .42, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'smile', walk: T * 6, armR: on === 4 ? [2.6, .5] : undefined });
      if (on === 4) burst(c, 825, 600, T, sec(s).t0 + .2 + Math.max(1, t_q - sec(s).t0 - .3), { R: 260, col: C.gold });
    } else {
      tx(c, '¿EN QUÉ PASO', 540, 220, { size: 92, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 }); tx(c, 'VAS TÚ?', 540, 325, { size: 92, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q + .1, .6, easeIO), max: 1000 });
      [['1', '#FFD3CB'], ['2', C.goldL], ['3', '#C9B8F0'], ['4', '#B8F0CF']].forEach(([w, bgc], i) => { const t0 = t_q + .4 + i * .3, k = pb(T, t0); if (k <= 0) return; const x = 165 + i * 250;
        const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 4 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp);
        shp(c, R4(-105, -95, 210, 190), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 2701 + i }); tx(c, w, 0, -20, { size: 80, f: 'ui', col: C.ink }); tx(c, STEP_LAB[i], 0, 58, { size: 18, f: 'ui', col: C.ink, max: 190 }); c.restore(); });
      tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 760, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
      [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    }
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: la escalera con «INVERTIR ES EL PASO 4» =================
function cover(c) { const t = As('gancho', 'Es el cuarto'); drawScene(c, SC[0], Math.min(t + .8, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('por_donde_empezar', cover);
