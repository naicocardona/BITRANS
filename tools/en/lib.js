// «Who Pockets That?» · motor propio de recortes de papel (Canvas 2D). Cada cuadro depende solo del tiempo T (sin estado), compatible con tools/hd_render.cjs.
'use strict';
const W=1080,H=1920,FPS=30,DUR=DATA.dur,WD=DATA.words,DSP=DATA.display;
const K={red:'#F4502F',sky:'#BFE4F5',pink:'#FFC8D8',ink:'#15211F',white:'#FFFFFF',mint:'#35B58A',redD:'#DC3F20',skyD:'#A6D5EA',pinkD:'#FFB3C9',inkL:'#22322F'};
const cv=document.createElement('canvas');cv.width=W;cv.height=H;let c=cv.getContext('2d');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,p)=>a+(b-a)*p,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const rnd=s=>{const x=sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const pr=(T,t,d=.4)=>{const x=cl((T-t)/d);return 1-Math.pow(1-x,4);};                    // salida suave
const io=(T,t,d=.4)=>{const x=cl((T-t)/d);return x*x*(3-2*x);};
const pop=(T,t,k=9,f=15)=>{const x=T-t;return x<=0?0:1-Math.exp(-k*x)*cos(f*x);};         // resorte con rebote
const nz=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');
window.__AMB=[];
function A(ph,after=0){const k=ph.split(' ').map(nz),h=[];for(let i=0;i+k.length<=WD.length;i++)if(k.every((q,j)=>nz(WD[i+j][0])===q)&&WD[i][1]>=after-1e-6)h.push(WD[i][1]);
  if(!h.length)throw Error('ancla no encontrada: '+ph);if(h.length>1&&!after)window.__AMB.push(ph);return h[0];}
const EV=[],HITS=[];window.__EV=EV;
const hit=(t,a=14,k='thud')=>{if(a)HITS.push([t,a]);if(k)EV.push([+t.toFixed(3),k]);return t;};
const shake=T=>{let x=0,y=0;for(const[t,a]of HITS){const d=T-t;if(d<0||d>.7)continue;x+=a*Math.exp(-7*d)*sin(52*d);y+=a*Math.exp(-7*d)*cos(61*d);}return[x,y];};
function at(x,y,f,rot=0,s=1,s2){c.save();c.translate(x,y);if(rot)c.rotate(rot);if(s!==1||s2!==undefined)c.scale(s,s2??s);f();c.restore();}
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2,h/2));}
function paint(fill,lw=9,sh=10){if(sh){c.save();c.translate(sh*.7,sh);c.fillStyle='rgba(21,33,31,.28)';c.fill();c.restore();}c.fillStyle=fill;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=K.ink;c.lineJoin='round';c.stroke();}}
function box(x,y,w,h,r,fill,lw=9,sh=10){rr(x,y,w,h,r);if(sh){c.save();rr(x+sh*.7,y+sh,w,h,r);c.fillStyle='rgba(21,33,31,.28)';c.fill();c.restore();rr(x,y,w,h,r);}c.fillStyle=fill;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=K.ink;c.lineJoin='round';c.stroke();}}
function tx(s,x,y,sz,o={}){c.save();c.translate(x,y);if(o.rot)c.rotate(o.rot);if(o.sc!==undefined)c.scale(o.sc,o.sc);c.font=`${o.m?700:800} ${sz}px ${o.m?'M':'B'}`;
  c.textAlign=o.al||'center';c.textBaseline='middle';const w=c.measureText(s).width;if(o.max&&w>o.max)c.scale(o.max/w,o.max/w);if(o.a!==undefined)c.globalAlpha*=o.a;
  if(o.sh){c.fillStyle=o.sh;c.fillText(s,sz*.045,sz*.06);}if(o.st){c.lineWidth=sz*.16;c.strokeStyle=o.st;c.lineJoin='round';c.strokeText(s,0,0);}c.fillStyle=o.c||K.ink;c.fillText(s,0,0);c.restore();}
const tw=(s,sz,m)=>{c.font=`${m?700:800} ${sz}px ${m?'M':'B'}`;return c.measureText(s).width;};
// ---- fondos que nunca se quedan quietos
function bg(T,a,b,kind='rays'){c.fillStyle=a;c.fillRect(-200,-200,W+400,H+400);c.fillStyle=b;
  if(kind==='rays'){c.save();c.translate(540,930);c.rotate(T*.22);for(let i=0;i<14;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,1500,i*PI/7,i*PI/7+PI/14);c.fill();}c.restore();}
  else if(kind==='dots'){const o=(T*46)%120;for(let y=-120;y<H+240;y+=120)for(let x=-120;x<W+240;x+=120){c.beginPath();c.arc(x+o+((y/120)&1)*60,y+o,15+4*sin(T*3+x*.01+y*.01),0,7);c.fill();}}
  else if(kind==='stripes'){c.save();c.rotate(-.5);const o=(T*90)%160;for(let x=-1800;x<2400;x+=160)c.fillRect(x+o,-900,80,4200);c.restore();}
  else if(kind==='check'){const o=(T*60)%240;for(let y=-240;y<H+240;y+=120)for(let x=-240;x<W+240;x+=240)c.fillRect(x+o+(((y+240)/120)&1)*120,y,120,120);}}
// ---- utilería
function eyes(x,y,r,mood,T,look=0){const bl=(T%2.3)<.1;for(const s of[-1,1]){at(x+s*r*.42,y,()=>{
  if(mood==='sleep'||bl){c.beginPath();c.arc(0,-r*.05,r*.2,.25,PI-.25);c.lineWidth=r*.09;c.strokeStyle=K.ink;c.lineCap='round';c.stroke();return;}
  c.beginPath();c.ellipse(0,0,r*.26,r*(mood==='wow'?.36:.3),0,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=r*.07;c.strokeStyle=K.ink;c.stroke();c.beginPath();c.arc(look*r*.1,r*.04,r*.13,0,7);c.fillStyle=K.ink;c.fill();});}
  c.beginPath();c.lineWidth=r*.09;c.lineCap='round';c.strokeStyle=K.ink;const my=y+r*.42;
  if(mood==='wow'){c.ellipse(x,my+r*.06,r*.13,r*.17,0,0,7);c.fillStyle=K.ink;c.fill();}else if(mood==='sad'){c.arc(x,my+r*.22,r*.22,PI+.5,-.5);c.stroke();}else if(mood==='happy'){c.arc(x,my-r*.1,r*.27,.2,PI-.2);c.stroke();}else{c.arc(x,my-r*.05,r*.1,.3,PI-.3);c.stroke();}}
function coin(x,y,r,o={}){at(x,y,()=>{c.beginPath();c.arc(0,0,r,0,7);paint(o.col||K.pink,r*.1,r*.12);c.beginPath();c.arc(0,0,r*.82,0,7);c.lineWidth=r*.035;c.strokeStyle='rgba(21,33,31,.35)';c.stroke();
  if(o.eyes){eyes(0,-r*.22,r*.8,o.eyes,o.T||0,o.look||0);tx(o.t||'$3.40',0,r*.5,r*.34);}else tx(o.t||'¢',0,r*.03,r*(o.ts||.95));},o.rot||0,o.sx||1,o.sy||1);}
function bill(x,y,w,rot=0,s=1){at(x,y,()=>{box(-w/2,-w*.23,w,w*.46,w*.04,'#CDEBDD',w*.03,w*.03);c.beginPath();c.arc(0,0,w*.14,0,7);c.fillStyle=K.mint;c.fill();tx('$',0,w*.01,w*.2,{c:'#fff'});for(const q of[-1,1])tx('5',q*w*.38,0,w*.13,{c:K.ink});},rot,s);}
function card(x,y,w,rot,o={}){const h=w*.62;at(x,y,()=>{box(-w/2,-h/2,w,h,w*.07,o.col||K.pink,w*.018+3,w*.02);c.fillStyle=o.band||K.ink;c.fillRect(-w/2+w*.015,-h*.3,w*.97,h*.15);
  if(o.face)eyes(w*.22,h*.16,w*.16,o.face,o.T||0);tx(o.label||'gift card',-w*.42,-h*.02,w*.085,{al:'left'});if(o.amt)tx(o.amt,-w*.42,h*.26,w*(o.as||.17),{al:'left',c:o.ac||K.ink,m:1,max:w*(o.face?.5:.82)});},rot,o.s??1,o.sy);}
function cup(x,y,s,rot,o={}){at(x,y,()=>{c.beginPath();c.moveTo(-150,-210);c.lineTo(150,-210);c.lineTo(112,240);c.lineTo(-112,240);c.closePath();paint('#fff',12,16);
  c.save();c.beginPath();c.moveTo(-138,-90);c.lineTo(138,-90);c.lineTo(122,110);c.lineTo(-122,110);c.closePath();c.fillStyle=K.pink;c.fill();c.lineWidth=8;c.strokeStyle=K.ink;c.stroke();c.restore();
  if(!o.open)box(-172,-262,344,60,18,o.lid||K.red,12,0);if(o.name)at(0,8,()=>{tx('for:',-98,-52,36,{al:'left',m:1});tx(o.name,0,20,74,{max:215,c:o.nc||K.red});},-.06);},rot,s);}
function burst(T,x,y,t0,o={}){const d=T-t0;if(d<0||d>1.1)return;const n=o.n||26,cols=[K.red,K.sky,K.pink,K.white,K.ink,K.mint];
  for(let i=0;i<n;i++){const a=i/n*2*PI+rnd(i+t0)*.5,v=(o.v||900)*(.45+.75*rnd(i*3+t0)),q=1-Math.exp(-3*d),px=x+cos(a)*v*q*.75,py=y+sin(a)*v*q*.75+620*d*d;at(px,py,()=>{c.globalAlpha=cl((1.1-d)*3);c.fillStyle=cols[i%6];if(i%3)c.fillRect(-13,-8,26,16);else{c.beginPath();c.arc(0,0,11,0,7);c.fill();}},a+d*9*(rnd(i)-.5)*2);}
  if(d<.28){c.save();c.lineWidth=16*(1-d/.28);c.strokeStyle=o.c||K.ink;c.lineCap='round';for(let i=0;i<14;i++){const a=i*PI/7,r0=(o.r||230)+d*900,r1=r0+90;c.beginPath();c.moveTo(x+cos(a)*r0,y+sin(a)*r0);c.lineTo(x+cos(a)*r1,y+sin(a)*r1);c.stroke();}c.restore();}}
function stamp(T,s,x,y,sz,t0,o={}){const d=T-t0;if(d<0)return;const k=mix(2.6,1,pr(T,t0,.16));at(x,y,()=>{const w=Math.min(tw(s,sz),o.max||900)+sz*.7;box(-w/2,-sz*.68,w,sz*1.36,sz*.16,o.f||K.red,sz*.09,sz*.1);tx(s,0,sz*.03,sz,{c:o.c||'#fff',max:o.max||900});},(o.rot??-.05)+.02*sin(T*5),k*(1+.012*sin(T*6)));}
const money=v=>'$'+v.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
// ---- subtítulos: grupos de 3, la palabra activa salta
const GR=[];{let g=[];const flush=()=>{let n=g.length,i=0;while(n>0){const k=n===4||n===2?2:n===1?1:3;GR.push(g.slice(i,i+k));i+=k;n-=k;}g=[];};   // de a 3, sin dejar una palabra suelta
  for(const w of DSP){g.push(w);if(/[.?!,]$/.test(w[0])&&w[0]!=='U.S.,')flush();}flush();}window.__SUB=GR;
function subs(T,y=1400){let i=GR.findIndex((g,k)=>T>=g[0][1]-.04&&T<(GR[k+1]?GR[k+1][0][1]-.04:g[g.length-1][2]+.5));if(i<0)return;const g=GR[i],sz=70,sp=20,ws=g.map(w=>tw(w[0],sz)),tot=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1),k=Math.min(1,880/tot);
  at(540,y,()=>{box(-tot/2-34,-62,tot+68,124,26,K.ink,0,8);let x=-tot/2;g.forEach((w,j)=>{const on=T>=w[1]-.03&&T<(g[j+1]?g[j+1][1]-.03:9e9),s=on?1+.1*Math.exp(-9*(T-w[1]+.03)):1;tx(w[0],x+ws[j]/2,4,sz,{c:on?K.pink:'#fff',sc:s});x+=ws[j]+sp;});},0,k*(.9+.1*pop(T,g[0][1]-.04,14,20)));}
// ---- escenas y transiciones
const SC=[];window.__SC=SC;
const scene=(t0,tr,draw)=>SC.push({t0,tr,draw});
function zig(y,T){c.beginPath();c.moveTo(-20,-20);c.lineTo(-20,y);for(let i=0;i<=18;i++)c.lineTo(i*62-10,y+(i&1?34:-34));c.lineTo(W+20,-20);c.closePath();}
function world(s,T){c.save();const[sx,sy]=shake(T);c.translate(540+sx,960+sy);c.scale(1.02,1.02);c.translate(-540,-960);s.draw(T,T-s.t0);c.restore();}
const TD=.3;
function frame(T,o={}){let i=0;while(SC[i+1]&&T>=SC[i+1].t0)i++;const s=SC[i],q=(T-s.t0)/TD,p=SC[i-1];c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;
  if(!p||q>=1||s.tr==='cut')world(s,T);else{const e=q*q*(3-2*q),k=s.tr;
    if(k==='whip'){c.save();c.translate(-W*e,0);world(p,T);c.restore();c.save();c.translate(W*(1-e),0);world(s,T);c.restore();c.fillStyle='rgba(255,255,255,.5)';for(let j=0;j<12;j++)c.fillRect(rnd(j)*W*1.4-e*700,j*165,420,7);}
    else if(k==='drop'){const b=1-Math.pow(1-q,3);world(p,T);c.save();c.translate(0,-H*(1-b));world(s,T);c.restore();}
    else if(k==='iris'){world(p,T);c.save();c.beginPath();c.arc(540,930,1250*e,0,7);c.clip();world(s,T);c.restore();c.beginPath();c.arc(540,930,1250*e,0,7);c.lineWidth=46*(1-e);c.strokeStyle=K.pink;c.stroke();}
    else if(k==='tear'){world(s,T);c.save();c.translate(0,0);zig(H*(1-e)+40);c.clip();world(p,T);c.restore();zig(H*(1-e)+40);c.lineWidth=18;c.strokeStyle='#fff';c.stroke();}
    else if(k==='bars'){world(p,T);for(let j=0;j<6;j++){const v=cl(q*1.7-j*.12),h=H*(1-Math.pow(1-v,3));c.save();c.beginPath();c.rect(j*180,j&1?H-h:0,181,h);c.clip();world(s,T);c.restore();}}
    else if(k==='zoom'){if(q<.5){c.save();c.translate(540,930);const z=1+q*q*14;c.scale(z,z);c.translate(-540,-930);world(p,T);c.restore();}else{c.save();c.translate(540,930);const z=1+(1-q)*(1-q)*3;c.scale(z,z);c.translate(-540,-930);world(s,T);c.restore();}}
    else if(k==='split'){world(s,T);for(const g of[-1,1]){c.save();c.translate(g*620*e,0);c.rotate(g*.06*e);c.beginPath();c.moveTo(540+40,-60);for(let j=0;j<=12;j++)c.lineTo(540+(j&1?-46:46),j*170-40);c.lineTo(540+g*900,H+60);c.lineTo(540+g*900,-60);c.closePath();c.clip();world(p,T);c.restore();}}}
  if(!o.cover)overlay(T);}
window.__size=[W,H];window.__NDRAW=Math.round(DUR*FPS);
const url=()=>cv.toDataURL('image/png');
window.__frame=i=>{frame(i/FPS);return url();};
window.__cover=()=>{coverArt();return url();};
window.__grid=(n,w,a=0,b=DUR)=>{const h=Math.round(w*H/W),co=8,g=document.createElement('canvas');g.width=co*w;g.height=Math.ceil(n/co)*h;const x=g.getContext('2d');for(let i=0;i<n;i++){const t=a+(i+.5)/n*(b-a);frame(t);x.drawImage(cv,(i%co)*w,Math.floor(i/co)*h,w,h);x.fillStyle='#000';x.fillRect((i%co)*w,Math.floor(i/co)*h,58,20);x.fillStyle='#fff';x.font='16px sans-serif';x.fillText(t.toFixed(1),(i%co)*w+6,Math.floor(i/co)*h+16);}return g.toDataURL('image/jpeg',.9);};
function start(){Promise.all([new FontFace('B','url(bricolage-grotesque-latin-800-normal.woff2)',{weight:'800'}),new FontFace('M','url(space-mono-latin-700-normal.woff2)',{weight:'700'})].map(f=>f.load().then(x=>document.fonts.add(x)))).then(()=>{frame(0);window.__ready=true;}).catch(e=>window.__error=String(e));}
