// ===== REPORTE #16 · dos semanas sin trades («las condiciones no se juntaron») · gráficos propios del Nasdaq 100 =====
const ph = id => [S(id), F(id)];
const P = (tk, sh) => TK ? tk : sh;
function flash(t, o) { tl.fromTo("#flash", { opacity: o || 0.55 }, { opacity: 0, duration: 0.35, ease: "power2.out", immediateRender: false }, t); }
function punch(sel, t, k) { tl.fromTo(sel, { scale: 1 }, { scale: k || 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%", immediateRender: false }, t); }
function neon(c, t) { tl.to(["#tubeL", "#tubeR"], { fill: c, duration: 0.15 }, t); tl.to("#tubeL", { fill: "#A779F2", duration: 0.6 }, t + 1.2); tl.to("#tubeR", { fill: "#3FD0C9", duration: 0.6 }, t + 1.2); }
function hl(sel, t, o) { tl.to(sel, { opacity: o || 0.16, duration: 0.3 }, t); }
const mid = (a, k) => a[0] + (a[1] - a[0]) * k;

tl.set(["#gL", "#aL", "#fA", "#fB", "#fC"], { opacity: 0 }, 0);
// 1 · GANCHO: «0 TRADES» + dos semanas + el Nasdaq 100 dibujándose
const G1 = ph(P("g1", "s1")), G2 = TK ? ph("g2") : [mid(G1, 0.45), G1[1]];
tl.set("#sG", { opacity: 1 }, 0); CUR = "#sG";
tl.set("#g_1", { opacity: 1 }, 0); tl.fromTo("#g_1", { scale: 1.25, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.3, ease: "power4.out", immediateRender: true }, 0.0);
shake("#g_1", 0.32, 10); flash(0.3, 0.3); neon("#FF6474", 0.3);
stamp("#g_2", TK ? G2[0] + 0.1 : G1[0] + 0.5); shake("#sG", (TK ? G2[0] : G1[0] + 0.4) + 0.3, 6); neon("#FFB020", TK ? G2[0] + 0.1 : G1[0] + 0.5);
inn("#gP", 0.5, { y: 30 }); draw("#gL", 0.7, Math.max(1.5, G2[1] - 1.2));
tl.to("#ghi", { opacity: 1, duration: 0.2 }, G2[1] - 1.4); tl.to("#glo", { opacity: 1, duration: 0.2 }, G2[1] - 1.1);
pop("#g_3", G2[1] - 1.0, 0.6); punch("#g_3", G2[1] - 0.5, 1.08);
pose("senala", 0.5); pose("explica", G2[0] + 0.2);

// 2 · SEMANA PASADA: máximo del jueves 3 y −2,6 % el viernes 4
const A0 = ph(P("a1", "s2")); chapter(1, A0[0] - 0.2); swap("#sA", A0[0], "zoom"); pose("senala", A0[0] + 0.15);
stamp("#a_d", A0[0] + 0.05); inn("#aP", A0[0] - 0.1, { y: 30 }); draw("#aL", A0[0] + 0.1, Math.max(1.0, (A0[1] - A0[0]) * 0.45));
tl.to("#ahi", { opacity: 1, duration: 0.2 }, mid(A0, 0.35)); pop("#a_h", mid(A0, 0.36), 0.5); neon("#64E087", mid(A0, 0.36));
hl("#aP .ah", mid(A0, 0.62)); stamp("#a_p", mid(A0, 0.7)); shake("#sA", mid(A0, 0.7) + 0.15, 9); flash(mid(A0, 0.7), 0.3); neon("#FF6474", mid(A0, 0.7));

// 3 · ESTA SEMANA (solo TikTok): lunes −1,6 % · martes +0,9 %
if (TK) {
  const A2 = ph("a2"); chapter(2, A2[0] - 0.2); swap("#sA2", A2[0], "slide"); pose("explica", A2[0] + 0.1);
  pop("#d_1", A2[0] + 0.3, 0.6); punch("#d_1 .b", mid(A2, 0.4), 1.15); neon("#FF6474", mid(A2, 0.4)); shake("#sA2", mid(A2, 0.4) + 0.1, 7);
  pop("#d_2", mid(A2, 0.6), 0.6); punch("#d_2 .b", A2[1] - 0.6, 1.15); neon("#64E087", A2[1] - 0.6); inn("#d_n", A2[1] - 0.4, { y: 8 });
}

// 4 · DÍA DE LA FED: −415 pts en 85 min y +492 pts en 40 min
const B1 = ph(P("b1", "s3")), B2 = ph(P("b2", "s3b")); chapter(3, B1[0] - 0.2); swap("#sB", B1[0], "flip"); pose("explica", B1[0] + 0.15);
stamp("#b_d", B1[0] + 0.05); inn("#bP", B1[0] - 0.1, { y: 30 }); draw("#fA", B1[0] + 0.1, Math.max(0.8, (B1[1] - B1[0]) * 0.35));
tl.to(["#fLine", "#fTxt"], { opacity: 1, duration: 0.25 }, mid(B1, 0.4)); neon("#FFB020", mid(B1, 0.4));
draw("#fB", mid(B1, 0.5), Math.max(0.6, (B1[1] - B1[0]) * 0.3)); tl.to("#fLow", { opacity: 1, duration: 0.2 }, mid(B1, 0.82));
pop("#b_l", mid(B1, 0.82), 0.5); shake("#sB", mid(B1, 0.82), 10); flash(mid(B1, 0.8), 0.3); neon("#FF6474", mid(B1, 0.82));
draw("#fC", B2[0], Math.max(0.8, (B2[1] - B2[0]) * 0.45)); pose("satisfecho", B2[0] + 0.3);
pop("#b_c", mid(B2, 0.45), 0.5); neon("#64E087", mid(B2, 0.45));
stamp("#b_r", TK ? mid(B2, 0.7) : B2[1] - 0.3); shake("#sB", (TK ? mid(B2, 0.7) : B2[1] - 0.3) + 0.15, 9);

// 4b · DESPUÉS DE LA FED: jueves −3,2 % (y viernes +1,3 % en TikTok)
const B3 = ph(P("b3", "s3c")); swap("#sB2", B3[0], "slide"); pose("explica", B3[0] + 0.1);
stamp("#e_d", B3[0] + 0.05); pop("#e_1", B3[0] + 0.3, 0.6); punch("#e_1 .b", mid(B3, 0.45), 1.15); shake("#sB2", mid(B3, 0.45) + 0.1, 10); flash(mid(B3, 0.45), 0.3); neon("#FF6474", mid(B3, 0.45));
if (TK) { pop("#e_2", mid(B3, 0.65), 0.6); punch("#e_2 .b", B3[1] - 0.5, 1.15); neon("#64E087", B3[1] - 0.5); }
inn("#e_n", B3[1] - 0.4, { y: 8 });

// 5 · BALANCE: −1,5 % con 1.800 pts de recorrido · 0 trades
const T0 = ph(P("t1", "s5")); chapter(4, T0[0] - 0.2); swap("#sT", T0[0], "zoom"); pose("explica", T0[0] + 0.1);
inn("#tK", T0[0] + 0.05, { y: -10 }); pop("#tR", T0[0] + 0.5, 0.5); punch("#tR", mid(T0, 0.3), 1.12); neon("#FFB020", mid(T0, 0.3));
tl.fromTo("#tN", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, mid(T0, 0.45));
punch("#tN", mid(T0, 0.5), 1.15); flash(mid(T0, 0.5), 0.3); neon("#FF6474", mid(T0, 0.5)); inn("#tS", mid(T0, 0.55), { y: 8 }); inn("#tU", mid(T0, 0.6), { y: 8 });
stamp("#tZ", mid(T0, TK ? 0.8 : 0.72)); shake("#sT", mid(T0, TK ? 0.8 : 0.72) + 0.15, 10); neon("#FF6474", mid(T0, TK ? 0.8 : 0.72));
pose("pensativo", T0[1] - 0.6);

// 6 · APRENDIZAJES (TikTok: 3 · Short: 1 y bitácora)
const L1 = ph(P("l1", "s6")); chapter(5, L1[0] - 0.2); swap("#sC1", L1[0], "slide"); pose("pensativo", L1[0] + 0.1);
pop("#l1a", mid(L1, 0.4), 0.5); punch("#l1a", mid(L1, 0.6), 1.1); stamp("#l1s", mid(L1, 0.72)); shake("#sC1", mid(L1, 0.72) + 0.15, 8); neon("#A779F2", mid(L1, 0.72));
if (TK) {
  const L2 = ph("l2"); chapter(6, L2[0] - 0.2); swap("#sC2", L2[0], "scan"); pose("explica", L2[0] + 0.1);
  inn("#l2a", L2[0] + 0.4, { x: -60, y: 0 }); inn("#l2b", L2[0] + 1.3, { x: 60, y: 0 }); stamp("#l2s", L2[1] - 1.4); shake("#sC2", L2[1] - 1.25, 8); neon("#A779F2", L2[1] - 1.4);
}
const L3 = ph(P("l3", "s7")); chapter(7, L3[0] - 0.2); swap("#sC3", L3[0], "zoom"); pose("pensativo", L3[0] + 0.1);
pop("#l3k", L3[0] + 0.4, 0.5); punch("#l3k", L3[0] + 1.1, 1.1); inn("#l3a", mid(L3, 0.55), { y: 12 }); neon("#A779F2", mid(L3, 0.55));

// 7 · CIERRE
const X0 = S(P("x1", "s8")); chapter(8, X0 - 0.2); out(CUR, X0 - 0.3); tl.set("#sEnd", { opacity: 1 }, X0 - 0.15);
stamp("#eK", X0 - 0.1); shake("#sEnd", X0 + 0.15, 8); neon("#FFB020", X0);
tl.fromTo("#sEnd .H span", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, stagger: 1.2, ease: EZ, immediateRender: false }, X0 + 0.3);
pop("#eL", X0 + 2.2, 0.5); inn("#eM", X0 + 2.8, { y: 8 });
inn("#disc", X0 + 0.4, { y: 0 }); pose("explica", X0); pose("satisfecho", X0 + 1.6);
const XF = DUR - 1.0;
pose0("gira_1", XF - 0.3, 0.06); pose0("gira_2", XF - 0.15, 0.06); pose0("gira_3", XF, 0.06);
tl.to(["#tubeL", "#tubeR", ".cl2"], { opacity: 0.12, duration: 0.6 }, DUR - 0.7);
lifeLayers(); eyeGlow();
tl.to({}, { duration: 0.01 }, DUR - 0.01);
window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl;
