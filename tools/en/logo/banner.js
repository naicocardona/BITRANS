// Banner de YouTube 2560×1440; todo lo importante va dentro de la zona segura central (1546×423).
cv.width=2560;cv.height=1440;
window.__logo=()=>{const X=1280,Y=720;c.fillStyle=K.red;c.fillRect(0,0,2560,1440);c.fillStyle=K.redD;c.save();c.translate(X,Y);for(let i=0;i<18;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,1700,i*PI/9,i*PI/9+PI/18);c.fill();}c.restore();
  const P=[[190,250,.3],[520,140,-.4],[930,230,.2],[1420,130,-.2],[1900,240,.35],[2330,170,-.3],[160,760,-.25],[2400,740,.3],[260,1230,.25],[700,1300,-.3],[1180,1230,.2],[1650,1310,-.25],[2090,1220,.3],[2420,1260,-.15]];
  P.forEach((p,i)=>i%3===0?bill(p[0],p[1],230,p[2]):i%3===1?card(p[0],p[1],240,p[2],{amt:['$3.40','$1.15','$6.02','$0.87','$2.10'][(i/3)|0],label:'',as:.2,col:[K.pink,K.sky,'#fff'][i%2]}):coin(p[0],p[1],74,{col:i%2?K.pink:'#fff',rot:p[2]}));
  // bolsillo con moneda
  c.save();c.translate(742,722);c.scale(.4,.4);c.translate(-540,-560);coin(540,405,232,{t:' ',T:1});eyes(540,325,265,'happy',1,1);c.beginPath();c.moveTo(235,500);c.lineTo(845,500);c.lineTo(845,760);c.quadraticCurveTo(845,815,800,838);c.lineTo(570,945);c.quadraticCurveTo(540,958,510,945);c.lineTo(280,838);c.quadraticCurveTo(235,815,235,760);c.closePath();c.fillStyle=K.sky;c.fill();c.lineWidth=26;c.lineJoin='round';c.strokeStyle=K.ink;c.stroke();c.fillStyle='#fff';c.fillRect(248,513,584,72);c.fillStyle=K.ink;c.fillRect(235,585,610,18);tx('?',540,765,340);c.restore();
  box(930,585,1090,190,34,K.ink,0,14);tx('Who Pockets That?',1475,684,126,{c:'#fff',max:1010});
  at(1475,850,()=>{box(-500,-45,1000,90,18,K.pink,7,8);tx('the hidden money in everyday things',0,3,50,{max:940});},-.012);
  return url();};
Promise.all([new FontFace('B','url(bricolage-grotesque-latin-800-normal.woff2)',{weight:'800'}).load(),new FontFace('M','url(space-mono-latin-700-normal.woff2)',{weight:'700'}).load()]).then(f=>{f.forEach(x=>document.fonts.add(x));window.__ready=true});
