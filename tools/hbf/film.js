// TITÁN · Línea A · «Los hijos de Buffett no heredan la plata» · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: carta de Buffett, nov 2024 (Berkshire Hathaway News Release: «all foundation actions will require a unanimous vote»); Newsweek, Fox Business, Fortune (dic 2026):
// ≈ US$157.000 millones en acciones a 4 fundaciones de la familia, plazo 31 dic 2034; Fundación Gates: > US$47.000 millones 2006–2025, ya no recibe más; frase de Buffett (Fortune, 1986).
// Nunca se dibuja a Buffett ni a sus hijos (personas reales): se usan certificados, fundaciones y tres botones de voto. Las personas son genéricas.
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold;
function src(c, s, y = 1400) { tx(c, s, 540, y, { size: 22, f: 'ui', al: .75, max: 1000 }); }
// certificado de acción
function cert(c, x, y, s, rot, sd) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shp(c, R4(-120, -70, 240, 140), '#F3EAD2', { sharp: true, w: 4, lc: C.ink, seed: sd });
  shp(c, R4(-104, -56, 208, 112), null, { sharp: true, w: 2, lc: C.goldD, seed: sd + 1 }); tx(c, 'ACCIÓN', 0, -18, { size: 26, f: 'ui', col: C.goldD }); tx(c, 'BERKSHIRE', 0, 18, { size: 24, f: 'ui', col: C.ink }); c.restore(); }
// fundación (edificio genérico)
function fund(c, x, y, s, name, sd, glowK = 0) { c.save(); c.translate(x, y); c.scale(s, s); if (glowK > 0) { c.save(); c.globalAlpha = .45 * glowK; c.fillStyle = C.goldL; c.beginPath(); c.arc(0, -40, 170, 0, TAU); c.fill(); c.restore(); }
  shp(c, [[-120, -60], [0, -140], [120, -60]], C.goldL, { w: 4, lc: C.ink, seed: sd }); shp(c, R4(-110, -60, 220, 150), C.paper, { sharp: true, w: 4, lc: C.ink, seed: sd + 1 });
  for (let k = 0; k < 3; k++) shp(c, R4(-80 + k * 60, -40, 40, 70), C.lav, { sharp: true, w: 3, lc: C.ink, seed: sd + 2 + k }); c.restore();
  tag(c, name, x, y + 120 * s, { size: 22, bg: C.goldL }); }
// botón de voto
function vote(c, x, y, k, yes, T, sd, on) { if (k <= 0) return; c.save(); c.translate(x, y + 6 * Math.sin(T * 2.4 + sd)); c.scale(k * (on ? 1.1 : 1), k * (on ? 1.1 : 1));
  shp(c, blob(0, 0, 120, 120, sd, { n: 30, amp: .03 }), yes ? '#B8F0CF' : '#FFB4A6', { w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: sd }); tx(c, yes ? 'SÍ' : 'NO', 0, 6, { size: 84, f: 'ui', col: C.ink }); c.restore(); }

// ================= escenas =================
// 1 · Gancho: US$157.000 millones en acciones… y no son para los hijos
if (has('gancho')) { const s = 'gancho', t_h = As(s, 'Y sus tres hijos'), t_n = As(s, 'no se quedan'), t_r = As(s, 'les toca regalarla.');
  hit(.05, 14, 'stamp'); hit(t_h + .05, 8, 'whoosh'); hit(t_n + .2, 16, 'stamp'); hit(t_r + .1, 12, 'whoosh');
  scene(s, null, (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[0, 1.07], [t_h, 1.0], [t_n, 1.0], [t_n + .4, 1.05]]) + .012 * Math.sin(L * 1.3));
    tx(c, 'US$157.000 MILLONES', 540, 200, { size: 92, col: C.ink, sh: C.goldL, sc: 1 + settle(T, .05, { amp: .14, freq: 3, decay: 5 }), max: 1000 });
    pill(c, 'EN ACCIONES DE BERKSHIRE', 540, 320, { size: 42, f: 'ui', sc: 1 + settle(T, .15, { amp: .15, freq: 3, decay: 5 }) });
    // pila de certificados (vuelan a regalarse al final)
    for (let k = 0; k < 12; k++) { const i = k % 3, j = Math.floor(k / 3), bx = 330 + i * 210, by = 820 - j * 95, fl = pr(T, t_r + .1 + k * .07, .8, easeIn);
      const x = lerp(bx, k % 2 ? 1300 : -260, fl), y = lerp(by, by - 500, fl), drop = Math.max(.001, pb(T, k * .04, .35));
      cert(c, x, y, .95 * drop, (k % 5 - 2) * .06 + fl * (k % 2 ? 1 : -1), 8800 + k * 3); }
    if (T > t_n) stamp(c, 'NO ES PARA SUS HIJOS', 540, 980, T, t_n + .1, { size: 60, col: C.red, rot: -.04 });
    if (T > t_r) { pill(c, 'LES TOCA REGALARLA', 540, 640, { size: 52, f: 'ui', sc: pb(T, t_r + .2), col: C.goldL }); burst(c, 540, 640, T, t_r + .3, { R: 320, col: C.gold }); }
    person(c, 900, 1345, .56, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_n ? 'o' : 'smile', brow: T > t_n ? 1 : 0, sweat: T > t_n && T < t_r ? T : 0 });
    src(c, 'Valor estimado de las acciones restantes · Newsweek, Fox Business y Fortune, dic 2026', 1420);
  }); }

// 2 · La frase: «lo suficiente para hacer cualquier cosa, pero no tanto como para no hacer nada»
if (has('frase')) { const s = 'frase', t_d = As(s, 'Buffett decía'), t_c = As(s, 'cualquier cosa,'), t_p = As(s, 'pero no tanto'), t_nn = As(s, 'no hacer nada.');
  hit(t_d + .05, 10, 'whoosh'); hit(t_c + .1, 12, 'impact'); hit(t_p + .05, 8, 'ping'); hit(t_nn + .1, 14, 'stamp');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_nn, 1.0], [t_nn + .4, 1.05]]) + .012 * Math.sin(L));
    tx(c, '“', 160, 330, { size: 260, col: C.gold, sh: null, al: pr(T, t_d, .4) });
    tx(c, 'LO SUFICIENTE PARA', 540, 420, { size: 66, col: C.chalk, sh: C.goldD, clipP: pr(T, t_d + .3, .8, easeIO), max: 980 });
    tx(c, 'HACER CUALQUIER COSA', 540, 520, { size: 70, col: C.gold, sh: C.ink, clipP: pr(T, t_c - .4, .7, easeIO), max: 980 });
    tx(c, 'PERO NO TANTO COMO PARA', 540, 660, { size: 60, col: C.chalk, sh: C.goldD, clipP: pr(T, t_p, .8, easeIO), max: 980 });
    tx(c, 'NO HACER NADA', 540, 770, { size: 84, col: '#FFB4A6', sh: C.ink, clipP: pr(T, t_nn - .2, .6, easeIO), max: 980 });
    if (T > t_c) ul(c, 200, 880, 565, pr(T, t_c, .5), { col: C.gold });
    tag(c, 'WARREN BUFFETT · FORTUNE, 1986', 540, 890, { size: 28, bg: C.gold, sc: pb(T, t_d + .5) });
    // balanza: cualquier cosa vs. nada
    const tilt = .12 * Math.sin(T * 1.6) * (T > t_nn ? .3 : 1); c.save(); c.translate(430, 1140); ln(c, [[0, 0], [0, 180]], { w: 8, col: C.chalk, straight: true, seed: 8850 }); c.rotate(tilt);
    ln(c, [[-260, 0], [260, 0]], { w: 8, col: C.chalk, straight: true, seed: 8851 }); shp(c, [[-330, 40], [-190, 40], [-220, 90], [-300, 90]], C.gold, { w: 4, lc: C.chalk, seed: 8852 }); shp(c, [[190, 40], [330, 40], [300, 90], [220, 90]], C.lav, { w: 4, lc: C.chalk, seed: 8853 }); c.restore();
    person(c, 930, 1345, .5, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'smile', nod: T > t_nn ? T : 0 });
  }, true); }

// 3 · El plan: cuatro fundaciones, plazo 31 dic 2034
if (has('plan')) { const s = 'plan', t_4 = As(s, 'cuatro fundaciones'), t_s = As(s, 'Susie, Howard'), t_pl = As(s, 'con plazo'), t_34 = As(s, 'dos mil treinta y cuatro.');
  hit(t_4 + .1, 12, 'impact'); hit(t_s + .05, 8, 'ping'); hit(t_pl + .1, 10, 'whoosh'); hit(t_34 + .2, 16, 'stamp');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.04], [t_4 + .5, 1.0]]) + .012 * Math.sin(L));
    tx(c, '4 FUNDACIONES DE LA FAMILIA', 540, 190, { size: 70, col: C.ink, sc: pb(T, sec(s).t0 - .3), max: 1000 });
    const F = [['SUSAN T. BUFFETT', 290, 520], ['SHERWOOD', 790, 520], ['HOWARD G. BUFFETT', 290, 860], ['NOVO', 790, 860]];
    F.forEach(([n, x, y], i) => { const k = pb(T, t_4 - .2 + i * .15); if (k <= 0) return; fund(c, x, y, .9 * k, n, 8860 + i * 10, T > t_s ? .5 + .5 * Math.sin(T * 3 + i) : 0); });
    // certificados que vuelan a cada fundación
    for (let k = 0; k < 8; k++) { const [, x, y] = F[k % 4], u = pr(T, t_4 + .4 + k * .25, .7, easeIO); if (u <= 0 || u >= 1) continue; cert(c, lerp(540, x, u), lerp(1300, y - 40, u) - 160 * Math.sin(u * Math.PI), .5, u * 3, 8900 + k); }
    if (T > t_s) tag(c, 'LOS 3 HIJOS DECIDEN A DÓNDE VA', 540, 1060, { size: 34, bg: C.goldL, sc: pb(T, t_s) });
    if (T > t_pl) { const kk = pb(T, t_pl); card(c, 330, 1240, 360, 230, { sc: kk, rot: -.03, band: C.red, seed: 8930, draw: (cc) => { tx(cc, 'PLAZO', 0, -10, { size: 34, f: 'ui', col: C.goldD }); tx(cc, T > t_34 - .3 ? '31 DIC 2034' : '…', 0, 55, { size: 50, f: 'ui', col: C.red }); } });
      // reloj de arena
      c.save(); c.translate(640, 1240); c.rotate(.15 * Math.sin(T * 2)); shp(c, [[-50, -80], [50, -80], [0, 0]], C.goldL, { w: 4, lc: C.ink, seed: 8931 }); shp(c, [[0, 0], [-50, 80], [50, 80]], C.goldL, { w: 4, lc: C.ink, seed: 8932 }); c.restore(); }
    person(c, 920, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_34 ? 'o' : 'smile' });
    src(c, 'Plan de Buffett para sus acciones de Berkshire · Newsweek, Fox Business y Fortune, dic 2026', 1420);
  }); }

// 4 · La regla: todo por unanimidad; un NO y no se hace
if (has('regla')) { const s = 'regla', t_r = As(s, 'una regla rara'), t_u = As(s, 'unánime.'), t_no = As(s, 'Si uno de los tres'), t_nh = As(s, 'no se hace.'), t_c = As(s, 'en una carta'), t_pr = As(s, 'lo presionan a solas');
  hit(t_r + .05, 10, 'whoosh'); hit(t_u + .1, 14, 'impact'); hit(t_no + .6, 16, 'impact'); hit(t_nh + .1, 18, 'stamp'); hit(t_c + .1, 10, 'whoosh'); hit(t_pr + .2, 12, 'stamp');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_nh, 1.0], [t_nh + .4, 1.06], [t_c, 1.0]]) + .012 * Math.sin(L));
    tx(c, T < t_c ? 'LA REGLA RARA' : 'LA CARTA DE 2024', 540, 190, { size: 90, col: C.ink, sh: C.goldL, sc: pb(T, t_r - .2) });
    pill(c, 'TODO POR UNANIMIDAD: 3 DE 3', 540, 320, { size: 46, f: 'ui', sc: pb(T, t_u) });
    if (T < t_c) { [200, 540, 880].forEach((x, i) => { const no = i === 1 && T > t_no + .5; vote(c, x, 620, pb(T, t_r + .2 + i * .2), !no, T, 8950 + i, no); });
      if (T > t_nh) { stamp(c, '✗ NO SE HACE', 540, 900, T, t_nh, { size: 76, col: C.red, rot: -.05 }); burst(c, 540, 620, T, t_no + .6, { R: 260, col: C.red }); } }
    else { const kc = pb(T, t_c); card(c, 540, 700, 820, 420, { sc: kc, rot: -.02, band: C.navy, seed: 8960, draw: (cc) => {
        tx(cc, 'CARTA DE BUFFETT · NOV 2024', 0, -105, { size: 34, f: 'ui', col: C.goldD }); tx(cc, '«all foundation actions', 0, -40, { size: 48, f: 'hand', col: C.ink }); tx(cc, 'will require a unanimous vote»', 0, 30, { size: 48, f: 'hand', col: C.ink });
        tx(cc, '(todas las decisiones, por unanimidad)', 0, 110, { size: 28, f: 'ui', col: C.ink, al: .7 }); } });
      if (T > t_pr) { pill(c, 'ASÍ NADIE LO PRESIONA A SOLAS', 540, 1010, { size: 42, f: 'ui', sc: pb(T, t_pr), col: C.goldL }); burst(c, 540, 1010, T, t_pr + .2, { R: 260, col: C.gold }); } }
    person(c, 900, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_nh && T < t_c ? 'o' : 'smile', brow: T > t_nh && T < t_c ? 1 : 0 });
    src(c, 'Berkshire Hathaway News Release · carta de Warren Buffett, noviembre 2024', 1420);
  }); }

// 5 · ¿Y la Fundación Gates? > US$47.000 millones desde 2006; ahora nada más
if (has('gates')) { const s = 'gates', t_g = As(s, 'la Fundación Gates'), t_47 = As(s, 'cuarenta y siete'), t_a = As(s, 'Ahora no recibe');
  hit(t_g + .05, 12, 'whoosh'); hit(t_47 + .3, 16, 'impact'); hit(t_a + .3, 18, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, key(T, [[sec(s).t0, 1.0], [t_a, 1.0], [t_a + .4, 1.06]]) + .012 * Math.sin(L));
    tx(c, '¿Y LA FUNDACIÓN GATES?', 540, 190, { size: 78, col: C.ink, sh: C.goldL, sc: pb(T, sec(s).t0 - .2), max: 1000 });
    fund(c, 540, 640, 1.2 * pb(T, t_g - .2), 'FUNDACIÓN GATES', 8970, 0);
    // flujo de certificados que llega… y se corta
    const stopT = t_a + .2; for (let k = 0; k < 6; k++) { const ph = ((T - t_g) * .7 + k / 6) % 1, st = k * .12; if (T < t_g + st) continue; const tEmit = T - ph / .7; if (tEmit > stopT) continue;
      cert(c, lerp(-100, 470, ph), lerp(1100, 640, ph), .45, ph * 2, 8980 + k); }
    if (T > t_47) { pill(c, '+ US$47.000 MILLONES · 2006–2025', 540, 930, { size: 44, f: 'ui', sc: pb(T, t_47 + .2), col: '#B8F0CF' }); }
    if (T > t_a) stamp(c, 'AHORA: NADA MÁS', 540, 1100, T, t_a + .2, { size: 70, col: C.red, rot: -.04 });
    person(c, 880, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: T > t_a ? 'o' : 'flat', brow: T > t_a ? 1 : 0 });
    src(c, 'Donaciones de Buffett a la Fundación Gates · Yahoo Finance y Fox Business, dic 2026', 1420);
  }); }

// 6 · La lección: una herencia es un plan (quién, reglas, hasta cuándo)
if (has('leccion')) { const s = 'leccion', t_l = As(s, 'La lección'), t_pl = As(s, 'es un plan.'), t_q = As(s, 'Quién decide'), t_rg = As(s, 'qué reglas'), t_hc = As(s, 'hasta cuándo.');
  hit(t_l + .05, 10, 'whoosh'); hit(t_pl + .1, 14, 'stamp'); hit(t_q + .1, 8, 'ping'); hit(t_rg + .1, 8, 'ping'); hit(t_hc + .1, 10, 'ping');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); camS(c, T, 540, 960, 1.0 + .012 * Math.sin(L));
    tx(c, 'UNA HERENCIA', 540, 200, { size: 90, col: C.ink, sc: pb(T, t_l - .2) }); tx(c, 'ES UN PLAN', 540, 310, { size: 96, col: C.goldD, sh: C.ink, sc: pb(T, t_pl - .3) });
    [['¿QUIÉN DECIDE?', t_q], ['¿CON QUÉ REGLAS?', t_rg], ['¿HASTA CUÁNDO?', t_hc]].forEach(([w, t0], i) => { const k = pb(T, t0 - .1); if (k <= 0) return;
      card(c, 540, 520 + i * 190, 780, 150, { sc: k, rot: (i - 1) * .015, band: [C.gold, C.lav, C.vio][i], seed: 8990 + i, draw: (cc) => { tx(cc, w, -40, 24, { size: 50, f: 'ui', col: C.ink }); ln(cc, [[300, 20], [325, 50], [370, -10]], { w: 9, col: C.green, seed: 8995 + i, p: pr(T, t0 + .3, .4) }); } }); });
    person(c, 900, 1345, .52, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'smile', armR: T > t_hc ? [2.6, .5] : undefined });
  }); }

// 7 · Cierre (noche): ¿te pondrías de acuerdo con tus hermanos?
if (has('cierre')) { const s = 'cierre', t_q = As(s, 'Si te tocara'), t_a = As(s, 'de acuerdo en todo?'), t_cm = As(s, 'Cuéntame'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t_q + .05, 12, 'stamp'); sfx(t_a + .3, 'ping'); sfx(t_a + .7, 'ping'); sfx(t_a + 1.1, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    for (let k = 0; k < 16; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
    tx(c, '¿CON TUS HERMANOS', 540, 220, { size: 80, col: C.chalk, sh: C.goldD, clipP: pr(T, t_q - .2, .6, easeIO), max: 1000 }); tx(c, 'TODO POR UNANIMIDAD?', 540, 320, { size: 76, col: C.gold, sh: C.ink, clipP: pr(T, t_a - .6, .6, easeIO), max: 1000 });
    [['SÍ, EN TODO', t_a + .2, '#B8F0CF', 185], ['NI EN BROMA', t_a + .6, '#FFD3CB', 540], ['DEPENDE', t_a + 1.0, C.goldL, 895]].forEach(([w, t0, bgc, x], i) => { const k = pb(T, t0); if (k <= 0) return;
      const on = T > t_a + 1.6 && Math.floor((T - t_a) * 1.5) % 3 === i, kp = k * (on ? 1.12 : 1); c.save(); c.translate(x, 560 + 10 * Math.sin(T * 2 + i)); c.scale(kp, kp); shp(c, R4(-150, -80, 300, 160), bgc, { sharp: true, w: on ? 8 : 5, lc: on ? C.gold : C.ink, seed: 9001 + i }); tx(c, w, 0, 4, { size: 44, f: 'ui', col: C.ink, max: 270 }); c.restore(); });
    tag(c, 'CUÉNTAME EN LOS COMENTARIOS', 540, 750, { size: 32, bg: C.gold, sc: pb(T, t_cm) });
    tag(c, 'SITUACIÓN HIPOTÉTICA', 540, 860, { size: 24, bg: C.lav, sc: pb(T, t_q) });
    [[230, C.lav, 1, 31], [540, YOU, 0, 5], [850, C.vio, -1, 32]].forEach(([x, sh, lk, sd], i) => person(c, x, 1250, .55, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: i === 1 ? 'smile' : (T % 3 < 1.5 ? 'o' : 'smile'), armR: i !== 1 ? [2.2 + .3 * Math.sin(T * 3 + i), .6] : undefined }));
    const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1460, { size: 30, f: 'ui', col: C.chalk, al: ke, max: 980 });
    tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) });
  }, true); }

// ================= portada: US$157.000 millones y el sello =================
function cover(c) { const t = As('gancho', 'no se quedan'); drawScene(c, SC[0], Math.min(t + 1.0, SC[0].t1 - .05)); resetT(c); INKC = C.ink; tx(c, 'TITÁN HOLDING', 540, 70, { size: 24, f: 'ui', al: .7 }); }
startFilm('herederos-buffett', cover);
