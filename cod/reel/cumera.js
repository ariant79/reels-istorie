// Rubrica „Cum era?”: scene cusute, animate. Se încarcă după solo.js; textele stau în cumera.json.
const GW=184,GH=160,GS=5;
const P2=['#F1E8D4','#231815','#A81E22','#7C1218','#24465A','#3B6479','#D09A35','#6F7F4B','#2F5C86','#FBF6EA','#8A8074','#5B4636','#A9CBD0','#F0C766','#8C5A3C','#C9815F','#B9AE98','#E6D2A8','#9DAA6E','#3A2A20','#EDBE98'].map(h=>({h,r:parseInt(h.slice(1,3),16),g:parseInt(h.slice(3,5),16),b:parseInt(h.slice(5),16)}));
const [lc,lg]=mk(GW,GH),[sc,sg]=mk(GW*GS,GH*GS);
// fiecare cusătură e desenată o singură dată, în 4 nuanțe
const ST=P2.map(p=>[.9,.97,1.03,1.1].map(j=>{const[c,g]=mk(GS,GS);g.lineCap='round';g.fillStyle=shade(p.h,.62*j);g.fillRect(0,0,GS,GS);g.lineWidth=1.9;g.strokeStyle=shade(p.h,.82*j);g.beginPath();g.moveTo(.9,.9);g.lineTo(4.1,4.1);g.stroke();g.strokeStyle=shade(p.h,1.06*j);g.beginPath();g.moveTo(.9,4.1);g.lineTo(4.1,.9);g.stroke();return c}));
const CJ=Array.from({length:GW*GH},()=>Math.floor(rnd()*4)),CR=Array.from({length:GW*GH},()=>rnd());
function el(c,x,y,a,b,r=0){lg.fillStyle=c;lg.beginPath();lg.ellipse(x,y,a,b,r,0,7);lg.fill()}
function bx(c,x,y,w,h){lg.fillStyle=c;lg.fillRect(Math.round(x),Math.round(y),w,h)}
function ln(c,w,...p){lg.strokeStyle=c;lg.lineWidth=w;lg.lineCap='round';lg.lineJoin='round';lg.beginPath();p.forEach((q,i)=>i?lg.lineTo(...q):lg.moveTo(...q));lg.stroke()}
function casa2(x,w,h,z,ac,i){const y=112-h;bx(z,x,y,w,h);bx('#FBF6EA',x-1,y,w+2,3);bx('#FBF6EA',x,y+Math.round(h*.52),w,1);
 if(i%3==0){poly(lg,ac,[x-2,y],[x+5,y-11],[x+w-5,y-11],[x+w+2,y]);bx('#5B4636',x+w-11,y-16,4,7)}else if(i%3==1){lg.fillStyle=ac;lg.beginPath();lg.arc(x+w/2,y,w*.3,Math.PI,0);lg.fill();bx('#F0C766',x+w/2-.5,y-w*.3-5,1,6);bx(ac,x-1,y-2,w+2,2)}else{bx(ac,x-2,y-4,w+4,4);for(let k=0;k<w;k+=5)bx(ac,x+k,y-7,3,3)}
 for(let k=5;k<w-7;k+=11){bx('#FBF6EA',x+k-1,y+7,8,13);bx('#3B6479',x+k,y+8,6,11);bx('#FBF6EA',x+k+3,y+8,1,11)}
 const g=y+Math.round(h*.52)+4;bx('#5B4636',x+4,g+1,8,112-g-1);bx('#F0C766',x+15,g+2,w-20,112-g-7);bx(ac,x+14,g-1,w-18,4);for(let k=0;k<w-18;k+=6)bx('#FBF6EA',x+14+k,g-1,3,4)}
function felinar(x){bx('#231815',x,80,2,36);bx('#231815',x-2,114,6,3);bx('#231815',x-3,70,8,2);bx('#F0C766',x-2,72,6,8);bx('#231815',x-1,80,4,1)}
function cal(x,y,t){const ph=t*7.2,K='#8C5A3C',D='#5B4636',I='#3A2A20',bob=Math.sin(ph*2)*.9;
 const leg=(hx,hy,f,c)=>{const a=Math.sin(f)*.55,b=Math.max(0,Math.cos(f))*.9,L=11,kx=hx-Math.sin(a)*L,ky=hy+Math.cos(a)*L,fx=kx+Math.sin(b-a*.6)*L,fy=ky+Math.cos(b-a*.6)*L;ln(c,4.2,[hx,hy],[kx,ky]);ln(c,3,[kx,ky],[fx,fy]);bx(I,fx-2,fy-1,4,3)};
 y+=bob;leg(x-12,y+5,ph+Math.PI,D);leg(x+14,y+5,ph+.5,D);
 ln(I,3.5,[x+19,y-5],[x+25,y+1+Math.sin(ph)*2],[x+25+Math.sin(ph)*2,y+13]);
 el(K,x,y,20,9.5);el(K,x+12,y-1,9,10);el(K,x-12,y,9,10);
 poly(lg,K,[x-19,y+2],[x-29,y-19],[x-22,y-24],[x-6,y-7]);const n=Math.sin(ph*2+.6)*1.2;
 poly(lg,K,[x-22,y-26+n],[x-31,y-24+n],[x-40,y-13+n],[x-36,y-9+n],[x-25,y-16+n]);poly(lg,K,[x-26,y-25+n],[x-25,y-31+n],[x-21,y-25+n]);
 ln(I,3,[x-22,y-26+n],[x-16,y-18],[x-9,y-9]);bx(I,x-30,y-21+n,2,2);ln('#A81E22',1.6,[x-34,y-20+n],[x-30,y-13+n]);ln('#A81E22',1.6,[x-31,y-24+n],[x-27,y-16+n]);
 leg(x-13,y+6,ph,K);leg(x+13,y+6,ph+.5+Math.PI,K);
 ln('#A81E22',3.4,[x-9,y-10],[x-18,y+6]);ln('#231815',1.5,[x-14,y-1],[x+22,y+1],[x+34,y+5]);bx('#A81E22',x-4,y-10,11,8);bx('#F0C766',x-4,y-3,11,1);
 ln('#231815',1,[x-35,y-12+n],[x-8,y-15],[x+41,y-17])}
function tram(x,y,t){const b=Math.sin(t*5)*.5;y+=b;const roata=(cx)=>{const cy=y+52-b;el('#231815',cx,cy,8,8);el('#8A8074',cx,cy,5.6,5.6);for(let k=0;k<3;k++){const a=-t*6.4+k*Math.PI/3;ln('#231815',1.3,[cx-Math.cos(a)*6,cy-Math.sin(a)*6],[cx+Math.cos(a)*6,cy+Math.sin(a)*6])}el('#F0C766',cx,cy,1.8,1.8)};
 bx('#5B4636',x-3,y+43,100,4);bx('#F1E8D4',x-6,y-3,106,4);bx('#FBF6EA',x+10,y-7,76,4);bx('#A81E22',x-6,y+1,106,2);
 bx('#D09A35',x+14,y+3,72,40);bx('#F0C766',x+14,y+3,72,3);
 for(let k=0;k<4;k++){const wx=x+18+k*17;bx('#5B4636',wx-1,y+8,14,16);bx('#A9CBD0',wx,y+9,12,14);if(k!=2){const c=['#2F5C86','#7C1218','','#6F7F4B'][k];el('#E6D2A8',wx+6,y+15+Math.sin(t*5+k)*.4,2.8,3.4);el(c,wx+6,y+23,5,4);bx(['#231815','#A81E22','','#5B4636'][k],wx+3,y+10,7,2)}bx('#5B4636',wx-1,y+23,14,1)}
 bx('#7C1218',x+14,y+28,72,2);bx('#A81E22',x+14,y+31,72,8);bx('#F0C766',x+14,y+40,72,1);for(let k=0;k<12;k++){bx('#FBF6EA',x+17+k*6,y+34,2,2)}
 bx('#5B4636',x-2,y+3,2,40);bx('#5B4636',x+96,y+3,2,40);bx('#7C1218',x-3,y+28,15,15);bx('#F0C766',x-3,y+28,15,1);bx('#7C1218',x+87,y+30,11,13);
 // vizitiul
 bx('#24465A',x+2,y+16,8,13);el('#E6D2A8',x+6,y+12,3,3.4);bx('#231815',x+2,y+7,8,3);bx('#231815',x+1,y+9,6,1);ln('#24465A',2.6,[x+5,y+19],[x-3,y+21]);
 roata(x+28);roata(x+72)}
function scenaT(t){const v=t*17;bx('#A9CBD0',0,0,GW,GH);lg.globalAlpha=1;el('#F0C766',150,26,10,10);
 const no=(x,y)=>{el('#FBF6EA',x,y,13,4);el('#FBF6EA',x+6,y-3,8,5)};no((20+t*2.2)%220-15,20);no((110+t*2.2)%220-15,34);
 const B=[[44,62,'#E6D2A8','#A81E22'],[38,74,'#C9815F','#3B6479'],[50,56,'#F1E8D4','#7C1218'],[42,68,'#9DAA6E','#7C1218'],[46,78,'#E6D2A8','#2F5C86'],[40,60,'#C9815F','#5B4636']],tot=B.reduce((a,b)=>a+b[0]+4,0);let x=-tot+(v*.55%tot);for(let r=0;r<3;r++)B.forEach((b,i)=>{if(x<GW+5&&x+b[0]>-5)casa2(Math.round(x),b[0],b[1],b[2],b[3],i);x+=b[0]+4});
 bx('#B9AE98',0,112,GW,7);bx('#8A8074',0,119,GW,GH-119);for(let r=0;r<9;r++)for(let k=-1;k<20;k++)bx(r>4?'#5B4636':'#B9AE98',((k*11+(r%2)*5+v*(1+r*.02))%209+209)%209-11,121+r*5,1,4);
 bx('#231815',0,143,GW,1);bx('#F1E8D4',0,142,GW,1);bx('#231815',0,149,GW,1);
 for(let k=0;k<3;k++)felinar(Math.round((k*92+v*.8)%276)-40);
 const inn=(1-out(pg(t,.5,1.9)))*150;lg.fillStyle='#5B4636';lg.fillRect(20+inn,146,160,2);tram(78+inn,90,t);cal(43+inn,118,t);}

// ---- celelalte scene
const CIF={0:['01110','10001','10011','10101','11001','10001','01110'],1:['00100','01100','00100','00100','00100','00100','01110'],2:['01110','10001','00001','00110','01000','10000','11111'],3:['11110','00001','00001','01110','00001','00001','11110'],4:['00010','00110','01010','10010','11111','00010','00010'],5:['11111','10000','11110','00001','00001','10001','01110'],6:['01110','10000','10000','11110','10001','10001','01110'],7:['11111','00001','00010','00100','01000','01000','01000'],8:['01110','10001','10001','01110','10001','10001','01110'],9:['01110','10001','10001','01111','00001','00001','01110']};
const cif=(c,x,y,z,col)=>CIF[c].forEach((r,j)=>[...r].forEach((v,i)=>v=='1'&&bx(col,x+i*z,y+j*z,z,z)));
function scenaCeas(t){// anii se dau înapoi
 bx('#24465A',0,0,GW,GH);for(let k=0;k<26;k++)bx(k%3?'#3B6479':'#F0C766',(k*53)%GW,(k*37)%108,k%3?2:1,k%3?2:1);
 const cx=92,cy=56,k=io(pg(t,.15,2.1)),rot=-k*Math.PI*2*3;
 for(let i=0;i<16;i++){const a=i*Math.PI/8+rot*.12;poly(lg,i%2?'#A81E22':'#D09A35',[cx+Math.cos(a-.15)*50,cy+Math.sin(a-.15)*50],[cx+Math.cos(a+.15)*50,cy+Math.sin(a+.15)*50],[cx+Math.cos(a)*(i%2?66:60),cy+Math.sin(a)*(i%2?66:60)])}
 el('#5B4636',cx,cy,50,50);el('#F0C766',cx,cy,47,47);el('#FBF6EA',cx,cy,43,43);
 for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i%3?37:34;ln(i%3?'#8A8074':'#7C1218',i%3?2:4,[cx+Math.cos(a)*l,cy+Math.sin(a)*l],[cx+Math.cos(a)*40,cy+Math.sin(a)*40])}
 const h=(a,l,w,c)=>ln(c,w,[cx-Math.cos(a)*6,cy-Math.sin(a)*6],[cx+Math.cos(a)*l,cy+Math.sin(a)*l]);h(-2.5+rot/3,21,5,'#231815');h(-.95+rot*2,33,3.4,'#A81E22');el('#231815',cx,cy,4,4);
 bx('#7C1218',18,110,148,50);bx('#F1E8D4',20,112,144,46);for(let x=22;x<162;x+=4){bx('#A81E22',x,113,2,1);bx('#A81E22',x,156,2,1)}
 String(2027-Math.round(100*k)).split('').forEach((c,i)=>cif(c,28+i*34,117,5,'#A81E22'))}
function colib(x,y,s=1){bx('#FBF6EA',x,y,38,20);bx('#2F5C86',x,y+17,38,3);poly(lg,'#D09A35',[x-5,y+1],[x+6,y-16],[x+32,y-16],[x+43,y+1]);poly(lg,'#8C5A3C',[x-5,y+1],[x-4,y-1],[x+42,y-1],[x+43,y+1]);for(let k=0;k<6;k++)bx('#8C5A3C',x+5+k*5,y-13+(k%2)*5,1,6);bx('#5B4636',x+15,y+4,8,16);bx('#2F5C86',x+4,y+5,8,8);bx('#F0C766',x+5,y+6,6,6);bx('#2F5C86',x+7.6,y+6,1,6);bx('#2F5C86',x+27,y+5,8,8);bx('#F0C766',x+28,y+6,6,6);bx('#2F5C86',x+31,y+6,1,6);bx('#5B4636',x+25,y-22,5,9)}
function fum(x,y,t,o){for(let k=0;k<5;k++){const u=((t*.33+k/5+o)%1);el('#F1E8D4',x+Math.sin(u*6+o*9)*3+u*9,y-u*30,1.6+u*3.6,1.4+u*2.8)}}
function gaina(x,y,t,c){const d=Math.max(0,Math.sin(t*4.4));el(c,x,y,4.5,3.4);poly(lg,c,[x+3,y],[x+8,y-5],[x+6,y+1]);el(c,x-5,y-3+d*5,2,2);bx('#A81E22',x-6,y-6+d*5,2,1);bx('#D09A35',x-8,y-3+d*5,2,1);bx('#D09A35',x,y+3,1,3);bx('#D09A35',x+2,y+3,1,3)}
function scenaSat(t){bx('#A9CBD0',0,0,GW,GH);el('#F0C766',34,27,11,11);el('#FBF6EA',(70+t*3),22,13,4);el('#FBF6EA',(76+t*3),19,8,5);el('#FBF6EA',(146+t*2),36,11,3.5);
 poly(lg,'#3B6479',[-5,92],[28,48],[52,76],[86,38],[122,80],[150,54],[190,90]);poly(lg,'#FBF6EA',[86,38],[78,47],[84,45],[88,49],[95,48]);poly(lg,'#FBF6EA',[28,48],[22,56],[28,54],[33,55]);
 el('#9DAA6E',30,112,80,36);el('#9DAA6E',150,116,80,38);el('#6F7F4B',90,140,150,42);
 fum(37,62,t,0);fum(127,58,t,.4);fum(165,77,t,.7);colib(10,84);colib(100,80);colib(138,99);
 // biserica de lemn
 bx('#5B4636',63,84,20,18);poly(lg,'#3A2A20',[60,85],[66,72],[80,72],[86,85]);bx('#5B4636',69,62,8,12);poly(lg,'#3A2A20',[67,62],[73,42],[79,62]);bx('#F0C766',72.6,37,1,6);bx('#F0C766',71,39,4,1);bx('#F0C766',71,90,4,6);
 // fântâna cu cumpănă
 const q=Math.sin(t*1.9)*.16;bx('#5B4636',55,92,3,34);const P=[56.5,93],A=[P[0]-Math.cos(.35+q)*25,P[1]-Math.sin(.35+q)*25],Bp=[P[0]+Math.cos(.35+q)*18,P[1]+Math.sin(.35+q)*18];ln('#5B4636',2.4,A,Bp);el('#8A8074',Bp[0],Bp[1],3.4,3);ln('#231815',1,A,[A[0],114+q*40]);bx('#8C5A3C',A[0]-3,113+q*40,6,6);bx('#8A8074',A[0]-9,119,19,10);bx('#B9AE98',A[0]-10,117.5,21,3);
 for(let x=0;x<GW;x+=7)bx('#8C5A3C',x,126,2,9);bx('#8C5A3C',0,128,GW,1);
 lg.fillStyle='#C9815F';lg.fillRect(0,137,GW,23);lg.fillStyle='#D09A35';for(let k=0;k<16;k++)lg.fillRect((k*29)%GW,140+(k*7)%18,7,1);
 gaina(20,141,t,'#FBF6EA');gaina(36,145,t+.7,'#8C5A3C');
 // căruța cu fân
 const x=168-t*25;lg.save();lg.translate(x,0);el('#F0C766',62,106,30,13);el('#D09A35',58,111,28,9);for(let k=0;k<9;k++)ln('#8C5A3C',1,[38+k*6,110],[41+k*6,101]);poly(lg,'#8C5A3C',[33,114],[93,114],[89,127],[37,127]);bx('#A81E22',34,117,57,2);
 bx('#FBF6EA',39,92,8,13);el('#E6D2A8',43,88,3.2,3.6);bx('#231815',39,81,8,5);ln('#FBF6EA',2.6,[42,95],[33,100]);
 for(const r of[47,80]){el('#3A2A20',r,133,10,10);el('#C9815F',r,133,7.4,7.4);for(let k=0;k<4;k++){const a=-t*2.6+k*Math.PI/4;ln('#3A2A20',1.4,[r-Math.cos(a)*8,133-Math.sin(a)*8],[r+Math.cos(a)*8,133+Math.sin(a)*8])}el('#3A2A20',r,133,2,2)}
 lg.restore();cal(x+2,116,t*.8)}
function franz(x,y,a=15,b=7){el('#5B4636',x,y+1.4,a,b);el('#8C5A3C',x,y,a,b);el('#D09A35',x,y-1,a-1,b-1.6);for(const d of[-.5,0,.5])ln('#F0C766',1.8,[x+d*a-1.5,y+b*.25],[x+d*a+2,y-b*.55])}
function scenaPaine(t){bx('#E6D2A8',0,0,GW,GH);for(let x=0;x<GW;x+=12)bx('#F1E8D4',x,0,6,104);
 bx('#7C1218',0,0,GW,9);for(let k=0;k<12;k++){bx(k%2?'#FBF6EA':'#A81E22',k*16,8,16,9);el(k%2?'#FBF6EA':'#A81E22',k*16+8,17,8,4)}
 for(const y of[46,74]){bx('#5B4636',8,y,62,3);bx('#3A2A20',8,y+3,62,1);bx('#5B4636',118,y,60,3);bx('#3A2A20',118,y+3,60,1)}
 for(const x of[22,52])for(const y of[39,67])franz(x,y,13,6.5);franz(134,39,13,6.5);franz(163,39,13,6.5);franz(134,67,13,6.5);el('#D09A35',163,64,10,9);el('#F0C766',163,61,6,4);
 // brutarul
 const b=Math.sin(t*2.6),s=b*.8;poly(lg,'#FBF6EA',[78,106],[80,66],[88,60],[102,60],[110,66],[112,106]);poly(lg,'#3B6479',[86,106],[87,74],[103,74],[104,106]);el('#E6D2A8',95,50+s*.5,7.5,8.5);el('#C9815F',95,50+s*.5,6.4,7.6);bx('#3A2A20',90,53+s*.5,10,2);el('#FBF6EA',95,37+s*.5,11,6);bx('#FBF6EA',88,38+s*.5,15,7);bx('#B9AE98',88,44+s*.5,15,1);
 // tejgheaua
 bx('#8C5A3C',0,106,GW,54);bx('#5B4636',0,104,GW,5);for(let x=8;x<GW;x+=34){bx('#5B4636',x,114,26,40);bx('#8C5A3C',x+2,116,22,36)}
 // pâinea aburindă
 const u=out(pg(t,.3,.9)),py=96-(1-u)*22;ln('#FBF6EA',6,[82,70],[74,82],[80,py-3]);ln('#FBF6EA',6,[108,70],[116,82],[110,py-3]);franz(95,py,21,9);
 for(let k=0;k<3;k++){const q=(t*.5+k/3)%1;ln('#FBF6EA',2.2,[82+k*13+Math.sin(q*7)*2,84-q*16],[84+k*13+Math.sin(q*7+1)*2,78-q*16])}
 // nouă monede de un leu
 for(let k=0;k<9;k++){const a=.75+k*.16,z=pg(t,a,a+.22);if(z<=0)continue;const y=136-(1-z)*(1-z)*60-Math.sin(z*Math.PI)*3,x=20+k*18;el('#3A2A20',x,y+1.5,7.8,7.8);el('#D09A35',x,y,7.8,7.8);el('#F0C766',x,y,6,6);bx('#8C5A3C',x-.5,y-4,2,8);bx('#8C5A3C',x-2,y-3,2,2);bx('#8C5A3C',x-2,y+3,5,1)}}
function scenaRadio(t){bx('#5B4636',0,0,GW,GH);bx('#3B6479',0,0,GW,112);for(let x=4;x<GW;x+=16)for(let y=6;y<108;y+=14)bx('#2F5C86',x+(y%4?8:0),y,3,3);
 const f=Math.sin(t*9)*.7+Math.sin(t*5.3)*.7;el('#8C5A3C',88,66,50+f,42+f);el('#C9815F',88,68,37+f,31+f);el('#F0C766',88,72,22+f,19+f);
 // fereastra cu ninsoare
 bx('#3A2A20',10,16,42,50);bx('#24465A',13,19,36,44);for(let k=0;k<22;k++)bx('#FBF6EA',14+((k*17+Math.sin(t*1.5+k)*3+34)%34),19+((k*11+t*13)%43),1.4,1.4);bx('#FBF6EA',13,58,36,5);bx('#3A2A20',30,19,2,44);bx('#3A2A20',13,39,36,2);poly(lg,'#A81E22',[7,12],[24,12],[13,40],[7,64]);poly(lg,'#A81E22',[55,12],[38,12],[49,40],[55,64]);bx('#F0C766',5,11,52,2);
 // ștergar și icoană simplă: farfurie cu ștergar
 el('#FBF6EA',160,28,11,11);el('#A81E22',160,28,7,7);el('#FBF6EA',160,28,4,4);poly(lg,'#F1E8D4',[147,20],[152,17],[150,48],[142,48]);poly(lg,'#F1E8D4',[173,20],[168,17],[170,48],[178,48]);for(const x of[143,171])for(const y of[39,43])bx('#A81E22',x,y,6,2);
 bx('#8C5A3C',0,112,GW,48);for(let y=120;y<160;y+=10)bx('#5B4636',0,y,GW,1);
 // masa
 bx('#FBF6EA',44,98,96,6);bx('#FBF6EA',46,103,92,9);for(let x=48;x<136;x+=6){bx('#A81E22',x,107,3,2);bx('#A81E22',x+1,106,1,4)}bx('#3A2A20',52,112,5,34);bx('#3A2A20',127,112,5,34);
 // lampa cu petrol
 bx('#D09A35',80,92,16,6);bx('#D09A35',84,84,8,9);poly(lg,'#FBF6EA',[83,84],[81,72],[85,58],[91,58],[95,72],[93,84]);poly(lg,'#F0C766',[84,82],[88,66+f*1.6],[92,82]);poly(lg,'#C9815F',[86.5,82],[88,74+f],[89.5,82]);
 // locul gol al radioului
 const p=.5+.5*Math.sin(t*4);const col=p>.3?'#FBF6EA':'#F0C766';bx('#3A2A20',105,71,29,27);const d=[];for(let x=106;x<=132;x+=5)d.push([x,97],[x,71]);for(let y=76;y<97;y+=5)d.push([105,y],[133,y]);d.forEach(([x,y])=>bx(col,x,y,3,2));['01110','10001','00001','00110','00100','00000','00100'].forEach((r,j)=>[...r].forEach((v,i)=>v=='1'&&bx('#FBF6EA',115+i*2,78+j*2,2,2)));
 // bunicul, în dreapta, și copilul, în stânga
 const g=Math.sin(t*1.7)*.8;bx('#3A2A20',160,92,4,54);bx('#3A2A20',142,122,22,4);bx('#3A2A20',143,126,3,20);poly(lg,'#F1E8D4',[144,124],[145,94],[151,88],[158,91],[161,124]);poly(lg,'#3A2A20',[150,124],[151,92],[159,92],[162,124]);bx('#F1E8D4',138,120,20,7);bx('#F1E8D4',137,124,6,20);bx('#3A2A20',132,143,11,4);el('#E6D2A8',150,80+g*.5,6.4,7);poly(lg,'#FBF6EA',[144,82+g*.5],[154,82+g*.5],[149,92+g*.5]);poly(lg,'#231815',[142,77+g*.5],[145,65+g*.5],[157,66+g*.5],[158,77+g*.5]);ln('#F1E8D4',4,[150,98],[141,102+g],[134,95+g*2]);
 bx('#3A2A20',20,124,20,4);bx('#3A2A20',21,128,3,18);bx('#3A2A20',36,128,3,18);poly(lg,'#A81E22',[22,125],[24,102],[36,102],[39,125]);el('#E6D2A8',31,94-g*.4,6,6.6);el('#8C5A3C',29,90-g*.4,6.4,4.6);ln('#A81E22',3.6,[33,106],[44,101]);bx('#24465A',34,122,11,5);bx('#24465A',41,125,5,16);bx('#3A2A20',39,141,9,4);
 // pisica
 el('#D09A35',96,147,11,6);el('#D09A35',85,142,5,4.6);poly(lg,'#D09A35',[81,139],[82,133],[85,138]);poly(lg,'#D09A35',[86,138],[89,133],[89,140]);ln('#D09A35',3,[106,147],[114,144],[116+Math.sin(t*3.4)*4,134]);bx('#231815',83,142,1,1);bx('#231815',86,142,1,1);for(const x of[92,97,102])bx('#8C5A3C',x,142,1,6)}
function scenaTram(t){scenaT(t+.6)}
// ---- „Cheia de gât”
function bloc(x,y,w,h,z,t,lum){bx(z,x,y,w,h);bx('#8A8074',x,y-3,w,3);for(let r=0,n=0;y+6+r*17<y+h-10;r++)for(let c=0;x+5+c*17<x+w-9;c++,n++){const a=x+5+c*17,b=y+6+r*17,l=((n*7+r*3)%11)/11<lum;bx('#FBF6EA',a-1,b-1,12,11);bx(l?'#F0C766':'#3B6479',a,b,10,9);bx('#FBF6EA',a+4,b,1,9);if((n+r)%4==1){bx('#B9AE98',a-2,b+6,14,6);bx('#8A8074',a-2,b+6,14,1);for(let k=0;k<3;k++)bx(['#D09A35','#F1E8D4','#C9815F'][k],a+k*4,b+7,3,4)}}}
function cheie(x,y,a,z){lg.save();lg.translate(x,y);lg.rotate(a);lg.scale(z,z);el('#5B4636',0,5.6,6.6,6.4);el('#D09A35',0,5,6.2,6);el('#F0C766',-.6,4.4,4.6,4.4);el('#5B4636',0,2.4,1.7,1.7);lg.fillStyle='#5B4636';lg.fillRect(-2.3,10,5.4,17);lg.fillStyle='#D09A35';lg.fillRect(-2.3,10,4,16);lg.fillStyle='#F0C766';lg.fillRect(-1.2,11,1.2,14);poly(lg,'#D09A35',[1.5,13],[4.4,15],[1.5,17],[4.4,19],[1.5,21],[3.6,23],[1.5,25]);lg.restore()}
function copil(x,y,t,o={}){const z=o.z||1,d=o.dir||1,f=t*(o.v??7),m=o.mers?1:0,bb=m*Math.abs(Math.sin(f))*1.2;lg.save();lg.translate(x,y);lg.scale(z*d,z);lg.translate(0,-bb);
 const pic=(a,c)=>{const q=m*Math.sin(f+a)*.5,kx=Math.sin(q)*8,ky=-16+Math.cos(q)*8,g=m*Math.max(0,Math.cos(f+a))*.8;ln(c,3.4,[0,-17],[kx,ky],[kx-Math.sin(g-q*.4)*8,ky+Math.cos(g-q*.4)*7]);bx('#231815',kx-Math.sin(g-q*.4)*8-2,ky+Math.cos(g-q*.4)*7-1,5.4,2.4)};
 const br=(a,c)=>{const q=m*Math.sin(f+a)*.6;ln(c,3,[0,-31],[Math.sin(q)*6+1,-25],[Math.sin(q)*9+3,-19]);el('#EDBE98',Math.sin(q)*9+3,-18,1.7,1.7)};
 if(o.brate==null)br(0,shade(o.c||'#2F5C86',.7));pic(Math.PI,'#24465A');pic(0,o.p||'#24465A');
 if(o.ghiozdan){bx('#7C1218',-11,-33,8,14);bx('#A81E22',-11,-33,8,6);bx('#F0C766',-8,-28,2,2)}
 poly(lg,o.c||'#2F5C86',[-5,-34],[5,-34],[6,-16],[-6,-16]);if(o.fusta)poly(lg,o.fusta,[-5,-22],[5,-22],[8,-12],[-8,-12]);bx('#FBF6EA',-3,-35,6,2);
 el('#EDBE98',1,-41,6,6.6);el(o.par||'#5B4636',-.6,-44.4,6.6,4.6);if(o.coada){ln(o.par||'#5B4636',2.6,[-6,-42],[-9,-36+Math.sin(f)*1.5]);bx('#A81E22',-8,-43,3,2)}
 bx('#231815',4,-41,1.2,1.4);if(o.brate==null)br(Math.PI,o.c||'#2F5C86');
 if(o.cheie){const q=m?Math.sin(f*1)*.5:Math.sin(t*2)*.12;ln('#A81E22',1,[-1,-34],[3+q*3,-27]);cheie(3+q*3,-28,q,.42)}lg.restore()}
function scenaGat(t){bx('#3B6479',0,0,GW,GH);for(let r=0;r<9;r++)for(let c=0;c<9;c++){const a=c*22-6,b=r*21-5,on=((r*5+c*7)%9)<3||((r*3+c*11)%13)==Math.floor(t*2.2+.3)%13;bx('#2F5C86',a-2,b-2,18,17);bx(on?'#F0C766':'#24465A',a,b,14,13);bx('#2F5C86',a+6,b,2,13)}
 const s=Math.sin(t*2.6),h=Math.sin(t*1.3)*1.2;
 poly(lg,'#24465A',[30,162],[36,112],[56,97],[128,97],[148,112],[154,162]);for(let k=0;k<3;k++)bx('#2F5C86',50+k*38,118,1,44);
 bx('#EDBE98',82,80,20,20);poly(lg,'#FBF6EA',[62,96],[92,110],[88,120],[58,108]);poly(lg,'#FBF6EA',[122,96],[92,110],[96,120],[126,108]);
 el('#C9815F',66+h,54,5,7);el('#C9815F',118+h,54,5,7);el('#EDBE98',92+h,54,26,30);
 lg.fillStyle='#5B4636';lg.beginPath();lg.ellipse(92+h,40,28,23,0,Math.PI,0);lg.fill();poly(lg,'#5B4636',[64+h,40],[120+h,40],[116+h,50],[104+h,42],[92+h,47],[78+h,42],[67+h,50]);bx('#8C5A3C',78+h,24,18,2);
 const cl2=(t%2.3)>2.12;for(const x of[81,103]){if(cl2)bx('#231815',x-3+h,58,7,1);else{el('#231815',x+h,58,3,3.8);bx('#FBF6EA',x+h,56,2,2)}el('#C9815F',x+(x<92?-5:5)+h,67,4,2.6)}bx('#C9815F',91+h,62,3,3);lg.strokeStyle='#7C1218';lg.lineWidth=2;lg.beginPath();lg.arc(92+h,68,7,.35,Math.PI-.35);lg.stroke();
 const kx=92+s*7,ky=112;ln('#7C1218',2.6,[74,90],[kx,ky]);ln('#7C1218',2.6,[110,90],[kx,ky]);ln('#F1E8D4',1,[75,91],[kx,ky]);ln('#F1E8D4',1,[109,91],[kx,ky]);cheie(kx,ky-3,-s*.28,1.75)}
function cartier(t,v){bx('#A9CBD0',0,0,GW,GH);el('#F0C766',156,20,10,10);el('#FBF6EA',(30+t*3),18,13,4);el('#FBF6EA',(36+t*3),15,8,5);
 const B=[[58,86,'#B9AE98'],[75,104,'#E6D2A8'],[58,72,'#C9815F'],[75,94,'#B9AE98']],tot=B.reduce((a,b)=>a+b[0]+7,0);let x=-(v%tot);for(let r=0;r<2;r++)for(const b of B){if(x<GW&&x+b[0]>0)bloc(Math.round(x),118-b[1],b[0],b[1],b[2],t,.12);x+=b[0]+7}}
function scenaUnif(t){const v=t*21;cartier(t,v*.45);bx('#6F7F4B',0,118,GW,12);for(let k=0;k<9;k++){const a=((k*27-v*.9)%243+243)%243-20;el('#9DAA6E',a,119,9,6);el('#6F7F4B',a+5,121,7,5)}
 for(let k=0;k<3;k++){const a=((k*88-v*.9)%264+264)%264-30;bx('#5B4636',a,84,3,40);el('#6F7F4B',a+1,80,13,14);el('#9DAA6E',a-2,76,8,8)}
 bx('#B9AE98',0,130,GW,18);bx('#F1E8D4',0,130,GW,1);for(let k=0;k<11;k++)bx('#8A8074',((k*20-v)%220+220)%220-10,131,1,17);bx('#8A8074',0,148,GW,12);bx('#5B4636',0,148,GW,2);
 copil(122,136,t+.35,{z:1.35,mers:1,c:'#A81E22',fusta:'#24465A',coada:1,par:'#8C5A3C',p:'#FBF6EA',ghiozdan:1,cheie:1});copil(66,144,t,{z:2.05,mers:1,ghiozdan:1,cheie:1})}
function scenaBuc(t){bx('#E6D2A8',0,0,GW,GH);for(let y=58;y<118;y+=10)for(let x=0;x<GW;x+=10)bx((x+y)/10%2<1?'#A9CBD0':'#F1E8D4',x,y,9,9);bx('#3B6479',0,55,GW,2);
 // usa prin care intra copilul
 const k=out(pg(t,.35,1)),w=Math.round(30-k*19);bx('#5B4636',6,26,38,94);bx('#24465A',9,29,32,91);bx('#8C5A3C',9,29,w,91);bx('#5B4636',11,35,Math.max(1,w-5),34);bx('#5B4636',11,76,Math.max(1,w-5),38);bx('#F0C766',9+w-3,72,2,3);
 // ceas de perete, arata ca timpul trece
 el('#5B4636',70,28,13,13);el('#FBF6EA',70,28,10.5,10.5);ln('#231815',2,[70,28],[70+Math.cos(t*.5-1.2)*6,28+Math.sin(t*.5-1.2)*6]);ln('#A81E22',1.5,[70,28],[70+Math.cos(t*6)*8.5,28+Math.sin(t*6)*8.5]);
 // fereastra cu bloc
 bx('#FBF6EA',96,12,40,38);bx(t<1.9?'#A9CBD0':t<2.7?'#C9815F':'#24465A',99,15,34,32);bloc(108,26,24,21,'#B9AE98',t,t<2.7?.1:.9);bx('#FBF6EA',115,15,2,32);poly(lg,'#A81E22',[95,12],[108,12],[98,42],[95,46]);poly(lg,'#A81E22',[137,12],[124,12],[134,42],[137,46]);
 // aragazul
 bx('#FBF6EA',140,84,40,38);bx('#B9AE98',140,84,40,2);bx('#3A2A20',145,97,30,18);bx('#5B4636',147,99,26,14);for(let q=0;q<4;q++)bx('#231815',145+q*9,89,4,4);bx('#231815',142,82,36,2);
 bx('#A81E22',147,62,22,17);bx('#7C1218',147,75,22,4);bx('#FBF6EA',150,67,3,3);bx('#FBF6EA',157,67,3,3);bx('#FBF6EA',164,67,3,3);bx('#231815',143,66,4,3);bx('#231815',169,66,4,3);const j=0;bx('#7C1218',146,59-j,24,3);bx('#231815',156,56-j,4,3);
 bx('#8C5A3C',0,122,GW,38);for(let y=130;y<160;y+=9)bx('#5B4636',0,y,GW,1);
 // masa goala, doua scaune goale
 bx('#FBF6EA',74,104,58,5);for(let x=76;x<130;x+=6)bx('#A81E22',x,106,3,2);bx('#5B4636',78,109,4,36);bx('#5B4636',124,109,4,36);el('#F1E8D4',102,102,10,2.6);el('#A9CBD0',102,101.4,6,1.4);ln('#8A8074',1.4,[116,102],[124,102]);poly(lg,'#FBF6EA',[82,103],[84,95],[93,95],[92,103]);bx('#8A8074',85,97,6,1);bx('#8A8074',85,99,5,1);
 for(const x of[62,138]){const e=x<100?-1:1;bx('#3A2A20',x+e*6,100,3,46);bx('#3A2A20',x-7,124,16,3);bx('#3A2A20',x-e*6,127,3,19)}
 const p=io(pg(t,.7,2));copil(26+p*20,150,t,{z:1.45,mers:p>0&&p<1,ghiozdan:1,cheie:1})}
function scenaJoaca(t){cartier(t,40);bx('#6F7F4B',0,112,GW,48);el('#9DAA6E',40,150,70,18);el('#9DAA6E',160,156,60,16);for(let k=0;k<14;k++)bx('#9DAA6E',(k*31)%GW,118+(k*13)%38,3,1);
 // bara de batut covoare
 bx('#5B4636',108,64,4,70);bx('#5B4636',168,64,4,70);bx('#3A2A20',104,62,72,4);
 poly(lg,'#7C1218',[148,64],[165,64],[165,104],[148,104]);for(let y=68;y<102;y+=9){bx('#F0C766',150,y,13,2);bx('#FBF6EA',155,y+4,3,3)}bx('#F1E8D4',148,103,17,2);
 // fata atarnata cu capul in jos
 const a=Math.sin(t*3)*.42;lg.save();lg.translate(127,65);lg.rotate(a);ln('#24465A',4,[-3,-1],[-3,9],[-1,18]);ln('#24465A',4,[4,-1],[4,9],[2,18]);poly(lg,'#D09A35',[-5,16],[6,16],[5,34],[-4,34]);ln('#D09A35',3,[-3,31],[-9,42]);ln('#D09A35',3,[4,31],[10,42]);el('#EDBE98',.5,40,5.6,6);el('#8C5A3C',.5,43.5,6,3.8);ln('#8C5A3C',2.4,[-3,45],[-5,54]);ln('#8C5A3C',2.4,[4,45],[6,54]);ln('#A81E22',1,[1,34],[8,44]);cheie(8,43,-a*1.3,.42);lg.restore();
 // elasticul
 const q=Math.abs(Math.sin(t*4.2)),y0=136-q*15;copil(16,146,0,{z:1.15,c:'#D09A35',par:'#231815'});copil(92,146,0,{z:1.15,dir:-1,c:'#C9815F',fusta:'#7C1218',coada:1,p:'#FBF6EA'});
 const e=q<.25?5:0;ln('#FBF6EA',1.6,[16,136],[53,136+e],[90,136]);ln('#FBF6EA',1.6,[16,141],[53,141+e*.6],[90,141]);
 el('#5B4636',53,148,9-q*3,2);lg.save();lg.translate(53,y0+10);copil(0,0,t*.9,{z:1.3,mers:1,v:13,c:'#A81E22',fusta:'#2F5C86',coada:1,par:'#5B4636',p:'#FBF6EA',cheie:1});lg.restore()}
function scenaPierdut(t){const n=pg(t,.3,3.6);bx('#24465A',0,0,GW,GH);for(let k=0;k<20;k++)bx('#F1E8D4',(k*47)%GW,(k*19)%60,1,1);el('#FBF6EA',20,18,8,8);el('#24465A',24,16,7,7);
 bloc(-6,44,40,80,'#3B6479',t,.1+n*.6);bloc(150,36,44,88,'#3B6479',t,.1+n*.7);
 bx('#8A8074',36,6,112,118);for(let r=0;r<3;r++)for(let c=0;c<5;c++){const on=((r*5+c*3)%15)/15<n*.85;const a=42+c*21,b=12+r*21;bx('#B9AE98',a-1,b-1,16,14);bx(on?'#F0C766':'#24465A',a,b,14,12);bx('#B9AE98',a+6,b,1,12)}
 bx('#5B4636',66,76,52,4);bx('#B9AE98',64,72,56,4);bx('#3A2A20',72,80,40,44);bx('#5B4636',74,82,17,42);bx('#5B4636',93,82,17,42);bx('#3B6479',77,86,11,22);bx('#3B6479',96,86,11,22);bx('#F0C766',89,104,2,4);bx('#F0C766',93,104,2,4);el('#F0C766',92,69,4,3);
 bx('#5B4636',0,124,GW,36);bx('#B9AE98',58,122,68,8);bx('#8A8074',58,129,68,1);bx('#B9AE98',50,130,84,9);bx('#8A8074',50,138,84,2);
 // copilul asezat, cauta cheia la gat
 const h=Math.sin(t*1.6)*.8,x=92,g=Math.sin(t*3)*1;lg.save();lg.translate(x,131);lg.scale(1.5,1.5);bx('#7C1218',-20,-10,10,12);bx('#A81E22',-20,-10,10,5);ln('#24465A',4.4,[-3,-3],[-7,-9],[-7,4]);ln('#24465A',4.4,[3,-3],[7,-9],[7,4]);bx('#231815',-10,3,6,2.6);bx('#231815',4,3,6,2.6);poly(lg,'#2F5C86',[-6,-22],[6,-22],[7,-2],[-7,-2]);bx('#FBF6EA',-4,-23,8,2);
 ln('#2F5C86',3.2,[-6,-20],[-9,-13],[-3,-17+g]);ln('#2F5C86',3.2,[6,-20],[10,-13],[7,-8]);el('#EDBE98',-2,-17+g,1.8,1.8);el('#EDBE98',h,-29,6.6,7);el('#5B4636',h,-32.6,7.2,4.8);bx('#231815',-3+h,-28,1.4,1.6);bx('#231815',2+h,-28,1.4,1.6);{const z=pg(t,2.5,2.9);ln('#A81E22',.8,[-1.8+h,-24.2-z*.5],[h,-24.8+z*1.4],[1.8+h,-24.2-z*.5])}lg.restore();
 // pisica vine langa el, apoi apar parintii
 const c=132-out(pg(t,.6,2))*6;el('#D09A35',c+8,136,8,5);el('#D09A35',c,131,4,3.8);poly(lg,'#D09A35',[c-3,129],[c-2,124],[c,128]);poly(lg,'#D09A35',[c+1,128],[c+3,124],[c+4,129]);ln('#D09A35',2.4,[c+15,137],[c+20,132],[c+20+Math.sin(t*4)*3,126]);
 const p=io(pg(t,.9,2.9));if(p>0){const px=206-p*50;copil(px,154,t,{z:1.75,dir:-1,mers:p<1,c:'#5B4636',p:'#231815',par:'#231815',v:6});copil(px+17,155,t+.3,{z:1.6,dir:-1,mers:p<1,c:'#7C1218',fusta:'#7C1218',par:'#8C5A3C',p:'#E6D2A8',v:6})}}
// ---- „Ce e asta?”: fierul cu cărbuni. Vârful e spre stânga.
function fier(x,y,z,t,o={}){const S=o.sil,c=(a,b='#231815')=>S?b:a,g=.5+.5*Math.sin(t*7),J=g>.5?'#F0C766':'#D09A35';lg.save();lg.translate(x,y);lg.rotate(o.a||0);lg.scale(z,z);
 const capac=()=>{lg.save();lg.translate(22,-17);lg.rotate(o.cap||0);lg.translate(-22,17);poly(lg,c('#5B4636'),[-22,-17],[23,-17],[22,-21],[-17,-21]);for(let k=0;k<9;k++)poly(lg,c('#5B4636'),[-20+k*4.8,-17],[-15.2+k*4.8,-17],[-17.6+k*4.8,-14]);
  ln(c('#8A8074'),2.6,[-9,-21],[-9,-33]);ln(c('#8A8074'),2.6,[15,-21],[15,-33]);ln(c('#8C5A3C'),6,[-10,-34],[16,-34]);if(!S)ln('#C9815F',1.6,[-9,-35.4],[15,-35.4]);
  ln(c('#3A2A20'),6.5,[-17,-20],[-18,-30]);ln(c('#3A2A20'),6.5,[-18,-30],[-25,-36]);el(c('#231815'),-27,-37.5,3.4,4.2,.8);lg.restore()};
 if(o.cap){bx('#A81E22',-19,-22,40,6);for(let k=0;k<9;k++)el(['#D09A35','#A81E22','#F0C766','#7C1218'][(k+Math.floor(t*6))%4],-16+k*4.3,-20+(k%2)*2,3.4,3);for(let k=0;k<4;k++)poly(lg,k%2?'#D09A35':'#F0C766',[-14+k*9,-20],[-10+k*9,-29-3*Math.sin(t*9+k*2)],[-6+k*9,-20])}
 poly(lg,c('#3A2A20'),[-30,0],[-22,-17],[23,-17],[23,0]);poly(lg,c('#8A8074'),[-33,0],[24,0],[24,4],[-34,4]);if(!S){bx('#5B4636',-19,-16,41,2)}
 for(const q of[-13,0,13]){el('#231815',q,-7.5,3.8,3);el(J,q,-7.5,2.9,2.2)}
 if(!S){poly(lg,'#D09A35',[-27,-8],[-24,-14],[-22,-9]);}capac();lg.restore()}
function fumC(x,y,t,d=-1,n=6,h=44){for(let k=0;k<n;k++){const u=(t*.45+k/n)%1;el(k%2?'#B9AE98':'#F1E8D4',x+d*u*16+Math.sin(u*6+k)*2.5,y-u*h,2+u*6,1.8+u*5)}}
function scenaGhici(t){bx('#24465A',0,0,GW,GH);const f=Math.sin(t*7)*1.4;el('#3B6479',92,84,84+f,66+f);el('#8C5A3C',92,92,62+f,48+f);el('#C9815F',92,98,46+f,34+f);bx('#3A2A20',0,128,GW,32);bx('#5B4636',0,128,GW,3);for(let k=0;k<5;k++)bx('#231815',k*40+8,136,26,1);
 fumC(32,33,t,-1,6,34);fumC(34,35,t+.5,1,4,30);fier(98,122,2.25,t,{sil:1});const b=Math.abs(Math.sin(t*3))*3;['01110','10001','00001','00110','00100','00000','00100'].forEach((r,j)=>[...r].forEach((v,i)=>v=='1'&&bx('#F0C766',146+i*5,12+j*5-b,5,5)))}
function scenaLeagan(t){bx('#A9CBD0',0,0,GW,GH);el('#F0C766',158,24,10,10);el('#FBF6EA',(24+t*3),20,13,4);poly(lg,'#9DAA6E',[-5,110],[40,70],[90,104],[140,74],[190,108],[190,130],[-5,130]);colib(128,86);fum(154,64,t,.2);bx('#6F7F4B',0,112,GW,48);for(let k=0;k<12;k++)bx('#9DAA6E',(k*37)%GW,118+(k*11)%38,4,1);
 // sfoara cu rufe
 ln('#3A2A20',1,[0,52],[60,58],[118,50]);for(const[q,z]of[[10,'#FBF6EA'],[34,'#A9CBD0'],[88,'#FBF6EA']]){const w=Math.sin(t*2+q)*2;poly(lg,z=='#A9CBD0'?'#2F5C86':z,[q,54],[q+17,55],[q+17+w,80],[q+w,80]);bx('#A81E22',q+4+w*.5,74,9,2)}
 const a=Math.sin(t*3.2)*.95,x=70,y=152;
 poly(lg,'#7C1218',[x-8,y-44],[x+8,y-44],[x+17,y],[x-17,y]);bx('#F1E8D4',x-9,y-38,14,32);for(let k=0;k<4;k++)bx('#A81E22',x-8+k*3.4,y-14,2,2);bx('#231815',x-9,y-1,8,3);bx('#231815',x+3,y-1,8,3);poly(lg,'#FBF6EA',[x-9,y-72],[x+9,y-72],[x+9,y-43],[x-9,y-43]);bx('#A81E22',x-9,y-45,18,3);el('#EDBE98',x+2,y-82,8,9);el('#A81E22',x-1,y-86,10,8);poly(lg,'#A81E22',[x-10,y-86],[x-3,y-74],[x-11,y-68]);bx('#231815',x+7,y-83,2,2);
 const sx=x+5,sy=y-68,hx=sx+Math.sin(a)*27,hy=sy+Math.cos(a)*27;ln('#FBF6EA',6,[sx,sy],[hx,hy]);el('#EDBE98',hx,hy,3,3);
 for(let k=0;k<9;k++){const u=(t*.9+k/9)%1,q=a-Math.cos(t*3.2)*.22*(k%5);bx(k%2?'#F0C766':'#D09A35',sx+Math.sin(q)*52+(k%3-1)*4,sy+Math.cos(q)*52+u*10,2,2)}
 lg.save();lg.translate(hx,hy);lg.rotate(-a);lg.translate(-2,26);fier(0,0,.78,t,{sil:1});lg.restore()}
function scenaJar(t){bx('#E6D2A8',0,0,GW,GH);for(let y=8;y<112;y+=14)for(let x=(y%28?6:13);x<GW;x+=14){bx('#D09A35',x,y,2,2);bx('#C9815F',x+1,y+5,1,1)}bx('#8C5A3C',0,122,GW,38);bx('#5B4636',0,120,GW,4);poly(lg,'#FBF6EA',[16,122],[168,122],[178,146],[6,146]);for(let k=0;k<20;k++)bx('#A81E22',10+k*8.2,141,4,2);
 const o=back(pg(t,.5,1.15))*(1-0*t),f=Math.sin(t*8)*1.5;if(o>0){el('#F0C766',86,76,(38+f)*o,(26+f)*o);}fier(90,128,2.1,t,{cap:Math.max(.001,o*.95)});if(t>.9)for(let k=0;k<7;k++){const u=(t*.7+k/7)%1;bx(k%2?'#D09A35':'#A81E22',58+k*9+Math.sin(u*7+k)*4,84-u*58,2,2)}}
function scenaCos(t){bx('#A9CBD0',0,0,GW,GH);for(let x=0;x<GW;x+=14)bx('#FBF6EA',x,0,2,104);bx('#5B4636',118,14,50,56);bx('#F1E8D4',121,17,44,50);bx('#A9CBD0',124,20,38,44);el('#9DAA6E',143,62,18,8);bx('#F1E8D4',142,17,2,50);bx('#8C5A3C',0,104,GW,56);bx('#5B4636',0,104,GW,3);
 // cămașa pe masă
 const u=.5-.5*Math.cos(t*1.75),x=54+u*76;poly(lg,'#FBF6EA',[14,122],[32,112],[150,112],[172,124],[172,150],[14,150]);poly(lg,'#F1E8D4',[14,122],[32,112],[36,118],[24,150],[14,150]);poly(lg,'#F1E8D4',[150,112],[172,124],[172,150],[158,150]);for(let k=0;k<7;k++){bx('#A81E22',44+k*15,143,7,2);bx('#A81E22',47+k*15,141,1,6)}bx('#2F5C86',90,113,2,26);for(let k=0;k<9;k++){const a=42+k*13;if(a>x+44||t<.5)ln('#B9AE98',1.4,[a,118],[a+4,126],[a+1,134])}
 const sx=x-41,sy=58;for(let k=0;k<8;k++){const q=(t*.42+k/8)%1;el(k%2?'#8A8074':'#B9AE98',sx-q*12+Math.sin(q*6+k)*3,sy-q*58,2.5+q*7,2+q*5.5)}
 fier(x,134,1.55,t);ln('#FBF6EA',9,[x+46,58],[x+22,70],[x+6,80]);el('#EDBE98',x+4,81,6,4.6);bx('#A81E22',x+13,70,4,9)}
function scenaRaft(t){const k=pg(t,1.2,1.5),on=t>1.35&&!(t>1.5&&t<1.58);bx(on?'#E6D2A8':'#3B6479',0,0,GW,GH);if(!on)for(let y=8;y<120;y+=16)for(let x=6;x<GW;x+=16)bx('#2F5C86',x,y,3,3);else for(let y=8;y<120;y+=16)for(let x=6;x<GW;x+=16)bx('#D09A35',x,y,3,3);
 ln('#231815',1.5,[92,0],[92,24]);bx('#231815',89,22,7,6);if(on)el('#F0C766',92,35,19,17);el(on?'#FBF6EA':'#8A8074',92,35,7.5,8.5);
 bx('#8C5A3C',0,122,GW,38);bx('#5B4636',0,119,GW,5);for(let q=0;q<5;q++)bx('#5B4636',q*40+3,130,33,1);
 fier(50,117,1.35,on?0:t);if(!on)fumC(12,64,t,-1,4,26);
 // fierul electric
 const e=out(pg(t,1.5,2.1));if(e>0){const x=142+(1-e)*70;ln('#231815',2,[x+24,88],[x+36,70],[x+30,50+Math.sin(t*2)*2],[x+44,30]);poly(lg,'#A81E22',[x-30,110],[x-8,92],[x+20,90],[x+27,110]);poly(lg,'#B9AE98',[x-33,110],[x+28,110],[x+28,117],[x-34,117]);ln('#231815',6,[x-8,90],[x-2,78],[x+20,78]);ln('#231815',5,[x+20,78],[x+20,92]);el('#F0C766',x+2,101,3,3);bx('#FBF6EA',x-16,104,10,2)}}
// ---- „De unde vine?”: mămăliga
function mamaliga(x,y,z){lg.save();lg.translate(x,y);lg.scale(z,z);el('#8C5A3C',0,6,38,7);el('#5B4636',0,8,38,6);el('#8C5A3C',0,5,37,6);bx('#8C5A3C',34,3,16,5);lg.fillStyle='#D09A35';lg.beginPath();lg.ellipse(0,3,27,23,0,Math.PI,0);lg.fill();el('#D09A35',0,3,27,5);lg.fillStyle='#F0C766';lg.beginPath();lg.ellipse(-2,1,23,19,0,Math.PI,0);lg.fill();el('#F0C766',-2,1,23,3.5);lg.restore()}
function scenaStefan(t){bx('#7C1218',0,0,GW,GH);for(let y=0;y<116;y+=12)for(let x=(y%24?0:12);x<GW;x+=24){bx('#A81E22',x+3,y+3,4,4);bx('#D09A35',x+4,y+4,2,2)}
 for(const x of[22,162]){bx('#8A8074',x-17,18,34,62);el('#8A8074',x,18,17,14);bx('#24465A',x-12,20,24,56);el('#24465A',x,20,12,10);bx('#8A8074',x-1,10,2,66);bx('#8A8074',x-12,44,24,2);bx('#F0C766',x-8,28,2,2)}
 const b=Math.sin(t*1.8)*.8;bx('#5B4636',64,18,56,96);bx('#D09A35',64,14,56,5);el('#D09A35',64,15,4,4);el('#D09A35',120,15,4,4);
 poly(lg,'#2F5C86',[60,120],[66,84],[82,76],[102,76],[118,84],[124,120]);poly(lg,'#D09A35',[86,76],[98,76],[97,120],[87,120]);for(let k=0;k<4;k++)bx('#A81E22',90,84+k*9,4,4);poly(lg,'#FBF6EA',[68,82],[92,92],[116,82],[108,76],[76,76]);for(const q of[76,84,100,108])bx('#231815',q,81,2,3);
 bx('#EDBE98',86,66+b,12,10);el('#EDBE98',92,55+b,13,16);poly(lg,'#C9815F',[76,48+b],[81,44+b],[81,68+b],[76,70+b]);poly(lg,'#C9815F',[108,48+b],[103,44+b],[103,68+b],[108,70+b]);ln('#8C5A3C',2.4,[92,64+b],[84,66+b],[80,63+b]);ln('#8C5A3C',2.4,[92,64+b],[100,66+b],[104,63+b]);const cl3=t%2.6>2.4;for(const x of[86,98])cl3?bx('#231815',x-2,54+b,4,1):el('#231815',x+Math.sin(t*1.5)*1,54+b,1.7,2.1);bx('#5B4636',83,49+b,6,1.6);bx('#5B4636',95,49+b,6,1.6);
 poly(lg,'#F0C766',[76,42+b],[74,24+b],[83,33+b],[92,20+b],[101,33+b],[110,24+b],[108,42+b]);bx('#D09A35',76,39+b,32,4);for(const x of[80,90,100])bx(x==90?'#2F5C86':'#A81E22',x,36+b,4,4);
 bx('#FBF6EA',0,114,GW,46);for(let x=2;x<GW;x+=9){bx('#A81E22',x,148,5,2);bx('#A81E22',x+2,146,1,6)}bx('#B9AE98',0,114,GW,2);
 franz(28,124,17,8);bx('#D09A35',150,110,12,3);poly(lg,'#D09A35',[149,104],[165,104],[160,118],[154,118]);bx('#D09A35',155,118,4,8);bx('#D09A35',150,125,14,3);el('#7C1218',157,104.5,7,2);
 // mămăliga tăiată cu roșu
 mamaliga(90,130,.82);const q=pg(t,.35,.75),w=pg(t,.7,1.1);ln('#A81E22',5,[62,106],[62+q*58,106+q*38]);if(w>0)ln('#A81E22',5,[120,106],[120-w*58,106+w*38])}
function stiulete(x,y,z,a=0){lg.save();lg.translate(x,y);lg.rotate(a);lg.scale(z,z);el('#D09A35',0,-6,6.4,15);for(let j=0;j<9;j++)for(let i=0;i<4;i++)if(Math.abs(i-1.5)*2<6-Math.abs(j-4)*.6)bx('#F0C766',-5+i*2.8,-19+j*3,2,2);poly(lg,'#6F7F4B',[0,14],[-11,-6],[-4,2]);poly(lg,'#6F7F4B',[0,14],[11,-6],[4,2]);poly(lg,'#9DAA6E',[0,14],[-6,-1],[0,5],[6,-1]);lg.restore()}
function scenaCorabie(t){bx('#F1E8D4',0,0,GW,GH);bx('#A9CBD0',0,0,GW,84);el('#F0C766',150,26,12,12);for(let k=0;k<12;k++){const a=k*Math.PI/6+t*.3;ln('#D09A35',2,[150+Math.cos(a)*16,26+Math.sin(a)*16],[150+Math.cos(a)*21,26+Math.sin(a)*21])}el('#FBF6EA',60+t*4,22,15,5);el('#FBF6EA',68+t*4,18,9,6);
 // țărmul cu porumb rămâne în urmă
 const s=-t*9;el('#9DAA6E',14+s,96,38,18);for(const q of[2,16,30]){ln('#6F7F4B',2.6,[q+s,90],[q+s+2,56]);ln('#6F7F4B',2.4,[q+s+1,74],[q+s-9,64]);ln('#6F7F4B',2.4,[q+s+1,70],[q+s+11,60]);stiulete(q+s+5,70,.55,.3)}
 const row=(y,c,sp,ph)=>{lg.fillStyle=c;lg.beginPath();lg.moveTo(0,GH);for(let x=0;x<=GW;x+=3)lg.lineTo(x,y+Math.sin(x*.13+t*sp+ph)*2.6);lg.lineTo(GW,GH);lg.fill()};row(88,'#3B6479',1.6,0);
 const x=98+t*5,y=96+Math.sin(t*2)*2,r=Math.sin(t*2+.6)*.05;lg.save();lg.translate(x,y);lg.rotate(r);ln('#5B4636',3,[0,0],[0,-72]);ln('#5B4636',2.4,[-26,0],[-26,-54]);ln('#5B4636',2.4,[26,0],[26,-52]);const v=2+Math.sin(t*2.4)*1.2;
 for(const[a,b,w,h]of[[0,-66,20,26],[0,-38,24,24],[-26,-50,15,30],[26,-48,14,28]]){lg.fillStyle='#FBF6EA';lg.beginPath();lg.moveTo(a-w*.7,b);lg.quadraticCurveTo(a+w*.9+v,b+h/2,a-w*.7,b+h);lg.lineTo(a+w*.55,b+h);lg.quadraticCurveTo(a+w*1.25+v,b+h/2,a+w*.55,b);lg.fill();bx('#A81E22',a-w*.2,b+h*.45,w*.75,3)}
 stiulete(2,-20,.62);poly(lg,'#A81E22',[0,-74],[14+v,-71],[0,-67]);poly(lg,'#8C5A3C',[-46,-14],[-38,4],[-28,16],[30,16],[44,-8],[34,-6],[-30,-4]);bx('#D09A35',-34,0,70,2);for(let k=0;k<5;k++)bx('#231815',-24+k*11,5,4,4);ln('#5B4636',3,[40,-6],[56,-16]);lg.restore();
 row(108,'#2F5C86',2,1.4);row(122,'#24465A',2.5,3);for(let k=0;k<9;k++){const q=(k*23+190-t*16)%200-5;bx('#A9CBD0',q,128+(k*13)%28,7,1)}}
function scenaPorumb(t){bx('#A9CBD0',0,0,GW,GH);el('#F0C766',30,26,12,12);el('#FBF6EA',100+t*3,22,14,5);el('#FBF6EA',108+t*3,18,8,5);poly(lg,'#3B6479',[-5,92],[40,58],[80,86],[130,52],[190,92]);el('#9DAA6E',50,108,90,28);el('#9DAA6E',150,110,80,26);colib(118,78,1);fum(144,56,t,.1);bx('#8C5A3C',0,112,GW,48);for(let y=118;y<160;y+=8)bx('#5B4636',0,y,GW,1);
 for(let r=0;r<2;r++)for(let k=0;k<7;k++){const x=10+k*17+r*8,y=128+r*22,g=out(pg(t,.35+k*.13+r*.15,1.4+k*.13+r*.15)),h=g*(54+((k*7)%3)*5),w=Math.sin(t*2+k)*1.5*g;if(g<=0){bx('#F0C766',x,y-1,2,2);continue}ln('#6F7F4B',3,[x,y],[x+w,y-h]);for(const[q,d]of[[.3,-1],[.45,1],[.62,-1],[.78,1]]){const a=[x+w*q,y-h*q];ln('#9DAA6E',2.6,a,[a[0]+d*7*g,a[1]-7*g],[a[0]+d*13*g,a[1]-3*g])}ln('#D09A35',2,[x+w,y-h],[x+w-3,y-h-6*g]);ln('#D09A35',2,[x+w,y-h],[x+w+3,y-h-6*g]);if(g>.8)stiulete(x+4,y-h*.52,.5*(g-.8)*5,.35)}
 // țăranul cu sapa
 const a=Math.max(0,Math.sin(t*3.4)),x=154,y=152;ln('#F1E8D4',6,[x-3,y-20],[x-6,y-2]);ln('#F1E8D4',6,[x+4,y-20],[x+8,y-2]);bx('#3A2A20',x-11,y-2,8,3);bx('#3A2A20',x+4,y-2,8,3);poly(lg,'#FBF6EA',[x-10,y-52],[x+6,y-54],[x+10,y-16],[x-9,y-16]);bx('#A81E22',x-10,y-32,20,4);el('#EDBE98',x-5,y-61,7,8);poly(lg,'#231815',[x-13,y-63],[x-10,y-78],[x+3,y-76],[x+3,y-62]);bx('#231815',x-10,y-61,2,2);
 const hx=x-20,hy=y-38-a*16;ln('#FBF6EA',5,[x-4,y-48],[x-13,y-40-a*6],[hx,hy]);ln('#8C5A3C',2.6,[x-2,y-32-a*10],[x-38,y-22-a*40+14*(1-a)]);const qx=x-38,qy=y-22-a*40+14*(1-a);poly(lg,'#8A8074',[qx-2,qy-2],[qx+5,qy+1],[qx+2,qy+12],[qx-6,qy+9])}
function scenaMei(t){bx('#5B4636',0,0,GW,GH);for(let y=6;y<116;y+=11)for(let x=(y%2?0:9);x<GW;x+=18)bx('#3A2A20',x,y,16,1);const f=Math.sin(t*9);el('#8C5A3C',78,112,74+f,54+f);el('#C9815F',78,122,52+f,36+f);bx('#3A2A20',0,136,GW,24);
 // mei, spice aplecate
 for(let k=0;k<5;k++){const x=142+k*9,w=Math.sin(t*1.6+k)*2;ln('#9DAA6E',2,[x,138],[x-2+w*.5,80],[x-8+w,62]);for(let j=0;j<9;j++)el(j%2?'#F0C766':'#D09A35',x-9+w-j*.9,61+j*3.2,2.6+(j%3)*.5,1.8)}
 bx('#A81E22',140,112,44,4);
 // foc și ceaun
 for(let k=0;k<7;k++){const h=18+Math.sin(t*10+k*1.7)*6;poly(lg,k%2?'#D09A35':'#A81E22',[46+k*9,140],[51+k*9,140-h],[57+k*9,140]);poly(lg,'#F0C766',[49+k*9,140],[51.5+k*9,140-h*.5],[54+k*9,140])}ln('#8C5A3C',6,[38,142],[118,138]);ln('#8C5A3C',6,[40,138],[116,143]);
 ln('#231815',2,[78,0],[78,42]);ln('#231815',3,[44,78],[52,48],[78,40],[104,48],[112,78]);lg.fillStyle='#231815';lg.beginPath();lg.ellipse(78,78,40,40,0,0,Math.PI);lg.fill();bx('#8A8074',37,76,82,4);el('#D09A35',78,77,36,5);el('#F0C766',78,76.4,30,3.6);
 for(let k=0;k<4;k++){const u=(t*1.3+k/4)%1;el('#FBF6EA',58+k*13,76-u*3,2.4*(1-u)+.6,1.6)}
 const a=t*3.4,mx=78+Math.cos(a)*15;ln('#C9815F',4,[mx,77],[96+Math.cos(a)*7,26]);ln('#FBF6EA',9,[GW,10],[126,14],[97+Math.cos(a)*7,26]);el('#EDBE98',97+Math.cos(a)*7,26,5,5);bx('#A81E22',112,10,4,11);
 for(let k=0;k<5;k++){const u=(t*.5+k/5)%1;el('#F1E8D4',56+k*10+Math.sin(u*6+k)*4,68-u*50,1.6+u*4,1.5+u*3)}
 for(let k=0;k<10;k++){const u=(t*.8+k/10)%1;if(t<2.6)bx('#F0C766',62+k*3+Math.sin(k)*3,20+u*55,2,2)}}
function scenaAta(t){bx('#E6D2A8',0,0,GW,GH);for(let x=6;x<GW;x+=16)bx('#F1E8D4',x,0,8,100);bx('#FBF6EA',0,20,GW,14);for(let x=3;x<GW;x+=12){bx('#A81E22',x,24,6,2);bx('#A81E22',x+2,22,2,6)}bx('#A81E22',0,18,GW,2);bx('#A81E22',0,34,GW,2);
 bx('#A81E22',0,100,GW,60);for(let y=100;y<160;y+=12)for(let x=0;x<GW;x+=12)if((x+y)/12%2<1)bx('#FBF6EA',x,y,12,12);
 el('#5B4636',90,136,66,13);el('#8C5A3C',90,132,66,13);bx('#8C5A3C',150,127,30,9);
 const c=pg(t,.7,1.35),d=pg(t,1.8,2.45),s1=out(pg(t,1.35,1.75))*9,s2=out(pg(t,2.45,2.85))*9;
 const felie=(x0,x1,dx)=>{lg.save();lg.beginPath();lg.rect(x0+dx,40,x1-x0,110);lg.clip();lg.translate(dx,0);lg.fillStyle='#D09A35';lg.beginPath();lg.ellipse(90,130,46,50,0,Math.PI,0);lg.fill();el('#D09A35',90,130,46,8);lg.fillStyle='#F0C766';lg.beginPath();lg.ellipse(87,128,41,45,0,Math.PI,0);lg.fill();el('#F0C766',87,128,41,6);lg.restore()};
 felie(40,74,-s1);felie(74,106,0);felie(106,140,s2);
 const fir=(x,k)=>{const y=74+k*60;ln('#231815',1.6,[x-30,y-6-k*4],[x,y],[x+30,y-6-k*4]);el('#EDBE98',x-33,y-7-k*4,5,4.4);el('#EDBE98',x+33,y-7-k*4,5,4.4);ln('#2F5C86',8,[x-39,y-9-k*4],[x-57,y-27]);ln('#2F5C86',8,[x+39,y-9-k*4],[x+57,y-27])};
 if(t<1.6)fir(74,c);else if(t<2.75)fir(106,d);
 for(let k=0;k<4;k++){const u=(t*.45+k/4)%1;el('#FBF6EA',66+k*16+Math.sin(u*6+k)*4,78-u*40,2+u*4,1.6+u*3)}
 el('#2F5C86',22,146,20,9);el('#FBF6EA',22,142,19,6);el('#F1E8D4',22,141,12,3);poly(lg,'#FBF6EA',[150,152],[154,140],[176,138],[182,152]);bx('#B9AE98',160,144,3,2);bx('#B9AE98',170,147,3,2)}
const SC={ceas:scenaCeas,sat:scenaSat,paine:scenaPaine,radio:scenaRadio,tramvai:scenaTram,gat:scenaGat,uniforma:scenaUnif,bucatarie:scenaBuc,joaca:scenaJoaca,pierdut:scenaPierdut,ghici:scenaGhici,leagan:scenaLeagan,jar:scenaJar,cos:scenaCos,raft:scenaRaft,stefan:scenaStefan,corabie:scenaCorabie,porumb:scenaPorumb,mei:scenaMei,ata:scenaAta};
const lut=new Map();function culoare(r,g,b){const k=r<<16|g<<8|b;let v=lut.get(k);if(v===undefined){let bd=1e9;for(let j=0;j<P2.length;j++){const p=P2[j],e=(p.r-r)**2+(p.g-g)**2+(p.b-b)**2;if(e<bd){bd=e;v=j}}lut.set(k,v)}return v}
function grila(nume,t){lg.setTransform(1,0,0,1,0,0);lg.globalAlpha=1;SC[nume](t);return lg.getImageData(0,0,GW,GH).data}
// scena noua se coase peste cea veche; k de la 0 la 1
function coase(a,ta,b,tb,k){const A=k<1?grila(a,ta):null,B=k>0?grila(b,tb):null,q=k*1.22;
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const n=y*GW+x,z=(x/GW*.7+y/GH*.3)+CR[n]*.2,nou=B&&(!A||z<=q),d=nou?B:A,i=n*4;let c=culoare(d[i],d[i+1],d[i+2]);if(nou&&A&&q-z<.022)c=9;sg.drawImage(ST[c][CJ[n]],x*GS,y*GS)}return sc}
const Z_=CUMERA,DUR=Z_.durata,ST0=Z_.start,COS=.75;let CE={};
function buildC(){CE.band=border(108,10);const pl=s=>{const p=patch(620,118);T(p.g,s,p.m+310,p.m+78,FS(44),C.red,'center',5);return p};CE.pl=[pl(Z_.rubrica),pl(Z_.placa)];CE.p=patch(980,1290);
 const foaie=f=>{const[c,g]=mk(980,480);f(g,490);return c};
 CE.t=[foaie((g,c)=>{T(g,Z_.carlig[0],c,160,fit(g,Z_.carlig[0],880,s=>F(s),136),C.ink);T(g,Z_.carlig[1],c,304,fit(g,Z_.carlig[1],900,s=>F(s),136),C.red);g.drawImage(G.thin,c-283,350)}),
 ...Z_.fise.map(q=>foaie((g,c)=>{T(g,q.et,c,84,FS(42),'#8A5E10','center',6);T(g,q.mare,c,206,fit(g,q.mare,880,s=>F(s),128),C.red);q.t.forEach((r,i)=>T(g,r,c,(q.loc?280:300)+i*68,fit(g,r,880,s=>F(s,700),58),C.ink));if(q.loc)T(g,q.loc,c,398,F(36,500,'italic'),C.ink)}))]}
const NUME=[Z_.intro||'ceas',...Z_.fise.map(f=>f.art)],INC=[0,...ST0];
function text(i,k,dy){if(k<=0)return;X.globalAlpha=k;X.drawImage(CE.t[i],50,1146+dy);X.globalAlpha=1}
function cadru(t){let i=0;while(i<ST0.length&&t>=INC[i+1])i++;const fin=DUR-.55,lt=j=>t-INC[j];
 X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.fillStyle='#8E2026';X.fillRect(0,0,W,H);X.fillStyle=WEAVE;X.fillRect(0,0,W,H);X.drawImage(CE.band,0,0);X.drawImage(CE.band,0,1810);
 const r=X.createRadialGradient(540,850,500,540,960,1300);r.addColorStop(0,'rgba(20,8,0,0)');r.addColorStop(1,'rgba(20,8,0,.4)');X.fillStyle=r;X.fillRect(0,0,W,H);put(CE.p,540,945);
 let img,a=i-1,b=i,k=i?pg(t,INC[i],INC[i]+COS):1;if(t>=fin){a=i;b=0;k=pg(t,fin,DUR-2/FPS);img=coase(NUME[a],lt(a),NUME[0],0,k)}else img=coase(NUME[Math.max(a,0)],i?lt(a):0,NUME[i],lt(i),k);
 X.save();rr(X,80,332,920,800,6);X.clip();X.drawImage(img,80,332);X.restore();
 if(k<1){const o=pg(k,0,.3),n=pg(k,.3,.75);text(a,1-o,-30*o);text(b,n,40*(1-out(n)))}else text(b,1,0);
 const q=k<1&&(i==1||t>=fin)?k:1,din=t>=fin?1:0,inn=b==0?0:1;if(q<1)put(CE.pl[q<.5?din==0&&i==1?0:1:inn],540,215,Math.max(.02,Math.abs(Math.cos(q*Math.PI))));else put(CE.pl[inn],540,215)}
window.ready=window.ready.then(buildC);
window.frame=n=>{sd=7;cadru(n/FPS);return cv.toDataURL('image/jpeg',.93).slice(23)};
// coperta: plăcuța seriei peste o scenă din reel; totul important între y=420 și y=1500
window.coperta=(nume,t,titlu,rand)=>{sd=7;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.fillStyle='#8E2026';X.fillRect(0,0,W,H);X.fillStyle=WEAVE;X.fillRect(0,0,W,H);X.drawImage(CE.band,0,0);X.drawImage(CE.band,0,1810);const r=X.createRadialGradient(540,850,500,540,960,1300);r.addColorStop(0,'rgba(20,8,0,0)');r.addColorStop(1,'rgba(20,8,0,.4)');X.fillStyle=r;X.fillRect(0,0,W,H);
 put(patch(980,860),540,1240);const im=coase(nume,t,nume,t,1);X.drawImage(im,80,840);const P=patch(900,440),g=P.g,m=P.m,c=m+450;g.drawImage(G.thin,c-283,m+28);T(g,'FIRUL ISTORIEI',c,m+118,FS(50),C.red,'center',9);T(g,titlu,c,m+270,fit(g,titlu,820,s=>F(s),170),C.ink);T(g,rand,c,m+380,fit(g,rand,820,s=>F(s,700,'italic'),84),C.red);put(P,540,640);return cv.toDataURL('image/jpeg',.93).slice(23)};
