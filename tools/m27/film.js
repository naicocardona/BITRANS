// TITÁN · Línea B · «Mínimo 2027: ¿cuánto más te llega de verdad?» (15 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: ver entregas/titan/minimo_2027_acuerdo/guiones.py (acuerdo de la mesa de concertación, 15 dic 2026). Personas genéricas.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
const fmt = v => '$' + Math.round(v).toLocaleString('de-DE');
const M26 = 1750905, M27 = 1927746, A26 = 249095, A27 = 294254, N26 = 1859928, N27 = 2067780;
function coin(c, x, y, r = 26) { if (r <= 0) return; c.save(); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); tx(c, '$', x, y + 2, { size: r * 1.1, f: 'ui', col: C.goldD }); c.restore(); }
function phone(c, x, y, k, draw, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k);
  shp(c, R4(-170, -300, 340, 600), C.navy, { w: 6, lc: C.ink, seed: sd }); shp(c, R4(-145, -260, 290, 520), C.paper, { sharp: true, w: 3, lc: C.ink, seed: sd + 1 }); draw(c); c.restore(); }
function envelope(c, x, y, k, lab, col, sd, rot = 0) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k);
  shp(c, R4(-170, -110, 340, 220), col, { sharp: true, w: 5, lc: C.ink, seed: sd }); ln(c, [[-170, -110], [0, 15], [170, -110]], { w: 5, straight: true, seed: sd + 1 });
  tx(c, lab, 0, 70, { size: 34, f: 'ui', col: C.ink, max: 300 }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: hay acuerdo, sube 10,1 %; ¿cuánto te llega?
if (has('gancho')) { const s = 'gancho', t_10 = As(s, 'diez coma uno'), t_p = As(s, 'Pero,'), t_c = As(s, 'a la cuenta');
  hit(.05, 16, 'stamp'); hit(t_10 + .2, 20, 'impact'); hit(t_p + .05, 10, 'whoosh'); hit(t_c + .1, 12, 'ping');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.07], [t_10, 1.0], [t_10 + .4, 1.05], [t_p, 1.0]]) + .012 * Math.sin(L * 1.3));
    tx(c, 'SALARIO MÍNIMO', 540, 190, { size: 92, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .12, freq: 3, decay: 5 }), max: 1000 });
    tx(c, '2027', 540, 305, { size: 120, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .15, { amp: .14, freq: 3, decay: 5 }), max: 1000 });
    stamp(c, '¡HAY ACUERDO!', 540, 440, T, .1, { size: 60, col: C.green, rot: -.04 });
    const k = pb(T, t_10 - .1); if (k > 0) { pill(c, '+10,1 %', 540, 610, { size: 120, f: 'ui', sc: k * (1 + settle(T, t_10 + .2, { amp: .15, freq: 4, decay: 5 })), col: C.goldL }); burst(c, 540, 590, T, t_10 + .2, { R: 380, col: C.gold }); }
    if (T > t_p) phone(c, 540, 960, .62 * pb(T, t_p), (cc) => { tx(cc, 'TU CUENTA', 0, -180, { size: 34, f: 'ui', col: C.ink }); tx(cc, '¿CUÁNTO MÁS?', 0, -40, { size: 40, f: 'ui', col: C.goldD });
      tx(cc, '$ ???', 0, 60, { size: 70, f: 'ui', col: C.ink, sc: 1 + .06 * Math.sin(T * 6) }); }, 3101);
    person(c, 180, 1345, .56, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_10 ? 'o' : 'flat', brow: T > t_p ? 1 : 0, armR: T > t_10 && T < t_p ? [2.6, .5] : undefined, jump: T > t_10 && T < t_10 + .6 ? 30 * Math.sin((T - t_10) / .6 * Math.PI) : 0 });
    person(c, 900, 1345, .52, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_10 ? 'smile' : 'flat' });
    src(c, 'Acuerdo en la mesa de concertación, 15 dic 2026 (Noticias Caracol, Infobae)', 1430);
  }); }

// 2 · Las cifras: $1.927.746 + auxilio $294.254 = $2.222.000
if (has('cifras')) { const s = 'cifras', t_q = As(s, 'Queda en'), t_a = As(s, 'auxilio de transporte'), t_av = As(s, 'doscientos noventa'), t_t = As(s, 'dos millones doscientos');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_q + .3, 16, 'impact'); hit(t_a + .1, 10, 'ping'); hit(t_av + .3, 14, 'impact'); hit(t_t + .2, 20, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_q, 1.0], [t_t, 1.0], [t_t + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, 'ASÍ QUEDA EN 2027', 540, 170, { size: 84, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const B = 1060, H = 560, sc = H / 2300000;
    [[M26, A26, '2026', sec(s).t0], [M27, A27, '2027', t_q]].forEach(([m, a, lab, t0], i) => { const g = pr(T, t0 - .2, .8, easeOutBack); if (g <= 0) return; const x = 300 + i * 420, gm = Math.min(1, g);
      const hm = m * sc * gm; shp(c, R4(x - 110, B - hm, 220, hm), i ? C.gold : '#C9B8F0', { sharp: true, w: 5, lc: C.ink, seed: 3201 + i });
      tx(c, fmt(m), x, B - hm / 2, { size: 38, f: 'ui', col: C.ink, al: gm });
      const ta = i ? t_a : sec(s).t0; const ga = pr(T, ta, .6, easeOutBack); if (ga > 0) { const ha = a * sc * Math.min(1, ga); shp(c, R4(x - 110, B - hm - ha, 220, ha), i ? C.goldL : '#E4DBF7', { sharp: true, w: 5, lc: C.ink, seed: 3205 + i });
        tx(c, '+' + fmt(a), x, B - hm - ha / 2, { size: 28, f: 'ui', col: C.ink, al: Math.min(1, ga) }); }
      tx(c, lab, x, B + 45, { size: 44, f: 'ui', col: C.ink, al: gm }); });
    ln(c, [[120, B], [960, B]], { w: 7, straight: true, seed: 3210 });
    if (T > t_a) tag(c, 'AUXILIO DE TRANSPORTE +18,13 %', 540, 330, { size: 30, bg: C.goldL, sc: pb(T, t_a) });
    if (T > t_t) { stamp(c, 'TOTAL: $2.222.000', 720, 420, T, t_t + .1, { size: 54, col: C.red, rot: -.04 }); burst(c, 720, 420, T, t_t + .2, { R: 300, col: C.gold }); }
    person(c, 940, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_t ? 'smile' : 'flat', armR: T > t_t ? [2.6, .5] : undefined });
    src(c, 'Salario 2026: $1.750.905 (Decreto 0159) · auxilio 2026: $249.095 (Decreto 1470 de 2025) · 2027: acuerdo del 15 dic 2026', 1430);
  }); }

// 3 · Lo que llega a la cuenta: $2.067.780, +$208.000 al mes
if (has('neto')) { const s = 'neto', t_d = As(s, 'salud y pensión'), t_l = As(s, 'a tu cuenta'), t_v = As(s, 'dos millones sesenta'), t_m = As(s, 'Son unos'), t_mv = As(s, 'doscientos ocho mil');
  hit(sec(s).t0 + .05, 12, 'whoosh'); hit(t_d + .1, 10, 'ping'); hit(t_v + .3, 16, 'impact'); hit(t_mv + .3, 22, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_v, 1.0], [t_mv, 1.0], [t_mv + .5, 1.07]]) + .012 * Math.sin(L));
    tx(c, '¿Y A TU CUENTA?', 540, 170, { size: 90, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    if (T > t_d) tag(c, '− SALUD 4 % − PENSIÓN 4 % = −$154.220', 540, 280, { size: 28, bg: '#FFD3CB', sc: pb(T, t_d) });
    phone(c, 300, 720, pb(T, sec(s).t0), (cc) => { tx(cc, 'PAGO DE NÓMINA', 0, -200, { size: 28, f: 'ui', col: C.ink }); tx(cc, '2026', 0, -110, { size: 40, f: 'ui', col: C.goldD }); tx(cc, fmt(N26), 0, -30, { size: 48, f: 'ui', col: C.ink }); tx(cc, 'AL MES', 0, 30, { size: 26, f: 'ui', col: C.ink }); }, 3301);
    phone(c, 780, 720, pb(T, t_l - .1), (cc) => { tx(cc, 'PAGO DE NÓMINA', 0, -200, { size: 28, f: 'ui', col: C.ink }); tx(cc, '2027', 0, -110, { size: 40, f: 'ui', col: C.goldD });
      tx(cc, T > t_v ? fmt(lerp(N26, N27, pr(T, t_v, .8, easeIO))) : '...', 0, -30, { size: 48, f: 'ui', col: C.green }); tx(cc, 'AL MES', 0, 30, { size: 26, f: 'ui', col: C.ink }); }, 3305);
    if (T > t_v) arrow(c, [480, 640], [600, 640], pr(T, t_v, .5), { bend: 40, col: C.gold, seed: 3310 });
    if (T > t_mv) { stamp(c, '+$208.000 AL MES', 540, 1110, T, t_mv + .1, { size: 64, col: C.red, rot: -.04 }); burst(c, 540, 1110, T, t_mv + .2, { R: 320, col: C.gold });
      for (let k = 0; k < 8; k++) { const ph = ((T - t_mv) * .8 + k / 8) % 1; coin(c, k % 2 ? 990 : 90, 1250 - ph * 700, 24 * Math.sin(ph * Math.PI)); } }
    person(c, 540, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_mv ? 'smile' : 'flat', armR: T > t_mv ? [2.6, .5] : undefined });
    src(c, 'Cálculo propio: $1.927.746 − $154.220 + $294.254 = $2.067.780 · 2026: $1.859.928 → +$207.852', 1430);
  }); }

// 4 · Inflación 6,62 % vs. aumento 10,1 %
if (has('inflacion')) { const s = 'inflacion', t_i = As(s, 'la inflación'), t_6 = As(s, 'seis coma seis'), t_g = As(s, 'le gana'), t_3 = As(s, 'tres puntos');
  hit(t_i + .05, 10, 'whoosh'); hit(t_6 + .3, 14, 'impact'); hit(t_g + .1, 12, 'ping'); hit(t_3 + .2, 18, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_3, 1.0], [t_3 + .5, 1.06]]) + .012 * Math.sin(L));
    tx(c, '¿LE GANA A LOS PRECIOS?', 540, 170, { size: 74, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const B = 1080, sc = 60;
    [['PRECIOS', 6.62, '6,62 %', t_6 - .2, '#FFD3CB', 330], ['TU AUMENTO', 10.1, '10,1 %', sec(s).t0, C.gold, 750]].forEach(([lab, v, vs, t0, col, x], i) => { const g = pr(T, t0, .8, easeOutBack); if (g <= 0) return; const h = v * sc * Math.min(1, g);
      shp(c, R4(x - 120, B - h, 240, h), col, { sharp: true, w: 5, lc: C.ink, seed: 3401 + i }); tx(c, vs, x, B - h - 45, { size: 56, f: 'ui', col: i ? C.ink : C.red, al: Math.min(1, g) });
      tx(c, lab, x, B + 45, { size: 32, f: 'ui', col: C.ink, al: Math.min(1, g) }); });
    ln(c, [[150, B], [930, B]], { w: 7, straight: true, seed: 3410 });
    if (T > t_g) { const y1 = B - 6.62 * sc, y2 = B - 10.1 * sc; ln(c, [[880, y1], [900, y1], [900, y2], [880, y2]], { w: 6, col: C.green, p: pr(T, t_g, .5), straight: true, seed: 3420 });
      if (T > t_3) { pill(c, '≈ 3 PUNTOS', 540, 420, { size: 60, f: 'ui', sc: pb(T, t_3), col: '#B8F0CF' }); burst(c, 540, 420, T, t_3 + .1, { R: 280, col: C.green }); } }
    tag(c, 'INFLACIÓN A NOVIEMBRE 2026', 560, 1205, { size: 24, bg: C.paper, sc: pb(T, t_6) });
    person(c, 120, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_3 ? 'smile' : 'flat' });
    src(c, 'Inflación anual a nov 2026: 6,62 % (DANE) · 10,1 − 6,62 = 3,48 puntos (real ≈ 3,3 %)', 1430);
  }); }

// 5 · Dato extra: la prima completa será de $1.111.000
if (has('prima')) { const s = 'prima', t_d = As(s, 'Dato extra:'), t_p = As(s, 'cada prima'), t_v = As(s, 'un millón ciento');
  hit(t_d + .05, 12, 'stamp'); hit(t_p + .1, 10, 'whoosh'); hit(t_v + .3, 22, 'impact');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.05], [t_v, 1.0], [t_v + .5, 1.07]]) + .012 * Math.sin(L));
    pill(c, 'DATO EXTRA', 540, 175, { size: 56, f: 'ui', sc: pb(T, sec(s).t0 - .2), col: C.goldL });
    tx(c, 'TU PRIMA EN 2027', 540, 290, { size: 84, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0), max: 1000 });
    envelope(c, 300, 620, pb(T, sec(s).t0 + .1), 'PRIMA · JUNIO', C.goldL, 3501, -.05); envelope(c, 780, 640, pb(T, t_p), 'PRIMA · DICIEMBRE', '#C9B8F0', 3505, .05);
    if (T > t_v) { const kv = pb(T, t_v); pill(c, '$1.111.000', 540, 900, { size: 90, f: 'ui', sc: kv * (1 + settle(T, t_v + .3, { amp: .12, freq: 4, decay: 5 })), col: C.goldL }); burst(c, 540, 900, T, t_v + .3, { R: 360, col: C.gold });
      tag(c, 'CADA UNA, SI TRABAJAS EL SEMESTRE COMPLETO', 540, 1030, { size: 26, bg: C.paper, sc: pb(T, t_v + .4) }); }
    person(c, 160, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_v ? 'o' : 'flat', brow: T > t_v ? 1 : 0, jump: T > t_v + .3 && T < t_v + .9 ? 30 * Math.sin((T - t_v - .3) / .6 * Math.PI) : 0 });
    person(c, 920, 1345, .5, { seed: 23, shirt: C.lav, ...idle(T, 2), look: -1, mouth: T > t_v ? 'smile' : 'flat' });
    src(c, 'Prima (CST art. 306): ($1.927.746 + $294.254) × 180 ÷ 360 = $1.111.000 (cálculo propio)', 1430);
  }); }

// 6 · Cierre (noche): aparta una parte del aumento desde enero
if (has('cierre')) { const s = 'cierre', t_tr = As(s, 'El truco:'), t_e = As(s, 'desde enero'), t_b = As(s, 'se acostumbre'), t_c = As(s, 'con constancia'),
  t_q = As(s, '¿Qué vas'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_tr + .05, 14, 'stamp'); hit(t_e + .1, 10, 'ping'); hit(t_b + .1, 12, 'impact'); hit(t_c + .1, 10, 'whoosh');
  hit(t_q + .05, 12, 'stamp'); sfx(t_q + .6, 'ping'); sfx(t_q + 1.0, 'ping'); sfx(t_q + 1.4, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    if (T < t_q) {
      tx(c, 'EL TRUCO', 540, 210, { size: 96, col: C.chalk, sh: C.goldD, clipP: pr(T, sec(s).t0 - .2, .6, easeIO), max: 1000 });
      tx(c, 'APARTA UNA PARTE DEL AUMENTO', 540, 310, { size: 54, col: C.gold, sh: null, clipP: pr(T, sec(s).t0 + .5, .6, easeIO), max: 1000 });
      // el aumento se divide: una parte al frasco, otra al bolsillo
      tag(c, '+$208.000', 540, 430, { size: 40, bg: C.goldL, sc: pb(T, sec(s).t0 + .3) });
      const kj = pb(T, t_e - .2); if (kj > 0) { c.save(); c.translate(300, 800); c.scale(kj, kj);
        shp(c, [[-130, -170], [130, -170], [145, 160], [-145, 160]], '#EEF3F8', { w: 6, lc: C.ink, seed: 3601 }); shp(c, R4(-100, -215, 200, 50), C.goldD, { sharp: true, w: 5, lc: C.ink, seed: 3602 });
        const n = Math.min(12, Math.floor(Math.max(0, T - t_e) * 2)); for (let m = 0; m < n; m++) coin(c, -80 + (m % 4) * 54, 128 - Math.floor(m / 4) * 48, 24); c.restore();
        tag(c, 'DESDE ENERO', 300, 1020, { size: 30, bg: C.goldL, sc: kj }); }
      if (T > t_e) { const ph = ((T - t_e) * 2) % 1; coin(c, lerp(540, 300, ph), lerp(470, 600, ph), 24); }
      if (T > t_b) tag(c, 'ANTES DE QUE EL BOLSILLO SE ACOSTUMBRE', 540, 1110, { size: 26, bg: C.lav, sc: pb(T, t_b) });
      if (T > t_c) { const kt = pr(T, t_c, 1.2, easeIO); const pts = []; for (let q = 0; q <= 20; q++) { const u = q / 20; pts.push([620 + 340 * u, 960 - 280 * Math.pow(u, 1.8)]); }
        ln(c, [[620, 970], [970, 970]], { w: 4, col: C.chalk, straight: true, seed: 3610 }); ln(c, pts, { w: 8, col: C.gold, p: kt, seed: 3611 }); tag(c, 'CON CONSTANCIA', 790, 600, { size: 28, bg: C.goldL, sc: pb(T, t_c) }); }
      person(c, 540, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: 0, mouth: T > t_c ? 'smile' : 'flat', armR: T > t_e ? [2.6, .5] : undefined });
    } else {
      tx(c, '¿QUÉ VAS A HACER', 540, 220, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 }); tx(c, 'CON TU AUMENTO?', 540, 320, { size: 84, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q + .1, .6, easeIO), max: 1000 });
      [['GASTOS', t_q + .5, '#FFD3CB', 185], ['DEUDAS', t_q + .9, C.goldL, 540], ['INVERTIR', t_q + 1.3, '#B8F0CF', 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
        const on = T > t_q + 2 && Math.floor((T - t_q) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-145, -80, 290, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 3701 + i }); tx(c, w, 0, 4, { size: 48, f: 'ui', col: C.ink, max: 260 }); c.restore(); });
      tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
      [[230, C.navy2, 1, 21], [540, YOU, 0, 5], [850, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5] : undefined }));
    }
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: «+10,1 %» con «¡HAY ACUERDO!» =================
function cover(c) { const t = As('gancho', 'Pero,'); drawScene(c, SC[0], Math.max(SC[0].t0, t - .15)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('minimo_2027_acuerdo', cover);
