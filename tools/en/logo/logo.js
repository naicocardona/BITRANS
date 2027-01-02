// Logo de «Who Pockets That?»: moneda que se asoma de un bolsillo. Lienzo 1080×1080 (se recorta en círculo).
cv.height=1080;
window.__logo=()=>{c.setTransform(1,0,0,1,0,0);c.fillStyle=K.red;c.fillRect(0,0,W,W);c.fillStyle=K.redD;c.save();c.translate(540,470);for(let i=0;i<12;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,1100,i*PI/6,i*PI/6+PI/12);c.fill();}c.restore();
  coin(540,405,232,{t:' ',T:1,col:K.pink});eyes(540,325,265,'happy',1,0);
  const p=()=>{c.beginPath();c.moveTo(235,500);c.lineTo(845,500);c.lineTo(845,760);c.quadraticCurveTo(845,815,800,838);c.lineTo(570,945);c.quadraticCurveTo(540,958,510,945);c.lineTo(280,838);c.quadraticCurveTo(235,815,235,760);c.closePath();};
  c.save();c.translate(12,18);p();c.fillStyle='rgba(21,33,31,.3)';c.fill();c.restore();p();c.fillStyle=K.sky;c.fill();c.lineWidth=26;c.lineJoin='round';c.strokeStyle=K.ink;c.stroke();
  c.fillStyle='#fff';c.fillRect(248,513,584,72);c.fillStyle=K.ink;c.fillRect(235,585,610,18);
  tx('?',540,765,340);return url();};
Promise.all([new FontFace('B','url(bricolage-grotesque-latin-800-normal.woff2)',{weight:'800'}).load().then(x=>document.fonts.add(x))]).then(()=>window.__ready=true);
