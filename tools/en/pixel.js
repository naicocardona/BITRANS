// «Who Pockets That?» · motor de videojuego de 8 bits: todo se dibuja en 270×480 y se amplía ×4 sin suavizar. Compatible con tools/hd_render.cjs.
'use strict';
const LW=270,LH=480,Q=4,W=1080,H=1920,FPS=30,DUR=DATA.dur,WD=DATA.words,DSP=DATA.display;
const K={bg:'#0B3B3C',bg2:'#0F5152',dk:'#062324',cy:'#3CE0D0',li:'#C8F04A',or:'#FF6B3D',cr:'#FFF4DC',pk:'#FF5D8F',st:'#C9D3D8',st2:'#8FA0A8',st3:'#F4F8FA',cu:'#D98A52',cu2:'#A85F32',bk:'#03100F',gr:'#35B58A'};
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const big=cv.getContext('2d');
const mk=()=>{const k=document.createElement('canvas');k.width=LW;k.height=LH;return k;};const la=mk(),lb=mk();let c=la.getContext('2d');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,p)=>a+(b-a)*p,fl=Math.floor,sin=Math.sin,PI=Math.PI,rnd=s=>{const x=Math.sin(s*127.1+311.7)*43758.5453;return x-fl(x);};
const pr=(T,t,d=.35)=>{const x=cl((T-t)/d);return 1-Math.pow(1-x,3);},pop=(T,t)=>{const x=T-t;return x<=0?0:1-Math.exp(-9*x)*Math.cos(16*x);};
const nz=w=>w.toLowerCase().replace(/[^a-z0-9]/g,'');window.__AMB=[];
function A(ph,after=0){const k=ph.split(' ').map(nz),h=[];for(let i=0;i+k.length<=WD.length;i++)if(k.every((q,j)=>nz(WD[i+j][0])===q)&&WD[i][1]>=after-1e-6)h.push(WD[i][1]);if(!h.length)throw Error('ancla no encontrada: '+ph);if(h.length>1&&!after)window.__AMB.push(ph);return h[0];}
const EV=[],HITS=[];window.__EV=EV;const hit=(t,a=3,k='blip')=>{if(a)HITS.push([t,a]);if(k)EV.push([+t.toFixed(3),k]);return t;};
const shake=T=>{let x=0,y=0;for(const[t,a]of HITS){const d=T-t;if(d<0||d>.45)continue;const e=a*(1-d/.45);x+=e*(fl(d*30)%2?1:-1);y+=e*(fl(d*30)%3-1);}return[Math.round(x),Math.round(y)];};
const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
function tx(s,x,y,z=8,f=K.cr,o={}){c.font=`${z}px P`;c.textAlign=o.al||'center';c.textBaseline='top';x=Math.round(x);y=Math.round(y);if(o.sh!==0){c.fillStyle=o.sh||K.bk;const d=Math.max(1,z/8);for(const[a,b]of o.out?[[-d,0],[d,0],[0,-d],[0,d],[d,d],[0,2*d],[d,2*d]]:[[d,d]])c.fillText(s,x+a,y+b);}c.fillStyle=f;c.fillText(s,x,y);}
function disc(x,y,r,f){x=Math.round(x);y=Math.round(y);r=Math.round(r);c.fillStyle=f;for(let j=-r;j<=r;j++){const w=Math.round(Math.sqrt(r*r-j*j+r*.6));c.fillRect(x-w,y+j,w*2+1,1);}}
function coin(x,y,r,o={}){const P=o.m==='cu'?[K.cu2,K.cu,'#F2B98A']:[K.st2,K.st,K.st3],s=o.sx??1;if(Math.abs(s)<.98){c.save();c.translate(Math.round(x),0);c.scale(Math.max(.12,Math.abs(s)),1);x=0;}
  disc(x,y+1,r+1,K.bk);disc(x,y,r,P[0]);disc(x-1,y-1,r-2,P[1]);if(r>14){disc(x-1,y-1,r-4,P[0]);disc(x-1,y-1,r-5,P[1]);}R(x-r*.55,y-r*.68,r*.3,Math.max(1,r*.12),P[2]);R(x-r*.72,y-r*.5,Math.max(1,r*.12),r*.25,P[2]);
  const z=o.z||(r>40?24:r>22?16:8);if(o.face){const e=r*.3,w=Math.max(2,fl(r/8)),by=y-r*.3;if(o.face==='x'){for(const q of[-1,1])for(let i=-2;i<=2;i++){R(x+q*e+i*w/2-1,by+i*w/2,w*.7,w*.7,K.bk);R(x+q*e-i*w/2-1,by+i*w/2,w*.7,w*.7,K.bk);}}else for(const q of[-1,1]){R(x+q*e-w,by-w*1.5,w*2,w*3,'#fff');R(x+q*e-w/2+(o.look||0)*w/2,by-w/2,w,w*1.6,K.bk);}
    const my=y+r*.02;if(o.face==='sad'){R(x-w*1.5,my+w,w*3,w*.7,K.bk);R(x-w*2.2,my+w*1.7,w*.8,w*.7,K.bk);R(x+w*1.4,my+w*1.7,w*.8,w*.7,K.bk);}else if(o.face==='o')R(x-w*.8,my,w*1.6,w*1.8,K.bk);else if(o.face!=='x'){R(x-w*1.5,my+w*1.2,w*3,w*.7,K.bk);R(x-w*2.2,my+w*.5,w*.8,w*.7,K.bk);R(x+w*1.4,my+w*.5,w*.8,w*.7,K.bk);}
    if(o.t!=='')tx(o.t||'5¢',x,y+r*.38,z,K.bk,{sh:0});}else if(o.t!=='')tx(o.t||'5¢',x+1,y-z/2+1,z,K.bk,{sh:0});if(Math.abs(s)<.98)c.restore();}
const HERO=["..oooooo..","..oooooooo",".ssssss...",".skssks...",".ssssss...","..ssss....",".cccccc...","cccccccc..","s.cccc.s..","..cccc....","..d..d....",".dd..dd..."];
function hero(x,y,T,o={}){const m={o:K.or,s:'#E9B58C',k:K.bk,c:K.cy,d:K.dk},z=o.z||3,run=o.run&&fl(T*12)%2,b=o.still?0:fl(T*4)%2;HERO.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='.')return;let yy=y+j*z+(j<10?b:0),xx=x+(o.flip?9-i:i)*z;if(run&&j>=10)xx+=i<4?z:-z;R(xx,yy,z,z,m[q]);}));}
function panel(x,y,w,h,f=K.dk,b=K.cy){R(x-2,y,w+4,h,K.bk);R(x,y-2,w,h+4,K.bk);R(x,y,w,h,b);R(x+2,y+2,w-4,h-4,f);}
function parts(T,t0,x,y,n=18,cols=[K.li,K.or,K.cy,K.cr],v=120){const d=T-t0;if(d<0||d>.8)return;for(let i=0;i<n;i++){const a=i/n*6.283+rnd(i+t0),s=v*(.4+.8*rnd(i*3+t0));R(x+Math.cos(a)*s*d,y+sin(a)*s*d+150*d*d,i%3?3:4,i%3?3:4,cols[i%cols.length]);}}
function flash(T,t,f='#fff',d=.1){if(T>=t&&T<t+d)R(-9,-9,LW+18,LH+18,f);}
// fondos con desplazamiento
function sky(T,a=K.bg,b=K.bg2,k='grid'){R(-9,-9,LW+18,LH+18,a);if(k==='grid'){const o=fl(T*14)%18;c.fillStyle=b;for(let y=-18;y<LH+18;y+=18)for(let x=-18;x<LW+18;x+=18)if(((x+y)/18)&1)c.fillRect(x+o,y+o,18,18);}
  else if(k==='stars'){for(let i=0;i<70;i++){const s=20+60*rnd(i);R(LW-((T*s+rnd(i*5)*LW)%LW),rnd(i*9)*LH,1+(i%3===0),1+(i%3===0),i%4?b:K.cr);}}
  else if(k==='lines'){const o=fl(T*40)%16;for(let y=-16;y<LH+16;y+=16)R(0,y+o,LW,7,b);}
  else if(k==='burst'){for(let i=0;i<16;i++){const g=i*PI/8+fl(T*6)*.06;for(let r=10;r<300;r+=6)R(135+Math.cos(g)*r,200+sin(g)*r,2+r/11,2+r/11,b);}}}
const GR=[];{let g=[];const len=q=>q.map(w=>w[0]).join(' ').length;for(const w of DSP){if(g.length&&(g.length===3||len([...g,w])>15)){GR.push(g);g=[];}g.push(w);if(/[.?!,]$/.test(w[0])&&w[0]!=='U.S.'){GR.push(g);g=[];}}if(g.length)GR.push(g);}
window.__SUB=GR;
function subs(T,y=350){const i=GR.findIndex((g,k)=>T>=g[0][1]-.04&&T<(GR[k+1]?GR[k+1][0][1]-.04:g[g.length-1][2]+.5));if(i<0)return;const g=GR[i],s=g.map(w=>w[0]).join(' '),w=s.length*16;R(135-w/2-7,y-7,w+14,30,K.bk);R(135-w/2-5,y-9,w+10,34,K.bk);let x=135-w/2;g.forEach((q,j)=>{const on=T>=q[1]-.03&&T<(g[j+1]?g[j+1][1]-.03:9e9);tx(q[0],x,y-(on&&T<q[1]+.07?2:0),16,on?K.li:K.cr,{al:'left',sh:0});x+=(q[0].length+1)*16;});}
const SC=[];window.__SC=SC;const scene=(t0,tr,draw)=>SC.push({t0,tr,draw});const TD=.3;
function world(s,T,cv2){c=cv2.getContext('2d');c.setTransform(1,0,0,1,0,0);const[x,y]=shake(T);c.translate(x,y);s.draw(T,T-s.t0);c.setTransform(1,0,0,1,0,0);}
function frame(T,o={}){let i=0;while(SC[i+1]&&T>=SC[i+1].t0)i++;const s=SC[i],p=SC[i-1],q=(T-s.t0)/TD;world(s,T,la);if(p&&q<1&&s.tr!=='cut'){world(p,T,lb);c=la.getContext('2d');const n=27,m=48,z=10;
    for(let y=0;y<m;y++)for(let x=0;x<n;x++){let v;if(s.tr==='dissolve')v=rnd(x*3.7+y*91);else if(s.tr==='wipe')v=(x+((y&1)*2))/(n+2);else if(s.tr==='fall')v=y/m*.8+rnd(x)*.2;else if(s.tr==='spiral')v=1-Math.max(Math.abs(x-13)/14,Math.abs(y-24)/25);else v=(y%6)/6;if(v>q)c.drawImage(lb,x*z,y*z,z,z,x*z,y*z,z,z);}
    if(s.tr==='glitch')for(let y=0;y<m;y++){const d=fl((rnd(y+fl(T*30))-.5)*60*(1-q));c.drawImage(la,0,y*10,LW,10,d,y*10,LW,10);}}
  c=la.getContext('2d');c.setTransform(1,0,0,1,0,0);if(!o.cover)overlay(T);crt();}
function crt(){big.imageSmoothingEnabled=false;big.drawImage(la,0,0,W,H);big.fillStyle='rgba(0,0,0,.10)';for(let y=3;y<H;y+=4)big.fillRect(0,y,W,1);const g=big.createRadialGradient(540,900,700,540,960,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');big.fillStyle=g;big.fillRect(0,0,W,H);}
window.__size=[W,H];window.__NDRAW=Math.round(DUR*FPS);const url=()=>cv.toDataURL('image/png');window.__frame=i=>{frame(i/FPS);return url();};window.__cover=()=>{coverArt();crt();return url();};
window.__grid=(n,w,a=0,b=DUR)=>{const h=Math.round(w*H/W),co=8,g=document.createElement('canvas');g.width=co*w;g.height=Math.ceil(n/co)*h;const x=g.getContext('2d');for(let i=0;i<n;i++){const t=a+(i+.5)/n*(b-a);frame(t);x.drawImage(cv,(i%co)*w,fl(i/co)*h,w,h);x.fillStyle='#fff';x.font='16px sans-serif';x.fillText(t.toFixed(1),(i%co)*w+6,fl(i/co)*h+h-8);}return g.toDataURL('image/jpeg',.9);};
function start(){new FontFace('P','url(press-start-2p-latin-400-normal.woff2)').load().then(x=>{document.fonts.add(x);frame(0);window.__ready=true;}).catch(e=>window.__error=String(e));}
