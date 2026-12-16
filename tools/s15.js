// ===== REPORTE SEMANAL #15 · semana de Acción de Gracias sin trades · gráficos propios del Nasdaq 100 =====
const ph = id => [S(id), F(id)];
const P = (tk, sh) => TK ? tk : sh;
function flash(t, o) { tl.fromTo("#flash", { opacity: o || 0.55 }, { opacity: 0, duration: 0.35, ease: "power2.out", immediateRender: false }, t); }
function punch(sel, t, k) { tl.fromTo(sel, { scale: 1 }, { scale: k || 1.06, duration: 0.12, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%", immediateRender: false }, t); }
function neon(c, t) { tl.to(["#tubeL", "#tubeR"], { fill: c, duration: 0.15 }, t); tl.to("#tubeL", { fill: "#A779F2", duration: 0.6 }, t + 1.2); tl.to("#tubeR", { fill: "#3FD0C9", duration: 0.6 }, t + 1.2); }
function hl(sel, t, o) { tl.to(sel, { opacity: o || 0.16, duration: 0.3 }, t); }

tl.set(["#gL", "#aL", "#wA", "#wB"], { opacity: 0 }, 0);
// 1 · GANCHO: «0 TRADES» + semana de Acción de Gracias + la semana del Nasdaq 100 dibujándose
const G1 = ph(P("g1", "s1")), G2 = TK ? ph("g2") : [G1[0] + (G1[1] - G1[0]) * 0.45, G1[1]];
tl.set("#sG", { opacity: 1 }, 0); CUR = "#sG";
tl.set("#g_1", { opacity: 1 }, 0); tl.fromTo("#g_1", { scale: 1.25, transformOrigin: "0% 50%" }, { scale: 1, duration: 0.3, ease: "power4.out", immediateRender: true }, 0.0);
shake("#g_1", 0.32, 10); flash(0.3, 0.3); neon("#FF6474", 0.3);
stamp("#g_2", TK ? G2[0] + 0.1 : G1[0] + 0.5); shake("#sG", (TK ? G2[0] : G1[0] + 0.4) + 0.3, 6); neon("#FFB020", TK ? G2[0] + 0.1 : G1[0] + 0.5);
inn("#gP", 0.5, { y: 30 }); draw("#gL", 0.7, Math.max(1.5, G2[1] - 1.2));
pop("#g_3", G2[1] - 1.0, 0.6); punch("#g_3", G2[1] - 0.5, 1.08);
pose("senala", 0.5); pose("explica", G2[0] + 0.2);

// 2 · LUNES: +6,9 % en un día
const A0 = ph(P("a1", "s2")); chapter(1, A0[0] - 0.2); swap("#sA", A0[0], "zoom"); pose("senala", A0[0] + 0.15);
stamp("#a_d", A0[0] + 0.05); inn("#aP", A0[0] - 0.1, { y: 30 }); draw("#aL", A0[0] + 0.1, 0.9); hl("#aP .ah23", A0[0] + 0.6);
stamp("#a_p", A0[0] + (A0[1] - A0[0]) * 0.45); shake("#sA", A0[0] + (A0[1] - A0[0]) * 0.45 + 0.15, 9); flash(A0[0] + (A0[1] - A0[0]) * 0.45, 0.3); neon("#64E087", A0[0] + (A0[1] - A0[0]) * 0.45);

// 3 · MIÉRCOLES: −20 % desde el máximo de octubre y cierre −0,6 % (+1.076 pts desde el mínimo)
const B1 = ph(P("b1", "s3")), B2 = ph(P("b2", "s3b")); chapter(2, B1[0] - 0.2); swap("#sB", B1[0], "flip"); pose("explica", B1[0] + 0.15);
stamp("#b_d", B1[0] + 0.05); inn("#bP", B1[0] - 0.1, { y: 30 }); draw("#wA", B1[0] + 0.2, Math.max(0.8, (B1[1] - B1[0]) * 0.55));
tl.to("#wLow", { opacity: 1, duration: 0.2 }, B1[0] + (B1[1] - B1[0]) * 0.6); pop("#b_l", B1[0] + (B1[1] - B1[0]) * 0.62, 0.6);
shake("#sB", B1[0] + (B1[1] - B1[0]) * 0.62, 10); flash(B1[0] + (B1[1] - B1[0]) * 0.6, 0.3); neon("#FF6474", B1[0] + (B1[1] - B1[0]) * 0.6);
draw("#wB", B2[0], Math.max(1.0, (B2[1] - B2[0]) * 0.45)); pose("satisfecho", B2[0] + 0.3);
pop("#b_c", B2[0] + (B2[1] - B2[0]) * 0.4, 0.6); tl.to("#wBr", { opacity: 1, duration: 0.3 }, B2[0] + (B2[1] - B2[0]) * 0.55);
stamp("#b_r", B2[0] + (B2[1] - B2[0]) * 0.6); shake("#sB", B2[0] + (B2[1] - B2[0]) * 0.6 + 0.15, 9); neon("#64E087", B2[0] + (B2[1] - B2[0]) * 0.6);

// 4 · JUEVES CERRADO (Acción de Gracias) y VIERNES de media jornada
const C0 = ph(P("c1", "s4")); chapter(3, C0[0] - 0.2); swap("#sC", C0[0], "slide"); pose("explica", C0[0] + 0.1);
pop("#c_1", C0[0] + 0.25, 0.6); punch("#c_1", C0[0] + 0.9, 1.06); neon("#FFB020", C0[0] + 0.3);
pop("#c_2", C0[0] + (C0[1] - C0[0]) * 0.5, 0.6); punch("#c_2 .b", C0[1] - 1.0, 1.15); neon("#64E087", C0[1] - 1.0); shake("#sC", C0[1] - 0.9, 7);
inn("#c_n", C0[1] - 0.6, { y: 8 });

// 5 · BALANCE: +6,8 % el índice · 0 trades en la bitácora
const T0 = ph(P("t1", "s5")); chapter(4, T0[0] - 0.2); swap("#sT", T0[0], "zoom"); pose("explica", T0[0] + 0.1);
inn("#tK", T0[0] + 0.05, { y: -10 }); tl.fromTo("#tN", { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, T0[0] + 0.5);
punch("#tN", T0[0] + 1.0, 1.15); flash(T0[0] + 0.9, 0.3); neon("#64E087", T0[0] + 0.9); inn("#tS", T0[0] + 1.4, { y: 8 });
stamp("#tZ", T0[0] + (T0[1] - T0[0]) * 0.62); shake("#sT", T0[0] + (T0[1] - T0[0]) * 0.62 + 0.15, 10); neon("#FF6474", T0[0] + (T0[1] - T0[0]) * 0.62);
inn("#tU", T0[1] - 0.4, { y: 8 }); pose("pensativo", T0[1] - 0.6);

// 6 · APRENDIZAJES (TikTok: 3 · Short: 1+2 juntos y 3)
const L1 = ph(P("l1", "s6")); chapter(5, L1[0] - 0.2); swap("#sC1", L1[0], "slide"); pose("pensativo", L1[0] + 0.1);
pop("#l1a", L1[0] + 0.5, 0.5); punch("#l1a", L1[0] + 1.2, 1.1); inn("#l1n", L1[0] + (L1[1] - L1[0]) * 0.55, { y: 12 });
if (TK) {
  const L2 = ph("l2"); chapter(6, L2[0] - 0.2); swap("#sC2", L2[0], "scan"); pose("explica", L2[0] + 0.1);
  inn("#l2a", L2[0] + 0.4, { x: -60, y: 0 }); inn("#l2b", L2[0] + 1.2, { x: 60, y: 0 }); stamp("#l2s", L2[1] - 1.4); shake("#sC2", L2[1] - 1.25, 8); neon("#A779F2", L2[1] - 1.4);
}
const L3 = ph(P("l3", "s7")); chapter(7, L3[0] - 0.2); swap("#sC3", L3[0], "zoom"); pose("pensativo", L3[0] + 0.1);
inn("#l3a", L3[0] + 0.15, { y: -20 }); stamp("#l3s", L3[0] + Math.max(0.6, (L3[1] - L3[0]) * 0.6)); shake("#sC3", L3[0] + Math.max(0.6, (L3[1] - L3[0]) * 0.6) + 0.15, 8); neon("#A779F2", L3[0] + (L3[1] - L3[0]) * 0.6);

// 7 · CIERRE
const X0 = S(P("x1", "s8")); chapter(8, X0 - 0.2); out(CUR, X0 - 0.3); tl.set("#sEnd", { opacity: 1 }, X0 - 0.15);
stamp("#eK", X0 - 0.1); shake("#sEnd", X0 + 0.15, 8); neon("#FFB020", X0);
tl.fromTo("#sEnd .H span", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.7, ease: EZ, immediateRender: false }, X0 + 0.5);
pop("#eL", X0 + 1.4, 0.5); inn("#eM", X0 + 2.2, { y: 8 });
inn("#disc", X0 + 0.4, { y: 0 }); pose("explica", X0); pose("satisfecho", X0 + 1.6);
const XF = DUR - 1.0;
pose0("gira_1", XF - 0.3, 0.06); pose0("gira_2", XF - 0.15, 0.06); pose0("gira_3", XF, 0.06);
tl.to(["#tubeL", "#tubeR", ".cl2"], { opacity: 0.12, duration: 0.6 }, DUR - 0.7);
lifeLayers(); eyeGlow();
tl.to({}, { duration: 0.01 }, DUR - 0.01);
window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl;
