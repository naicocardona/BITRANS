// Piloto «gift cards» · Who Pockets That? · escenas ancladas a la voz
'use strict';
const RATE=222.2e6/364/86400;   // $7.07 por segundo: promedio del año fiscal 2026 (52 semanas)
const a={day:A('a day.'),star:A("That's how much"),coffee:A('coffee nobody'),nob:A('nobody ordered.'),say:A('Say you'),n25:A('twenty-five dollars onto'),onto:A('onto a'),they:A('They get'),cash:A('cash today.'),today:A('today.'),
 sp:A('You spend'),most:A('most of'),but:A('but three'),n340:A('three dollars and'),sits:A('sits there.'),now:A('Now picture'),c1:A('card after card.'),c2:A('after card.'),c3:A('card. Starbucks',19),looks:A('looks at'),past:A('past habits'),est:A('estimates'),never:A('never be'),spent:A('spent.'),
 then:A('Then, little'),l1:A('little by'),l2:A('little, it'),counts:A('counts that'),rev:A('revenue.'),its:A("It's called"),brk:A('breakage.'),last:A("Last year's"),n222:A('Two hundred twenty-two'),mil:A('million dollars,'),right:A('right there'),rep:A('annual report.'),
 good:A('The good'),inus:A('In the U.S.,'),dont:A("don't expire."),that:A('That money is'),yours:A('yours to'),ca:A('And in California,'),if:A('if a'),n15:A('fifteen dollars'),usu:A('usually get'),incash:A('cash.',47),
 so:A('So check'),wal:A('wallet,'),app:A('apps,'),kit:A('that one kitchen'),dr:A('drawer.'),how:A('How much did')};
// golpes (sacudida + sonido)
hit(.02,26,'boom');hit(a.day,16,'bell');hit(a.star,0,'whoosh');hit(a.star+.55,20,'thud');hit(a.coffee,0,'pop');hit(a.nob,18,'stamp');
hit(a.say,0,'whoosh');hit(a.n25,0,'roll');hit(a.onto,14,'pop');hit(a.cash,24,'register');
hit(a.sp,0,'rip');hit(a.sp+.25,5,'tick');hit(a.most,5,'tick');hit(a.most+.35,5,'tick');hit(a.n340,20,'stamp');hit(a.sits,7,'pop');
hit(a.now,0,'whoosh');hit(a.c1,14,'pop');hit(a.c2,16,'pop');hit(a.c3,22,'boom');hit(a.looks,0,'scan');hit(a.est,8,'pop');hit(a.never,20,'stamp');
hit(a.then,0,'whoosh');hit(a.l1,8,'coin');hit(a.l2,8,'coin');hit(a.counts,8,'coin');hit(a.counts+.45,8,'coin');hit(a.rev,18,'register');hit(a.its,0,'whoosh');hit(a.brk,34,'crack');
hit(a.last,0,'whoosh');hit(a.n222,8,'roll');hit(a.mil,30,'boom');hit(a.right,0,'page');hit(a.rep,14,'stamp');
hit(a.good,0,'rip');hit(a.good+.35,14,'bell');hit(a.inus,8,'pop');hit(a.dont,20,'stamp');hit(a.that,0,'whoosh');hit(a.yours,18,'bell');
hit(a.ca,0,'whoosh');hit(a.ca+.25,18,'thud');hit(a.n15,14,'pop');hit(a.usu,0,'pop');hit(a.incash,26,'register');
hit(a.so,0,'whoosh');hit(a.wal,16,'pop');hit(a.app,16,'pop');hit(a.kit,10,'pop');hit(a.dr,24,'thud');hit(a.how,24,'boom');hit(a.how+.64,16,'bell');

function rain(T,t0,n,kind){for(let i=0;i<n;i++){const sp=620+500*rnd(i),y=((T*sp+rnd(i*7)*2300)%2300)-180,x=40+rnd(i*3)*1000;if(kind==='bill')bill(x+sin(T*4+i)*26,y,120+50*rnd(i*5),sin(T*3+i)*.7);else coin(x,y,26+18*rnd(i*5),{col:i%2?K.pink:'#fff',sx:cos(T*6+i)});}}

// 1a · la cifra
scene(0,'cut',(T)=>{bg(T,K.red,K.redD,'rays');rain(T,0,15,'bill');const z=1+.13*Math.exp(-5*T)*cos(20*T);
  at(540,620,()=>{box(-465,-145,930,285,40,K.ink,0,18);tx('$600,000+',0,2,205,{c:'#fff',max:865});},-.035+.012*sin(T*4),z*(1+.014*sin(T*9)));
  if(T>a.day-.02)stamp(T,'A DAY',560,850,120,a.day,{f:K.pink,c:K.ink,rot:.05});else tx('every single day',540,845,72,{c:'#fff',st:K.ink,sc:1+.03*sin(T*10)});
  at(540,1120,()=>{c.beginPath();c.arc(0,0,145,0,7);paint('#fff',14,16);for(let i=0;i<12;i++){at(0,0,()=>{c.fillStyle=K.ink;c.fillRect(-5,-128,10,i%3?16:30);},i*PI/6);}
    for(const[L,w,q]of[[100,12,T*9],[66,17,T*.75+1]])at(0,0,()=>{c.beginPath();c.roundRect(-w/2,-L,w,L+12,8);c.fillStyle=K.red;c.fill();},q);c.beginPath();c.arc(0,0,15,0,7);c.fillStyle=K.ink;c.fill();},sin(T*26)*.05*Math.exp(-3*Math.max(0,T-a.day))*(T>a.day?3:1),pop(T+.35,0));
  burst(T,540,620,.02,{v:1300,n:34,c:'#fff'});burst(T,560,850,a.day,{v:900,c:'#fff'});});
// 1b · el café de nadie
scene(a.star-.1,'whip',(T)=>{bg(T,K.sky,K.skyD,'dots');const y=mix(-500,940,pr(T,a.star,.55)),land=T-a.star-.55,sq=land>0?.13*Math.exp(-6*land)*cos(24*land):0,fl=T>a.nob;
  tx('from… what?',540,370,120,{a:1-pr(T,a.coffee,.15),sc:1+.04*sin(T*9)});if(T>a.coffee)tx('coffee',285,385,118,{sc:pop(T,a.coffee)});if(T>a.nob)stamp(T,'NOBODY',765,385,96,a.nob);
  c.beginPath();c.ellipse(540,1245,210*(1-.3*cl((900-y)/900)),26,0,0,7);c.fillStyle='rgba(21,33,31,.25)';c.fill();
  const tl=T>a.coffee&&!fl?.16*sin((T-a.coffee)*17):0;cup(540,y+15,1.28*(1+.01*sin(T*7))*(1+sq*.5),tl+.02*sin(T*3),{name:fl?'nobody':'?',nc:fl?K.red:K.ink});
  if(!fl)for(let i=0;i<5;i++)tx('?',160+i*190,760+90*sin(T*4+i*2),100,{c:i%2?'#fff':K.red,rot:sin(T*5+i)*.3,sc:pop(T,a.star+.6+i*.08)});
  burst(T,540,950,a.nob,{v:1200,n:34});});
// 2 · cargas la tarjeta; ellos reciben hoy
scene(a.say-.1,'drop',(T)=>{const g=T>a.they-.1;bg(T,g?K.mint:K.pink,g?'#2BA57C':K.pinkD,'stripes');const v=mix(0,25,io(T,a.n25,.75)),up=pr(T,a.they-.1,.4);
  if(!g){tx('you load',540,345,120);tx(money(v),540,485,150,{m:1,c:K.red,sc:1+.12*Math.exp(-8*Math.max(0,T-a.onto))*(T>a.onto)});}else{tx('they get the cash',540,345,98,{c:'#fff',sh:K.ink});if(T>a.today)stamp(T,'TODAY',540,490,120,a.today);}
  card(mix(1500,540,pop(T,a.say,7,9))-up*250,930+up*-95,mix(700,400,up),-.07+.03*sin(T*5)-up*.15,{amt:money(v),T,face:T>a.they?'wow':'happy',label:'coffee card',band:K.red});
  if(!g)for(let i=0;i<6;i++){const q=cl((T-a.n25-i*.1)/.42);if(q>0&&q<1)bill(mix(i%2?60:1020,540,q),mix(1330,960,q)-260*sin(q*PI),170,q*5,1-q*.5);}
  if(g){const op=pop(T,a.cash,8,14),x=640,y=1090;at(x,y,()=>{box(-250,-170,500,270,24,K.red);box(-190,-280,300,130,18,K.ink);tx(money(25),-40,-213,50,{m:1,c:K.pink});for(let i=0;i<9;i++)box(-195+(i%3)*72,-130+Math.floor(i/3)*58,56,42,8,'#fff',5,0);at(0,110,()=>box(-270,-36+op*18,540,90+op*46,14,K.skyD));if(op>0)for(let i=0;i<4;i++)bill(-160+i*105,110+op*10,150,-.1+i*.07,op);},0,pop(T,a.they-.05,9,12));
    for(let i=0;i<9;i++){const q=cl((T-a.they-i*.07)/.5);if(q>0&&q<1)bill(mix(300,640,q),mix(860,1160,q)-330*sin(q*PI),150,q*6);}burst(T,640,1130,a.cash,{v:1400,n:36,c:'#fff'});}});
// 3 · el recibo y la monedita olvidada
scene(a.sp-.12,'tear',(T)=>{bg(T,K.sky,K.skyD,'check');const sh=T>a.n340,L=[['LOADED','$25.00',a.sp-.1],['LATTE','-$6.20',a.sp+.25],['LATTE','-$6.20',a.most],['SANDWICH','-$9.20',a.most+.35]];
  tx(sh?'…just sits there':'you spend most of it',540,340,100,{sc:1+.1*Math.exp(-8*(sh?T-a.n340:T-a.sp)),max:900});
  const hh=150+L.filter(l=>T>l[2]).length*82+(T>a.but?80:0),slide=pr(T,a.n340,.35);
  at(540-slide*225,450,()=>{c.beginPath();c.moveTo(-250,0);c.lineTo(250,0);c.lineTo(250,hh);for(let i=10;i>=0;i--)c.lineTo(-250+i*50,hh+(i&1?22:0));c.closePath();paint('#fff',8,14);tx('COFFEE SHOP',0,58,40,{m:1});L.forEach((l,i)=>{if(T<l[2])return;const q=pr(T,l[2],.15);tx(l[0],-215,140+i*82,38,{m:1,al:'left',a:q});tx(l[1],215,140+i*82,38,{m:1,al:'right',a:q,c:i?K.red:K.ink});});if(T>a.but)tx('- example -',0,hh-38,30,{m:1});},-.03-slide*.05+.008*sin(T*4),1.22-slide*.36);
  if(sh){const d=T-a.n340,sl=T>a.sits,y=930-420*Math.exp(-5*d)*Math.abs(cos(9*d));c.beginPath();c.ellipse(700,1185,190,24,0,0,7);c.fillStyle='rgba(21,33,31,.25)';c.fill();coin(700,y,225,{eyes:sl?'sleep':'sad',T,sy:1+.03*sin(T*(sl?3:8)),rot:.04*sin(T*4)});
    if(sl)for(let i=0;i<3;i++){const q=((T-a.sits)*.9+i*.33)%1;tx('z',860+i*25+q*50,760-q*200,60+q*50,{c:K.ink,a:1-q});}}
  burst(T,700,930,a.n340,{v:1100,n:30});});
// 4-5 · una tarjeta tras otra; el escáner estima
const NV=new Set([1,4,10,13,18,23,27]);
scene(a.now-.1,'zoom',(T)=>{const sc=T>a.looks-.25;bg(T,sc?K.ink:K.red,sc?K.inkL:K.redD,sc?'dots':'rays');const z=mix(mix(mix(4.2,2.3,pop(T,a.c1,9,10)),1.45,pop(T,a.c2,9,10)),.8,pop(T,a.c3,8,9)),scanY=mix(450,1290,io(T,a.looks,2.1));
  at(540,870,()=>{for(let r=-3;r<=3;r++)for(let q=-2;q<=2;q++){const i=(r+3)*5+q+2,x=q*225,y=r*150,vis=pr(T,a.now-.2+.04*Math.hypot(q,r),.25),done=sc&&scanY>870+y*.8,nv=NV.has(i);
      card(x,y+7*sin(T*6+i),200,.05*sin(T*3+i*2),{amt:money(1+Math.floor(rnd(i*9)*1100)/100),as:.2,label:'',T,s:vis*(done&&nv?1+.08*sin(T*12+i):1),col:!sc?(i%3?K.pink:i%2?'#fff':K.sky):done?(nv?K.red:'#5E706B'):K.sky,ac:done&&nv?'#fff':K.ink,band:K.ink});}},.02*sin(T*2),z);
  if(sc){at(540,scanY,()=>{c.fillStyle='rgba(255,200,216,.22)';c.fillRect(-600,-130,1200,130);c.fillStyle=K.pink;c.fillRect(-600,-6,1200,13);});
    if(T<a.est)tx('past habits',540,345,118,{c:'#fff',sc:pop(T,a.past-.1)});else tx('their estimate:',540,345,104,{c:'#fff',sc:pop(T,a.est)});
    if(T>a.never)stamp(T,'NEVER SPENT',540,905,125,a.never,{f:K.pink,c:K.ink});burst(T,540,905,a.never,{v:1300,c:'#fff'});}
  else{const t0=T<a.c1?a.now:T<a.c2?a.c1:T<a.c3?a.c2:a.c3,t=T<a.c1?'picture this…':T<a.c2?'card':T<a.c3?'after card':'after card…',sz=112,w=tw(t,sz)+80;at(540,345,()=>{box(-w/2,-82,w,164,24,K.ink,0,14);tx(t,0,4,sz,{c:'#fff'});},-.03,1+.18*Math.exp(-9*(T-t0))+.01*sin(T*8));}});
// 6 · poco a poco pasa a «revenue»; BREAKAGE se rompe
scene(a.then-.1,'bars',(T)=>{const b=T>a.its-.08;if(!b){bg(T,K.pink,K.pinkD,'stripes');const js=[[a.l1,0],[a.l2,1],[a.counts,2],[a.counts+.45,3]];tx('little by little…',540,345,108,{sc:1+.05*sin(T*8)});
    const jar=(x,lab,fill,n,col)=>{at(x,960,()=>{c.beginPath();c.roundRect(-180,-230,360,460,50);paint('rgba(255,255,255,.75)',12,14);c.save();c.beginPath();c.roundRect(-172,-222,344,444,44);c.clip();c.fillStyle=col;c.fillRect(-180,230-fill*440+6*sin(T*6+x),360,500);c.restore();box(-195,-282,390,64,18,K.ink,0,0);box(-150,-30,300,96,14,'#fff',8,0);tx(lab,0,19,54,{max:270});});};
    const k=js.reduce((s,j)=>s+pr(T,j[0]+.38,.15),0);jar(275,'YOURS',.78-k*.16,0,K.sky);jar(805,T>a.rev?'REVENUE':'THEIRS',.14+k*.17,0,K.mint);
    if(T<a.l1)coin(275,800,110,{eyes:'sad',T,rot:.06*sin(T*9),look:1});js.forEach((j,i)=>{const q=(T-j[0])/.42;if(q<0||q>1)return;coin(mix(275,805,q),mix(790,800,q)-250*sin(q*PI),i?82:110,{eyes:'wow',T,rot:q*6});});if(T>a.rev)burst(T,805,900,a.rev,{v:1000,c:K.ink});tx('→',540,930,150,{sc:1+.15*sin(T*14)});
  }else{bg(T,K.ink,K.inkL,'rays');tx('there\'s a word for it',540,370,92,{c:'#fff',sc:1+.02*sin(T*8)});if(T<a.brk)at(540,860,()=>{box(-430,-130,860,260,30,K.red,12,16);tx('B______E',0,6,150,{c:'#fff',max:780,m:1});},.03*sin(T*46),pop(T,a.its-.08)*(1+.25*cl((T-a.its)/.64)*.4));const d=T-a.brk,g=d>.22?pr(T,a.brk+.22,.35):0;if(d>0)for(const s of[-1,1]){c.save();c.translate(540+s*g*14,860+s*g*52);c.rotate(s*g*.09);c.beginPath();c.moveTo(s*-30,-260);for(let i=0;i<=8;i++)c.lineTo((i&1?34:-34),-260+i*65);c.lineTo(s*700,260);c.lineTo(s*700,-260);c.closePath();c.clip();const k=mix(2.2,.93,pr(T,a.brk,.14));c.scale(k,k);box(-480,-150,960,300,30,K.red,12,0);tx('BREAKAGE',0,6,190,{c:'#fff',max:880});c.restore();}
    if(d>.3){tx('= money they don\'t expect you to use',540,1160,64,{c:'#fff',sc:pop(T,a.brk+.3),max:880});}burst(T,540,860,a.brk+.2,{v:1400,n:40,c:'#fff'});}});
// 7 · $222 millones, en el informe
scene(a.last-.12,'split',(T)=>{const r=T>a.right-.1;bg(T,r?K.pink:K.red,r?K.pinkD:K.redD,r?'dots':'rays');if(!r){rain(T,0,Math.floor(4+22*pr(T,a.n222,1.6)),'coin');tx("last year's total?",540,370,100,{c:'#fff',sh:K.ink,sc:pop(T,a.last-.1)});const q=io(T,a.n222,1.45),s=T>a.n222?'$'+Math.floor(222*q)+'M':'$ ? ? ?';at(540,800,()=>{box(-490,-210,980,410,46,K.ink,0,20);tx(s,0,4,T>a.n222?330:250,{c:T>a.mil?K.pink:'#fff',max:900});},-.03+.01*sin(T*7),(1+.3*Math.exp(-7*Math.max(0,T-a.mil))*(T>a.mil)+.02*q*sin(T*40)*(T<a.mil)));burst(T,540,800,a.mil,{v:1600,n:46,c:'#fff',r:330});
  }else{const q=pr(T,a.right-.05,.4);at(540,865,()=>{box(-400,-400,800,790,16,'#fff',10,18);tx('ANNUAL REPORT',0,-325,56,{m:1});tx('breakage, fiscal 2026',0,-255,38,{m:1});for(let i=0;i<3;i++){c.fillStyle='#D5DEDB';c.fillRect(-340,-205+i*34,i===2?430:680,14);}
      const hl=pr(T,a.right+.25,.35);c.fillStyle=K.pink;c.fillRect(-350,-85,700*hl,90);tx('own stores',-335,-40,40,{m:1,al:'left'});tx('$198.2M',335,-40,46,{m:1,al:'right'});c.fillStyle=K.sky;c.fillRect(-350,30,700*pr(T,a.right+.45,.35),90);tx('licensed stores',-335,75,40,{m:1,al:'left'});tx('$24.0M',335,75,46,{m:1,al:'right'});c.fillStyle=K.ink;c.fillRect(-350,150,700,9);if(T>a.right+.65)tx('= $222.2M',0,245,118,{c:K.red,sc:pop(T,a.right+.65),max:690});},mix(.5,-.025,q)+.008*sin(T*5),mix(.3,1,q)*(1+.03*(T-a.right)));
    if(T>a.rep)stamp(T,'IT\'S PUBLIC',640,395,86,a.rep,{rot:.06});else tx('right there.',540,370,100);}});
// 8 · la buena noticia
scene(a.good-.1,'tear',(T)=>{const y=T>a.that-.05;bg(T,y?K.red:K.sky,y?K.redD:K.skyD,'rays');
  if(!y){tx('good news',540,355,150,{sc:pop(T,a.good)*(1+.03*sin(T*9))});const f=T>a.inus;card(540,870,f?760:620,.04*sin(T*4)+(T-a.good<.5?pr(T,a.good,.5)*6.283:0),{T,face:T>a.dont?'happy':'sleep',label:'U.S. card',amt:'$3.40',s:pop(T,a.good,8,10)});
    if(f){const ms=['JAN','MAR','JUN','SEP','DEC'];at(820,1150,()=>{box(-130,-110,260,230,20,'#fff');c.fillStyle=K.red;c.fillRect(-122,-102,244,62);if(T<a.dont)tx(ms[Math.floor(T*14)%5],0,40,84);else tx('∞',0,35,170,{c:K.red});},.08*sin(T*12),pop(T,a.inus));}
    if(T>a.dont)stamp(T,'NEVER EXPIRES',500,1215,100,a.dont,{f:K.ink,max:800});burst(T,540,900,a.dont,{v:1300});
  }else{const d=T-a.that;tx('still',235,365,120,{c:'#fff',sh:K.ink,sc:pop(T,a.that)});if(T>a.yours)stamp(T,'YOURS',690,365,130,a.yours,{f:K.pink,c:K.ink});const j=Math.abs(sin(d*7));c.beginPath();c.ellipse(540,1262,230*(1-.3*j),28,0,0,7);c.fillStyle='rgba(21,33,31,.3)';c.fill();coin(540,980-j*130,255,{eyes:'happy',T,rot:.12*sin(d*7),sy:1-.06*(1-j)});burst(T,540,900,a.yours,{v:1400,n:40,c:'#fff'});}});
// 9 · California
scene(a.ca-.1,'iris',(T)=>{const k=T>a.incash-.03;bg(T,k?K.mint:K.sky,k?'#2BA57C':K.skyD,k?'rays':'stripes');const s=pop(T,a.ca+.08,8,11);
  at(400,905,()=>{c.beginPath();CAL.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0]*820,p[1]*820));c.closePath();paint(K.red,12,20);eyes(-130,-200,95,k?'happy':'wow',T,1);},.03*sin(T*4),s*(1+.015*sin(T*7)));
  tx('California',540,345,130,{sc:pop(T,a.ca+.1),c:k?'#fff':K.ink});
  if(T>a.if&&!k){card(690+14*cl((T-a.usu)/.9)*sin(T*70),830,470*(1+.16*cl((T-a.usu)/.95)),.07+.03*sin(T*6),{amt:T>a.n15?'$14.99':T>a.if+.3?money(40-25*io(T,a.if+.3,.9)):'$ ?',T,face:'wow',s:pop(T,a.if)});if(T>a.n15)stamp(T,'LESS THAN $15',600,1130,92,a.n15,{f:K.ink,max:720});}
  if(T>a.usu)stamp(T,'usually',830,480,52,a.usu,{f:'#fff',c:K.ink,rot:.07});
  if(k){const d=T-a.incash;for(let i=0;i<10;i++){const g=i*.63+.2,v=pr(T,a.incash,.5);bill(660+cos(g)*340*v,870+sin(g)*290*v,190,g+sin(T*4+i)*.2,v);}stamp(T,'CASH!',660,880,190,a.incash,{f:K.pink,c:K.ink});burst(T,660,880,a.incash,{v:1600,n:46,c:'#fff'});}
});
// 10 · billetera, apps, cajón
scene(a.so-.12,'whip',(T)=>{const d=T>a.kit-.1;if(!d){const p=T>a.app-.08;bg(T,p?K.pink:K.red,p?K.pinkD:K.redD,'check');
    if(!p){tx(T>a.wal?'your wallet':'go check…',540,350,125,{c:'#fff',sh:K.ink,sc:1+.1*Math.exp(-8*Math.max(0,T-a.wal))*(T>a.wal)});const o=pop(T,a.wal,8,11);at(540,960,()=>{for(let i=0;i<4;i++)card(-120+i*75,-70-o*(190-i*35),420,-.2+i*.12,{col:[K.pink,K.sky,'#fff',K.mint][i],label:'gift card',amt:['$3.40','$1.15','$6.02','$0.87'][i],as:.13});box(-330,-130,660,400,46,'#1F7A5C',12,18);c.setLineDash([24,16]);c.lineWidth=6;c.strokeStyle='#CDEBDD';c.beginPath();c.roundRect(-300,-100,600,340,34);c.stroke();c.setLineDash([]);box(190,10,170,110,30,K.ink,0,0);c.beginPath();c.arc(235,65,20,0,7);c.fillStyle=K.pink;c.fill();},.04*sin(T*7),1+.05*sin(T*8)*Math.exp(-3*Math.max(0,T-a.wal)));burst(T,540,760,a.wal,{v:1000,c:'#fff'});}
    else{tx('your apps',540,350,135,{sc:pop(T,a.app-.05)});at(540,910,()=>{box(-235,-420,470,840,62,K.ink,0,20);box(-208,-390,416,780,42,'#fff',0,0);for(let i=0;i<12;i++){const x=-130+(i%3)*130,y=-300+Math.floor(i/3)*150;box(x-48,y-48,96,96,26,[K.red,K.sky,K.mint,K.pink][(i*5)%4],6,0);}for(let i=0;i<3;i++)at(-82+[0,2,1][i]*130,-348+i*150,()=>{c.beginPath();c.arc(0,0,40,0,7);paint(K.red,6,0);tx(['$3','$1','$8'][i],0,2,36,{c:'#fff'});},0,pop(T,a.app+.08+i*.1,9,16));},.06*sin(T*30)*Math.exp(-4*Math.max(0,T-a.app)));}
  }else{bg(T,K.sky,K.skyD,'dots');tx('THAT kitchen drawer',540,350,98,{max:900,sc:pop(T,a.kit-.05)});const o=pr(T,a.dr-.1,.35);at(540,900,()=>{box(-470,-330,940,720,26,'#fff',12,18);box(-420,-280,840,190,16,K.skyD,9,0);box(-70,-205,140,34,16,K.ink,0,0);const y=o*120,s=1+o*.12;at(0,60+y,()=>{if(o>0){box(-440,-190*o,880,200*o+40,10,K.ink,9,0);c.save();c.beginPath();c.rect(-460,-420,920,460);c.clip();for(let i=0;i<5;i++)card(-290+i*145,-60-o*(90+50*rnd(i)),270,-.35+i*.17+.03*sin(T*8+i),{col:[K.pink,K.red,'#fff',K.mint,K.sky][i],label:'',amt:['$2.10','$0.55','$7.25','$1.80','$4.03'][i],as:.19});coin(0,-150*o,100,{eyes:'happy',T});c.restore();}box(-440,-20,880,220,16,K.pink,12,16);box(-90,70,180,42,20,K.ink,0,0);},0,s);},sin(T*40)*.008*(T<a.dr));burst(T,540,860,a.dr,{v:1300});}});
// 11 · pregunta + contador
scene(a.how-.1,'bars',(T)=>{bg(T,K.red,K.redD,'rays');rain(T,0,13,'bill');tx('how much did',540,370,120,{c:'#fff',st:K.ink,sc:pop(T,a.how-.05)});const f=a.how+.64;if(T>f)stamp(T,'YOU FIND?',540,535,155,f,{f:K.pink,c:K.ink,max:820,rot:-.03});
  at(540,905,()=>{box(-460,-190,920,390,40,K.ink,0,20);tx('while you watched, they made',0,-125,42,{m:1,c:K.sky,max:850});tx(money(T*RATE),0,15,175,{c:'#fff',max:840});tx('at last year\'s average pace',0,140,34,{m:1,c:K.sky});},.012*sin(T*6),pop(T,a.how,8,11)*(1+.02*sin(T*10)));
  at(540,1215,()=>{box(-420,-66,840,132,66,'#fff',9,12);tx('Who Pockets That?',0,4,80,{max:760});},0,pop(T,a.how+.9,8,12));burst(T,540,535,f,{v:1400,n:40,c:'#fff'});});
function overlay(T){if(T<a.how-.02){const v=T*RATE,x=70,y=132;box(x,y,560,106,24,K.ink,6,8);c.strokeStyle='#fff';c.lineWidth=4;rr(x,y,560,106,24);c.stroke();c.beginPath();c.arc(x+38,y+53,11+4*sin(T*8),0,7);c.fillStyle=K.red;c.fill();tx('since you',x+68,y+36,27,{m:1,al:'left',c:K.sky});tx('hit play',x+68,y+72,27,{m:1,al:'left',c:K.sky});tx(money(v),x+532,y+55,66,{al:'right',c:'#fff',max:290});}
  subs(T);const src=T<a.say?'Starbucks card breakage · revenue, not profit · FY2026, worldwide':T<a.now?'example: prices are made up':T>a.looks-.25&&T<a.then?'illustration, not real card data':T>=a.ca&&T<a.so?'California Civil Code 1749.5 · some exceptions apply':T>a.its&&T<a.ca?'source: Starbucks 10-K, year ended Sept 27, 2026':T>=a.how?'averaged from $222.2M over 364 days · revenue, not profit':'';
  if(src){const w=tw(src,25,1)+36;c.fillStyle='rgba(255,255,255,.9)';rr(540-w/2,1490,w,44,12);c.fill();tx(src,540,1513,25,{m:1});}}
function coverArt(){const T=1.05;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;bg(T,K.red,K.redD,'rays');rain(T,0,9,'bill');box(50,250,980,330,44,K.ink,0,20);tx('$600,000+',540,385,190,{c:'#fff',max:900});tx('A DAY',540,520,86,{c:K.pink});cup(540,1010,1.45,-.05,{name:'nobody'});stamp(9,'FROM THIS?',540,1450,140,1,{f:K.pink,c:K.ink});}
start();
