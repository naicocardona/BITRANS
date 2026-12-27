// TITÁN · «El Banco de la República subió las tasas» (martes 22 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: entregas/titan/banrep_sube/guiones.py (BanRep 18 dic 2026; Portafolio 18 dic 2026).
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
const GRN = '#2E9E5B';
const RED2 = '#C8423A';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
function coin(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }
// edificio del banco central (genérico)
function bank(c, x, y, s, sd) { c.save(); c.translate(x, y); c.scale(s, s);
  shp(c, [[-200, -120], [0, -220], [200, -120]], C.navy2, { w: 5, lc: C.ink, seed: sd }); shp(c, R4(-190, -120, 380, 24), C.paper, { sharp: true, w: 4, lc: C.ink, seed: sd + 1 });
  for (let i = 0; i < 5; i++) shp(c, R4(-170 + i * 76, -92, 36, 170), '#FFFFFF', { sharp: true, w: 4, lc: C.ink, seed: sd + 2 + i });
  shp(c, R4(-210, 78, 420, 30), C.paper, { sharp: true, w: 4, lc: C.ink, seed: sd + 9 }); c.restore(); }
function seatP(c, x, y, col, lab, k, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-55, -55, 110, 110), col, { sharp: true, w: 4, lc: C.ink, seed: sd }); tx(c, lab, 0, 4, { size: 56, f: 'ui', col: C.ink, sh: null }); c.restore(); }

// 1 · Gancho: subió a 12,5 %, ¿para bien o para mal?
if (has('gancho')) { const s = 'gancho', t_s = As(s, 'subió la tasa'), t_12 = As(s, 'doce coma'), t_n = As(s, 'Casi nadie'), t_b = As(s, 'para bien');
  hit(.05, 14, 'stamp'); hit(t_s + .1, 12, 'whoosh'); hit(t_12 + .3, 24, 'impact'); hit(t_n + .1, 14, 'stamp'); hit(t_b + .1, 12, 'ping');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.07], [t_12, 1.0], [t_12 + .4, 1.08], [t_n, 1.0]]) + .012 * Math.sin(L * 1.3) + (T > t_12 + .3 && T < t_12 + .7 ? .01 * Math.sin(T * 80) : 0));
    tx(c, 'SUBIERON LAS TASAS', 540, 185, { size: 84, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .03, { amp: .1, freq: 3, decay: 5 }), max: 1000 });
    tag(c, 'BANCO DE LA REPÚBLICA · 18 DIC 2026', 540, 285, { size: 30, bg: C.paper, sc: 1 });
    bank(c, 330, 720, 1.05, 9001);
    // flecha que sube y cifra
    const u = pr(T, .2, Math.max(.8, t_12 - .2), easeIO); arrow(c, [640, 900], [880, 520], u, { col: RED2, w: 10, seed: 9010, bend: -30 });
    pill(c, T > t_12 ? '12,5 %' : '12,25 %', 790, 430, { size: 86, f: 'ui', sc: (T > t_12 ? pb(T, t_12) : 1) * (1 + settle(T, t_12 + .2, { amp: .15, freq: 4, decay: 5 })), col: T > t_12 ? '#FFD3CB' : C.goldL });
    if (T > t_12) burst(c, 790, 430, T, t_12 + .1, { R: 340, col: RED2 });
    if (T > t_n) stamp(c, 'CASI NADIE LO ESPERABA', 540, 1000, T, t_n, { size: 52, col: RED2, rot: -.04 });
    if (T > t_b) { tag(c, '¿PARA BIEN?', 300, 1110, { size: 34, bg: '#B8F0CF', sc: pb(T, t_b) }); tag(c, '¿O PARA MAL?', 780, 1110, { size: 34, bg: '#FFD3CB', sc: pb(T, t_b + .4) }); }
    person(c, 150, 1345, .55, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_12 ? 'o' : 'flat', brow: T > t_12 ? 1 : 0 });
    person(c, 930, 1345, .5, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: 'flat', armR: T > t_n ? [2.6, .5] : undefined });
    src(c, 'Fuente: Banco de la República, Junta Directiva del 18 de diciembre de 2026', 1430);
  }); }

// 2 · La votación 4–2–1 y el año: de 9,25 % a 12,5 %
if (has('datos')) { const s = 'datos', t_4 = As(s, 'Cuatro directores'), t_2 = As(s, 'dos por'), t_1 = As(s, 'uno por'), t_e = As(s, 'En enero'), t_3 = As(s, 'más de tres');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_4 + .2, 12, 'ping'); hit(t_2 + .1, 10, 'ping'); hit(t_1 + .1, 10, 'ping'); hit(t_e + .1, 12, 'whoosh'); hit(t_3 + .2, 20, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_4, 1.0], [t_3, 1.0], [t_3 + .4, 1.07]]) + .012 * Math.sin(L));
    tx(c, 'ASÍ VOTARON', 540, 185, { size: 92, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // 7 directores
    for (let i = 0; i < 7; i++) { const grp = i < 4 ? 0 : i < 6 ? 1 : 2, t0 = [t_4, t_2, t_1][grp], k = pb(T, Math.min(t0 - .1, sec(s).t0 + .3) + (i % 4) * .08);
      const vote = T > t0 - .1; seatP(c, 120 + i * 140, 380, vote ? [C.goldL, '#E3E0D8', C.lav][grp] : '#FFFFFF', vote ? ['↑', '=', '↓'][grp] : '?', k, 9100 + i); }
    tag(c, '4 SUBIR', 330, 480, { size: 30, bg: C.goldL, sc: pb(T, t_4) }); tag(c, '2 IGUAL', 750, 480, { size: 30, bg: '#E3E0D8', sc: pb(T, t_2) }); tag(c, '1 BAJAR', 960, 540, { size: 26, bg: C.lav, sc: pb(T, t_1) });
    // escalón del año
    const base = 1060, p = pr(T, Math.min(t_e, sec(s).t0 + 1), Math.max(.8, t_3 - t_e), easeIO);
    ln(c, [[160, base], [920, base]], { w: 5, straight: true, seed: 9120 });
    shp(c, R4(220, base - 9.25 * 28, 200, 9.25 * 28), '#E3E0D8', { sharp: true, w: 4, lc: C.ink, seed: 9121 }); tag(c, 'ENERO 9,25 %', 320, base + 45, { size: 28, bg: C.paper, sc: 1 });
    shp(c, R4(660, base - 12.5 * 28 * p, 200, 12.5 * 28 * p), '#FFD3CB', { sharp: true, w: 4, lc: C.ink, seed: 9122 }); tag(c, 'DIC 12,5 %', 760, base + 45, { size: 28, bg: C.paper, sc: 1 });
    if (T > t_3) { pill(c, '+3,25 PUNTOS EN 2026', 540, 640, { size: 56, f: 'ui', sc: pb(T, t_3) * (1 + settle(T, t_3 + .2, { amp: .12, freq: 4, decay: 5 })), col: '#FFD3CB' }); burst(c, 540, 640, T, t_3 + .1, { R: 340, col: RED2 }); }
    person(c, 120, 1345, .46, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_3 ? 'o' : 'flat', brow: T > t_3 ? 1 : 0 });
    src(c, 'Votación: 4 por subir 25 pb, 2 por mantener, 1 por bajar 50 pb · tasa: 9,25 % en enero, 12,5 % hoy', 1430);
  }); }

// 3 · ¿Por qué? Inflación 6,6 % vs. meta 3 % · tasa alta → crédito caro → menos gasto → precios más despacio
if (has('porque')) { const s = 'porque', t_i = As(s, 'Por la inflación:'), t_6 = As(s, 'seis coma'), t_m = As(s, 'la meta'), t_c = As(s, 'el crédito'), t_g = As(s, 'se gasta'), t_p = As(s, 'los precios');
  hit(sec(s).t0 + .05, 14, 'stamp'); hit(t_6 + .2, 18, 'impact'); hit(t_m + .1, 12, 'ping'); hit(t_c + .1, 10, 'whoosh'); hit(t_g + .1, 10, 'whoosh'); hit(t_p + .1, 14, 'ping');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_6, 1.0], [t_m + .3, 1.05], [t_c, 1.0]]) + .012 * Math.sin(L));
    tx(c, '¿POR QUÉ?', 540, 185, { size: 104, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const base = 680;
    ln(c, [[200, base], [880, base]], { w: 5, straight: true, seed: 9201 });
    const p1 = pr(T, Math.min(t_6 - .3, sec(s).t0 + .3), .8, easeIO), p2 = pr(T, Math.min(t_m - .2, sec(s).t0 + .6), .6, easeIO);
    shp(c, R4(280, base - 6.6 * 45 * p1, 200, 6.6 * 45 * p1), '#FFD3CB', { sharp: true, w: 4, lc: C.ink, seed: 9202 }); tag(c, 'INFLACIÓN NOV', 380, base + 40, { size: 26, bg: C.paper, sc: 1 });
    shp(c, R4(600, base - 3 * 45 * p2, 200, 3 * 45 * p2), '#B8F0CF', { sharp: true, w: 4, lc: C.ink, seed: 9203 }); tag(c, 'META', 700, base + 40, { size: 26, bg: C.paper, sc: 1 });
    if (T > t_6) pill(c, '6,6 %', 380, base - 6.6 * 45 - 50, { size: 50, f: 'ui', sc: pb(T, t_6), col: '#FFD3CB' });
    if (T > t_m) pill(c, '3 %', 700, base - 3 * 45 - 50, { size: 50, f: 'ui', sc: pb(T, t_m), col: '#B8F0CF' });
    // cadena
    [['TASA ↑', t_c - .6, C.goldL], ['CRÉDITO CARO', t_c, '#FFD3CB'], ['MENOS GASTO', t_g, C.lav], ['PRECIOS MÁS DESPACIO', t_p, '#B8F0CF']].forEach(([w, t0, col], i) => { const k = pb(T, t0); if (k <= 0) return; const x = [230, 850, 230, 850][i] , y = 860 + Math.floor(i / 2) * 170, ww = i === 3 ? 420 : 330;
      c.save(); c.translate(i === 3 ? 760 : x, y); c.scale(k, k); shp(c, R4(-ww / 2, -55, ww, 110), col, { sharp: true, w: 4, lc: C.ink, seed: 9210 + i }); tx(c, w, 0, 4, { size: i === 3 ? 34 : 38, f: 'ui', col: C.ink, sh: null, max: ww - 20 }); c.restore();
      if (i > 0) { const a = [[400, 860], [400, 1030], [400, 1030]][i - 1], b = [[680, 860], [400, 1030], [545, 1030]][i - 1]; if (i === 1) arrow(c, [400, 860], [680, 860], pr(T, t0 - .2, .3), { w: 6, seed: 9220, bend: 0 }); if (i === 2) arrow(c, [850, 920], [380, 1010], pr(T, t0 - .2, .3), { w: 6, seed: 9221, bend: 20 }); if (i === 3) arrow(c, [400, 1030], [545, 1030], pr(T, t0 - .2, .3), { w: 6, seed: 9222, bend: 0 }); } });
    person(c, 930, 1345, .46, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'flat', armR: T > t_c ? [2.6, .5] : undefined });
    src(c, 'Inflación anual noviembre 2026: 6,62 % (DANE) · meta del Banco de la República: 3 %', 1430);
  }); }

// 4 · Si tienes deudas: mala noticia
if (has('pierde')) { const s = 'pierde', t_d = As(s, 'tienes deudas,'), t_m = As(s, 'mala noticia:'), t_c = As(s, 'los créditos');
  hit(sec(s).t0 + .05, 14, 'whoosh'); hit(t_m + .1, 18, 'stamp'); hit(t_c + .2, 16, 'impact');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_m, 1.0], [t_m + .4, 1.07], [t_c + .4, 1.0]]) + .012 * Math.sin(L) + (T > t_m && T < t_m + .4 ? .01 * Math.sin(T * 80) : 0));
    tx(c, 'SI TIENES DEUDAS', 540, 185, { size: 88, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // costal de deuda que pesa más
    const g = 1 + .25 * pr(T, t_c, 1, easeIO), dy = 10 * Math.sin(T * 3);
    c.save(); c.translate(560, 700 + dy); c.scale(g, g); shp(c, [[-170, 150], [170, 150], [130, -90], [-130, -90]], '#FFD3CB', { w: 5, lc: C.ink, seed: 9301 }); shp(c, R4(-50, -130, 100, 46), 'rgba(0,0,0,0)', { w: 6, lc: C.ink, seed: 9302 });
    tx(c, 'CRÉDITO', 0, 20, { size: 50, f: 'ui', col: C.ink, sh: null }); tx(c, 'INTERESES ↑', 0, 85, { size: 34, f: 'ui', col: RED2, sh: null, al: pr(T, t_c, .4) }); c.restore();
    if (T > t_m) stamp(c, 'MALA NOTICIA', 540, 330, T, t_m, { size: 70, col: RED2, rot: -.04 });
    if (T > t_c) tag(c, 'LOS CRÉDITOS TIENDEN A ENCARECERSE', 540, 1010, { size: 30, bg: C.paper, sc: pb(T, t_c + .2) });
    person(c, 220, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'o', brow: 1, sweat: T });
    src(c, 'El efecto no es inmediato ni igual en todos los créditos: cada banco ajusta sus tasas', 1430);
  }); }

// 5 · Si ahorras: CDT por encima de 13 % E.A. · $10 M → ≈ $1,3 M de intereses vs. $662.000 de inflación
if (has('gana')) { const s = 'gana', t_a = As(s, 'Si ahorras,'), t_13 = As(s, 'trece por ciento efectivo'), t_e = As(s, 'Ejemplo:'), t_m = As(s, 'un millón trescientos'), t_d = As(s, 'Casi el doble');
  hit(sec(s).t0 + .05, 14, 'ping'); hit(t_13 + .2, 18, 'impact'); hit(t_e + .1, 12, 'whoosh'); hit(t_m + .3, 22, 'impact'); hit(t_d + .1, 16, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_13, 1.0], [t_m, 1.0], [t_m + .4, 1.07], [t_d, 1.02]]) + .012 * Math.sin(L));
    tx(c, 'SI AHORRAS', 540, 185, { size: 96, col: GRN, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    // certificado CDT
    card(c, 540, 450, 640, 260, { sc: pb(T, sec(s).t0 + .2), rot: -.02, band: C.navy, seed: 9401, draw: (cc) => {
      tx(cc, 'CDT', 0, -5, { size: 64, f: 'ui', col: C.ink, sh: null }); tx(cc, T > t_13 ? '+ DE 13 % E.A.' : 'TASA FIJA', 0, 75, { size: 56, f: 'ui', col: T > t_13 ? GRN : C.ink, sh: null }); } });
    if (T > t_13) burst(c, 540, 450, T, t_13 + .1, { R: 340, col: GRN });
    if (T > t_e - .1) tag(c, 'EJEMPLO · $10 MILLONES A 1 AÑO AL 13 %', 540, 640, { size: 28, bg: C.goldL, sc: pb(T, t_e - .1) });
    const base = 1080; ln(c, [[200, base], [880, base]], { w: 5, straight: true, seed: 9410 });
    const p1 = pr(T, t_e, Math.max(.7, t_m - t_e), easeIO), p2 = pr(T, Math.min(t_d - .3, t_m + .5), .6, easeIO);
    shp(c, R4(280, base - 1.3 * 260 * p1, 200, 1.3 * 260 * p1), '#B8F0CF', { sharp: true, w: 4, lc: C.ink, seed: 9411 }); tag(c, 'INTERESES', 380, base + 40, { size: 26, bg: C.paper, sc: pb(T, t_e) });
    shp(c, R4(600, base - .662 * 260 * p2, 200, .662 * 260 * p2), '#FFD3CB', { sharp: true, w: 4, lc: C.ink, seed: 9412 }); tag(c, 'INFLACIÓN', 700, base + 40, { size: 26, bg: C.paper, sc: pb(T, t_e) });
    if (T > t_m) pill(c, '≈ $1,3 M', 380, base - 1.3 * 260 - 50, { size: 46, f: 'ui', sc: pb(T, t_m + .3), col: C.gold });
    if (T > t_m + .5) pill(c, '$662.000', 700, base - .662 * 260 - 50, { size: 40, f: 'ui', sc: pb(T, t_m + .6), col: '#FFD3CB' });
    if (T > t_d) stamp(c, 'CASI EL DOBLE', 540, 1220, T, t_d, { size: 56, col: GRN, rot: -.03 });
    const jp = T > t_m + .3 && T < t_m + .9 ? 26 * Math.sin((T - t_m - .3) / .6 * Math.PI) : 0;
    person(c, 960, 1345, .44, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_m ? 'grin' : 'smile', jump: jp });
    src(c, 'Antes de impuestos · inflación de referencia 6,62 % · cada banco ajusta sus tasas a su ritmo (Portafolio, 18 dic 2026)', 1430);
  }); }

// 6 · Cierre (noche): ¿pagas intereses o los recibes?
if (has('cierre')) { const s = 'cierre', t_q = As(s, '¿tú estás'), t_p = As(s, 'paga intereses'), t_r = As(s, 'los recibe?'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(sec(s).t0 + .05, 14, 'whoosh'); hit(t_p + .1, 14, 'stamp'); hit(t_r + .1, 14, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿DE QUÉ LADO', 540, 200, { size: 88, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
    tx(c, 'ESTÁS TÚ?', 540, 300, { size: 96, col: C.gold, sh: C.goldD, clipP: pr(T, sec(s).t0 + .3, .6, easeIO), max: 1000 });
    [['PAGO INTERESES', Math.min(t_p, sec(s).t0 + .8), '#FFD3CB', 290], ['LOS RECIBO', Math.min(t_r, sec(s).t0 + 1.2), '#B8F0CF', 790]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_r + .3 && Math.floor((T - t_r) * 1.5) % 2 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 520 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp);
      shp(c, R4(-215, -80, 430, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 9501 + i }); tx(c, w, 0, 4, { size: 44, f: 'ui', col: C.ink, max: 400 }); c.restore(); });
    if (T > t_cm) tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 720, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    for (let q = 0; q < 6; q++) coin(c, 260 + q * 112, 930 + 20 * Math.sin(T * 3 + q), 26, pb(T, sec(s).t0 + .4 + q * .08));
    [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1300, .5, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// portada: el banco con la flecha y 12,5 %
function cover(c) { const t = As('gancho', 'Casi nadie'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; }
startFilm('banrep_sube', cover);
