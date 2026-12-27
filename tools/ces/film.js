// TITÁN · Línea B · «Tus cesantías: la plata tuya que casi nadie mira» (14 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: Ley 50 de 1990 art. 99 (consignar antes del 15 de febrero; un día de salario por cada día de retardo; intereses 12 %); Decreto 116 de 1976 (intereses en enero);
// CST art. 249 (un mes por año). Cuentas: $2.000.000/año · $240.000 de intereses · $58.363 por día (1.750.905/30). Ver entregas/titan/cesantias/guiones.py.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold, GR = '#1E7A4A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => '$' + Math.round(v).toLocaleString('de-DE');
function calPage(c, x, y, k, top, big, col, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-150, -150, 300, 300), C.paper, { sharp: true, w: 6, lc: C.ink, seed: sd }); shp(c, R4(-150, -150, 300, 80), col, { sharp: true, w: 6, lc: C.ink, seed: sd + 1 });
  tx(c, top, 0, -108, { size: 40, f: 'ui', col: C.chalk }); tx(c, big, 0, 45, { size: 130, f: 'ui', col: C.ink }); c.restore(); }
function coin(c, x, y, r = 26) { c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); tx(c, '$', x, y + 2, { size: r * 1.1, f: 'ui', col: C.goldD }); c.restore(); }
function jar(c, x, y, k, fill, label, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, [[-130, -170], [130, -170], [145, 160], [-145, 160]], '#EEF3F8', { w: 6, lc: C.ink, seed: sd }); shp(c, R4(-100, -215, 200, 50), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: sd + 1 });
  const n = Math.floor(fill * 12); for (let m = 0; m < n; m++) coin(c, -80 + (m % 4) * 54, 128 - Math.floor(m / 4) * 48, 24);
  if (label) tx(c, label, 0, -90, { size: 36, f: 'ui', col: C.ink, max: 250 }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: 15 de febrero · un día de salario por cada día de retraso · esa plata es tuya
if (has('gancho')) { const s = 'gancho', t_15 = As(s, 'quince de febrero,'), t_d = As(s, 'un día de salario'), t_r = As(s, 'cada día de retraso.'), t_t = As(s, 'Y esa plata es tuya.');
  hit(.05, 14, 'stamp'); hit(t_15 + .1, 14, 'impact'); hit(t_d + .1, 12, 'ping'); hit(t_r + .1, 16, 'impact'); hit(t_t + .1, 18, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_15, 1.0], [t_t, 1.0], [t_t + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tx(c, 'TUS CESANTÍAS', 540, 170, { size: 96, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    pill(c, 'PLAZO: ANTES DEL 15 DE FEBRERO', 540, 290, { size: 40, f: 'ui', sc: 1 + settle(T, .15, { amp: .15, freq: 3, decay: 5 }) });
    // calendario que pasa los días después del 14
    const dd = T < t_d ? 14 : Math.min(28, 15 + Math.floor((T - t_d) * 2.2)); calPage(c, 300, 620, 1 + settle(T, .1, { amp: .12, freq: 3, decay: 5 }), 'FEBRERO', dd + '', dd > 14 ? C.red : C.navy, 10101);
    if (T > t_15) ring(c, 300, 650, 190, 190, pr(T, t_15, .5), { col: C.red, w: 9, seed: 10102 });
    // por cada día, una moneda viaja al trabajador
    if (T > t_d) { const n = dd - 14; pill(c, n + (n === 1 ? ' DÍA' : ' DÍAS') + ' = ' + fmt(58363 * n), 780, 560, { size: 40, f: 'ui', col: '#FFB4A6', sc: pb(T, t_d) });
      for (let k = 0; k < 4; k++) { const ph = ((T - t_d) * 1.1 + k / 4) % 1; coin(c, lerp(420, 330, ph), lerp(700, 1000, ph) - 140 * Math.sin(ph * Math.PI), 24); } }
    jar(c, 330, 1120, .7 * (1 + settle(T, .2, { amp: .12, freq: 3, decay: 5 })), T > t_d ? Math.min(1, (T - t_d) * .35) : .15, 'TUS CESANTÍAS', 10110);
    if (T > t_r) tag(c, 'UN DÍA DE SALARIO POR CADA DÍA', 760, 830, { size: 34, bg: '#FFD3CB', sc: pb(T, t_r) });
    if (T > t_t) { stamp(c, 'ESA PLATA ES TUYA', 720, 980, T, t_t, { size: 54, col: GR, rot: -.04 }); burst(c, 330, 1080, T, t_t + .1, { R: 260, col: C.gold }); }
    person(c, 860, 1360, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_t ? 'smile' : T > t_d ? 'o' : 'flat', brow: T > t_d && T < t_t ? 1 : 0, armR: T > t_t ? [2.6, .5] : undefined });
    src(c, 'Ley 50 de 1990, art. 99, num. 3', 1430);
  }); }

// 2 · Qué son: un mes por año · con el mínimo + auxilio ≈ $2.000.000 al año
if (has('que')) { const s = 'que', t_m = As(s, 'un mes de salario'), t_a = As(s, 'cada año trabajado.'), t_c = As(s, 'Con el mínimo'), t_v = As(s, 'dos millones');
  hit(t_m + .1, 12, 'impact'); hit(t_a + .1, 10, 'ping'); hit(t_c + .1, 10, 'whoosh'); hit(t_v + .2, 18, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_m + .4, 1.0], [t_v, 1.0], [t_v + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, '¿QUÉ SON?', 540, 170, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    tag(c, '1 MES DE SALARIO POR CADA AÑO', 540, 290, { size: 36, bg: C.goldL, sc: pb(T, t_m) });
    // 12 meses que se van llenando; el 13.º es «tu cesantía»
    'EFMAMJJASOND'.split('').forEach((m, i) => { const x = 150 + (i % 6) * 156, y = 420 + Math.floor(i / 6) * 140, on = pr(T, sec(s).t0 + .1 + i * .12, .3);
      shp(c, R4(x - 65, y, 130, 115), on > .5 ? '#E9F4EE' : C.paper, { sharp: true, w: 4, lc: C.ink, seed: 10201 + i }); tx(c, m, x, y + 62, { size: 46, f: 'ui', col: C.ink }); if (on >= 1) tx(c, '✓', x + 40, y + 24, { size: 30, f: 'ui', col: GR }); });
    jar(c, 300, 1030, pb(T, t_a - .2), pr(T, t_a, 2.5), 'CESANTÍAS', 10220);
    if (T > t_c) { card(c, 760, 900, 400, 240, { sc: pb(T, t_c), rot: .03, band: C.navy, seed: 10230, draw: (cc) => {
      tx(cc, 'MÍNIMO + AUXILIO', 0, -5, { size: 36, f: 'ui', col: C.goldD }); tx(cc, '$1.750.905 + $249.095', 0, 55, { size: 34, f: 'ui', col: C.ink }); } }); }
    if (T > t_v) { pill(c, '≈ $2.000.000 AL AÑO', 760, 1120, { size: 50, f: 'ui', sc: pb(T, t_v + .1), col: '#B8F0CF' }); burst(c, 760, 1100, T, t_v + .2, { R: 300, col: C.gold }); }
    person(c, 900, 1360, .44, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_v ? 'o' : 'smile' });
    src(c, 'CST art. 249 · base con auxilio de transporte (Ley 1 de 1963, art. 7)', 1430);
  }); }

// 3 · Intereses: 12 % en enero, directo a ti ≈ $240.000
if (has('intereses')) { const s = 'intereses', t_e = As(s, 'en enero'), t_d = As(s, 'directamente'), t_12 = As(s, 'doce por ciento:'), t_v = As(s, 'doscientos cuarenta mil');
  hit(t_e + .1, 12, 'ping'); hit(t_d + .1, 10, 'whoosh'); hit(t_12 + .1, 14, 'impact'); hit(t_v + .2, 18, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_v, 1.0], [t_v + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'Y ADEMÁS: INTERESES', 540, 170, { size: 80, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    calPage(c, 270, 470, pb(T, sec(s).t0 + .1), 'ENERO', '31', C.navy, 10301);
    tag(c, 'A MÁS TARDAR', 270, 300, { size: 26, bg: C.paper, sc: pb(T, t_e) });
    pill(c, '12 % ANUAL', 760, 440, { size: 60, f: 'ui', sc: pb(T, t_12 - .1) });
    // sobre que vuela de la empresa al trabajador
    if (T > t_d) { const u = pr(T, t_d, 1.2, easeIO), x = lerp(220, 760, u), y = 900 - 200 * Math.sin(u * Math.PI); c.save(); c.translate(x, y); c.rotate(.2 * Math.sin(T * 4));
      shp(c, R4(-90, -55, 180, 110), C.goldL, { sharp: true, w: 5, lc: C.ink, seed: 10310 }); ln(c, [[-90, -55], [0, 10], [90, -55]], { w: 4, seed: 10311 }); c.restore(); }
    tag(c, 'DIRECTO A TI, NO AL FONDO', 540, 640, { size: 32, bg: '#B8F0CF', sc: pb(T, t_d + .2) });
    if (T > t_v) { pill(c, '≈ $240.000', 760, 760, { size: 70, f: 'ui', sc: pb(T, t_v + .1), col: '#B8F0CF' }); burst(c, 760, 760, T, t_v + .2, { R: 280, col: C.gold }); }
    person(c, 200, 1360, .46, { seed: 31, shirt: C.navy2, ...idle(T), look: 1, mouth: 'smile', armR: T > t_d ? [2.4, .6] : undefined });
    person(c, 860, 1360, .5, { seed: 5, shirt: YOU, ...idle(T, 1), look: -1, mouth: T > t_v ? 'o' : 'smile', jump: T > t_v && T < t_v + .6 ? pr(T, t_v, .6) : 0 });
    src(c, 'Ley 52 de 1975 y Decreto 116 de 1976: 12 % sobre el saldo al 31 de dic · $2.000.000 × 12 % = $240.000', 1430);
  }); }

// 4 · El fondo: a tu nombre · solo para vivienda, estudio o fin del contrato
if (has('fondo')) { const s = 'fondo', t_f = As(s, 'un fondo'), t_el = As(s, 'el que tú elijas.'), t_n = As(s, 'no se sacan'), t_v = As(s, 'vivienda,'), t_es = As(s, 'estudio'), t_ct = As(s, 'cuando termina');
  hit(t_f + .1, 12, 'impact'); hit(t_el + .1, 10, 'ping'); hit(t_n + .1, 14, 'stamp'); hit(t_v + .1, 10, 'ping'); hit(t_es + .1, 10, 'ping'); hit(t_ct + .1, 10, 'ping');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_f + .4, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'VAN A UN FONDO', 540, 170, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) });
    // caja fuerte con tu nombre
    const kv = pb(T, sec(s).t0 + .1); if (kv > 0) { c.save(); c.translate(540, 500); c.scale(kv, kv); shp(c, R4(-200, -170, 400, 330), C.navy, { sharp: true, w: 7, lc: C.ink, seed: 10401 });
      c.save(); c.strokeStyle = C.gold; c.lineWidth = 8; c.beginPath(); c.arc(60, -10, 70, 0, TAU); c.stroke(); c.rotate(0); c.restore(); ln(c, [[60, -10], [60 + 60 * Math.cos(T * 2), -10 + 60 * Math.sin(T * 2)]], { w: 6, col: C.gold, straight: true, seed: 10402 });
      tag(c, 'A TU NOMBRE', -90, 110, { size: 28, bg: C.goldL, sc: pb(T, t_f + .2) }); c.restore(); }
    if (T > t_el) tag(c, 'TÚ ELIGES EL FONDO', 540, 730, { size: 32, bg: '#B8F0CF', sc: pb(T, t_el) });
    if (T > t_n) stamp(c, 'NO PARA CUALQUIER COSA', 540, 830, T, t_n, { size: 46, col: C.red, rot: -.03 });
    [['VIVIENDA', t_v, 200], ['ESTUDIO', t_es, 540], ['FIN DEL CONTRATO', t_ct, 880]].forEach(([w, t0, x], i) => { const k = pb(T, t0 - .1); if (k <= 0) return; c.save(); c.translate(x, 1040 + 8 * Math.sin(T * 2 + i)); c.scale(k, k);
      shp(c, R4(-150, -90, 300, 180), [C.goldL, '#C9B8F0', '#B8F0CF'][i], { sharp: true, w: 5, lc: C.ink, seed: 10410 + i });
      if (i === 0) shp(c, [[-40, -10], [0, -50], [40, -10], [40, 30], [-40, 30]], C.paper, { w: 4, lc: C.ink, seed: 10420 });
      if (i === 1) { shp(c, [[-50, -20], [0, -45], [50, -20], [0, 5]], C.navy, { w: 4, lc: C.ink, seed: 10421 }); ln(c, [[30, -10], [30, 20]], { w: 4, straight: true, seed: 10422 }); }
      if (i === 2) shp(c, R4(-45, -40, 90, 70), '#D9B26A', { sharp: true, w: 4, lc: C.ink, seed: 10423 });
      tx(c, w, 0, 62, { size: i === 2 ? 26 : 32, f: 'ui', col: C.ink, max: 280 }); c.restore(); });
    person(c, 540, 1360, .46, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_n && T < t_v ? 'o' : 'smile' });
    src(c, 'Retiros: CST art. 256 y Ley 50 de 1990, art. 102 (vivienda) · Ley 1809 de 2016 (estudio)', 1430);
  }); }

// 5 · Si a mitad de febrero no aparecen: revisa · $58.363 por cada día
if (has('multa')) { const s = 'multa', t_m = As(s, 'Si a mitad de febrero'), t_r = As(s, 'revisa.'), t_l = As(s, 'Por ley,'), t_c = As(s, 'Con el mínimo,'), t_v = As(s, 'cincuenta y ocho mil');
  hit(t_m + .05, 10, 'whoosh'); hit(t_r + .1, 14, 'stamp'); hit(t_l + .1, 12, 'impact'); hit(t_v + .2, 18, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_r + .4, 1.0], [t_v, 1.0], [t_v + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'SI NO APARECEN…', 540, 170, { size: 92, col: C.ink, sc: pb(T, sec(s).t0 - .3) });
    // celular con el saldo del fondo «$ 0»
    const kp = pb(T, sec(s).t0 + .1); if (kp > 0) { c.save(); c.translate(300, 620); c.rotate(.04 * Math.sin(T * 2)); c.scale(kp * .8, kp * .8);
      shp(c, R4(-170, -300, 340, 600), C.navy, { sharp: true, w: 7, lc: C.ink, seed: 10501 }); shp(c, R4(-145, -260, 290, 520), C.paper, { sharp: true, w: 3, lc: C.ink, seed: 10502 });
      tx(c, 'TU FONDO', 0, -190, { size: 34, f: 'ui', col: C.goldD }); tx(c, 'CESANTÍAS 2026', 0, -110, { size: 26, f: 'ui', col: C.ink }); tx(c, '$ 0 ?', 0, 20, { size: 84, f: 'ui', col: C.red }); c.restore(); }
    if (T > t_r) stamp(c, 'REVISA', 300, 960, T, t_r, { size: 66, col: C.red, rot: -.05 });
    // contador de días de retraso
    if (T > t_l) { const n = Math.min(20, 1 + Math.floor((T - t_l) * 3)); card(c, 780, 520, 380, 260, { sc: pb(T, t_l), rot: .03, band: C.red, seed: 10510, draw: (cc) => {
      tx(cc, 'DÍAS DE RETRASO', 0, -25, { size: 30, f: 'ui', col: C.ink }); tx(cc, n + '', 0, 55, { size: 96, f: 'ui', col: C.red }); } });
      pill(c, '1 DÍA = 1 DÍA DE SALARIO', 780, 740, { size: 34, f: 'ui', sc: pb(T, t_l + .3) }); }
    if (T > t_v) { pill(c, '≈ $58.000 POR DÍA', 780, 900, { size: 54, f: 'ui', sc: pb(T, t_v + .1), col: '#FFB4A6' }); burst(c, 780, 900, T, t_v + .2, { R: 260, col: C.red }); }
    person(c, 860, 1360, .46, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_r ? 'o' : 'flat', brow: T > t_r ? 1 : 0, sweat: T > t_m && T < t_l ? T : 0 });
    src(c, 'Ley 50 de 1990, art. 99, num. 3 · $1.750.905 ÷ 30 = $58.363 (cálculo propio)', 1430);
  }); }

// 6 · Ahorro obligatorio: se junta sin tocarlo · casa o estudio
if (has('ahorro')) { const s = 'ahorro', t_a = As(s, 'ahorro obligatorio'), t_j = As(s, 'se va juntando'), t_c = As(s, 'tu casa'), t_e = As(s, 'tu estudio.');
  hit(t_a + .1, 14, 'stamp'); hit(t_j + .1, 10, 'ping'); hit(t_c + .1, 14, 'impact'); hit(t_e + .1, 14, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_a + .4, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'UN AHORRO OBLIGATORIO', 540, 170, { size: 76, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // frascos por años, cada uno más lleno (ilustrativo, sin cifras)
    ['AÑO 1', 'AÑO 2', 'AÑO 3'].forEach((y, i) => jar(c, 200 + i * 340, 560, .62 * pb(T, sec(s).t0 + .1 + i * .25), pr(T, t_j + i * .3, 1.5) * (i + 1) / 3, y, 10601 + i * 3));
    tag(c, 'ILUSTRATIVO', 540, 300, { size: 24, bg: C.paper, sc: pb(T, sec(s).t0 + .2) });
    if (T > t_c) { const k = pb(T, t_c); c.save(); c.translate(300, 1010); c.scale(k, k); shp(c, [[-150, -10], [0, -140], [150, -10]], C.red, { w: 5, lc: C.ink, seed: 10620 }); shp(c, R4(-120, -10, 240, 170), C.goldL, { sharp: true, w: 5, lc: C.ink, seed: 10621 }); shp(c, R4(-30, 70, 60, 90), C.navy, { sharp: true, w: 4, lc: C.ink, seed: 10622 }); c.restore(); tag(c, 'TU CASA', 300, 1220, { size: 32, bg: C.goldL, sc: pb(T, t_c + .1) }); }
    if (T > t_e) { const k = pb(T, t_e); c.save(); c.translate(780, 1040); c.scale(k, k); shp(c, [[-170, -30], [0, -110], [170, -30], [0, 50]], C.navy, { w: 5, lc: C.ink, seed: 10630 }); ln(c, [[110, -10], [110, 90]], { w: 6, straight: true, col: C.gold, seed: 10631 }); c.restore(); tag(c, 'TU ESTUDIO', 780, 1220, { size: 32, bg: '#C9B8F0', sc: pb(T, t_e + .1) }); burst(c, 780, 1040, T, t_e + .1, { R: 220, col: C.gold }); }
    person(c, 540, 1360, .46, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: 'smile', armR: T > t_c ? [2.6, .5] : undefined, armL: T > t_e ? [2.6, .5] : undefined });
  }); }

// 7 · Cierre (noche): ¿sabes en qué fondo están tus cesantías?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Tú sabes'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿SABES EN QUÉ FONDO', 540, 220, { size: 76, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .1, .6, easeIO), max: 1000 }); tx(c, 'ESTÁN TUS CESANTÍAS?', 540, 320, { size: 76, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 + .3, .6, easeIO), max: 1000 });
    [['SÉ CUÁL', t_q + .5, '#B8F0CF', 185], ['NI IDEA', t_q + .9, '#FFD3CB', 540], ['VOY A MIRAR', t_q + 1.3, C.goldL, 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 10701 + i }); tx(c, w, 0, 4, { size: 46, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
    tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 && T > t_q ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: el calendario de febrero y «esa plata es tuya» =================
function cover(c) { const t = As('gancho', 'Y esa plata es tuya.'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('cesantias', cover);
