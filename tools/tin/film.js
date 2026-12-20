// TITÁN · «Tu tinto de cada día: ¿cuánto te cuesta en 10 años?» (domingo 20 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Cuentas: ver entregas/titan/tinto_diario/guiones.py (tinto $1.500; ejemplo hipotético al 8 % anual, no garantizado).
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
const RED2 = '#C8423A';
const COF = '#6B4226';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// pocillo de tinto con vapor
function cup(c, x, y, s, T, sd) { c.save(); c.translate(x, y); c.scale(s, s);
  shp(c, [[-60, -50], [60, -50], [48, 50], [-48, 50]], '#FFFFFF', { w: 5, lc: C.ink, seed: sd }); shp(c, R4(-56, -50, 112, 16), COF, { sharp: true, w: 3, lc: C.ink, seed: sd + 1 });
  ln(c, [[60, -30], [88, -22], [86, 14], [54, 22]], { w: 6, seed: sd + 2 }); shp(c, [[-80, 50], [80, 50], [70, 64], [-70, 64]], '#E9E2D4', { w: 4, lc: C.ink, seed: sd + 3 });
  for (let i = 0; i < 3; i++) { const ph = T * 2 + i * 1.3, a = .35 + .3 * Math.sin(ph); c.save(); c.globalAlpha = Math.max(0, a); ln(c, [[-25 + i * 25, -60], [-35 + i * 25 + 8 * Math.sin(ph), -95], [-22 + i * 25, -130 - 6 * Math.sin(ph)]], { w: 4, col: '#B9B4A8', seed: sd + 4 + i }); c.restore(); }
  c.restore(); }
function coin(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }
function jar(c, x, y, s, fill, sd) { c.save(); c.translate(x, y); c.scale(s, s);
  const h = 220 * Math.min(1, fill); c.save(); c.fillStyle = C.gold; c.globalAlpha = .9; c.fillRect(-88, 110 - h, 176, h); c.restore();
  for (let q = 0; q < Math.floor(h / 26); q++) for (let i = 0; i < 4; i++) { c.save(); c.strokeStyle = C.goldD; c.lineWidth = 2; c.beginPath(); c.ellipse(-60 + i * 40 + (q % 2) * 18, 96 - q * 26, 16, 6, 0, 0, TAU); c.stroke(); c.restore(); }
  shp(c, [[-100, -120], [100, -120], [100, 120], [-100, 120]], 'rgba(255,255,255,0)', { w: 6, lc: C.ink, seed: sd }); shp(c, R4(-80, -150, 160, 32), C.goldD, { sharp: true, w: 4, lc: C.ink, seed: sd + 1 }); c.restore(); }
function bar(c, x, base, w, h, col, p, sd) { if (p <= 0) return; const hh = h * p; shp(c, R4(x - w / 2, base - hh, w, hh), col, { sharp: true, w: 4, lc: C.ink, seed: sd }); }

// ================= escenas =================
// 1 · Gancho: un tinto de $1.500 no es nada… ¿o sí?
if (has('gancho')) { const s = 'gancho', t_n = As(s, 'no es nada,'), t_p = As(s, 'Pero hagamos'), t_c = As(s, 'la cuenta');
  hit(.05, 14, 'stamp'); hit(t_n + .1, 12, 'ping'); hit(t_p + .1, 12, 'whoosh'); hit(t_c + .1, 20, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.08], [t_n, 1.0], [t_c, 1.0], [t_c + .4, 1.07]]) + .012 * Math.sin(L * 1.3));
    const tsc = 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 });
    tx(c, 'UN TINTO DE $1.500', 540, 185, { size: 86, col: C.ink, sh: C.goldL, sc: tsc, max: 980 });
    tx(c, T > t_p ? 'HAGAMOS LA CUENTA' : '¿NO ES NADA?', 540, 290, { size: 80, col: T > t_p ? GRN : RED2, sh: C.goldL, sc: T > t_p ? pb(T, t_p) : tsc, max: 980 });
    cup(c, 540, 650 + 6 * Math.sin(T * 2), 2.2, T, 6101);
    pill(c, '$1.500', 820, 470, { size: 60, f: 'ui', sc: 1 + settle(T, .2, { amp: .15, freq: 4, decay: 5 }), col: C.goldL });
    if (T > t_c) { for (let i = 0; i < 6; i++) coin(c, 220 + i * 128, 940 - 30 * Math.abs(Math.sin(T * 4 + i)), 30, pb(T, t_c + i * .06)); burst(c, 540, 900, T, t_c + .1, { R: 340, col: C.gold }); }
    person(c, 160, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_c ? 'o' : 'smile', brow: T > t_c ? 1 : 0 });
    person(c, 930, 1345, .5, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'smile', armR: T > t_p ? [2.6, .5] : undefined });
    src(c, 'Ejemplo con un tinto de $1.500 diario · meses de 30 días', 1430);
  }); }

// 2 · La cuenta: $45.000 al mes, $540.000 al año, $5.400.000 en 10 años
if (has('cuenta')) { const s = 'cuenta', t_d = As(s, 'todos los días'), t_45 = As(s, 'cuarenta y cinco mil'), t_540 = As(s, 'Quinientos cuarenta'), t_10 = As(s, 'diez años,'), t_5 = As(s, 'cinco millones'), t_s = As(s, 'sin que');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_45 + .2, 14, 'impact'); hit(t_540 + .2, 16, 'impact'); hit(t_10 + .1, 10, 'whoosh'); hit(t_5 + .3, 22, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_45, 1.0], [t_540, 1.0], [t_5, 1.0], [t_5 + .4, 1.07]]) + .012 * Math.sin(L));
    tx(c, 'TODOS LOS DÍAS', 540, 185, { size: 90, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // 30 pocillos = un mes
    for (let k = 0; k < 30; k++) { const i = k % 10, j = Math.floor(k / 10), kk = pb(T, sec(s).t0 + k * .05); if (kk <= 0) continue; cup(c, 145 + i * 88, 330 + j * 100, .5 * kk, T + k, 6200 + k); }
    if (T > t_45 - .2) pill(c, '$45.000 AL MES', 540, 680, { size: 60, f: 'ui', sc: pb(T, t_45 - .2) * (1 + settle(T, t_45, { amp: .1, freq: 4, decay: 5 })), col: C.goldL });
    if (T > t_540 - .2) pill(c, '$540.000 AL AÑO', 540, 800, { size: 60, f: 'ui', sc: pb(T, t_540 - .2) * (1 + settle(T, t_540, { amp: .1, freq: 4, decay: 5 })), col: '#FFE9C9' });
    if (T > t_10 - .2) { tag(c, 'EN 10 AÑOS', 540, 920, { size: 36, bg: C.paper, sc: pb(T, t_10 - .2) }); }
    if (T > t_5) { stamp(c, '$5.400.000', 540, 1050, T, t_5, { size: 100, col: RED2, rot: -.04 }); burst(c, 540, 1050, T, t_5 + .1, { R: 380, col: C.gold }); }
    person(c, 120, 1345, .48, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_5 ? 'o' : 'flat', brow: T > t_5 ? 1 : 0, sweat: T > t_s ? T : 0 });
    src(c, '$1.500 × 30 = $45.000 al mes · × 12 = $540.000 al año · × 10 = $5.400.000', 1430);
  }); }

// 3 · Rinde: ejemplo hipotético al 8 % anual (no garantizado) → ≈ $8,1 millones en 10 años
if (has('rinde')) { const s = 'rinde', t_e = As(s, 'ejemplo hipotético:'), t_8 = As(s, 'ocho por ciento'), t_g = As(s, 'no está garantizado,'), t_10 = As(s, 'en diez años'), t_81 = As(s, 'ocho millones');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_8 + .1, 14, 'ping'); hit(t_g + .1, 10, 'whoosh'); hit(t_10 + .1, 10, 'whoosh'); hit(t_81 + .2, 22, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_8, 1.0], [t_81, 1.0], [t_81 + .4, 1.07]]) + .012 * Math.sin(L));
    tx(c, '¿Y SI LO PONES A RENDIR?', 540, 185, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'EJEMPLO HIPOTÉTICO', 540, 290, { size: 32, bg: C.goldL, sc: pb(T, sec(s).t0 - .2) });
    if (T > t_8 - .2) pill(c, '8 % ANUAL', 300, 400, { size: 52, f: 'ui', sc: pb(T, t_8 - .2), col: '#B8F0CF' });
    if (T > t_g - .1) tag(c, 'NO ESTÁ GARANTIZADO', 760, 400, { size: 30, bg: '#FFD3CB', sc: pb(T, t_g - .1) });
    // monedas cayendo al frasco mes a mes
    const g = pr(T, sec(s).t0, Math.max(1.5, t_81 - sec(s).t0), easeIO); jar(c, 540, 760, 1.4, g, 6301);
    for (let q = 0; q < 3; q++) { const ph = ((T * 1.4 + q / 3) % 1); coin(c, 540 + (q - 1) * 50, 470 + ph * 200, 22, g < 1 ? 1 - ph * .3 : 0); }
    if (T > t_10 - .1) tag(c, '10 AÑOS', 540, 1010, { size: 34, bg: C.paper, sc: pb(T, t_10 - .1) });
    if (T > t_81) { pill(c, '≈ $8,1 MILLONES', 540, 1120, { size: 70, f: 'ui', sc: pb(T, t_81) * (1 + settle(T, t_81 + .2, { amp: .12, freq: 4, decay: 5 })), col: C.gold }); burst(c, 540, 1120, T, t_81 + .1, { R: 380, col: GRN }); }
    person(c, 930, 1345, .48, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_81 ? 'grin' : 'smile' });
    src(c, 'Ejemplo hipotético: $45.000 al final de cada mes al 8 % efectivo anual · sin inflación ni impuestos', 1430);
  }); }

// 4 · Veinte años: pusiste $10,8 M y tendrías más de $25 M · la diferencia la hizo el tiempo
if (has('veinte')) { const s = 'veinte', t_20 = As(s, 'veinte años,'), t_25 = As(s, 'veinticinco millones,'), t_sp = As(s, 'solo pusiste'), t_t = As(s, 'el tiempo.');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_25 + .2, 22, 'impact'); hit(t_sp + .2, 14, 'stamp'); hit(t_t + .1, 16, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_25, 1.0], [t_25 + .4, 1.06], [t_sp, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'EN 20 AÑOS', 540, 185, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'EJEMPLO HIPOTÉTICO · 8 % ANUAL', 540, 290, { size: 28, bg: C.goldL, sc: 1 });
    const base = 1080; ln(c, [[140, base], [940, base]], { w: 5, straight: true, seed: 6401 });
    // barra de lo que pusiste y barra con rendimiento (escala: 25,6 M → 640 px)
    const sc = 640 / 25.6;
    bar(c, 330, base, 220, 10.8 * sc, '#FFE9C9', pr(T, Math.min(t_sp - .3, sec(s).t0 + .3), .7, easeIO), 6410);
    bar(c, 750, base, 220, 25.6 * sc, '#B8F0CF', pr(T, sec(s).t0 + .1, Math.max(.8, t_25 - sec(s).t0), easeIO), 6411);
    tag(c, 'LO QUE PUSISTE', 330, base + 50, { size: 28, bg: C.paper, sc: 1 }); tag(c, 'LO QUE TENDRÍAS', 750, base + 50, { size: 28, bg: C.paper, sc: 1 });
    if (T > t_25) { pill(c, '+ DE $25 MILLONES', 750, base - 25.6 * sc - 60, { size: 46, f: 'ui', sc: pb(T, t_25), col: C.gold }); burst(c, 750, base - 25.6 * sc - 60, T, t_25 + .1, { R: 260, col: GRN }); }
    if (T > t_sp) pill(c, '$10,8 MILLONES', 330, base - 10.8 * sc - 60, { size: 44, f: 'ui', sc: pb(T, t_sp + .2), col: '#FFE9C9' });
    if (T > t_t) { stamp(c, 'LA DIFERENCIA: EL TIEMPO', 540, 1230, T, t_t, { size: 52, col: GRN, rot: -.03 }); }
    const id = idle(T), jp = T > t_25 && T < t_25 + .6 ? 28 * Math.sin((T - t_25) / .6 * Math.PI) : 0;
    person(c, 120, 1345, .44, { seed: 5, shirt: YOU, ...id, look: 1, mouth: T > t_25 ? 'grin' : 'smile', jump: jp });
    src(c, '$45.000 × 240 meses = $10.800.000 aportados · al 8 % efectivo anual ≈ $25.604.958 (hipotético)', 1430);
  }); }

// 5 · Ojo: no es dejar el tinto; es saber cuánto suman los gastos chiquitos
if (has('ojo')) { const s = 'ojo', t_d = As(s, 'dejar el tinto.'), t_t = As(s, 'tómatelo.'), t_g = As(s, 'gastos chiquitos,'), t_u = As(s, 'uno solo.');
  hit(sec(s).t0 + .05, 16, 'stamp'); hit(t_d + .1, 10, 'whoosh'); hit(t_t + .1, 14, 'ping'); hit(t_g + .1, 12, 'impact'); hit(t_u + .1, 16, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_t, 1.0], [t_g, 1.0], [t_u + .3, 1.06]]) + .012 * Math.sin(L));
    stamp(c, 'OJO', 540, 190, T, sec(s).t0, { size: 110, col: RED2, rot: -.04 });
    const ph = T > t_g - .2;
    if (!ph) {
      tag(c, 'NO SE TRATA DE DEJAR EL TINTO', 540, 330, { size: 34, bg: C.paper, sc: pb(T, t_d - .3) });
      cup(c, 540, 700, 2.0, T, 6501);
      if (T > t_t) { pill(c, 'SI LO DISFRUTAS, TÓMATELO', 540, 960, { size: 46, f: 'ui', sc: pb(T, t_t) * (1 + settle(T, t_t + .2, { amp: .1, freq: 4, decay: 5 })), col: '#B8F0CF' }); }
    } else {
      tx(c, 'LOS GASTOS CHIQUITOS', 540, 330, { size: 70, col: C.ink, sh: C.goldL, sc: pb(T, t_g - .2), max: 1000 });
      const items = [['TINTO', '$1.500'], ['EMPANADA', '$2.500'], ['GASEOSA', '$3.000'], ['MECATO', '$2.000'], ['DOMICILIO', '$6.000'], ['PASAJE EXTRA', '$3.200']];
      items.forEach(([w, p], i) => { const k = pb(T, t_g + i * .15); if (k <= 0) return; const x = 210 + (i % 3) * 330, y = 520 + Math.floor(i / 3) * 230;
        card(c, x, y + 6 * Math.sin(T * 2 + i), 280, 180, { sc: k, rot: (i % 2 ? .04 : -.04), band: C.navy, seed: 6510 + i * 10, draw: (cc) => {
          tx(cc, w, 0, -30, { size: 30, f: 'ui', col: C.chalk, max: 250 }); tx(cc, p, 0, 40, { size: 48, f: 'ui', col: C.ink, sh: null }); } }); });
      if (T > t_u) { stamp(c, 'CASI NUNCA ES UNO SOLO', 540, 1040, T, t_u, { size: 56, col: RED2, rot: -.04 }); burst(c, 540, 1040, T, t_u + .05, { R: 360, col: C.gold }); }
    }
    person(c, ph ? 940 : 170, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: ph ? -1 : 1, mouth: T > t_u ? 'o' : 'smile', brow: T > t_u ? 1 : 0 });
    src(c, ph ? 'Precios de ejemplo (hipotéticos)' : 'Contenido educativo', 1430);
  }); }

// 6 · Cierre (noche): de a poquitos también crece · ¿cuál es tu gasto chiquito?
if (has('cierre')) { const s = 'cierre', t_cr = As(s, 'crecer de'), t_q = As(s, '¿Cuál es'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_cr + .1, 14, 'ping'); hit(t_q + .05, 14, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) {
      tx(c, 'SE VA DE A POQUITOS', 540, 210, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
      if (T > t_cr) tx(c, 'Y CRECE DE A POQUITOS', 540, 310, { size: 76, col: C.gold, sh: C.goldD, clipP: pr(T, t_cr, .6, easeIO), max: 1000 });
      // escalera de monedas que sube
      for (let q = 0; q < 8; q++) { const n = q + 1, k = pb(T, sec(s).t0 + q * .12); for (let m = 0; m < n; m++) coin(c, 200 + q * 95, 1000 - m * 30, 26, k); }
      person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: 'smile', prop: (cc, hL, hR) => cup(cc, hR[0] + 20, hR[1] - 40, .55, T, 6601), armR: [1.6, .8] });
    } else {
      tx(c, '¿CUÁL ES TU GASTO', 540, 200, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 });
      tx(c, 'CHIQUITO?', 540, 300, { size: 90, col: C.gold, sh: C.goldD, clipP: pr(T, t_q, .6, easeIO), max: 1000 });
      [['TINTO', t_q + .5, C.goldL, 185], ['MECATO', t_q + .9, '#FFD3CB', 540], ['DOMICILIOS', t_q + 1.3, '#B8F0CF', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 520 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp);
        shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 6701 + i }); tx(c, w, 0, 4, { size: 44, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
      tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 720, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
      [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    }
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: el sello $5.400.000 sobre los 30 tintos =================
function cover(c) { const t = As('cuenta', 'cinco millones'); drawScene(c, SC[1], Math.min(t + .9, SC[1].t1 - .05)); resetT(c); INKC = C.ink;
  tx(c, 'TU TINTO EN 10 AÑOS', 540, 95, { size: 66, col: C.ink, sh: C.goldL, max: 1000 }); }
startFilm('tinto_diario', cover);
