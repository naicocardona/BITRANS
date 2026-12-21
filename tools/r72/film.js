// TITÁN · «La regla del 72» (lunes 21 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Cuentas: entregas/titan/regla_72/guiones.py · inflación 6,62 % (DANE, nov 2026). Tasas = ejemplos hipotéticos.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
const RED2 = '#C8423A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }
function bill(c, x, y, s, rot, sd, half) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  shp(c, R4(-120, -60, half ? 120 : 240, 120), '#CFE8C6', { sharp: true, w: 4, lc: C.ink, seed: sd }); c.save(); c.strokeStyle = GRN; c.lineWidth = 3; c.beginPath(); c.arc(half ? -60 : 0, 0, 34, 0, TAU); c.stroke(); c.restore();
  tx(c, '$', half ? -60 : 0, 4, { size: 44, f: 'ui', col: GRN, sh: null }); c.restore(); }
function watch(c, x, y, r, T, t0) { c.save(); c.translate(x, y); shp(c, R4(-18, -r - 30, 36, 24), C.goldD, { sharp: true, w: 3, lc: C.ink, seed: 8001 });
  c.fillStyle = '#FFFFFF'; c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke();
  const u = Math.min(1, Math.max(0, (T - t0) / 5)); c.fillStyle = C.goldL; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r - 10, -Math.PI / 2, -Math.PI / 2 + TAU * u); c.closePath(); c.fill();
  c.strokeStyle = C.ink; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); const a = -Math.PI / 2 + TAU * u; c.lineTo(Math.cos(a) * (r - 18), Math.sin(a) * (r - 18)); c.stroke(); c.restore(); }

// 1 · Gancho: una cuenta de 5 segundos
if (has('gancho')) { const s = 'gancho', t_c = As(s, 'cinco segundos'), t_d = As(s, 'se duplica'), t_n = As(s, 'casi nadie');
  hit(.05, 14, 'stamp'); hit(t_c + .1, 12, 'ping'); hit(t_d + .2, 18, 'impact'); hit(t_n + .1, 12, 'whoosh');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.07], [t_d, 1.0], [t_d + .4, 1.07], [t_n, 1.02]]) + .012 * Math.sin(L * 1.3));
    tx(c, '¿EN CUÁNTOS AÑOS SE', 540, 175, { size: 74, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tx(c, 'DUPLICA TU PLATA?', 540, 270, { size: 86, col: C.goldD, sh: C.goldL, sc: 1 + settle(T, .1, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    watch(c, 300, 620, 150, T, 0); pill(c, '5 SEGUNDOS', 300, 830, { size: 48, f: 'ui', sc: pb(T, t_c - .3), col: C.goldL });
    // pila de monedas que se duplica
    const k2 = pb(T, t_d); for (let m = 0; m < 4; m++) coin(c, 700, 760 - m * 34, 40, 1); for (let m = 0; m < 4; m++) coin(c, 840, 760 - m * 34, 40, k2);
    if (T > t_d) { pill(c, '×2', 770, 520, { size: 80, f: 'ui', sc: pb(T, t_d) * (1 + settle(T, t_d + .2, { amp: .15, freq: 4, decay: 5 })), col: '#B8F0CF' }); burst(c, 770, 650, T, t_d + .1, { R: 300, col: GRN }); }
    if (T > t_n) stamp(c, 'CASI NADIE LA CONOCE', 540, 1020, T, t_n, { size: 54, col: RED2, rot: -.04 });
    person(c, 150, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_d ? 'o' : 'smile', brow: T > t_d ? 1 : 0 });
    person(c, 930, 1345, .5, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'smile', armR: T > t_c ? [2.6, .5] : undefined });
    src(c, 'Contenido educativo · ejemplos hipotéticos', 1430);
  }); }

// 2 · La regla: 72 ÷ rentabilidad anual = años para duplicar
if (has('regla')) { const s = 'regla', t_72 = As(s, 'regla del'), t_dv = As(s, 'Divides'), t_r = As(s, 'la rentabilidad'), t_a = As(s, 'los años');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_72 + .3, 22, 'impact'); hit(t_dv + .1, 12, 'ping'); hit(t_r + .1, 12, 'ping'); hit(t_a + .1, 16, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_72, 1.0], [t_72 + .4, 1.07], [t_dv, 1.0]]) + .012 * Math.sin(L));
    tx(c, 'LA REGLA DEL', 540, 185, { size: 76, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tx(c, '72', 540, 400, { size: 280, col: C.goldD, sh: C.goldL, sc: pb(T, Math.min(t_72, sec(s).t0 + .3)) * (1 + settle(T, t_72 + .2, { amp: .12, freq: 4, decay: 5 })), max: 1000 });
    burst(c, 540, 400, T, t_72 + .2, { R: 380, col: C.gold });
    // fórmula
    card(c, 540, 760, 900, 240, { sc: pb(T, t_dv - .2), band: C.navy, seed: 8101, draw: (cc) => {
      tx(cc, '72', -330, 10, { size: 90, f: 'ui', col: C.ink, sh: null });
      tx(cc, '÷', -220, 10, { size: 80, f: 'ui', col: C.ink, sh: null, al: pr(T, t_dv, .3) });
      tx(cc, 'TASA %', -40, 10, { size: 70, f: 'ui', col: GRN, sh: null, al: pr(T, t_r, .3) });
      tx(cc, '=', 140, 10, { size: 80, f: 'ui', col: C.ink, sh: null, al: pr(T, t_a, .3) });
      tx(cc, 'AÑOS', 300, 10, { size: 74, f: 'ui', col: C.goldD, sh: null, al: pr(T, t_a, .3) }); } });
    if (T > t_a) tag(c, 'LOS AÑOS PARA DUPLICARSE', 540, 960, { size: 36, bg: C.goldL, sc: pb(T, t_a) });
    person(c, 930, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_a ? 'grin' : 'smile', armR: T > t_dv ? [2.6, .5] : undefined });
    src(c, 'Regla aproximada: años para duplicar ≈ 72 ÷ rentabilidad anual', 1430);
  }); }

// 3 · Ejemplos hipotéticos: 4 % → 18 años · 8 % → 9 · 12 % → 6
if (has('ejemplos')) { const s = 'ejemplos', t_4 = As(s, 'cuatro por ciento'), t_18 = As(s, 'dieciocho años.'), t_8 = As(s, 'ocho por ciento'), t_9 = As(s, 'en nueve.'), t_12 = As(s, 'doce por ciento'), t_6 = As(s, 'solo seis.');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_18 + .1, 14, 'impact'); hit(t_9 + .1, 16, 'impact'); hit(t_6 + .1, 20, 'impact');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_4, 1.0], [t_6, 1.0], [t_6 + .4, 1.07]]) + .012 * Math.sin(L));
    tx(c, '¿CUÁNTO TARDA?', 540, 185, { size: 86, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'EJEMPLOS HIPOTÉTICOS', 540, 290, { size: 32, bg: C.goldL, sc: pb(T, sec(s).t0 - .2) });
    [['4 %', '18 AÑOS', t_4, t_18, '#FFE9C9', 18], ['8 %', '9 AÑOS', t_8, t_9, C.goldL, 9], ['12 %', '6 AÑOS', t_12, t_6, '#B8F0CF', 6]].forEach(([r, y, ta, tb, col, n], i) => {
      const yy = 430 + i * 210, k = pb(T, Math.min(ta - .2, sec(s).t0 + .3 + i * .15)); if (k <= 0) return;
      card(c, 220, yy, 260, 170, { sc: k, rot: -.03, band: C.navy, seed: 8200 + i * 10, draw: (cc) => { tx(cc, 'AL', 0, -40, { size: 26, f: 'ui', col: C.chalk }); tx(cc, r, 0, 26, { size: 64, f: 'ui', col: C.ink, sh: null }); } });
      // barra de años
      const p = pr(T, ta, Math.max(.4, tb - ta), easeIO); shp(c, R4(380, yy - 40, 560 * (n / 18) * p, 80), col, { sharp: true, w: 4, lc: C.ink, seed: 8210 + i });
      if (T > tb) pill(c, y, 380 + 560 * (n / 18) + (n < 18 ? 120 : -120), yy, { size: 44, f: 'ui', sc: pb(T, tb) * (1 + settle(T, tb + .2, { amp: .12, freq: 4, decay: 5 })), col: C.gold });
    });
    if (T > t_6) burst(c, 540, 850, T, t_6 + .1, { R: 380, col: GRN });
    person(c, 150, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_6 ? 'o' : 'smile', brow: T > t_6 ? 1 : 0 });
    src(c, 'Cálculo exacto: 4 % → 17,7 años · 8 % → 9,0 · 12 % → 6,1 (ejemplos, no garantizados)', 1430);
  }); }

// 4 · Treinta años: $1 millón → ~$3,2 M al 4 % vs. casi $30 M al 12 %
if (has('treinta')) { const s = 'treinta', t_30 = As(s, 'treinta años:'), t_4 = As(s, 'cuatro por ciento,'), t_32 = As(s, 'tres millones'), t_12 = As(s, 'doce por ciento,'), t_c = As(s, 'casi treinta');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_32 + .2, 16, 'impact'); hit(t_c + .2, 24, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_4, 1.0], [t_c, 1.0], [t_c + .4, 1.07]]) + .012 * Math.sin(L) + (T > t_c && T < t_c + .4 ? .01 * Math.sin(T * 80) : 0));
    tx(c, 'EN 30 AÑOS', 540, 185, { size: 100, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    tag(c, 'EJEMPLO HIPOTÉTICO · $1 MILLÓN INICIAL', 540, 290, { size: 28, bg: C.goldL, sc: 1 });
    const base = 1100, scl = 700 / 30; ln(c, [[140, base], [940, base]], { w: 5, straight: true, seed: 8301 });
    shp(c, R4(200, base - 1 * scl, 160, 1 * scl), C.paper, { sharp: true, w: 4, lc: C.ink, seed: 8302 }); tag(c, 'HOY', 280, base + 45, { size: 26, bg: C.paper, sc: 1 });
    const p4 = pr(T, Math.min(t_4 - .2, sec(s).t0 + .3), .9, easeIO), p12 = pr(T, Math.min(t_12 - .3, sec(s).t0 + .6), Math.max(.9, t_c - t_12 + .3), easeIO);
    shp(c, R4(460, base - 3.24 * scl * p4, 160, 3.24 * scl * p4), '#FFE9C9', { sharp: true, w: 4, lc: C.ink, seed: 8303 }); tag(c, 'AL 4 %', 540, base + 45, { size: 26, bg: C.paper, sc: 1 });
    shp(c, R4(720, base - 29.96 * scl * p12, 160, 29.96 * scl * p12), '#B8F0CF', { sharp: true, w: 4, lc: C.ink, seed: 8304 }); tag(c, 'AL 12 %', 800, base + 45, { size: 26, bg: C.paper, sc: 1 });
    if (T > t_32) pill(c, '≈ $3,2 M', 540, base - 3.24 * scl - 60, { size: 44, f: 'ui', sc: pb(T, t_32), col: '#FFE9C9' });
    if (T > t_c) { pill(c, 'CASI $30 M', 470, 620, { size: 56, f: 'ui', sc: pb(T, t_c) * (1 + settle(T, t_c + .2, { amp: .14, freq: 4, decay: 5 })), col: C.gold }); burst(c, 470, 620, T, t_c + .1, { R: 300, col: GRN }); }
    person(c, 150, 1345, .44, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_c ? 'o' : 'smile', brow: T > t_c ? 1 : 0 });
    src(c, '1,04^30 = 3,24 · 1,12^30 = 29,96 · sin impuestos ni comisiones (hipotético)', 1430);
  }); }

// 5 · Al revés: inflación 6,6 % → la plata quieta pierde la mitad en ~11 años
if (has('reves')) { const s = 'reves', t_r = As(s, 'al revés.'), t_6 = As(s, 'seis coma'), t_m = As(s, 'la mitad'), t_11 = As(s, 'once años.');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_6 + .2, 16, 'impact'); hit(t_m + .1, 18, 'whoosh'); hit(t_11 + .1, 20, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_6, 1.0], [t_11, 1.0], [t_11 + .4, 1.07]]) + .012 * Math.sin(L));
    tx(c, 'TAMBIÉN AL REVÉS', 540, 185, { size: 84, col: RED2, sh: C.goldL, sc: pb(T, sec(s).t0 - .3) * (1 + settle(T, t_r, { amp: .08, freq: 4, decay: 5 })), max: 1000 });
    pill(c, 'INFLACIÓN 6,6 %', 540, 320, { size: 62, f: 'ui', sc: pb(T, Math.min(t_6, sec(s).t0 + .3)) * (1 + settle(T, t_6 + .2, { amp: .12, freq: 4, decay: 5 })), col: '#FFD3CB' });
    tag(c, 'COLOMBIA · NOVIEMBRE 2026 · DANE', 540, 420, { size: 26, bg: C.paper, sc: pb(T, sec(s).t0 + .4) });
    // billete que se parte a la mitad
    const cut = pr(T, t_m, .8, easeIO);
    if (cut <= 0) bill(c, 540, 680 + 12 * Math.sin(T * 2.2), 2.0 + .05 * Math.sin(T * 3), -.04 + .05 * Math.sin(T * 1.7), 8401, false);
    else { bill(c, 540 - 30 * cut, 680 + 10 * cut, 2.0, -.04 - .08 * cut, 8401, true); c.save(); c.globalAlpha = 1 - cut; bill(c, 540 + 240 * cut, 680 + 200 * cut, 2.0, .3 * cut, 8402, true); c.restore(); }
    if (T > t_m) stamp(c, 'PIERDE LA MITAD', 540, 900, T, t_m + .2, { size: 56, col: RED2, rot: -.04 });
    if (T > t_11) { pill(c, '≈ 11 AÑOS', 540, 1040, { size: 72, f: 'ui', sc: pb(T, t_11) * (1 + settle(T, t_11 + .2, { amp: .12, freq: 4, decay: 5 })), col: C.gold }); burst(c, 540, 1040, T, t_11 + .1, { R: 340, col: RED2 }); }
    person(c, 150, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_m ? 'o' : 'flat', brow: T > t_m ? 1 : 0, sweat: T > t_11 ? T : 0 });
    src(c, '72 ÷ 6,62 ≈ 10,9 · exacto ≈ 10,8 años si la inflación se mantuviera en ese nivel', 1430);
  }); }

// 6 · Ojo: aproximado y no garantizado; tasa y tiempo pesan
if (has('ojo')) { const s = 'ojo', t_a = As(s, 'cálculo aproximado,'), t_g = As(s, 'ninguna rentabilidad'), t_cl = As(s, 'algo clave:'), t_t = As(s, 'la tasa'), t_ti = As(s, 'el tiempo');
  hit(sec(s).t0 + .05, 16, 'stamp'); hit(t_a + .1, 12, 'ping'); hit(t_cl + .1, 12, 'whoosh'); hit(t_t + .1, 14, 'impact'); hit(t_ti + .1, 14, 'impact');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_a, 1.0], [t_t, 1.0], [t_ti + .4, 1.06]]) + .012 * Math.sin(L));
    stamp(c, 'OJO', 540, 225, T, sec(s).t0, { size: 100, col: RED2, rot: -.04 });
    tag(c, 'CÁLCULO APROXIMADO', 330, 340, { size: 32, bg: C.paper, sc: pb(T, Math.min(t_a, sec(s).t0 + .3)) });
    tag(c, 'NINGUNA RENTABILIDAD ESTÁ GARANTIZADA', 540, 430, { size: 30, bg: '#FFD3CB', sc: pb(T, Math.min(t_g - .2, sec(s).t0 + .6)) });
    // dos pesas: TASA y TIEMPO
    [['TASA', t_t, 330], ['TIEMPO', t_ti, 750]].forEach(([w, t0, x], i) => { const k = pb(T, Math.min(t0 - .2, sec(s).t0 + .8 + i * .2)); if (k <= 0) return; const dy = T > t0 ? 20 * Math.sin(Math.min(1, (T - t0) / .4) * Math.PI) : 0;
      c.save(); c.translate(x, 720 + dy); c.scale(k, k); shp(c, [[-140, 90], [140, 90], [100, -70], [-100, -70]], i ? C.lav : C.goldL, { w: 5, lc: C.ink, seed: 8501 + i }); shp(c, R4(-40, -110, 80, 44), 'rgba(0,0,0,0)', { w: 6, lc: C.ink, seed: 8511 + i });
      tx(c, w, 0, 20, { size: 54, f: 'ui', col: C.ink, sh: null }); c.restore(); });
    if (T > t_ti) stamp(c, 'PESAN MÁS DE LO QUE PARECE', 540, 960, T, t_ti + .3, { size: 46, col: GRN, rot: -.03 });
    person(c, 930, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'smile', armR: T > t_cl ? [2.6, .5] : undefined });
    src(c, 'Contenido educativo', 1430);
  }); }

// 7 · Cierre (noche): ¿en cuántos años se duplica tu plata hoy?
if (has('cierre')) { const s = 'cierre', t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(sec(s).t0 + .05, 14, 'whoosh'); sfx(sec(s).t0 + .8, 'ping'); sfx(sec(s).t0 + 1.2, 'ping'); sfx(sec(s).t0 + 1.6, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿EN CUÁNTOS AÑOS', 540, 200, { size: 82, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
    tx(c, 'SE DUPLICA TU PLATA?', 540, 300, { size: 80, col: C.gold, sh: C.goldD, clipP: pr(T, sec(s).t0 + .3, .6, easeIO), max: 1000 });
    [['6', sec(s).t0 + .8, '#B8F0CF', 215], ['9', sec(s).t0 + 1.2, C.goldL, 540], ['18', sec(s).t0 + 1.6, '#FFE9C9', 865]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > sec(s).t0 + 2.2 && Math.floor((T - sec(s).t0) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 520 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp);
      shp(c, R4(-140, -90, 280, 180), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 8601 + i }); tx(c, w, 0, -10, { size: 80, f: 'ui', col: C.ink, sh: null }); tx(c, 'AÑOS', 0, 55, { size: 30, f: 'ui', col: C.ink, sh: null }); c.restore(); });
    if (T > t_cm) tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 730, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    watch(c, 540, 960, 90, T, sec(s).t0);
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1300, .5, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// portada: los tres ejemplos completos
function cover(c) { const t = As('ejemplos', 'solo seis.'); drawScene(c, SC[2], Math.min(t + 1.0, SC[2].t1 - .05)); resetT(c); INKC = C.ink;
  tx(c, 'LA REGLA DEL 72', 540, 95, { size: 60, col: C.goldD, sh: C.goldL, max: 1000 }); }
startFilm('regla_72', cover);
