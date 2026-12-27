// TITÁN · «Si tu banco quiebra mañana, ¿cuánto te devuelven?» (para el 20 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/banco_quiebra/guiones.py (Fogafín: hasta $50 millones por persona y por entidad; ABC del pago del seguro). Banco genérico, sin marcas.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
const RED2 = '#C8423A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// banco genérico (columnas), con grietas si cae
function bank(c, x, y, s, crack, sd) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(crack * .06);
  shp(c, [[-170, -150], [0, -250], [170, -150]], '#E3DED3', { w: 5, lc: C.ink, seed: sd }); shp(c, R4(-170, -150, 340, 30), '#D2CBBE', { sharp: true, w: 4, lc: C.ink, seed: sd + 1 });
  for (let i = 0; i < 4; i++) shp(c, R4(-145 + i * 85, -120, 40, 200), '#F1EDE4', { sharp: true, w: 4, lc: C.ink, seed: sd + 2 + i });
  shp(c, R4(-190, 80, 380, 36), '#D2CBBE', { sharp: true, w: 5, lc: C.ink, seed: sd + 8 });
  tx(c, 'BANCO', 0, -180, { size: 34, f: 'ui', col: C.ink, sh: null });
  if (crack > 0) { ln(c, [[-40, -150], [-10, -90], [-50, -20], [-20, 60]].map(([a, b]) => [a, b]), { w: 6, col: C.ink, p: Math.min(1, crack * 2), seed: sd + 9 });
    ln(c, [[90, -140], [60, -60], [110, 20]], { w: 6, col: C.ink, p: Math.min(1, crack * 2 - .5), seed: sd + 10 }); }
  c.restore(); }
function shield(c, x, y, s, k, sd, label) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k * s, k * s);
  shp(c, [[-110, -120], [110, -120], [110, 10], [0, 130], [-110, 10]], C.gold, { w: 6, lc: C.ink, seed: sd });
  ln(c, [[-45, 0], [-10, 40], [55, -45]], { w: 14, col: C.navy, seed: sd + 1 }); if (label) tx(c, label, 0, 175, { size: 34, f: 'ui', col: C.ink, sh: null }); c.restore(); }
function coins(c, x, y, n, sd) { for (let q = 0; q < n; q++) { c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y - q * 16, 52, 13, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); } }

// ================= escenas =================
// 1 · Gancho: si tu banco quiebra mañana… hay un seguro que casi nadie conoce
if (has('gancho')) { const s = 'gancho', t_q = As(s, 'quiebra mañana,'), t_c = As(s, '¿cuánto de'), t_s = As(s, 'Hay un seguro'), t_n = As(s, 'casi nadie');
  hit(.05, 14, 'stamp'); hit(t_q + .1, 20, 'impact'); hit(t_c + .1, 12, 'whoosh'); hit(t_s + .1, 16, 'ping'); hit(t_n + .1, 12, 'stamp');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.06], [t_q, 1.0], [t_q + .3, 1.06], [t_s, 1.0]]) + .012 * Math.sin(L * 1.3) + (T > t_q && T < t_q + .4 ? .01 * Math.sin(T * 80) : 0));
    const tsc = 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 });
    tx(c, 'SI TU BANCO QUIEBRA', 540, 180, { size: 84, col: C.ink, sh: C.goldL, sc: tsc, max: 980 });
    tx(c, '¿CUÁNTO TE DEVUELVEN?', 540, 280, { size: 76, col: RED2, sh: C.goldL, sc: tsc, max: 980 });
    const cr = pr(T, t_q, .8); bank(c, 540, 700, 1.2, cr, 9101);
    if (T > t_q) for (let q = 0; q < 6; q++) { const tt = T - t_q - q * .08; if (tt < 0) continue; c.save(); c.globalAlpha = Math.max(0, 1 - tt * .6); c.fillStyle = '#B9B4A8';
      c.beginPath(); c.arc(380 + q * 65 + tt * (q - 2.5) * 40, 840 + tt * 220 + 20 * Math.sin(q), 14, 0, TAU); c.fill(); c.restore(); }
    if (T > t_s) { shield(c, 860, 520, .8, pb(T, t_s) * (1 + settle(T, t_s + .1, { amp: .12, freq: 4, decay: 5 })), 9110); burst(c, 860, 520, T, t_s + .1, { R: 260, col: C.gold }); }
    if (T > t_n) tag(c, 'CASI NADIE LO CONOCE', 860, 760, { size: 30, bg: C.goldL, sc: pb(T, t_n) });
    person(c, 160, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_q ? 'o' : 'flat', brow: T > t_q ? 1 : 0, sweat: T > t_q && T < t_s ? T : 0 });
    person(c, 930, 1345, .5, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_s ? 'smile' : 'o' });
    src(c, 'Banco genérico · ilustrativo', 1430);
  }); }

// 2 · El dato: seguro de depósitos de Fogafín, automático, gratis, hasta $50 millones por persona en cada entidad
if (has('dato')) { const s = 'dato', t_f = As(s, 'Fogafín.'), t_a = As(s, 'automático,'), t_g = As(s, 'no te cuesta'), t_50 = As(s, 'cincuenta millones'), t_e = As(s, 'cada entidad.');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_f + .1, 14, 'stamp'); hit(t_a + .1, 10, 'ping'); hit(t_g + .1, 10, 'ping'); hit(t_50 + .2, 22, 'impact'); hit(t_e + .1, 12, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_50, 1.0], [t_50 + .4, 1.07], [t_e, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'SEGURO DE DEPÓSITOS', 540, 185, { size: 78, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    pill(c, 'FOGAFÍN', 540, 300, { size: 56, f: 'ui', sc: pb(T, t_f - .2), col: C.goldL });
    shield(c, 300, 620, 1.0, pb(T, sec(s).t0 - .1), 9201);
    [['AUTOMÁTICO', t_a], ['NO TE CUESTA NADA', t_g]].forEach(([w, t0], i) => { if (T > t0) tag(c, '✓ ' + w, 730, 520 + i * 100, { size: 34, bg: '#B8F0CF', sc: pb(T, t0) }); });
    if (T > t_50) { pill(c, 'HASTA $50 MILLONES', 540, 900, { size: 66, f: 'ui', sc: pb(T, t_50) * (1 + settle(T, t_50 + .2, { amp: .12, freq: 4, decay: 5 })), col: C.gold }); burst(c, 540, 900, T, t_50 + .1, { R: 380, col: C.gold }); }
    if (T > t_e - .3) tag(c, 'POR PERSONA · EN CADA ENTIDAD', 540, 1010, { size: 32, bg: C.paper, sc: pb(T, t_e - .3) });
    person(c, 150, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_50 ? 'o' : 'smile', armR: T > t_50 ? [2.6, .5] : undefined });
    person(c, 940, 1345, .5, { seed: 23, shirt: C.lav, ...idle(T, 2), look: -1, mouth: 'smile' });
    src(c, 'Fogafín: el seguro de depósitos garantiza hasta $50.000.000 por persona y por entidad inscrita (fogafin.gov.co)', 1430);
  }); }

// 3 · Qué cubre: ahorro, nómina, corriente, CDT, billeteras digitales · cooperativas: Fogacoop
if (has('cubre')) { const s = 'cubre', t_ah = As(s, 'cuentas de ahorro,'), t_no = As(s, 'nómina,'), t_co = As(s, 'cuentas corrientes,'), t_cd = As(s, 'CDT'), t_bi = As(s, 'billeteras'), t_ins = As(s, 'inscritas.'), t_coop = As(s, 'una cooperativa,'), t_fc = As(s, 'Fogacoop.');
  [t_ah, t_no, t_co, t_cd, t_bi].forEach((t, i) => hit(t + .05, 10 + i, i % 2 ? 'ping' : 'stamp')); hit(t_coop + .1, 12, 'whoosh'); hit(t_fc + .1, 16, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_cd, 1.0], [t_bi + .3, 1.05], [t_coop, 1.0]]) + .012 * Math.sin(L));
    const coop = T > t_coop - .1;
    tx(c, coop ? '¿COOPERATIVA?' : '¿QUÉ CUBRE?', 540, 190, { size: 96, col: C.ink, sh: C.goldL, sc: pb(T, coop ? t_coop - .1 : sec(s).t0 - .3), max: 1000 });
    if (!coop) {
      const items = [['CUENTA DE AHORROS', t_ah, C.goldL], ['CUENTA DE NÓMINA', t_no, '#B8F0CF'], ['CUENTA CORRIENTE', t_co, '#D9CCF5'], ['CDT', t_cd, '#FFE9C9'], ['BILLETERAS DIGITALES', t_bi, '#F3D9E8']];
      items.forEach(([w, t0, bgc], i) => { const k = pb(T, Math.min(t0 - .15, sec(s).t0 + .1 + i * .12)); if (k <= 0) return; const x = i % 2 ? 760 : 320, y = 380 + Math.floor(i / 2) * 200 + (i === 4 ? 0 : 0), xx = i === 4 ? 540 : x;
        card(c, xx, y, 380, 150, { sc: k * (1 + settle(T, t0, { amp: .1, freq: 4, decay: 5 })), rot: (i % 2 ? .03 : -.03), band: C.navy, seed: 9301 + i * 10, draw: (cc) => {
          shp(cc, R4(-170, -60, 340, 120), bgc, { sharp: true, w: 0, lc: bgc, seed: 9302 + i * 10 }); tx(cc, w, 0, 6, { size: 34, f: 'ui', col: C.ink, sh: null, max: 320 }); } });
        if (T > t0 + .3) { c.save(); c.translate(xx + 170, y - 60); c.scale(pb(T, t0 + .3), pb(T, t0 + .3)); c.fillStyle = GRN; c.beginPath(); c.arc(0, 0, 26, 0, TAU); c.fill(); ln(c, [[-11, 0], [-3, 9], [12, -9]], { w: 6, col: '#fff', seed: 9309 + i }); c.restore(); } });
      if (T > t_ins - .3) tag(c, 'DE ENTIDADES INSCRITAS EN FOGAFÍN', 540, 1010, { size: 30, bg: C.paper, sc: pb(T, t_ins - .3) });
      person(c, 940, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'smile', armR: [2.4, .6] });
    } else {
      // cooperativa con su propio escudo
      c.save(); c.translate(340, 640); const k = pb(T, t_coop - .1); c.scale(k, k);
      shp(c, [[-160, -40], [0, -160], [160, -40]], '#D9CCF5', { w: 5, lc: C.ink, seed: 9350 }); shp(c, R4(-140, -40, 280, 200), '#F1EDE4', { sharp: true, w: 5, lc: C.ink, seed: 9351 });
      shp(c, R4(-40, 60, 80, 100), '#C8A45D', { sharp: true, w: 4, lc: C.ink, seed: 9352 }); tx(c, 'COOPERATIVA', 0, -60, { size: 28, f: 'ui', col: C.ink, sh: null }); c.restore();
      if (T > t_fc) { shield(c, 790, 600, .9, pb(T, t_fc - .1) * (1 + settle(T, t_fc, { amp: .12, freq: 4, decay: 5 })), 9360, ''); pill(c, 'FOGACOOP', 790, 850, { size: 54, f: 'ui', sc: pb(T, t_fc), col: C.lav }); burst(c, 790, 600, T, t_fc + .05, { R: 260, col: C.lav }); }
      tag(c, 'OTRO SEGURO, OTRO FONDO', 540, 1010, { size: 30, bg: C.goldL, sc: pb(T, t_fc + .2) });
      person(c, 540, 1345, .5, { seed: 24, shirt: C.lav, ...idle(T), look: 0, mouth: T > t_fc ? 'smile' : 'o' });
    }
    src(c, 'Productos cubiertos según Fogafín · cooperativas financieras: seguro de depósitos de Fogacoop', 1430);
  }); }

// 4 · Ojo: se suman; con $80 M en un banco, el seguro paga $50 M; el resto, en la liquidación
if (has('suma')) { const s = 'suma', t_o = As(s, 'Ojo:'), t_s = As(s, 'se suman.'), t_80 = As(s, 'ochenta millones,'), t_50 = As(s, 'te paga'), t_r = As(s, 'El resto'), t_t = As(s, 'puede tardar');
  hit(t_o + .05, 16, 'stamp'); hit(t_s + .1, 12, 'ping'); hit(t_80 + .2, 18, 'impact'); hit(t_50 + .3, 18, 'impact'); hit(t_r + .1, 10, 'whoosh'); hit(t_t + .1, 14, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_80, 1.0], [t_50, 1.0], [t_50 + .4, 1.06], [t_r, 1.0]]) + .012 * Math.sin(L));
    stamp(c, 'OJO', 540, 190, T, sec(s).t0, { size: 110, col: RED2, rot: -.04 });
    if (T < t_80 - .1) { // varios productos en un mismo banco se suman
      [['AHORROS', 300], ['CDT', 540], ['NÓMINA', 780]].forEach(([w, x], i) => { const k = pb(T, sec(s).t0 + .2 + i * .15), dx = T > t_s ? (540 - x) * pr(T, t_s, .6, easeIO) : 0; if (k <= 0) return;
        c.save(); c.translate(x + dx, 560); c.scale(k, k); shp(c, R4(-100, -60, 200, 120), [C.goldL, '#FFE9C9', '#B8F0CF'][i], { sharp: true, w: 4, lc: C.ink, seed: 9401 + i }); tx(c, w, 0, 6, { size: 32, f: 'ui', col: C.ink, sh: null }); c.restore(); });
      if (T > t_s) pill(c, 'EN UN MISMO BANCO SE SUMAN', 540, 800, { size: 46, f: 'ui', sc: pb(T, t_s + .4), col: C.paper });
    } else {
      tag(c, 'EJEMPLO HIPOTÉTICO', 540, 320, { size: 30, bg: C.goldL, sc: 1 });
      coins(c, 300, 1000, 16, 9410); pill(c, 'TIENES $80 MILLONES', 300, 660, { size: 40, f: 'ui', sc: pb(T, t_80 - .1), col: C.paper });
      if (T > t_50) { const g = pr(T, t_50, .7, easeIO); coins(c, 760, 1000, Math.round(10 * g), 9420); shield(c, 760, 560, .5, pb(T, t_50), 9425, '');
        pill(c, 'SEGURO: $50 MILLONES', 760, 700, { size: 40, f: 'ui', sc: pb(T, t_50 + .3), col: '#B8F0CF' }); burst(c, 760, 840, T, t_50 + .4, { R: 220, col: GRN }); }
      if (T > t_r) { tag(c, '$30 M: SE RECLAMAN EN LA LIQUIDACIÓN', 540, 1100, { size: 30, bg: '#FFD3CB', sc: pb(T, t_r) }); }
      if (T > t_t) stamp(c, 'PUEDE TARDAR', 540, 450, T, t_t, { size: 52, col: RED2, rot: -.06 });
    }
    person(c, 960, 1345, .46, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_t ? 'o' : 'flat', brow: T > t_t ? 1 : 0 });
    src(c, 'Fogafín: los saldos de una misma persona en una misma entidad se suman; el excedente sobre el tope se reclama al liquidador', 1430);
  }); }

// 5 · La lección: no es para asustarse; no tener todo en un solo lugar = diversificar
if (has('leccion')) { const s = 'leccion', t_as = As(s, 'asustarse,'), t_sa = As(s, 'para saber.'), t_un = As(s, 'un solo lugar:'), t_en = As(s, 'entre entidades,'), t_ai = As(s, 'ahorro e inversión,'), t_d = As(s, 'diversificar.');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_sa + .1, 14, 'ping'); hit(t_un + .1, 16, 'impact'); hit(t_en + .1, 12, 'whoosh'); hit(t_ai + .1, 12, 'ping'); hit(t_d + .1, 18, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_un, 1.0], [t_un + .3, 1.06], [t_en, 1.0]]) + .012 * Math.sin(L));
    const ph = T > t_un - .2;
    tx(c, ph ? 'NO TODO EN UN SOLO LUGAR' : 'NO ES PARA ASUSTARSE', 540, 195, { size: ph ? 70 : 78, col: C.ink, sh: C.goldL, sc: pb(T, ph ? t_un - .2 : sec(s).t0 - .3), max: 1000 });
    if (!ph) { tag(c, 'ES PARA SABER', 540, 320, { size: 40, bg: '#B8F0CF', sc: pb(T, t_sa) }); shield(c, 540, 680, 1.1, pb(T, sec(s).t0), 9501, ''); }
    else { // una canasta con todo vs repartido
      const sp = pr(T, t_en, .9, easeIO);
      const slots = [[300, 620, 'BANCO A', C.goldL], [780, 620, 'BANCO B', '#D9CCF5'], [300, 960, 'INVERSIÓN', '#B8F0CF'], [780, 960, 'AHORRO', '#FFE9C9']];
      slots.forEach(([x, y, w, bgc], i) => { const k = i < 2 ? pb(T, t_en) : pb(T, t_ai); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
        shp(c, [[-120, -40], [120, -40], [95, 90], [-95, 90]], bgc, { w: 5, lc: C.ink, seed: 9510 + i }); tx(c, w, 0, 40, { size: 30, f: 'ui', col: C.ink, sh: null }); c.restore();
        for (let q = 0; q < 3; q++) { const cx0 = 540, cy0 = 780, xx = cx0 + (x - cx0) * sp, yy = cy0 + (y - 60 - cy0) * sp; c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(xx - 30 + q * 30, yy - q * 4, 16, 0, TAU); c.fill(); c.stroke(); c.restore(); } });
      if (T > t_d) { pill(c, 'TAMBIÉN ES DIVERSIFICAR', 540, 1150, { size: 50, f: 'ui', sc: pb(T, t_d) * (1 + settle(T, t_d + .2, { amp: .1, freq: 4, decay: 5 })), col: C.lav }); burst(c, 540, 1150, T, t_d + .1, { R: 300, col: C.gold }); }
    }
    person(c, 120, 1345, .46, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_d ? 'grin' : 'smile', armR: T > t_d ? [2.6, .5] : undefined });
    src(c, 'Ilustrativo · no es una recomendación de inversión', 1430);
  }); }

// 6 · Cierre (noche): ¿sabías que tu plata tenía seguro? SÍ / NO
if (has('cierre')) { const s = 'cierre', t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2], t_q = sec(s).t0;
  hit(t_q + .05, 14, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿SABÍAS QUE TU PLATA', 540, 190, { size: 74, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 });
    tx(c, 'TENÍA SEGURO?', 540, 285, { size: 84, col: C.gold, sh: C.goldD, clipP: pr(T, t_q, .6, easeIO), max: 1000 });
    [['SÍ', t_q + .5, '#B8F0CF', 320], ['NO', t_q + .9, '#FFD3CB', 760]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_q + 1.6 && Math.floor((T - t_q) * 1.5) % 2 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 520 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp);
      shp(c, R4(-160, -90, 320, 180), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 9701 + i }); tx(c, w, 0, 6, { size: 96, f: 'ui', col: C.ink, max: 280 }); c.restore(); });
    tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 730, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: banco agrietado + escudo «HASTA $50 MILLONES» =================
function cover(c) { const t = As('dato', 'cada entidad.'); drawScene(c, SC[1], Math.min(t + .6, SC[1].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('banco_quiebra', cover);
