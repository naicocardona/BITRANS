// TITÁN · Línea B · «¿Trabajas el 25? Te deben pagar casi el doble» (15 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/festivos_recargo/guiones.py (Ley 2466 de 2025: festivo 90 % desde jul 2026 y nocturno desde las 7 p. m.;
// Ley 2101 de 2021: 42 h semanales; Decreto 0159 de 2026). Personas genéricas.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => '$' + Math.round(v).toLocaleString('de-DE');
const HORA = 1750905 / 210, HF = HORA * 1.9;
function coin(c, x, y, r = 26) { if (r <= 0) return; c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); tx(c, '$', x, y + 2, { size: r * 1.1, f: 'ui', col: C.goldD }); c.restore(); }
function calPage(c, x, y, k, top, big, col, sd, o = {}) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(k, k);
  shp(c, R4(-150, -150, 300, 300), C.paper, { sharp: true, w: 6, lc: C.ink, seed: sd }); shp(c, R4(-150, -150, 300, 80), col, { sharp: true, w: 6, lc: C.ink, seed: sd + 1 });
  tx(c, top, 0, -108, { size: 36, f: 'ui', col: C.chalk, max: 280 }); tx(c, big, 0, 40, { size: 120, f: 'ui', col: C.ink, max: 280 });
  if (o.sub) tx(c, o.sub, 0, 118, { size: 26, f: 'ui', col: C.goldD, max: 280 }); c.restore(); }
function clock(c, x, y, r, hh, sd, night = false) { c.save(); c.fillStyle = night ? C.navy2 : C.paper; c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; c.beginPath(); c.moveTo(x + Math.sin(a) * r * .82, y - Math.cos(a) * r * .82); c.lineTo(x + Math.sin(a) * r * .92, y - Math.cos(a) * r * .92); c.strokeStyle = night ? C.chalk : C.ink; c.lineWidth = 4; c.stroke(); }
  const ah = hh / 12 * TAU, am = (hh % 1) * TAU; c.lineCap = 'round';
  c.strokeStyle = night ? C.gold : C.ink; c.lineWidth = 10; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ah) * r * .5, y - Math.cos(ah) * r * .5); c.stroke();
  c.lineWidth = 6; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(am) * r * .75, y - Math.cos(am) * r * .75); c.stroke(); c.restore(); }
function moon(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.goldL; c.strokeStyle = C.ink; c.lineWidth = 4;
  c.beginPath(); c.arc(0, 0, r, .6, TAU - .6 + Math.PI * 0, false); c.arc(r * .45, -r * .1, r * .78, TAU - .9, .9, true); c.closePath(); c.fill(); c.stroke(); c.restore(); }
// delantal de trabajo sobre la persona (genérico)
function apron(c, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); shp(c, [[-40, -260], [40, -260], [52, -150], [-52, -150]], C.lav, { w: 4, lc: C.ink, seed: 77, sharp: true }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: el 25 cada hora casi al doble; el 24 no es festivo
if (has('gancho')) { const s = 'gancho', t_c = As(s, 'Cada hora'), t_d = As(s, 'casi al doble'), t_o = As(s, 'Y ojo:'), t_n = As(s, 'no es festivo');
  hit(.05, 14, 'stamp'); hit(t_c + .1, 10, 'whoosh'); hit(t_d + .2, 18, 'impact'); hit(t_o + .05, 10, 'whoosh'); hit(t_n + .1, 16, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_c, 1.0], [t_d + .3, 1.04], [t_o, 1.0]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿TRABAJAS EL 25', 540, 170, { size: 92, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'DE DICIEMBRE?', 540, 270, { size: 92, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .15, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    const x25 = T < t_o ? 540 : lerp(540, 330, pr(T, t_o, .5, easeIO)), k25 = T < t_o ? 1.15 : lerp(1.15, .85, pr(T, t_o, .5, easeIO));
    calPage(c, x25, 560, k25 * (1 + settle(T, 0, { amp: .18, freq: 3, decay: 5 })), 'DICIEMBRE', '25', C.red, 1101, { rot: -.03, sub: 'FESTIVO' });
    if (T > t_d) { pill(c, 'CADA HORA ×1,9', 540, 850, { size: 58, f: 'ui', sc: pb(T, t_d), col: C.goldL }); burst(c, 540, 850, T, t_d + .05, { R: 320, col: C.gold }); }
    if (T > t_o) { calPage(c, 760, 560, .85 * pb(T, t_o), 'DICIEMBRE', '24', C.navy, 1110, { rot: .04, sub: 'JUEVES' });
      if (T > t_n) stamp(c, 'NO ES FESTIVO', 760, 590, T, t_n + .05, { size: 46, col: C.red, rot: -.1 }); }
    const ck = 7 + ((T * 1.2) % 12); clock(c, 150, 1060, 80, ck, 1120);
    person(c, 540, 1345, .6, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_d ? 'o' : 'flat', brow: T > t_d ? 1 : 0, armR: T > t_d && T < t_o ? [2.6, .5] : undefined });
    person(c, 900, 1345, .56, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_n ? 'o' : 'smile' });
    tag(c, 'TÚ', 540, 1420, { size: 26, bg: C.goldL, sc: pb(T, .3) });
  }); }

// 2 · La ley: el recargo subió al 90 %
if (has('ley')) { const s = 'ley', t_r = As(s, 'reforma laboral'), t_rc = As(s, 'el recargo'), t_9 = As(s, 'noventa por ciento');
  hit(sec(s).t0 + .05, 10, 'whoosh'); hit(t_r + .1, 14, 'stamp'); hit(t_rc + .1, 10, 'ping'); hit(t_9 + .2, 18, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_rc, 1.0], [t_9, 1.0], [t_9 + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'RECARGO POR DOMINGO', 540, 170, { size: 74, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, 'O FESTIVO', 540, 260, { size: 74, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .1), max: 1000 });
    // documento de la ley
    card(c, 270, 560, 360, 300, { sc: pb(T, sec(s).t0), rot: -.04, band: C.navy, seed: 1201, draw: (cc) => {
      tx(cc, 'REFORMA LABORAL', 0, -95, { size: 30, f: 'ui', col: C.goldL, max: 320 }); tx(cc, 'LEY 2466', 0, -10, { size: 50, f: 'ui', col: C.ink }); tx(cc, 'DE 2025', 0, 50, { size: 36, f: 'ui', col: C.goldD });
      for (let i = 0; i < 2; i++) ln(cc, [[-130, 95 + i * 26], [130, 95 + i * 26]], { w: 3, straight: true, seed: 1210 + i, col: '#9AA0B5' }); } });
    if (T > t_r) stamp(c, 'VIGENTE', 300, 700, T, t_r + .1, { size: 40, col: C.green, rot: -.12 });
    // escalones 80 → 90 → 100
    const steps = [['JUL 2025', '80 %', .8, '#C9B8F0'], ['JUL 2026', '90 %', .9, C.gold], ['JUL 2027', '100 %', 1, C.goldL]];
    steps.forEach(([lab, v, h, col], i) => { const t0 = i === 1 ? t_9 - .2 : t_rc - .2 + i * .15; const g = pr(T, t0, .7, easeOutBack); if (g <= 0) return;
      const x = 640 + i * 140, hh = 400 * h * Math.min(1, g), on = i === 1 && T > t_9;
      shp(c, R4(x - 55, 1000 - hh, 110, hh), col, { sharp: true, w: on ? 8 : 5, lc: C.ink, seed: 1220 + i });
      tx(c, v, x, 1000 - hh - 30, { size: on ? 46 : 34, f: 'ui', col: on ? C.red : C.ink, al: Math.min(1, g) }); tx(c, lab, x, 1035, { size: 22, f: 'ui', col: C.ink, al: Math.min(1, g), max: 130 }); });
    ln(c, [[560, 1000], [1000, 1000]], { w: 6, straight: true, seed: 1230 });
    if (T > t_9) { tag(c, 'HOY', 780, 1080, { size: 30, bg: '#FFD3CB', sc: pb(T, t_9 + .1) }); burst(c, 780, 600, T, t_9 + .1, { R: 260, col: C.gold }); }
    person(c, 180, 1345, .56, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_9 ? 'o' : 'flat', brow: T > t_9 ? 1 : 0 });
    src(c, 'Ley 2466 de 2025 (art. 179 del CST): 80 % desde jul 2025 · 90 % desde jul 2026 · 100 % desde jul 2027', 1430);
  }); }

// 3 · La hora: $8.338 normal vs. $15.842 festiva
if (has('hora')) { const s = 'hora', t_n = As(s, 'una hora normal'), t_v = As(s, 'ocho mil trescientos'), t_e = As(s, 'Ese día,'), t_q = As(s, 'quince mil');
  hit(t_n + .05, 10, 'whoosh'); hit(t_v + .2, 14, 'impact'); hit(t_e + .05, 10, 'whoosh'); hit(t_q + .3, 20, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_q, 1.0], [t_q + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, '¿CUÁNTO VALE TU HORA?', 540, 170, { size: 74, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, 'CON EL MÍNIMO', 540, 255, { size: 46, col: C.goldD, sc: pb(T, sec(s).t0), max: 1000 });
    clock(c, 280, 500, 110, 9 + T * .3, 1301); clock(c, 800, 500, 110, 9 + T * .3, 1302);
    tag(c, 'DÍA NORMAL', 280, 650, { size: 28, bg: C.paper, sc: pb(T, sec(s).t0 + .1) }); tag(c, 'DOMINGO O FESTIVO', 800, 650, { size: 28, bg: '#FFD3CB', sc: pb(T, t_e - .2) });
    card(c, 280, 820, 400, 170, { sc: pb(T, t_n - .1), rot: -.03, band: C.navy, seed: 1310, draw: (cc) => {
      tx(cc, '1 HORA', 0, -45, { size: 26, f: 'ui', col: C.goldL }); tx(cc, T > t_v ? fmt(HORA * pr(T, t_v, .6, easeIO)) : '?', 0, 30, { size: 58, f: 'ui', col: C.ink }); } });
    card(c, 800, 820, 400, 170, { sc: pb(T, t_e - .1) * (1 + settle(T, t_q + .3, { amp: .12, freq: 4, decay: 5 })), rot: .03, band: C.navy, seed: 1311, draw: (cc) => {
      tx(cc, '1 HORA', 0, -45, { size: 26, f: 'ui', col: C.goldL }); tx(cc, T > t_q ? fmt(lerp(HORA, HF, pr(T, t_q, .8, easeIO))) : '?', 0, 30, { size: 58, f: 'ui', col: C.red }); } });
    if (T > t_e) { arrow(c, [470, 760], [610, 760], pr(T, t_e, .5), { bend: 50, col: C.gold, seed: 1320 }); pill(c, '+90 %', 540, 990, { size: 50, f: 'ui', sc: pb(T, t_e + .2), col: C.goldL }); }
    if (T > t_q + .4) stamp(c, 'CASI EL DOBLE', 800, 1100, T, t_q + .5, { size: 48, col: C.red, rot: -.05 });
    person(c, 300, 1345, .56, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_q ? 'smile' : 'flat', armR: T > t_q + .3 ? [2.6, .5] : undefined });
    src(c, '$1.750.905 ÷ 210 horas (jornada de 42 h, Ley 2101 de 2021) = $8.338 · ×1,9 = $15.842 (cálculo propio)', 1430);
  }); }

// 4 · El turno: 8 horas ≈ $126.700; igual el 1.º de enero
if (has('turno')) { const s = 'turno', t_8 = As(s, 'ocho horas'), t_v = As(s, 'ciento veintiséis'), t_p = As(s, 'Y lo mismo'), t_e = As(s, 'primero de enero');
  hit(t_8 + .05, 12, 'whoosh'); hit(t_v + .3, 20, 'impact'); hit(t_p + .05, 10, 'whoosh'); hit(t_e + .2, 16, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_v, 1.0], [t_p, 1.0], [t_e + .3, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'UN TURNO DE 8 HORAS', 540, 170, { size: 78, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, 'EL 25 DE DICIEMBRE', 540, 258, { size: 50, col: C.goldD, sc: pb(T, sec(s).t0), max: 1000 });
    const nh = 8 * pr(T, sec(s).t0 + .1, Math.max(.8, t_v + .4 - sec(s).t0), easeIO);
    for (let i = 0; i < 8; i++) { const x = 160 + (i % 4) * 253, y = 400 + Math.floor(i / 4) * 170, f = Math.max(0, Math.min(1, nh - i));
      shp(c, R4(x - 105, y - 65, 210, 130), f > 0 ? C.goldL : C.paper, { sharp: true, w: 4, lc: C.ink, seed: 1401 + i });
      tx(c, 'HORA ' + (i + 1), x, y - 30, { size: 24, f: 'ui', col: C.ink, al: f > 0 ? 1 : .4 }); coin(c, x, y + 22, 28 * Math.min(1, f * 1.4)); }
    const tot = HF * nh; card(c, 540, 830, 560, 190, { sc: pb(T, t_8), band: C.navy, seed: 1420, draw: (cc) => {
      tx(cc, 'TE DEBEN PAGAR', 0, -50, { size: 28, f: 'ui', col: C.goldL }); tx(cc, (T > t_v ? '≈ ' : '') + fmt(T > t_v + .8 ? 126700 : tot), 0, 30, { size: 70, f: 'ui', col: C.red }); } });
    if (T > t_v) burst(c, 540, 830, T, t_v + .3, { R: 340, col: C.gold });
    if (T > t_p) { calPage(c, 860, 1110, .62 * pb(T, t_p), 'ENERO 2027', '1', C.red, 1430, { rot: .05, sub: 'FESTIVO' });
      if (T > t_e) stamp(c, 'IGUAL', 860, 1120, T, t_e + .1, { size: 50, col: C.red, rot: -.12 }); }
    person(c, 230, 1345, .56, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_v ? 'smile' : 'flat', armR: T > t_v ? [2.6, .5] : undefined, walk: T < t_v ? T * 4 : undefined });
    src(c, '8 h × $15.842 = $126.732 (cálculo propio; puede variar según el contrato)', 1430);
  }); }

// 5 · La noche: 24 y 31 normales, +35 % desde las 7 p. m., y desde la medianoche ya es festivo
if (has('noche')) { const s = 'noche', t_n = As(s, 'días normales'), t_no = As(s, 'de noche'), t_7 = As(s, 'desde las siete'), t_35 = As(s, 'treinta y cinco'), t_m = As(s, 'medianoche'), t_f = As(s, 'ya es festivo');
  hit(sec(s).t0 + .05, 10, 'whoosh'); hit(t_n + .1, 12, 'stamp'); hit(t_no + .1, 10, 'whoosh'); hit(t_35 + .3, 18, 'impact'); hit(t_m + .1, 12, 'ping'); hit(t_f + .1, 18, 'stamp');
  scene(s, 'wipe', (c, T, L) => {
    const dk = pr(T, t_no, .8, easeIO); bg(c, T); if (dk > 0) { resetT(c); c.save(); c.globalAlpha = .55 * dk; c.fillStyle = C.navy; c.fillRect(0, 0, 1080, 1920); c.restore(); }
    camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.03], [t_35, 1.0], [t_m, 1.0], [t_f + .4, 1.06]]) + .012 * Math.sin(L));
    const ink = dk > .5 ? C.chalk : C.ink;
    tx(c, '¿Y EL 24 Y EL 31?', 540, 170, { size: 84, col: ink, sh: dk > .5 ? C.goldD : C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const kx = T < t_m ? 1 : 1 - pr(T, t_m, .4);
    calPage(c, 280, 470, .7 * pb(T, sec(s).t0) * kx, 'JUEVES', '24', C.navy, 1501, { rot: -.04, sub: 'DICIEMBRE' }); calPage(c, 800, 470, .7 * pb(T, sec(s).t0 + .15) * kx, 'JUEVES', '31', C.navy, 1505, { rot: .04, sub: 'DICIEMBRE' });
    if (T > t_n && T < t_m) tag(c, 'DÍAS NORMALES', 540, 640, { size: 34, bg: C.paper, sc: pb(T, t_n) });
    // reloj que avanza de 6 p. m. a 12
    const hh = T < t_no ? 6 : T < t_m ? lerp(6, 11.9, pr(T, t_no, t_m - t_no, easeIO)) : 12 + pr(T, t_m, .3);
    clock(c, 540, 860, 130, hh, 1510, dk > .5);
    if (T > t_7) { moon(c, 760, 760, 60, pb(T, t_7)); pill(c, 'DESDE LAS 7 P. M.', 540, 1050, { size: 40, f: 'ui', sc: pb(T, t_7), col: C.goldL }); }
    if (T > t_35) { pill(c, '+35 % NOCTURNO', 280, 760, { size: 40, f: 'ui', sc: pb(T, t_35), col: '#C9B8F0' }); burst(c, 280, 760, T, t_35 + .1, { R: 220, col: C.gold }); }
    if (T > t_m) { calPage(c, 540, 470, .85 * pb(T, t_m + .1), 'DICIEMBRE', '25', C.red, 1520, { rot: -.02, sub: '12:00 A. M.' });
      if (T > t_f) stamp(c, 'YA ES FESTIVO', 540, 650, T, t_f + .05, { size: 52, col: C.red, rot: -.05 }); }
    person(c, 880, 1345, .56, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_f ? 'smile' : 'flat', brow: T > t_35 ? 1 : 0 });
    person(c, 200, 1345, .56, { seed: 23, shirt: C.lav, ...idle(T, 2), look: 1, mouth: T > t_m ? 'o' : 'smile' });
    src(c, 'Trabajo nocturno de 7:00 p. m. a 6:00 a. m. (Ley 2466 de 2025) · el nocturno se suma al festivo', 1430);
  }); }

// 6 · Revisa tu desprendible: es plata tuya
if (has('revisa')) { const s = 'revisa', t_d = As(s, 'desprendible'), t_si = As(s, 'Si no aparece'), t_t = As(s, 'es plata tuya'), t_r = As(s, 'reclamar');
  hit(t_d + .1, 12, 'whoosh'); hit(t_si + .1, 10, 'ping'); hit(t_t + .1, 18, 'impact'); hit(t_r + .1, 14, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_si, 1.0], [t_t, 1.0], [t_t + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, 'REVISA TU', 540, 170, { size: 86, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, 'DESPRENDIBLE DE ENERO', 540, 268, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .1), max: 1000 });
    const kd = pb(T, sec(s).t0); if (kd > 0) { c.save(); c.translate(540, 680); c.rotate(-.02); c.scale(kd, kd);
      shp(c, R4(-330, -260, 660, 520), C.paper, { sharp: true, w: 6, lc: C.ink, seed: 1601 }); shp(c, R4(-330, -260, 660, 80), C.navy, { sharp: true, w: 6, lc: C.ink, seed: 1602 });
      tx(c, 'DESPRENDIBLE DE NÓMINA', 0, -218, { size: 30, f: 'ui', col: C.goldL });
      [['Salario', '$1.750.905'], ['Auxilio de transporte', '$249.095'], ['Recargo festivo 25 dic', T > t_si ? '¿?' : '...'], ['Recargo nocturno', T > t_si ? '¿?' : '...']].forEach(([a, b], i) => { const y = -120 + i * 85;
        tx(c, a, -290, y, { size: 30, f: 'ui', col: C.ink, al: 1, align: 'left', max: 380 }); tx(c, b, 230, y, { size: 32, f: 'ui', col: i > 1 && T > t_si ? C.red : C.ink });
        ln(c, [[-300, y + 38], [300, y + 38]], { w: 2, straight: true, seed: 1610 + i, col: '#B5B9C9' }); });
      c.restore(); }
    if (T > t_si) { ring(c, 540, 790, 320, 90, pr(T, t_si, .5), { col: C.red, seed: 1620 }); }
    if (T > t_t) { stamp(c, 'ES PLATA TUYA', 540, 1040, T, t_t + .05, { size: 60, col: C.red, rot: -.04 }); burst(c, 540, 1040, T, t_t + .1, { R: 300, col: C.gold }); }
    if (T > t_r) tag(c, 'LA PUEDES RECLAMAR', 540, 1150, { size: 34, bg: C.goldL, sc: pb(T, t_r) });
    person(c, 160, 1345, .56, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_t ? 'smile' : 'flat', brow: T > t_si ? 1 : 0, armR: T > t_t ? [2.6, .5] : undefined });
    src(c, 'Si no te lo pagan, pregunta primero en tu empresa; también puedes acudir al Ministerio del Trabajo', 1430);
  }); }

// 7 · Cierre (noche): esa plata extra, invertida con constancia; pregunta
if (has('cierre')) { const s = 'cierre', t_x = As(s, 'esa plata extra'), t_a = As(s, 'Si apartas'), t_i = As(s, 'la inviertes'), t_ti = As(s, 'el tiempo'),
  t_q = As(s, '¿Te toca'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_x + .05, 12, 'stamp'); hit(t_a + .1, 10, 'ping'); hit(t_i + .1, 12, 'impact'); hit(t_ti + .1, 10, 'whoosh');
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) {
      tx(c, 'ESA PLATA EXTRA', 540, 210, { size: 78, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
      tx(c, 'NO TIENE QUE IRSE EN DICIEMBRE', 540, 300, { size: 50, col: C.gold, sh: null, clipP: pr(T, sec(s).t0 + .6, .6, easeIO), max: 1000 });
      // las monedas del turno: unas se van a gastos, otras al frasco
      const kj = pb(T, sec(s).t0 + .2); if (kj > 0) { c.save(); c.translate(300, 760); c.scale(kj, kj);
        shp(c, [[-130, -170], [130, -170], [145, 160], [-145, 160]], '#EEF3F8', { w: 6, lc: C.ink, seed: 1801 }); shp(c, R4(-100, -215, 200, 50), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 1802 });
        const n = Math.min(12, Math.floor(Math.max(0, T - t_a) * 2)); for (let m = 0; m < n; m++) coin(c, -80 + (m % 4) * 54, 128 - Math.floor(m / 4) * 48, 24);
        if (T > t_a) { const ph = ((T - t_a) * 2) % 1; coin(c, 0, -330 + ph * 260, 24); }
        c.restore(); }
      if (T > t_a) tag(c, 'UNA PARTE', 300, 990, { size: 30, bg: C.goldL, sc: pb(T, t_a) });
      if (T > t_i) tag(c, 'INVERTIDA CON CONSTANCIA', 790, 560, { size: 28, bg: C.lav, sc: pb(T, t_i) });
      if (T > t_i) { const kt = pr(T, t_i, 1.4, easeIO); const pts = []; for (let q = 0; q <= 20; q++) { const u = q / 20; pts.push([620 + 340 * u, 1020 - 300 * Math.pow(u, 1.8)]); }
        ln(c, [[620, 1030], [970, 1030]], { w: 4, col: C.chalk, straight: true, seed: 1810 }); ln(c, [[620, 1030], [620, 680]], { w: 4, col: C.chalk, straight: true, seed: 1812 }); ln(c, pts, { w: 8, col: C.gold, p: kt, seed: 1811 }); }
      if (T > t_ti) tag(c, 'EL TIEMPO A TU FAVOR', 790, 1090, { size: 26, bg: C.goldL, sc: pb(T, t_ti + .2) });
      person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_ti ? 'smile' : 'flat', armR: T > t_ti ? [2.6, .5] : undefined });
    } else {
      tx(c, '¿TE TOCA TRABAJAR', 540, 220, { size: 82, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 }); tx(c, 'EL 25 O EL 1.º?', 540, 320, { size: 82, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q + .1, .6, easeIO), max: 1000 });
      [['EL 25', t_q + .5, '#FFD3CB', 185], ['EL 1.º', t_q + .9, C.goldL, 540], ['LOS DOS', t_q + 1.3, '#B8F0CF', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-145, -80, 290, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 1701 + i }); tx(c, w, 0, 4, { size: 52, f: 'ui', col: C.ink, max: 260 }); c.restore(); });
      tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
      [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    }
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: el 25 con «CADA HORA ×1,9» =================
function cover(c) { const t = As('gancho', 'Y ojo:'); drawScene(c, SC[0], Math.max(SC[0].t0, t - .1)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('festivos', cover);
