// TITÁN · Línea B · «¿Cuánto te queda del mínimo?» (13 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: Decreto 0159 de 2026 (mínimo $1.750.905); Decreto 1470 de 2025 (auxilio $249.095); Ley 100 de 1993 (4 % + 4 % trabajador; 12 % pensión empresa);
// cálculo propio del costo empresa (exonerada por art. 114-1 E.T., ARL riesgo I): $2.715.573. Ver entregas/titan/minimo_descuentos/guiones.py.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => '$' + Math.round(v).toLocaleString('de-DE');
// edificio de la empresa
function office(c, x, y, k, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-120, -300, 240, 300), C.lav, { sharp: true, w: 6, lc: C.ink, seed: sd });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) shp(c, R4(-90 + i * 66, -270 + j * 62, 46, 40), C.paper, { sharp: true, w: 3, lc: C.ink, seed: sd + 1 + i * 4 + j });
  tx(c, 'EMPRESA', 0, -325, { size: 34, f: 'ui', col: C.ink }); c.restore(); }
// celular con notificación
function phone(c, x, y, k, rot, draw) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shp(c, R4(-170, -300, 340, 600), C.navy, { sharp: true, w: 7, lc: C.ink, seed: 9001 }); shp(c, R4(-145, -260, 290, 520), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 9002 });
  c.save(); draw(c); c.restore(); c.restore(); }

// ================= escenas =================
// 1 · Gancho: $1.750.905 … no te llega eso … y a la empresa le cuesta mucho más
if (has('gancho')) { const s = 'gancho', t_p = As(s, 'Pero a tu cuenta'), t_n = As(s, 'no llega eso,'), t_e = As(s, 'y a la empresa'), t_m = As(s, 'mucho más.');
  hit(.05, 14, 'stamp'); hit(t_n + .1, 16, 'impact'); hit(t_e + .1, 10, 'whoosh'); hit(t_m + .1, 18, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_p, 1.0], [t_m, 1.0], [t_m + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿CUÁNTO TE QUEDA', 540, 170, { size: 84, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'DEL MÍNIMO?', 540, 265, { size: 84, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .15, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    // el recibo del mínimo desde el cuadro 0
    card(c, 330, 560, 480, 260, { sc: 1 + settle(T, .1, { amp: .15, freq: 3, decay: 5 }), rot: -.04, band: C.navy, seed: 9101, draw: (cc) => {
      tx(cc, 'SALARIO MÍNIMO 2026', 0, -40, { size: 32, f: 'ui', col: C.goldD }); tx(cc, '$1.750.905', 0, 30, { size: 74, f: 'ui', col: C.ink }); } });
    if (T > t_n) { const kx = pr(T, t_n, .4); ln(c, [[110, 640], [110 + 440 * kx, 480]], { w: 12, col: C.red, seed: 9102 }); stamp(c, 'NO TE LLEGA ESO', 330, 760, T, t_n + .05, { size: 50, col: C.red, rot: -.05 }); }
    // la empresa entra a la derecha y sube el «?»
    // el celular con la duda «¿cuánto llega?»
    phone(c, 560, 1000, .5 * pb(T, t_p - .2), .05 * Math.sin(T * 2.5), (cc) => { tx(cc, 'TU CUENTA', 0, -150, { size: 34, f: 'ui', col: C.goldD }); tx(cc, T > t_n ? '$ ???' : '…', 0, 20, { size: 80, f: 'ui', col: T > t_n ? C.red : C.ink }); });
    office(c, 860, 1080, pb(T, t_e - .2), 9110);
    if (T > t_m) { pill(c, '¿CUÁNTO MÁS?', 840, 640, { size: 46, f: 'ui', sc: pb(T, t_m), col: '#FFD3CB' }); burst(c, 820, 900, T, t_m + .1, { R: 280, col: C.gold });
      for (let k = 0; k < 6; k++) { const ph = ((T - t_m) * .8 + k / 6) % 1; tag(c, '$', 760 + k * 36, 1060 - ph * 240, { size: 40, bg: C.goldL, sc: Math.sin(ph * Math.PI) }); } }
    person(c, 300, 1345, .58, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_n ? 'o' : 'smile', brow: T > t_n ? 1 : 0, armR: T > t_m ? [2.6, .5] : undefined });
    src(c, 'Salario mínimo 2026: Decreto 0159 de 2026', 1420);
  }); }

// 2 · Descuentos: −4 % salud, −4 % pensión, +auxilio de transporte
if (has('descuentos')) { const s = 'descuentos', t_d = As(s, 'Te descuentan'), t_sa = As(s, 'de salud'), t_pe = As(s, 'de pensión:'), t_t = As(s, 'ciento cuarenta mil'), t_a = As(s, 'Y te suman'), t_v = As(s, 'doscientos cuarenta y nueve');
  hit(t_d + .05, 10, 'whoosh'); hit(t_sa + .1, 14, 'impact'); hit(t_pe + .1, 14, 'impact'); hit(t_t + .2, 12, 'stamp'); hit(t_a + .1, 10, 'whoosh'); hit(t_v + .2, 16, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_d + .5, 1.0], [t_v, 1.0], [t_v + .4, 1.04]]) + .012 * Math.sin(L));
    tx(c, 'LO QUE TE QUITAN', 540, 170, { size: 80, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, 'Y LO QUE TE SUMAN', 540, 260, { size: 60, col: C.goldD, sc: pb(T, t_a - .2), max: 1000 });
    const rows = [['SALARIO', '$1.750.905', sec(s).t0, C.paper, C.ink], ['− SALUD 4 %', '−$70.036', t_sa - .2, '#FFD3CB', C.red], ['− PENSIÓN 4 %', '−$70.036', t_pe - .2, '#FFD3CB', C.red], ['+ AUXILIO TRANSPORTE', '+$249.095', t_v - .2, '#B8F0CF', '#1E7A4A']];
    rows.forEach(([lab, val, t0, col, vc], i) => { const k = pr(T, t0, .45, easeOutBack); if (k <= 0) return; const y = 400 + i * 150, x = lerp(i % 2 ? 1300 : -300, 540, k);
      c.save(); c.translate(x, y); c.rotate((i % 2 ? .015 : -.015)); shp(c, R4(-420, -55, 840, 115), col, { sharp: true, w: 5, lc: C.ink, seed: 9201 + i });
      tx(c, lab, -390, 4, { size: 36, f: 'ui', col: C.ink, align: 'left' }); tx(c, val, 390, 4, { size: 48, f: 'ui', col: vc, align: 'right' }); c.restore(); });
    if (T > t_t) { pill(c, 'TE DESCUENTAN $140.072', 540, 1020, { size: 46, f: 'ui', sc: pb(T, t_t + .1), col: '#FFB4A6' }); }
    if (T > t_v) burst(c, 540, 850, T, t_v + .2, { R: 260, col: C.green });
    person(c, 900, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_v ? 'smile' : T > t_sa ? 'o' : 'flat', brow: T > t_sa && T < t_v ? 1 : 0, sweat: T > t_pe && T < t_v ? T : 0 });
    src(c, 'Ley 100 de 1993 (4 % salud + 4 % pensión) · Auxilio: Decreto 1470 de 2025', 1430);
  }); }

// 3 · Neto: la notificación del banco con $1.859.928
if (has('neto')) { const s = 'neto', t_l = As(s, 'A tu cuenta llegan'), t_v = As(s, 'un millón ochocientos');
  hit(t_l + .05, 10, 'ping'); hit(t_v + .3, 18, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_v, 1.0], [t_v + .5, 1.08]]) + .012 * Math.sin(L));
    tx(c, 'A TU CUENTA LLEGAN', 540, 180, { size: 80, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    phone(c, 540, 760, pb(T, sec(s).t0), .03 * Math.sin(T * 2), (cc) => {
      tx(cc, 'BANCO', 0, -210, { size: 30, f: 'ui', col: C.goldD });
      shp(cc, R4(-130, -170, 260, 150), C.goldL, { sharp: true, w: 4, lc: C.ink, seed: 9301 }); tx(cc, 'PAGO DE NÓMINA', 0, -120, { size: 26, f: 'ui', col: C.ink }); tx(cc, 'RECIBIDO', 0, -70, { size: 26, f: 'ui', col: C.goldD });
      const g = pr(T, t_v, 1.6, easeIO); tx(cc, '+' + fmt(1859928 * g), 0, 60, { size: 50, f: 'ui', col: '#1E7A4A' });
      tx(cc, 'AL MES', 0, 120, { size: 28, f: 'ui', col: C.ink, al: g }); });
    if (T > t_v + 1.2) { burst(c, 540, 820, T, t_v + 1.3, { R: 380, col: C.gold }); stamp(c, '$1.859.928', 540, 1180, T, t_v + 1.3, { size: 76, col: '#1E7A4A', rot: -.04 }); }
    person(c, 200, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_v + 1 ? 'smile' : 'o', armR: [2.5, .6] });
    src(c, '$1.750.905 − $140.072 + $249.095 = $1.859.928 (cálculo propio)', 1430);
  }); }

// 4 · Lo que paga la empresa: torre de bloques
if (has('empresa')) { const s = 'empresa', t_pe = As(s, 'doce por ciento'), t_ca = As(s, 'la caja'), t_se = As(s, 'el seguro'), t_ap = As(s, 'Y aparta'), t_pr = As(s, 'tu prima,'), t_ce = As(s, 'tus cesantías'), t_va = As(s, 'tus vacaciones.');
  [t_pe, t_ca, t_se, t_pr, t_ce, t_va].forEach((t, i) => hit(t + .1, 10 + i, i % 2 ? 'ping' : 'impact')); hit(t_ap + .05, 10, 'whoosh');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_pe + .5, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'LO QUE PAGA LA EMPRESA', 540, 170, { size: 72, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const B = [['PENSIÓN 12 %', '$210.109', t_pe, '#C9B8F0'], ['CAJA 4 %', '$70.036', t_ca, '#C9B8F0'], ['RIESGOS (ARL)', '$9.140', t_se, '#C9B8F0'],
      ['PRIMA', '$166.667', t_pr, C.goldL], ['CESANTÍAS + INT.', '$186.667', t_ce, C.goldL], ['VACACIONES', '$72.954', t_va, C.goldL]];
    B.forEach(([lab, val, t0, col], i) => { const u = pr(T, t0 - .15, .45, easeOutBack); if (u <= 0) return; const y = 1120 - i * 120, yy = lerp(y - 500, y, Math.min(1, u));
      c.save(); c.translate(400, yy); c.rotate(.012 * Math.sin(i * 2.1)); shp(c, R4(-300, -50, 600, 105), col, { sharp: true, w: 5, lc: C.ink, seed: 9401 + i });
      tx(c, lab, -275, 4, { size: 34, f: 'ui', col: C.ink, align: 'left' }); tx(c, val, 275, 4, { size: 40, f: 'ui', col: C.ink, align: 'right' }); c.restore(); });
    ln(c, [[80, 1175], [720, 1175]], { w: 7, straight: true, seed: 9410 });
    if (T > t_ap) tag(c, 'APARTA CADA MES', 900, 760, { size: 30, bg: C.goldL, sc: pb(T, t_ap), rot: -.03 });
    office(c, 900, 1170, pb(T, sec(s).t0), 9420);
    person(c, 900, 1360, .44, { seed: 31, shirt: C.navy2, ...idle(T), look: -1, mouth: T > t_va ? 'o' : 'flat', brow: T > t_ce ? 1 : 0 });
    src(c, 'Empresa exonerada (art. 114-1 E.T.) · ARL riesgo I 0,522 % · prestaciones sobre $2.000.000', 1430);
  }); }

// 5 · Total: tu cuenta vs. costo empresa (barras desde cero) y la diferencia
if (has('total')) { const s = 'total', t_t = As(s, 'En total'), t_v = As(s, 'dos millones setecientos'), t_m = As(s, 'Más de ochocientos'), t_nv = As(s, 'que no ves');
  hit(t_t + .05, 10, 'whoosh'); hit(t_v + .3, 18, 'impact'); hit(t_m + .1, 16, 'stamp'); hit(t_nv + .1, 10, 'ping');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_m, 1.0], [t_m + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'LO QUE CUESTAS AL MES', 540, 170, { size: 74, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const Bt = 1130, H = 640, M = 2715573;
    [[300, 1859928, sec(s).t0, '#B8F0CF', 'TU CUENTA'], [780, 2715573, t_v - .3, '#C9B8F0', 'EMPRESA']].forEach(([x, v, t0, col, lab], i) => {
      const g = pr(T, t0, 1.0, easeIO); if (g <= 0) return; const h = H * v / M * g;
      shp(c, R4(x - 140, Bt - h, 280, h), col, { sharp: true, w: 5, lc: C.ink, seed: 9501 + i });
      tag(c, lab, x, Bt + 50, { size: 32, bg: C.goldL, sc: pb(T, t0) });
      pill(c, fmt(v * Math.min(1, g * 1.02)), x, Bt - h - 60, { size: 44, f: 'ui', sc: pb(T, t0 + .2), col: i ? C.goldL : '#B8F0CF' }); });
    ln(c, [[90, Bt], [990, Bt]], { w: 7, straight: true, seed: 9510 });
    if (T > t_m) { const y1 = Bt - H * 1859928 / M, y2 = Bt - H; const k = pr(T, t_m, .5);
      ln(c, [[440, y1], [440 + 180 * k, y1]], { w: 5, col: C.red, straight: true, seed: 9511 }); ln(c, [[440, y2 + 20], [440, y1]], { w: 5, col: C.red, straight: true, seed: 9512, p: k });
      stamp(c, '+$855.645', 300, 330, T, t_m + .2, { size: 60, col: C.red, rot: -.05 }); }
    if (T > t_nv) tag(c, 'QUE NO VES EN TU CUENTA', 540, 1280, { size: 34, bg: '#FFD3CB', sc: pb(T, t_nv) });
    person(c, 960, 1470, .44, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_m ? 'o' : 'flat', brow: T > t_m ? 1 : 0 });
    src(c, 'Costo empresa ≈ $2.715.573 (exonerada) · sin exoneración ≈ $2.951.945 · cálculo propio', 1530);
  }); }

// 6 · Pero buena parte es tuya: prima, cesantías y pensión
if (has('tuya')) { const s = 'tuya', t_o = As(s, 'Pero ojo:'), t_tu = As(s, 'sí es tuya.'), t_pr = As(s, 'La prima'), t_ce = As(s, 'las cesantías'), t_pe = As(s, 'la pensión');
  hit(t_o + .05, 12, 'stamp'); hit(t_tu + .1, 14, 'impact'); hit(t_pr + .1, 10, 'ping'); hit(t_ce + .1, 10, 'ping'); hit(t_pe + .1, 10, 'ping');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_tu + .4, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'PERO OJO:', 540, 170, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    if (T > t_tu) stamp(c, 'BUENA PARTE SÍ ES TUYA', 540, 290, T, t_tu, { size: 58, col: '#1E7A4A', rot: -.03 });
    [['PRIMA', 'JUNIO Y DICIEMBRE', t_pr, C.goldL], ['CESANTÍAS', 'FONDO A TU NOMBRE', t_ce, '#B8F0CF'], ['PENSIÓN', 'TU AHORRO', t_pe, '#C9B8F0']].forEach(([a, b, t0, col], i) => {
      const k = pb(T, t0 - .1); if (k <= 0) return; const x = 190 + i * 350, y = 640 + 10 * Math.sin(T * 2 + i);
      c.save(); c.translate(x, y); c.scale(k, k);
      // alcancía/frasco
      shp(c, [[-120, -150], [120, -150], [135, 140], [-135, 140]], col, { w: 6, lc: C.ink, seed: 9601 + i }); shp(c, R4(-90, -190, 180, 45), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 9611 + i });
      const fill = pr(T, t0, 1.2, easeIO); for (let m = 0; m < Math.floor(fill * 5); m++) { c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.ellipse(-60 + (m % 3) * 60, 105 - Math.floor(m / 3) * 45, 26, 16, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); }
      tx(c, a, 0, -60, { size: 40, f: 'ui', col: C.ink, max: 230 }); c.restore();
      tag(c, b, x, y + 210, { size: 26, bg: C.paper, sc: pb(T, t0 + .3) });
      if (T > t0 + .4) tx(c, '✓', x + 110, y - 170, { size: 60, f: 'ui', col: '#1E7A4A' }); });
    person(c, 540, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_tu ? 'smile' : 'flat', armR: T > t_pe ? [2.6, .5] : undefined, armL: T > t_pe ? [2.6, .5] : undefined, jump: T > t_pe && T < t_pe + .6 ? pr(T, t_pe, .6) : 0 });
    src(c, 'Prima: CST art. 306 · Cesantías: Ley 50 de 1990 · Pensión: Ley 100 de 1993', 1430);
  }); }

// 7 · Cierre (noche): ¿sabías cuánto cuesta un mínimo? ¿qué haces con tu prima?
if (has('cierre')) { const s = 'cierre', t_sb = As(s, 'Sabías cuánto'), t_q = As(s, 'Y qué haces'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_sb + .05, 12, 'stamp'); hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) { tx(c, '¿SABÍAS CUÁNTO', 540, 260, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_sb - .3, .6, easeIO), max: 1000 }); tx(c, 'CUESTA UN MÍNIMO?', 540, 360, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_sb, .6, easeIO), max: 1000 });
      pill(c, '≈ $2.715.573', 540, 540, { size: 60, f: 'ui', sc: pb(T, Math.max(sec(s).t0 + .2, t_sb - .2)) }); }
    else { tx(c, '¿Y QUÉ HACES', 540, 220, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 }); tx(c, 'CON TU PRIMA?', 540, 320, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q + .1, .6, easeIO), max: 1000 });
      [['LA AHORRO', t_q + .5, '#B8F0CF', 185], ['LA INVIERTO', t_q + .9, C.goldL, 540], ['SE VA', t_q + 1.3, '#FFD3CB', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 9701 + i }); tx(c, w, 0, 4, { size: 48, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
      tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) }); }
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 && T > t_q ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: el recibo tachado y la empresa =================
function cover(c) { const t = As('gancho', 'mucho más.'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('minimo-descuentos', cover);
