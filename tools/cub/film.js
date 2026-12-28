// TITÁN · «EE. UU. atacó Cuba. ¿Y la bolsa?» (lunes 28 dic 2026) · VIDEO ÚNICO TikTok + Shorts · kit híbrido
// Fuentes: entregas/titan/cuba_bolsa/guiones.py · contorno: tools/geo/cub_ring.json (Natural Earth vía world-atlas, ISC)
'use strict';
const sec = id => SEC[id];
const has = id => !!SEC[id];
const YOU = C.gold, GRN = '#2E9E5B', RED2 = '#C8423A', PK = '#FFD3CB', MT = '#B8F0CF';
function src(c, s, y = 1430) { tx(c, s, 540, y, { size: 24, f: 'ui', al: .8, max: 1000 }); }
function coin(c, x, y, r, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = C.gold; c.strokeStyle = C.ink; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.stroke(); c.restore(); }
function box(c, x, y, w, h, col, sd, lc) { shp(c, R4(x, y, w, h), col, { sharp: true, w: 4, lc: lc || C.ink, seed: sd }); }
const shake = (T, t0, d = .45) => T > t0 && T < t0 + d ? .01 * Math.sin(T * 80) : 0;
// cierre nocturno: estrellas, monedas y tres personas
function closing(c, T, L, t0, t_cm, t_cc, t_end) {
  for (let k = 0; k < 18; k++) { const x = (k * 197) % 1040 + 20, y = (k * 131) % 380 + 80, a = .35 + .55 * Math.abs(Math.sin(T * 2 + k)); c.save(); c.globalAlpha = a; c.fillStyle = C.gold; c.beginPath(); c.arc(x, y, 3, 0, TAU); c.fill(); c.restore(); }
  if (T > t_cm) tag(c, 'TE LEO EN LOS COMENTARIOS', 540, 860, { size: 36, bg: C.gold, sc: pb(T, t_cm) });
  [[220, C.navy2, 1, 21], [540, YOU, 0, 5], [860, C.lav, -1, 22]].forEach(([x, sh, lk, sd], i) => person(c, x, 1350, .8, { seed: sd, shirt: sh, ...idle(T, i), look: lk, mouth: 'smile', armR: i === 1 ? [2.6, .5 + .25 * Math.sin(T * 6)] : undefined }));
  const ke = pr(T, Math.max(t_cc, t_end - 1.5), .5); if (ke > 0) tx(c, 'Contenido educativo. No es una recomendación de inversión.', 540, 1450, { size: 32, f: 'ui', col: C.chalk, al: ke, max: 980 });
  tx(c, 'TITÁN HOLDING', 540, 1530, { size: 40, col: C.gold, sh: null, al: pr(T, t_end - .5, .5) }); }
const zk = z => 1 + (z - 1) * .5; // cámara suave: el título nunca toca la firma
const Z = (c, T, L, ks, x = 0) => camS(c, T, 540, 960, zk(key(T, ks)) + .012 * Math.sin(L * 1.1) + x);
function cal(c, x, y, s, top, num, sd, k = 1, col = RED2) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); box(c, -120, -130, 240, 260, '#FFFFFF', sd); box(c, -120, -130, 240, 70, col, sd + 1); tx(c, top, 0, -93, { size: 40, f: 'ui', col: '#FFFFFF' }); tx(c, num, 0, 35, { size: 130, f: 'ui', col: C.ink }); c.restore(); }
function bubble(c, x, y, s, k, col, dir = -1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); const w = tw(c, s, { size: 50, f: 'ui' }) + 70; shp(c, [[dir * 30, 45], [dir * 70, 100], [dir * 80, 40]], col, { sharp: true, w: 4, lc: C.ink, seed: 7 }); box(c, -w / 2, -52, w, 104, col, 8); tx(c, s, 0, 4, { size: 50, f: 'ui', col: C.ink }); c.restore(); }
function geo(c, R, x, y, w, k, col, sd) { if (k <= 0) return; const xs = R.map(p => p[0]), ys = R.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), f = Math.cos((y0 + y1) / 2 * Math.PI / 180), q = w / ((x1 - x0) * f); c.save(); c.translate(x, y); c.scale(k, k); shp(c, R.map(p => [(p[0] - (x0 + x1) / 2) * f * q, -(p[1] - (y0 + y1) / 2) * q]), col, { sharp: true, w: 5, lc: INKC, seed: sd }); c.restore(); }
function poly(c, pts, p, col, w = 12) { const u = p * (pts.length - 1), k = Math.floor(u), q = pts.slice(0, k + 1); if (k < pts.length - 1) q.push([lerp(pts[k][0], pts[k + 1][0], u - k), lerp(pts[k][1], pts[k + 1][1], u - k)]); if (q.length > 1) ln(c, q, { w, col, straight: true, seed: 12 }); return q[q.length - 1]; }

const CUB = [[-81.838,23.162],[-81.575,23.117],[-81.363,23.129],[-81.262,23.157],[-81.273,23.129],[-81.179,23.06],[-81.143,23.055],[-81.006,23.089],[-80.65,23.103],[-80.614,23.084],[-80.549,23.017],[-80.459,22.975],[-80.365,22.944],[-80.265,22.935],[-80.167,22.949],[-80.074,22.942],[-79.959,22.878],[-79.923,22.869],[-79.822,22.886],[-79.851,22.827],[-79.678,22.742],[-79.548,22.577],[-79.458,22.51],[-79.357,22.449],[-79.275,22.407],[-79.185,22.388],[-78.9,22.397],[-78.835,22.392],[-78.774,22.367],[-78.72,22.359],[-78.688,22.367],[-78.144,22.109],[-77.971,21.971],[-77.863,21.9],[-77.637,21.798],[-77.547,21.775],[-77.496,21.787],[-77.507,21.812],[-77.572,21.869],[-77.583,21.89],[-77.496,21.871],[-77.341,21.754],[-77.298,21.713],[-77.223,21.673],[-77.143,21.643],[-77.183,21.598],[-77.244,21.593],[-77.367,21.612],[-77.269,21.537],[-77.251,21.484],[-77.208,21.478],[-77.14,21.539],[-77.1,21.59],[-76.927,21.459],[-76.837,21.4],[-76.859,21.366],[-76.866,21.331],[-76.765,21.362],[-76.726,21.359],[-76.69,21.34],[-76.647,21.284],[-76.553,21.272],[-76.456,21.274],[-76.258,21.227],[-76.074,21.133],[-75.898,21.114],[-75.721,21.11],[-75.635,21.062],[-75.595,20.994],[-75.639,20.947],[-75.664,20.899],[-75.599,20.838],[-75.739,20.812],[-75.761,20.775],[-75.754,20.735],[-75.725,20.715],[-75.642,20.734],[-75.523,20.716],[-75.34,20.702],[-75.214,20.715],[-74.958,20.673],[-74.883,20.65],[-74.731,20.574],[-74.663,20.522],[-74.512,20.385],[-74.386,20.331],[-74.274,20.317],[-74.235,20.326],[-74.199,20.312],[-74.166,20.293],[-74.137,20.232],[-74.155,20.168],[-74.217,20.117],[-74.253,20.079],[-74.411,20.076],[-74.634,20.058],[-74.85,20.003],[-74.955,19.958],[-75.005,19.928],[-75.117,19.902],[-75.124,19.925],[-75.124,19.954],[-75.153,20.008],[-75.178,19.959],[-75.221,19.923],[-75.289,19.893],[-75.552,19.892],[-75.657,19.932],[-75.765,19.961],[-76.157,19.989],[-76.254,19.987],[-76.517,19.956],[-76.78,19.94],[-76.891,19.921],[-76.999,19.893],[-77.212,19.893],[-77.464,19.862],[-77.716,19.855],[-77.554,20.083],[-77.212,20.3],[-77.151,20.347],[-77.104,20.407],[-77.093,20.452],[-77.107,20.492],[-77.19,20.56],[-77.205,20.61],[-77.23,20.643],[-77.349,20.673],[-77.467,20.69],[-77.593,20.69],[-77.856,20.713],[-77.997,20.715],[-78.115,20.761],[-78.313,20.928],[-78.407,20.973],[-78.454,21.011],[-78.49,21.053],[-78.537,21.296],[-78.576,21.414],[-78.637,21.515],[-78.727,21.593],[-78.825,21.619],[-79.188,21.553],[-79.275,21.562],[-79.357,21.584],[-79.912,21.742],[-80.139,21.829],[-80.232,21.873],[-80.311,21.933],[-80.394,22.034],[-80.484,22.124],[-80.484,22.088],[-80.499,22.063],[-80.963,22.053],[-81.035,22.074],[-81.082,22.098],[-81.118,22.135],[-81.143,22.208],[-81.186,22.268],[-81.201,22.202],[-81.222,22.143],[-81.283,22.109],[-81.355,22.103],[-81.442,22.183],[-81.816,22.201],[-81.849,22.215],[-81.971,22.291],[-82.079,22.388],[-81.975,22.421],[-81.759,22.466],[-81.712,22.497],[-81.683,22.534],[-81.701,22.591],[-81.744,22.633],[-81.791,22.657],[-81.838,22.673],[-81.903,22.68],[-82.738,22.688],[-82.785,22.659],[-82.86,22.595],[-83.008,22.515],[-83.109,22.43],[-83.145,22.386],[-83.188,22.355],[-83.292,22.303],[-83.379,22.223],[-83.487,22.187],[-83.544,22.209],[-83.602,22.209],[-83.641,22.188],[-83.688,22.18],[-83.901,22.169],[-83.933,22.15],[-83.962,22.091],[-83.998,21.98],[-84.03,21.944],[-84.138,21.93],[-84.239,21.899],[-84.448,21.791],[-84.502,21.775],[-84.491,21.853],[-84.502,21.93],[-84.559,21.933],[-84.628,21.921],[-84.682,21.899],[-84.786,21.843],[-84.837,21.827],[-84.887,21.857],[-84.876,21.893],[-84.534,22.031],[-84.495,22.041],[-84.433,22.031],[-84.372,22.036],[-84.325,22.074],[-84.383,22.256],[-84.361,22.379],[-84.282,22.475],[-84.12,22.619],[-84.045,22.666],[-83.256,22.968],[-83.177,22.984],[-82.666,23.044],[-82.587,23.065],[-82.349,23.154],[-82.101,23.19],[-81.838,23.162]];

function gpos(R, x, y, w, lon, lat) { const xs = R.map(p => p[0]), ys = R.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), f = Math.cos((y0 + y1) / 2 * Math.PI / 180), q = w / ((x1 - x0) * f); return [x + (lon - (x0 + x1) / 2) * f * q, y - (lat - (y0 + y1) / 2) * q]; }
function pinM(c, x, y, s, k, sd) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(s * k, s * k); shp(c, [[0, 0], [-42, -70], [-34, -118], [0, -135], [34, -118], [42, -70]], RED2, { w: 5, lc: C.ink, seed: sd }); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(0, -82, 16, 0, TAU); c.fill(); c.restore(); }
function waves(c, x, y, T, col) { for (let i = 0; i < 3; i++) { const u = (T * .7 + i / 3) % 1; c.save(); c.globalAlpha = .8 * (1 - u); c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 20 + 110 * u, 0, TAU); c.stroke(); c.restore(); } }
// gráfico: P = puntos 0..1 (x, y hacia abajo); p = progreso
function chart(c, x, y, w, h, P, p, col, sd, k = 1) { if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); box(c, -w / 2, -h / 2, w, h, '#FFFFFF', sd); if (p > 0) ln(c, P.map(([a, b]) => [-w / 2 + 50 + a * (w - 100), -h / 2 + 50 + b * (h - 100)]), { w: 11, col, straight: true, p, seed: sd + 1 }); c.restore(); }

// 1 · Gancho
if (has('gancho')) { const s = 'gancho', t_b = As(s, '¿Y la bolsa?'), t_m = As(s, 'Esta mañana'), t_1 = As(s, 'menos de');
  hit(.05, 22, 'impact'); hit(.9, 12, 'whoosh'); hit(t_b + .05, 20, 'stamp'); hit(t_m + .1, 14, 'ping'); hit(t_1 + .3, 26, 'impact');
  scene(s, null, (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[0, 1.1], [.6, 1.0], [t_b, 1.0], [t_b + .3, 1.07], [t_m, 1.0], [t_1 + .4, 1.08]], shake(T, 0) + shake(T, t_1 + .3));
    tx(c, 'EE. UU. ATACÓ CUBA', 540, 200, { size: 92, col: C.chalk, sh: C.goldD, sc: 1 + settle(T, .03, { amp: .08, freq: 3, decay: 5 }), max: 960 }); tx(c, '¿Y LA BOLSA?', 540, 312, { size: 104, col: C.gold, sh: C.goldD, sc: 1 + settle(T, t_b, { amp: .14, freq: 3, decay: 5 }), max: 960 });
    geo(c, CUB, 540, 630, 780, 1 + settle(T, .05, { amp: .06, freq: 3, decay: 5 }) + .012 * Math.sin(T * 2.5), C.lav, 15001); const [hx, hy] = gpos(CUB, 540, 630, 780, -82.36, 23.13); waves(c, hx, hy, T, '#FF8A7A'); pinM(c, hx, hy - 6 * Math.abs(Math.sin(T * 3)), .7, 1, 15002); INKC = C.ink; tag(c, 'LA HABANA', hx + 200, hy - 45, { size: 38, bg: C.paper }); INKC = C.chalk;
    INKC = C.ink; chart(c, 540, 945, 860, 270, [[0, .2], [.14, .12], [.3, .32], [.46, .22], [.62, .42], [.78, .34], [1, .5]], lerp(.14, 1, pr(T, 0, Math.max(1.5, t_1 - .2), easeIO)), RED2, 15010); tx(c, 'BOLSA DE EE. UU. · ESTA MAÑANA', 540, 846, { size: 32, f: 'ui', col: C.goldD, sh: null }); INKC = C.chalk;
    if (T > t_1) pill(c, 'CAÍA MENOS DE 1 %', 540, 1035, { size: 64, f: 'ui', col: PK, sc: pb(T, t_1) }); burst(c, 540, 1000, T, t_1 + .25, { R: 480, col: C.gold });
    person(c, 220, 1420, .76, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: 'o', brow: 1, sweat: T }); person(c, 860, 1420, .76, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_1 ? 'flat' : 'o', armL: T > t_b ? [2.4, .4 + .2 * Math.sin(T * 5)] : undefined });
    src(c, 'S&P 500: −0,5 % hacia las 9:50 a. m. del 28 de diciembre de 2026 (Reuters)', 1475);
  }, true); }

// 2 · Qué pasó
if (has('que')) { const s = 'que', t0 = sec(s).t0, t_d = As(s, 'destruyó'), t_p = As(s, 'en el puerto'), t_c = As(s, 'Cuba lo'), t_i = As(s, 'injustificado'), t_h = As(s, 'una persona');
  hit(t0 + .05, 14, 'whoosh'); hit(t_d + .1, 20, 'stamp'); hit(t_p + .1, 16, 'impact'); hit(t_c + .1, 14, 'whoosh'); hit(t_i + .1, 22, 'stamp'); hit(t_h + .1, 16, 'ping');
  scene(s, 'news', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_d, 1.0], [t_p + .3, 1.07], [t_c, 1.0], [t_i + .3, 1.05], [t_h, 1.0], [t_h + .4, 1.05]]);
    tx(c, '¿QUÉ PASÓ?', 540, 200, { size: 110, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    geo(c, CUB, 540, 555, 760, pb(T, t0 - .35) + .01 * Math.sin(T * 2.5), C.goldL, 15101); const [hx, hy] = gpos(CUB, 540, 555, 760, -82.36, 23.13); waves(c, hx, hy, T, RED2); pinM(c, hx, hy - 7 * Math.abs(Math.sin(T * 3)), .8, pb(T, t0 - .2) * (1 + settle(T, t_p, { amp: .3, freq: 4, decay: 5 })), 15102); tag(c, 'PUERTO DE LA HABANA', hx + 310, hy - 55, { size: 36, bg: C.paper, sc: pb(T, t_p) });
    [[290, 'LO QUE DICE TRUMP', 'DESTRUYÓ', 'DRONES MILITARES', C.lav, t0 - .25, t_d], [790, 'LO QUE DICE CUBA', 'ATAQUE', 'INJUSTIFICADO', PK, t0 - .15, t_i]].forEach(([x, a, b, d, col, t1, t2], i) => { const on = i ? T > t_c : T < t_c, k = pb(T, t1) * (on ? 1.04 : .96); if (k <= 0) return; c.save(); c.translate(x, 850 + 5 * Math.sin(T * 2 + i)); c.scale(k, k); box(c, -230, -140, 460, 280, '#FFFFFF', 15110 + i); box(c, -230, -140, 460, 74, col, 15112 + i); tx(c, a, 0, -101, { size: 36, f: 'ui', max: 420 }); if (T > t2) { tx(c, b, 0, -10, { size: 50, f: 'ui', sc: pb(T, t2), col: RED2 }); tx(c, d, 0, 66, { size: 46, f: 'ui', sc: pb(T, t2 - .1), max: 420 }); } else tx(c, '…', 0, 20, { size: 90, f: 'ui', col: C.goldD, sc: 1 + .1 * Math.sin(T * 6) }); c.restore(); });
    if (T > t_h) pill(c, '1 PERSONA HERIDA', 540, 1060, { size: 56, f: 'ui', col: PK, sc: pb(T, t_h) });
    person(c, 230, 1435, .74, { seed: 23, shirt: C.lav, ...idle(T, 1), look: 1, mouth: T < t_c ? 'o' : 'flat' }); person(c, 850, 1435, .74, { seed: 5, shirt: YOU, ...idle(T), look: -1, mouth: 'o', armL: T > t_c ? [2.3, .3 + .2 * Math.sin(T * 5)] : undefined, sweat: T > t_h ? T : 0 });
    src(c, 'CNBC y Al Jazeera, 28 de diciembre de 2026 · versiones de cada gobierno', 1490);
  }); }

// 3 · Ganas de vender
if (has('miedo')) { const s = 'miedo', t0 = sec(s).t0, t_v = As(s, 'vender todo.'), t_h = As(s, 'Pero mira');
  hit(t0 + .05, 14, 'whoosh'); hit(t0 + .8, 12, 'ping'); hit(t_v + .1, 26, 'stamp'); hit(t_h + .1, 20, 'impact');
  scene(s, 'whip', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_v, 1.0], [t_v + .3, 1.08], [t_h, 1.0], [t_h + .4, 1.06]], shake(T, t_v));
    tx(c, T > t_h ? 'MIRA LA HISTORIA' : '¿Y AHORA QUÉ HAGO?', 540, 200, { size: 92, col: T > t_h ? GRN : C.ink, sh: C.goldL, sc: T > t_h ? pb(T, t_h) : pb(T, t0 - .4), max: 960 });
    const k = pb(T, t0 - .35); c.save(); c.translate(540, 660 + 6 * Math.sin(T * 2)); c.rotate(.03 * Math.sin(T * 1.7)); c.scale(k, k); box(c, -270, -330, 540, 660, C.navy, 15201); box(c, -240, -285, 480, 570, '#FFFFFF', 15202); tx(c, 'ÚLTIMA HORA', 0, -235, { size: 44, f: 'ui', col: RED2, sc: 1 + .04 * Math.sin(T * 8) }); ln(c, [[-200, -130], [-120, -150], [-50, -60], [20, -90], [100, 10], [200, 50]], { w: 13, col: RED2, straight: true, p: pr(T, t0 - .2, 1.2), seed: 15203 }); const on = T > t_v; box(c, -190, 130, 380, 120, on ? RED2 : PK, 15204); tx(c, 'VENDER', 0, 194, { size: 66, f: 'ui', col: on ? '#FFFFFF' : C.ink, sc: 1 + .06 * Math.sin(T * 7) }); c.restore();
    burst(c, 540, 850, T, t_v + .1, { R: 460, col: RED2 });
    [[130, 480], [950, 520], [140, 820], [945, 850]].forEach(([x, y], i) => { tx(c, '!', x + 6 * Math.sin(T * 6 + i), y, { size: 120, f: 'ui', col: i % 2 ? C.goldD : RED2, sc: pb(T, t0 + i * .15) * (1 + .1 * Math.sin(T * 7 + i)) }); });
    person(c, 540, 1440, .84, { seed: 5, shirt: YOU, ...idle(T), look: T > t_h ? 1 : 0, mouth: T > t_h ? 'flat' : 'o', brow: 1, sweat: T, armL: T < t_h ? [2.7, .5 + .2 * Math.sin(T * 9)] : undefined, armR: T < t_h ? [2.7, .5 + .2 * Math.cos(T * 9)] : [2.3, .3] });
    src(c, 'Escena ilustrativa', 1490);
  }); }

// 4 · Crisis de los misiles, 1962
if (has('misiles')) { const s = 'misiles', t0 = sec(s).t0, t_c = As(s, 'con la crisis'), t_6 = As(s, 'seis coma'), t_q = As(s, '¿Cuánto'), t_18 = As(s, 'Dieciocho');
  hit(t0 + .1, 22, 'stamp'); hit(t_c + .1, 14, 'whoosh'); hit(t_6 + .2, 24, 'impact'); hit(t_q + .1, 14, 'ping'); hit(t_18 + .2, 30, 'impact');
  const P = [[0, .12], [.12, .2], [.24, .5], [.36, .72], [.45, .95], [.55, .72], [.68, .55], [.82, .3], [1, .08]];
  scene(s, 'iris', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.08], [t_c, 1.0], [t_6, 1.0], [t_6 + .5, 1.07], [t_q, 1.0], [t_18 + .4, 1.09]], shake(T, t_6 + .2) + shake(T, t_18 + .1));
    tx(c, '1962', 540, 215, { size: 170, col: RED2, sh: C.goldL, sc: pb(T, t0 - .4) }); if (T > t_c) tag(c, 'CRISIS DE LOS MISILES', 540, 350, { size: 50, bg: C.goldL, sc: pb(T, t_c) });
    const p = T < t_6 ? .06 + .1 * pr(T, t0, 2) : T < t_q ? lerp(.16, .47, pr(T, t_6, 1, easeIO)) : lerp(.47, 1, pr(T, t_q, Math.max(.8, t_18 + .2 - t_q), easeIO)), rec = T > t_q;
    chart(c, 540, 690, 900, 500, P, p, rec ? GRN : RED2, 15301, pb(T, t0 - .3)); ln(c, [[140, 520], [940, 520]], { w: 4, col: '#B9B5AB', straight: true, seed: 15302 }); tx(c, 'NIVEL ANTERIOR', 770, 488, { size: 28, f: 'ui', col: '#77736A', sh: null });
    if (T > t_6) pill(c, '−6,6 %', 290, 850, { size: 84, f: 'ui', col: PK, sc: pb(T, t_6 + .1) }); burst(c, 290, 850, T, t_6 + .2, { R: 420, col: RED2 });
    const n = Math.round(18 * pr(T, t_q, Math.max(.6, t_18 + .2 - t_q))); if (T > t_q) pill(c, T > t_18 ? '18 DÍAS' : n + ' DÍAS…', 540, 1035, { size: T > t_18 ? 92 : 66, f: 'ui', col: T > t_18 ? MT : C.gold, sc: T > t_18 ? pb(T, t_18) : 1 }); burst(c, 540, 1035, T, t_18 + .15, { R: 500, col: GRN });
    person(c, 210, 1435, .78, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_18 ? 'grin' : T > t_6 ? 'o' : 'flat', sweat: T > t_6 && T < t_18 ? T : 0, jump: T > t_18 ? 18 * Math.abs(Math.sin(T * 5)) : 0 }); person(c, 870, 1435, .78, { seed: 22, shirt: C.navy2, ...idle(T, 1), look: -1, mouth: T > t_18 ? 'smile' : 'flat', armL: [2.3, .3 + .15 * Math.sin(T * 4)] });
    src(c, 'S&P 500, caída total y días hasta recuperarse (LPL Research) · línea ilustrativa', 1490);
  }); }

// 5 · 26 sustos
if (has('estudio')) { const s = 'estudio', t0 = sec(s).t0, t_g = As(s, 'guerras,'), t_a = As(s, 'atentados'), t_q = As(s, 'ataques.'), t_22 = As(s, 'En veintidós'), t_60 = As(s, 'menos de sesenta');
  hit(t0 + .05, 14, 'whoosh'); hit(t_g + .05, 14, 'stamp'); hit(t_a + .05, 14, 'stamp'); hit(t_q + .05, 14, 'stamp'); hit(t_22 + .3, 26, 'impact'); hit(t_60 + .1, 20, 'stamp');
  scene(s, 'drop', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.05], [t_g, 1.0], [t_q + .2, 1.04], [t_22, 1.0], [t_22 + .6, 1.08], [t_60, 1.02], [t_60 + .3, 1.07]], shake(T, t_22 + .3));
    tx(c, '26 SUSTOS', 540, 205, { size: 128, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['GUERRAS', 210, PK, t_g], ['ATENTADOS', 540, C.goldL, t_a], ['ATAQUES', 870, C.lav, t_q]].forEach(([w, x, col, t]) => { if (T > t) tag(c, w, x, 335, { size: 42, bg: col, sc: pb(T, t) }); });
    const m = Math.floor(22 * pr(T, t_22, 1.1)); for (let i = 0; i < 26; i++) { const x = 156 + (i % 7) * 128, y = 460 + Math.floor(i / 7) * 118, k = pb(T, t0 - .35 + i * .02) * (1 + .03 * Math.sin(T * 4 + i)); if (k <= 0) continue; const g = i < m; c.save(); c.translate(x, y); c.scale(k, k); box(c, -48, -46, 96, 92, g ? MT : T > t_22 + 1.2 ? PK : '#FFFFFF', 15400 + i); if (g) ln(c, [[-26, 2], [-6, 24], [28, -24]], { w: 11, col: GRN, straight: true, seed: 15430 + i }); else tx(c, '!', 0, 4, { size: 62, f: 'ui', col: RED2, sh: null }); c.restore(); }
    if (T > t_22) pill(c, '22 DE 26', 540, 935, { size: 80, f: 'ui', col: MT, sc: pb(T, t_22 + .2) }); else pill(c, 'DESDE 1941', 540, 945, { size: 64, f: 'ui', sc: pb(T, t0) }); burst(c, 540, 935, T, t_22 + .3, { R: 460, col: GRN }); if (T > t_60) stamp(c, 'EN MENOS DE 60 DÍAS', 540, 1050, T, t_60, { size: 54, col: GRN, rot: -.02 });
    person(c, 540, 1440, .72, { seed: 5, shirt: YOU, ...idle(T), look: T > t_60 ? 1 : -1, mouth: T > t_22 ? 'grin' : 'flat', armL: T < t_22 ? [2.3, .3 + .2 * Math.sin(T * 5)] : undefined, armR: T > t_22 ? [2.5, .3 + .2 * Math.sin(T * 5)] : undefined }); 
    src(c, 'Tabla de LPL Research, marzo de 2026: eventos con datos completos · conteo propio', 1490);
  }); }

// 6 · Pero no siempre
if (has('pero')) { const s = 'pero', t0 = sec(s).t0, t_p = As(s, 'Pearl Harbor'), t_20 = As(s, 'casi veinte'), t_3 = As(s, 'trescientos'), t_n = As(s, 'nadie sabe');
  hit(t0 + .05, 20, 'stamp'); hit(t_p + .1, 14, 'ping'); hit(t_20 + .2, 24, 'impact'); hit(t_3 + .5, 28, 'impact'); hit(t_n + .1, 20, 'stamp');
  scene(s, 'blot', (c, T, L) => {
    bg(c, T, { night: true }); Z(c, T, L, [[t0, 1.07], [t_p, 1.0], [t_20 + .4, 1.07], [t_3, 1.0], [t_3 + .7, 1.08], [t_n, 1.02], [t_n + .3, 1.07]], shake(T, t_20 + .2) + shake(T, t_3 + .5));
    tx(c, 'PERO NO SIEMPRE', 540, 200, { size: 98, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .4), max: 960 });
    INKC = C.ink; tag(c, 'PEARL HARBOR, 1941', 540, 325, { size: 46, bg: C.paper, sc: pb(T, t_p) });
    chart(c, 540, 560, 880, 350, [[0, .05], [.15, .3], [.3, .5], [.42, .78], [.5, 1], [.6, .8], [.72, .7], [.85, .35], [1, .05]], T < t_20 ? .08 + .08 * pr(T, t0, 2) : T < t_3 ? lerp(.16, .5, pr(T, t_20, .8, easeIO)) : lerp(.5, 1, pr(T, t_3, 1.4, easeIO)), T > t_3 ? C.goldD : RED2, 15501, pb(T, t0 - .3)); INKC = C.chalk;
    if (T > t_20) pill(c, '−19,8 %', 305, 655, { size: 80, f: 'ui', col: PK, sc: pb(T, t_20 + .1) }); burst(c, 290, 660, T, t_20 + .2, { R: 420, col: RED2 });
    // barras de días a escala
    const w3 = 800 * pr(T, t_3, 1, easeIO), k = pb(T, t0 - .2); INKC = C.ink; if (k > 0) { tx(c, 'DÍAS PARA RECUPERARSE', 540, 800, { size: 36, f: 'ui', col: C.gold, sh: null, sc: k }); box(c, 140, 850, Math.max(4, 800 * 18 / 307 * k), 84, MT, 15510); tx(c, '18 · MISILES, 1962', 380, 893, { size: 42, f: 'ui', col: C.chalk, sh: null }); if (w3 > 5) box(c, 140, 960, w3, 96, PK, 15511); if (T > t_3 + .5) tx(c, '307 · PEARL HARBOR', 540, 1010, { size: 54, f: 'ui', col: C.ink, sh: null, sc: pb(T, t_3 + .5) }); } INKC = C.chalk;
    if (T > t_n) stamp(c, 'NADIE SABE CUÁL TOCA', 540, 1108, T, t_n, { size: 42, col: '#FF8A7A', rot: -.03 });
    person(c, 220, 1440, .72, { seed: 5, shirt: YOU, ...idle(T), look: 1, mouth: T > t_20 ? 'o' : 'flat', sweat: T > t_20 ? T : 0 }); person(c, 860, 1440, .72, { seed: 23, shirt: C.lav, ...idle(T, 1), look: -1, mouth: T > t_3 ? 'o' : 'flat', armL: T > t_n ? [1.9, 1.7] : undefined });
    src(c, 'S&P 500 (LPL Research) · línea ilustrativa · el pasado no garantiza el futuro', 1490);
  }, true); }

// 7 · El plan antes que el susto
if (has('leccion')) { const s = 'leccion', t0 = sec(s).t0, t_1 = As(s, 'invertir plata'), t_2 = As(s, 'repartirla'), t_3 = As(s, 'no decidir');
  hit(t0 + .05, 16, 'whoosh'); hit(t_1 + .1, 18, 'stamp'); hit(t_2 + .1, 18, 'stamp'); hit(t_2 + 1.2, 12, 'ping'); hit(t_3 + .1, 22, 'impact');
  scene(s, 'wipe', (c, T, L) => {
    bg(c, T); Z(c, T, L, [[t0, 1.06], [t_1, 1.0], [t_1 + .3, 1.04], [t_2, 1.0], [t_2 + .3, 1.05], [t_3, 1.0], [t_3 + .4, 1.07]]);
    tx(c, 'PRIMERO EL PLAN', 540, 200, { size: 100, col: C.ink, sh: C.goldL, sc: pb(T, t0 - .4), max: 960 });
    [['PLATA QUE NO NECESITES PRONTO', t_1], ['VARIOS SECTORES Y PAÍSES', t_2], ['NO DECIDIR POR LA NOTICIA', t_3]].forEach(([w, t], i) => { const on = T > t, k = pb(T, t0 - .35 + i * .12) * (1 + settle(T, t, { amp: .06, freq: 4, decay: 5 })), y = 385 + i * 158 + 3 * Math.sin(T * 2 + i); if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k); box(c, -450, -64, 900, 128, on ? MT : '#FFFFFF', 15600 + i); box(c, -418, -38, 76, 76, C.paper, 15605 + i); tx(c, w, 50, 4, { size: 48, f: 'ui', max: 730 }); if (on) ln(c, [[-408, 0], [-383, 30], [-328, -50]], { w: 15, col: GRN, straight: true, p: pr(T, t, .3), seed: 15610 + i }); c.restore(); });
    ['TECNOLOGÍA', 'SALUD', 'ENERGÍA', 'OTROS PAÍSES'].forEach((w, i) => { const x = 165 + i * 250, y = 960, k = pb(T, t0 - .1 + i * .08); if (k <= 0) return; c.save(); c.translate(x, y); c.scale(k, k); shp(c, [[-108, -52], [108, -52], [84, 58], [-84, 58]], [C.lav, MT, C.goldL, PK][i], { sharp: true, w: 5, lc: C.ink, seed: 15620 + i }); tx(c, w, 0, 5, { size: 34, f: 'ui', max: 168, sh: null }); c.restore(); const n = T > t_2 ? 3 : 0; for (let j = 0; j < n; j++) { const u = pr(T, t_2 + i * .15 + j * .08, .5, easeIn); if (u > 0) coin(c, x - 46 + j * 46, lerp(830, y - 76, u), 22, 1); } });
    person(c, 540, 1435, .84, { seed: 5, shirt: YOU, ...idle(T), look: T > t_3 ? 0 : -1, mouth: T > t_3 ? 'grin' : 'smile', armL: T > t_1 && T < t_3 ? [2.3, .3 + .15 * Math.sin(T * 5)] : undefined, armR: T > t_3 ? [2.7, .4 + .2 * Math.sin(T * 6)] : undefined });
    src(c, 'Ilustrativo · diversificar no evita las pérdidas', 1490);
  }); }

// 8 · Cierre
if (has('cierre')) { const s = 'cierre', t0 = sec(s).t0, t_v = As(s, '¿vendes,'), t_e = As(s, 'esperas o'), t_c = As(s, 'compras?'), t_cm = As(s, 'Te leo'), t_cc = As(s, 'Contenido educativo.'), t_end = DD.words[DD.words.length - 1][2];
  hit(t0 + .05, 16, 'whoosh'); hit(t_v + .05, 18, 'stamp'); hit(t_e + .05, 18, 'stamp'); hit(t_c + .05, 20, 'stamp'); sfx(t_cm + .3, 'ping'); sfx(t_end + .2, 'ping');
  scene(s, 'iris', (c, T, L) => {
    bg(c, T, { night: true }); camS(c, T, 540, 960, 1.0 + .015 * Math.sin(L * .9));
    tx(c, '¿TÚ QUÉ HACES?', 540, 220, { size: 112, col: C.gold, sh: C.goldD, sc: pb(T, t0 - .3), max: 960 });
    [['VENDES', PK, t_v], ['ESPERAS', C.gold, t_e], ['COMPRAS', MT, t_c]].forEach(([w, col, t], i) => { const on = T > t_c + .6 && Math.floor((T - t_c) * 1.8) % 3 === i, u = T > t; pill(c, u ? w : '¿?', 540 + 10 * Math.sin(T * 2 + i), 400 + i * 150, { size: 82, f: 'ui', col: on ? C.navy : col, bg: on ? col : C.navy2, sc: u ? pb(T, t) * (on ? 1.1 : 1) : pb(T, t0 - .1 + i * .1) * (1 + .04 * Math.sin(T * 6 + i)) }); });
    closing(c, T, L, t0, t_cm, t_cc, t_end);
  }, true); }

function cover(c) { drawScene(c, SC[0], SC[0].t1 - .12); resetT(c); INKC = C.ink; }
startFilm('cuba_bolsa', cover);
