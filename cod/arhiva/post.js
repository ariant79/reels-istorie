const PART={
 asteroid(g){disc(g,C.sea);g.fillStyle=C.white;[[8,22],[14,12],[46,9],[50,20],[20,46],[49,42],[9,38]].forEach(p=>g.fillRect(...p,1.6,1.6));g.fillStyle='#8A8074';g.beginPath();g.moveTo(18,24);[[25,14],[37,15],[44,24],[42,36],[33,43],[22,40],[16,32]].forEach(p=>g.lineTo(...p));g.fill();
  g.fillStyle='#5B4636';for(const[x,y,r]of[[27,23,4],[36,31,4.5],[24,34,2.6],[36,20,1.8]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.fillStyle=C.ochre;for(let a=0;a<6.28;a+=.42)g.fillRect(29+Math.cos(a)*24-1,29+Math.sin(a)*9-1,0,0);},
 crema(g){disc(g,C.moss);g.fillStyle=C.linen;g.beginPath();g.roundRect(13,28,32,19,4);g.fill();g.fillStyle=C.ochre;g.beginPath();g.roundRect(11,18,36,10,2);g.fill();g.fillStyle='#5B4636';g.fillRect(11,26,36,2);g.fillStyle=C.red;g.fillRect(27,32,4,12);g.fillRect(23,36,12,4);g.fillStyle=C.white;for(const[x,y]of[[16,11],[42,12],[29,8]]){g.fillRect(x-3,y,7,1.4);g.fillRect(x,y-3,1.4,7)}},
 split(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.blue;g.fillRect(0,0,58,58);poly(g,C.dred,[33,0],[26,10],[34,20],[25,30],[34,40],[26,50],[31,58],[58,58],[58,0]);g.strokeStyle=C.linen;g.lineWidth=3;g.beginPath();[[33,0],[26,10],[34,20],[25,30],[34,40],[26,50],[31,58]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();
  g.fillStyle=C.white;g.font='900 15px AlegS';g.textAlign='center';g.fillText('CZ',14.5,34);g.fillText('SK',44.5,34);g.restore();},
 euro(g){disc(g,C.sea2);g.fillStyle='#8A8074';g.beginPath();g.arc(29,29,22,0,7);g.fill();g.fillStyle=C.ochre;g.beginPath();g.arc(29,29,17.5,0,7);g.fill();g.strokeStyle=C.ink;g.lineWidth=3.6;g.beginPath();g.arc(31,29,9,.75,5.53);g.stroke();g.fillStyle=C.ink;g.fillRect(17,25,14,2.4);g.fillRect(17,30,13,2.4);},
 ue(g){disc(g,C.blue);g.fillStyle=C.ochre;for(let i=0;i<12;i++){const a=i*Math.PI/6-Math.PI/2,x=29+Math.cos(a)*20,y=29+Math.sin(a)*20;poly(g,C.ochre,[x,y-3.6],[x+1.2,y-1.1],[x+3.6,y-1],[x+1.7,y+.8],[x+2.4,y+3.4],[x,y+1.9],[x-2.4,y+3.4],[x-1.7,y+.8],[x-3.6,y-1],[x-1.2,y-1.1])}g.fillStyle=C.white;g.font='900 19px AlegS';g.textAlign='center';g.fillText('20',29,35.5);},
 bariera(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.sea2;g.fillRect(0,0,58,58);g.fillStyle=C.moss;g.fillRect(0,40,58,18);poly(g,'#8A8074',[26,40],[34,40],[50,58],[12,58]);g.fillStyle=C.linen;g.fillRect(29.4,43,1.6,4);g.fillRect(29,50,2.4,6);g.fillStyle=C.ink;g.fillRect(9,28,7,18);g.fillStyle=C.ochre;g.fillRect(9,28,7,3);
  g.translate(12.5,31);g.rotate(-1.0);for(let i=0;i<7;i++){g.fillStyle=i%2?C.white:C.red;g.fillRect(i*6-2,-2.4,6,4.8)}g.restore();}
};
window.poster=()=>{const w=1080,h=1350,K=2;
 const EV=[['1801','asteroid','Este descoperit primul asteroid','Giuseppe Piazzi îl zărește de la Palermo','și îl numește Ceres.'],
 ['1897','crema','Se naște Ana Aslan, la Brăila','Medicul care va crea Gerovitalul,','cunoscut în toată lumea.'],
 ['1993','split','Cehoslovacia se desparte','Pașnic, peste noapte, apar două țări:','Cehia și Slovacia.'],
 ['2002','euro','Euro ajunge în portofele','Bancnotele și monedele intră în circulație','în 12 țări.'],
 ['2007','ue','România intră în UE','Alături de Bulgaria. Astăzi se împlinesc','20 de ani!'],
 ['2025','bariera','Suntem complet în Schengen','Dispar controalele la granițele terestre','cu Ungaria și Bulgaria.']];
 map([790,150,1250]);const[bg,bx]=mk(w*K,h*K);bx.drawImage(cv,0,190,1080,1350,0,0,w*K,h*K);
 const g=bx;g.scale(K,K);
 // panou de panza
 g.save();g.shadowColor='rgba(15,8,4,.6)';g.shadowBlur=50;g.shadowOffsetY=14;g.fillStyle=C.linen;rr(g,30,30,w-60,h-60,14);g.fill();g.restore();
 g.save();rr(g,30,30,w-60,h-60,14);g.clip();g.fillStyle=WEAVE;g.fillRect(30,30,w,h);g.restore();
 g.strokeStyle=C.red;g.lineWidth=4.5;g.lineCap='round';g.setLineDash([14,11]);rr(g,43,43,w-86,h-86,8);g.stroke();g.setLineDash([]);
 const D=(c,x,y)=>g.drawImage(c,x,y,c.width/K,c.height/K);
 sd=7;const band=border(121,15);D(band,540-band.width/4,62);
 T(g,'S-a întâmplat azi',540,206,F(50,700,'italic'),C.ink);
 const dt=gridFrom(172,27,q=>{q.fillStyle=C.red;q.font='900 29px Aleg';q.letterSpacing='1px';const w1=150;q.font='900 41px Aleg';const a=q.measureText('1').width;q.font='900 29px Aleg';const b=q.measureText('IANUARIE').width,x=(172-a-9-b)/2;q.fillText('IANUARIE',x+a+9,24);q.font='900 41px Aleg';q.fillText('1',x,24)},10,[C.red]);D(dt,540-dt.width/4,212);
 const y0=362,rh=148;
 g.strokeStyle=C.red;g.lineWidth=5;g.setLineDash([12,11]);g.beginPath();g.moveTo(140,y0+20);g.lineTo(140,y0+rh*6-30);g.stroke();g.setLineDash([]);
 EV.forEach((e,i)=>{const y=y0+i*rh,cy=y+rh/2-2,hi=e[0]=='2007';
  if(hi){g.save();g.shadowColor='rgba(15,8,4,.45)';g.shadowBlur=22;g.shadowOffsetY=8;g.fillStyle=C.red;rr(g,64,y+2,w-128,rh-8,10);g.fill();g.restore();g.save();rr(g,64,y+2,w-128,rh-8,10);g.clip();g.fillStyle=WEAVE;g.fillRect(60,y,w,rh);g.restore();g.strokeStyle=C.linen;g.lineWidth=3;g.setLineDash([10,8]);rr(g,72,y+10,w-144,rh-24,6);g.stroke();g.setLineDash([])}
  g.fillStyle=C.linen;g.beginPath();g.arc(142,cy,66,0,7);g.fill();
  const a=gridFrom(N,N,PART[e[1]],4.25*1,PAL);g.drawImage(a,142-61.6,cy-61.6,123.2,123.2);
  T(g,e[0],302,cy+25,F(80),hi?C.linen:C.red);
  T(g,e[2],412,cy-22,fit(g,e[2],584,s=>F(s),44),hi?C.white:C.ink,'left');
  T(g,e[3],412,cy+17,F(32,500),hi?C.linen:C.ink,'left');T(g,e[4],412,cy+52,F(32,hi?900:500),hi?C.white:C.ink,'left');
  if(i<5&&!hi&&EV[i+1][0]!='2007'){g.strokeStyle='rgba(35,24,21,.25)';g.lineWidth=2.5;g.setLineDash([7,8]);g.beginPath();g.moveTo(236,y+rh-2);g.lineTo(1000,y+rh-2);g.stroke();g.setLineDash([])}
 });
 T(g,'Pe care nu îl știai?',540,1290,F(31,700,'italic'),C.red);
 return bg.toDataURL('image/png').slice(22)};
