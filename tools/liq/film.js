// TITÁN · Línea B · «¿Renuncias en enero? Esto es lo que te deben» (17 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/liquidacion_enero/guiones.py. Personas genéricas. Cifras de ejemplo marcadas como tales.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r = 26) { if (r <= 0) return; c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); tx(c, '$', x, y + 2, { size: r * 1.1, f: 'ui', col: C.goldD }); c.restore(); }
function calendar(c, x, y, k, top, big, sd, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shp(c, R4(-120, -120, 240, 240), C.paper, { sharp: true, w: 5, lc: C.ink, seed: sd }); shp(c, R4(-120, -120, 240, 64), C.red, { sharp: true, w: 5, lc: C.ink, seed: sd + 1 });
  tx(c, top, 0, -86, { size: 32, f: 'ui', col: C.paper, max: 220 }); tx(c, big, 0, 40, { size: 96, f: 'ui', col: C.ink, max: 220 }); c.restore(); }
function sheet(c, x, y, k, title, rows, sd, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shp(c, R4(-190, -250, 380, 500), C.paper, { sharp: true, w: 5, lc: C.ink, seed: sd }); tx(c, title, 0, -200, { size: 34, f: 'ui', col: C.ink, max: 340 });
  rows.forEach(([lab, ok], i) => { const yy = -120 + i * 70; tx(c, lab, -40, yy, { size: 26, f: 'ui', col: C.ink, max: 240 });
    shp(c, R4(120, yy - 22, 44, 44), C.paper, { sharp: true, w: 4, lc: C.ink, seed: sd + 10 + i }); if (ok) ln(c, [[128, yy], [140, yy + 14], [160, yy - 16]], { w: 6, col: C.green, straight: true, seed: sd + 20 + i }); });
  ln(c, [[-140, 200], [40, 200]], { w: 3, straight: true, seed: sd + 40 }); tx(c, 'FIRMA', -50, 228, { size: 20, f: 'ui', col: C.ink }); c.restore(); }
function jar(c, x, y, k, n, lab, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, [[-130, -170], [130, -170], [145, 160], [-145, 160]], '#EEF3F8', { w: 6, lc: C.ink, seed: sd }); shp(c, R4(-100, -215, 200, 50), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: sd + 1 });
  for (let m = 0; m < n; m++) coin(c, -80 + (m % 4) * 54, 128 - Math.floor(m / 4) * 48, 24); tx(c, lab, 0, -110, { size: 28, f: 'ui', col: C.ink, max: 240 }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: ¿renuncias en enero? te deben más de $3.000.000 · mucha gente firma sin revisar
if (has('gancho')) { const s = 'gancho', t_m = As(s, 'Si ganas'), t_3 = As(s, 'tres millones'), t_f = As(s, 'mucha gente'), t_r = As(s, 'sin revisarla');
  hit(.05, 16, 'stamp'); hit(t_m + .05, 10, 'whoosh'); hit(t_3 + .2, 22, 'impact'); hit(t_f + .05, 10, 'whoosh'); hit(t_r + .1, 18, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.07], [t_3, 1.0], [t_3 + .4, 1.06], [t_f, 1.0], [t_r, 1.0], [t_r + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿RENUNCIAS', 540, 190, { size: 104, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'EN ENERO?', 540, 305, { size: 104, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .15, { amp: .14, freq: 3, decay: 5 }), max: 1000 });
    if (T < t_f) {
      calendar(c, 300, 620, 1 + settle(T, 0, { amp: .1, freq: 3, decay: 5 }), 'ENERO', '2027', 4101, -.06);
      if (T < t_3) tx(c, '¿CUÁNTO TE DEBEN?', 720, 560, { size: 44, f: 'ui', col: C.goldD, sc: 1 + .05 * Math.sin(T * 6), max: 420 });
      const k = pb(T, t_3 - .1); if (k > 0) { pill(c, '+$3.000.000', 720, 560, { size: 76, f: 'ui', sc: k * (1 + settle(T, t_3 + .2, { amp: .15, freq: 4, decay: 5 })), col: C.goldL }); burst(c, 720, 560, T, t_3 + .2, { R: 340, col: C.gold });
        tag(c, 'TE DEBEN', 720, 450, { size: 34, bg: C.lav, sc: k }); }
      if (T > t_m) tag(c, 'EJEMPLO: MÍNIMO · AÑO COMPLETO · SIN VACACIONES', 540, 820, { size: 26, bg: C.paper, sc: pb(T, t_m) });
    } else {
      sheet(c, 600, 700, pb(T, t_f - .1), 'LIQUIDACIÓN', [['CESANTÍAS', false], ['INTERESES', false], ['VACACIONES', false]], 4110, .04);
      if (T > t_r) { stamp(c, 'SIN REVISAR', 600, 700, T, t_r + .1, { size: 64, col: C.red, rot: -.12 }); }
      // bolígrafo que firma
      const kp = pr(T, t_f + .2, 1.2, easeIO); if (kp > 0) { const px = 460 + 140 * kp, py = 905 + 8 * Math.sin(kp * 20); c.save(); c.translate(px, py); c.rotate(-.7); shp(c, R4(-10, -90, 20, 120), C.navy, { sharp: true, w: 3, lc: C.ink, seed: 4120 }); c.restore();
        const pts = []; for (let q = 0; q <= 20 * kp; q++) pts.push([460 + 7 * q, 915 + 10 * Math.sin(q * 1.3)]); if (pts.length > 1) ln(c, pts, { w: 4, col: C.navy, straight: true, seed: 4121 }); }
    }
    person(c, 160, 1345, .56, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_3 ? 'o' : 'flat', brow: T > t_3 ? 1 : 0, jump: T > t_3 && T < t_3 + .6 ? 30 * Math.sin((T - t_3) / .6 * Math.PI) : 0 });
    person(c, 920, 1345, .52, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_r ? 'o' : 'flat', armR: T > t_f && T < t_r ? [2.4, .4] : undefined });
    src(c, 'Ejemplo hipotético con el salario mínimo 2026 ($1.750.905, Decreto 0159 de 2026) y auxilio de $249.095', 1430);
  }); }

// 2 · Cesantías: $2.000.000 (el auxilio cuenta) · si te vas antes del 14 de febrero, te las pagan directo
if (has('cesantias')) { const s = 'cesantias', t_d = As(s, 'dos millones de pesos'), t_a = As(s, 'auxilio de transporte'), t_14 = As(s, 'catorce de febrero'), t_p = As(s, 'te las pagan');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_d + .3, 20, 'impact'); hit(t_a + .1, 10, 'ping'); hit(t_14 + .2, 14, 'stamp'); hit(t_p + .1, 12, 'whoosh');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_d, 1.0], [t_d + .4, 1.05], [t_14, 1.0], [t_p + .3, 1.04]]) + .012 * Math.sin(L));
    pill(c, '1 · CESANTÍAS', 540, 185, { size: 60, f: 'ui', sc: pb(T, sec(s).t0 - .2), col: C.goldL });
    if (T < t_14) {
      const n = Math.min(12, Math.floor(Math.max(0, T - sec(s).t0) * 4)); jar(c, 330, 720, pb(T, sec(s).t0), n, 'CESANTÍAS', 4201);
      if (T > t_d) { pill(c, '$2.000.000', 760, 560, { size: 70, f: 'ui', sc: pb(T, t_d) * (1 + settle(T, t_d + .3, { amp: .12, freq: 4, decay: 5 })), col: C.goldL }); burst(c, 760, 560, T, t_d + .3, { R: 300, col: C.gold }); }
      if (T > t_a) { tag(c, 'SALARIO $1.750.905', 760, 700, { size: 28, bg: C.paper, sc: pb(T, t_a) }); tag(c, '+ AUXILIO $249.095', 760, 770, { size: 28, bg: C.lav, sc: pb(T, t_a + .3) }); }
    } else {
      calendar(c, 300, 640, pb(T, t_14 - .1), 'FEBRERO', '14', 4210, -.05);
      tag(c, 'SI TE VAS ANTES Y NO LAS HAN CONSIGNADO', 540, 330, { size: 28, bg: C.paper, sc: pb(T, t_14) });
      jar(c, 780, 680, .6 * pb(T, t_14), 12, '$2.000.000', 4230);
      if (T > t_p) { const kk = pr(T, t_p, .9, easeIO); const ex = lerp(760, 820, kk), ey = lerp(560, 1080, kk);
        c.save(); c.translate(ex, ey); c.rotate(.1 * Math.sin(T * 4)); shp(c, R4(-120, -75, 240, 150), C.goldL, { sharp: true, w: 5, lc: C.ink, seed: 4220 }); ln(c, [[-120, -75], [0, 10], [120, -75]], { w: 5, straight: true, seed: 4221 }); c.restore();
        if (kk >= 1) stamp(c, 'DIRECTO A TI', 760, 520, T, t_p + 1, { size: 52, col: C.green, rot: -.05 }); }
    }
    person(c, 900, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_d ? 'smile' : 'flat', armR: T > t_p + .8 ? [2.6, .5] : undefined });
    src(c, 'CST art. 249 · auxilio en la base: Ley 1 de 1963, art. 7 · pago directo al terminar: Ley 50 de 1990, art. 99, num. 4', 1430);
  }); }

// 3 · Intereses: 12 % → $240.000
if (has('intereses')) { const s = 'intereses', t_12 = As(s, 'doce por ciento'), t_v = As(s, 'doscientos cuarenta');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_12 + .2, 14, 'impact'); hit(t_v + .3, 22, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_v, 1.0], [t_v + .4, 1.07]]) + .012 * Math.sin(L));
    pill(c, '2 · INTERESES', 540, 185, { size: 60, f: 'ui', sc: pb(T, sec(s).t0 - .2), col: C.goldL });
    jar(c, 300, 760, pb(T, sec(s).t0 - .1), 12, '$2.000.000', 4301);
    if (T > t_12) { pill(c, '× 12 %', 560, 520, { size: 70, f: 'ui', sc: pb(T, t_12), col: C.lav }); arrow(c, [440, 600], [700, 700], pr(T, t_12, .5), { bend: -40, col: C.gold, seed: 4310 }); }
    if (T > t_v) { pill(c, '$240.000', 780, 800, { size: 80, f: 'ui', sc: pb(T, t_v) * (1 + settle(T, t_v + .3, { amp: .14, freq: 4, decay: 5 })), col: C.goldL }); burst(c, 780, 800, T, t_v + .3, { R: 300, col: C.gold });
      for (let k = 0; k < 6; k++) { const ph = ((T - t_v) * .9 + k / 6) % 1; coin(c, 640 + k * 60, 1150 - ph * 300, 22 * Math.sin(ph * Math.PI)); } }
    person(c, 160, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_v ? 'smile' : 'flat', jump: T > t_v + .3 && T < t_v + .9 ? 28 * Math.sin((T - t_v - .3) / .6 * Math.PI) : 0 });
    src(c, 'Intereses sobre cesantías: 12 % anual (Ley 52 de 1975) · $2.000.000 × 12 % = $240.000', 1430);
  }); }

// 4 · Vacaciones no tomadas: 15 días → unos $875.000
if (has('vacaciones')) { const s = 'vacaciones', t_15 = As(s, 'quince días'), t_v = As(s, 'ochocientos setenta');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_15 + .2, 14, 'ping'); hit(t_v + .3, 22, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_v, 1.0], [t_v + .4, 1.06]]) + .012 * Math.sin(L));
    pill(c, '3 · VACACIONES', 540, 185, { size: 60, f: 'ui', sc: pb(T, sec(s).t0 - .2), col: C.goldL });
    tag(c, 'LAS QUE NO TOMASTE', 540, 290, { size: 32, bg: C.lav, sc: pb(T, sec(s).t0) });
    // sol y sombrilla
    const ks = pb(T, sec(s).t0); if (ks > 0) { c.save(); c.translate(300, 640); c.scale(ks, ks); c.rotate(T * .4);
      for (let r = 0; r < 10; r++) { const a = r / 10 * TAU; ln(c, [[Math.cos(a) * 95, Math.sin(a) * 95], [Math.cos(a) * 135, Math.sin(a) * 135]], { w: 6, col: C.gold, straight: true, seed: 4400 + r }); }
      c.fillStyle = C.goldL; c.strokeStyle = C.ink; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 80, 0, TAU); c.fill(); c.stroke(); c.restore(); }
    if (T > t_15) calendar(c, 760, 620, pb(T, t_15), 'DÍAS', '15', 4410, .05);
    if (T > t_v) { pill(c, '≈ $875.000', 540, 960, { size: 84, f: 'ui', sc: pb(T, t_v) * (1 + settle(T, t_v + .3, { amp: .14, freq: 4, decay: 5 })), col: C.goldL }); burst(c, 540, 960, T, t_v + .3, { R: 340, col: C.gold });
      tag(c, 'SOLO SALARIO, SIN AUXILIO', 540, 1080, { size: 26, bg: C.paper, sc: pb(T, t_v + .3) }); }
    person(c, 150, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_v ? 'o' : 'flat', brow: T > t_v ? 1 : 0 });
    person(c, 930, 1345, .5, { seed: 23, shirt: C.lav, ...idle(T, 2), look: -1, mouth: T > t_v ? 'smile' : 'flat' });
    src(c, 'Compensación de vacaciones al terminar (CST art. 189): $1.750.905 ÷ 30 × 15 = $875.452', 1430);
  }); }

// 5 · Extras + revisar por escrito
if (has('extras')) { const s = 'extras', t_e = As(s, 'días trabajados'), t_pr = As(s, 'prima proporcional'), t_pe = As(s, 'Pide la'), t_rv = As(s, 'revisa cada'), t_fi = As(s, 'antes de firmar');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_e + .1, 10, 'ping'); hit(t_pr + .1, 10, 'ping'); hit(t_pe + .1, 14, 'stamp'); hit(t_rv + .1, 10, 'ping'); hit(t_fi + .1, 16, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_pe, 1.0], [t_fi, 1.0], [t_fi + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'Y SÚMALE…', 540, 185, { size: 90, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    if (T > t_e) tag(c, '+ DÍAS TRABAJADOS DE ENERO', 540, 300, { size: 34, bg: C.goldL, sc: pb(T, t_e) });
    if (T > t_pr) tag(c, '+ PRIMA PROPORCIONAL', 540, 375, { size: 34, bg: C.lav, sc: pb(T, t_pr) });
    if (T > t_pe) { const n = T > t_rv ? Math.min(4, 1 + Math.floor((T - t_rv) * 3)) : 0;
      sheet(c, 540, 760, pb(T, t_pe - .1), 'LIQUIDACIÓN', [['CESANTÍAS', n > 0], ['INTERESES', n > 1], ['VACACIONES', n > 2], ['PRIMA', n > 3]], 4510, -.03);
      stamp(c, 'POR ESCRITO', 790, 520, T, t_pe + .3, { size: 44, col: C.navy, rot: .08 });
      if (T > t_rv) { const kx = pr(T, t_rv, 1.6, easeIO); const gx = 420 + 160 * Math.sin(kx * 3), gy = 650 + 210 * kx; c.save(); c.strokeStyle = C.ink; c.lineWidth = 8; c.fillStyle = 'rgba(255,255,255,.35)';
        c.beginPath(); c.arc(gx, gy, 60, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.moveTo(gx + 42, gy + 42); c.lineTo(gx + 100, gy + 100); c.stroke(); c.restore(); }
      if (T > t_fi) stamp(c, 'ANTES DE FIRMAR', 540, 1080, T, t_fi + .1, { size: 56, col: C.red, rot: -.04 }); }
    person(c, 140, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_fi ? 'smile' : 'flat', armR: T > t_rv ? [2.5, .4] : undefined });
    src(c, 'Prima de servicios proporcional (CST art. 306) · salario de los días trabajados', 1430);
  }); }

// 6 · Cierre (noche): colchón + a trabajar con constancia · pregunta
if (has('cierre')) { const s = 'cierre', t_j = As(s, 'toda junta'), t_co = As(s, 'para el colchón'), t_ot = As(s, 'y otra'), t_c = As(s, 'con constancia'),
  t_q = As(s, '¿Alguna vez'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_j + .05, 14, 'impact'); hit(t_co + .1, 10, 'ping'); hit(t_ot + .1, 10, 'whoosh'); hit(t_c + .1, 12, 'ping');
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) {
      tx(c, 'LLEGA TODA JUNTA', 540, 210, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
      // lluvia de monedas que se reparte
      for (let k = 0; k < 10; k++) { const ph = ((T - sec(s).t0) * .7 + k / 10) % 1; const side = k % 2; coin(c, lerp(540, side ? 790 : 300, ph), lerp(330, 640, ph), 22 * Math.sin(ph * Math.PI)); }
      const kj = pb(T, t_co - .2); if (kj > 0) { c.save(); c.translate(300, 820); c.scale(kj, kj);
        shp(c, [[-130, -170], [130, -170], [145, 160], [-145, 160]], '#EEF3F8', { w: 6, lc: C.ink, seed: 4601 }); shp(c, R4(-100, -215, 200, 50), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 4602 });
        const n = Math.min(12, Math.floor(Math.max(0, T - t_co) * 3)); for (let m = 0; m < n; m++) coin(c, -80 + (m % 4) * 54, 128 - Math.floor(m / 4) * 48, 24); c.restore();
        tag(c, 'COLCHÓN', 300, 1040, { size: 32, bg: C.goldL, sc: kj }); }
      if (T > t_ot) { const kt = pr(T, t_ot, 1.4, easeIO); const pts = []; for (let q = 0; q <= 20; q++) { const u = q / 20; pts.push([620 + 340 * u, 1000 - 300 * Math.pow(u, 1.8)]); }
        ln(c, [[620, 1010], [970, 1010]], { w: 4, col: C.chalk, straight: true, seed: 4610 }); ln(c, pts, { w: 8, col: C.gold, p: kt, seed: 4611 });
        if (T > t_c) tag(c, 'A TRABAJAR, CON CONSTANCIA', 790, 620, { size: 26, bg: C.goldL, sc: pb(T, t_c) }); }
      person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_c ? 'smile' : 'flat', armR: T > t_co ? [2.6, .5] : undefined });
    } else {
      tx(c, '¿FIRMASTE UNA', 540, 220, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 });
      tx(c, 'SIN REVISARLA?', 540, 320, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q + .1, .6, easeIO), max: 1000 });
      [['SÍ', t_q + .5, '#FFD3CB', 300], ['NO', t_q + .9, '#B8F0CF', 780]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 1.5 && Math.floor((T - t_q) * 1.5) % 2 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-145, -80, 290, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 4701 + i }); tx(c, w, 0, 4, { size: 64, f: 'ui', col: C.ink, max: 260 }); c.restore(); });
      tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
      [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    }
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: «+$3.000.000 te deben» =================
function cover(c) { const t = As('gancho', 'mucha gente'); drawScene(c, SC[0], Math.max(SC[0].t0, t - .15)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('liquidacion_enero', cover);
