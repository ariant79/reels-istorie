const W=1080,H=1920,FPS=30,cv=document.getElementById('c'),X=cv.getContext('2d',{willReadFrequently:true});
const C={linen:'#F1E8D4',ink:'#231815',red:'#A81E22',dred:'#7C1218',sea:'#24465A',sea2:'#3B6479',ochre:'#D09A35',moss:'#6F7F4B',blue:'#2F5C86',white:'#FBF6EA',ro:'#C9493C'};
const LAND=['#D9C9A3','#C9BC94','#D8B98C','#B9BE98','#CDB7A0','#BFC3AE','#DCCB8E'];
const NAT={AUT:0,HUN:1,UKR:6,MDA:2,SRB:4,BGR:3,DEU:5,FRA:2,GBR:3,ITA:6,CHE:4,CZE:2,SVK:6,POL:0,BEL:6,NLD:3,LUX:4,ESP:0,SVN:3,HRV:5,BIH:0,MNE:3,TUR:5,GRC:0,MKD:6,ALB:5,DNK:2,BLR:4,RUS:5,IRL:6,LTU:2};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),pg=(t,a,b)=>cl((t-a)/(b-a));
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out=x=>1-Math.pow(1-x,3),back=x=>x<=0?0:x>=1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};
const shade=(h,k)=>{const n=parseInt(h.slice(1),16);return'rgb('+[n>>16,n>>8&255,n&255].map(v=>cl(Math.round(v*k),0,255))+')'};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
// --- cross stitch
function xs(g,x,y,s,col){const p=s*.14,a=x+p,b=y+p,c=x+s-p,d=y+s-p,j=.93+rnd()*.14;g.lineCap='round';
 g.lineWidth=s*.34;g.strokeStyle=shade(col,.72*j);g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();
 g.strokeStyle=shade(col,j);g.beginPath();g.moveTo(a,d);g.lineTo(c,b);g.stroke();}
function gridFrom(w,h,draw,s,pal){const[c,g]=mk(w,h);draw(g);const d=g.getImageData(0,0,w,h).data,[o,og]=mk(w*s,h*s);
 const P=pal.map(p=>{const n=parseInt(p.slice(1),16);return[n>>16,n>>8&255,n&255]});
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(d[i+3]<128)continue;let b=0,bd=1e9;P.forEach((p,k)=>{const e=(p[0]-d[i])**2+(p[1]-d[i+1])**2+(p[2]-d[i+2])**2;if(e<bd){bd=e;b=k}});xs(og,x*s,y*s,s,pal[b]);}
 return o;}
// folk border tile (19 wide x 11 high): stepped rhombus with hooked cross
const MOT=["R........R........R","RR......RRR......RR",".RR....RRKRR....RR.","..RR..RRK.KRR..RR..","K..RRRRK.R.KRRRR..K","KK..RRK.RRR.KRR..KK","K..RRRRK.R.KRRRR..K","..RR..RRK.KRR..RR..",".RR....RRKRR....RR.","RR......RRR......RR","R........R........R"];
function border(cells,s,thin){const h=thin?5:11,[o,g]=mk(cells*s,h*s);for(let y=0;y<h;y++)for(let x=0;x<cells;x++){let ch;
  const u=Math.abs(x-(cells-1)/2);
  if(thin){const q=u%8;ch=(Math.abs(q-4)+Math.abs(y-2)==2)?'R':(q==4&&y==2)?'K':(q==0&&(y==2))?'K':'.'}else{ch=MOT[y][(Math.round(u)+9)%18]}
  if(ch!='.')xs(g,x*s,y*s,s,ch=='R'?C.red:C.ink)}return o;}
let WEAVE;function weave(){const[c,g]=mk(12,12);g.clearRect(0,0,12,12);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const o=(x+y)%2;g.fillStyle=o?'rgba(255,255,255,.10)':'rgba(40,20,0,.10)';g.fillRect(x*3,y*3,3,3);g.fillStyle='rgba(30,15,0,.10)';o?g.fillRect(x*3,y*3+2,3,1):g.fillRect(x*3+2,y*3,1,3);}return X.createPattern(c,'repeat')}
function patch(w,h,o={}){// linen patch w/ sewn edge
 const m=26,[c,g]=mk(w+2*m,h+2*m);g.save();g.shadowColor='rgba(15,8,4,.55)';g.shadowBlur=20;g.shadowOffsetY=9;g.fillStyle=o.bg||C.linen;rr(g,m,m,w,h,o.r??10);g.fill();g.restore();
 g.save();rr(g,m,m,w,h,o.r??10);g.clip();g.fillStyle=WEAVE;g.fillRect(m,m,w,h);g.restore();
 const e=o.edge||C.red,s=o.st||13;g.strokeStyle=shade(e,1);g.lineWidth=o.lw||4.5;g.lineCap='round';g.setLineDash([s,s*.75]);rr(g,m+10,m+10,w-20,h-20,Math.max(2,(o.r??10)-4));g.stroke();g.setLineDash([]);
 return{c,g,m,w,h};}
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function T(g,s,x,y,f,col,al='center',ls=0){g.font=f;g.fillStyle=col;g.textAlign=al;g.textBaseline='alphabetic';g.letterSpacing=ls+'px';g.fillText(s,x+(al=='center'?ls/2:0),y);g.letterSpacing='0px';}
function fit(g,s,max,mk,sz){do{g.font=mk(sz);if(g.measureText(s).width<=max)break;sz-=2}while(sz>20);return mk(sz)}
const F=(sz,w=900,i='')=>`${i} ${w} ${sz}px Aleg`,FS=(sz,w=800)=>`${w} ${sz}px AlegS`;
// --- medallions
const N=58,PAL=[C.linen,C.ink,C.red,C.dred,C.sea,C.sea2,C.ochre,C.moss,C.blue,C.white,'#8A8074','#5B4636'];
const disc=(g,c)=>{g.fillStyle=c;g.beginPath();g.arc(29,29,28.6,0,7);g.fill()};
const poly=(g,c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill()};
const ART={
 poet(g){disc(g,C.sea);g.fillStyle=C.sea2;g.beginPath();g.arc(29,29,28.6,.42,Math.PI-.42);g.fill();
  const st=(x,y,r)=>poly(g,C.ochre,[x,y-r],[x+r*.2,y-r*.2],[x+r,y],[x+r*.2,y+r*.2],[x,y+r],[x-r*.2,y+r*.2],[x-r,y],[x-r*.2,y-r*.2]);
  st(29,18,14);g.fillStyle=C.white;g.fillRect(28,17,2,2);[[10,16],[47,12],[45,28],[14,30],[38,34]].forEach(p=>{g.fillStyle=C.white;g.fillRect(...p,1,1)});
  g.fillStyle=C.ochre;[[43,30,0],[45,26,0],[47,22,0],[49,18,0],[51,15,0]].forEach(([y,w])=>g.fillRect(29-w/2|0,y,w,0));
  [[42,14],[45,10],[48,16],[51,8],[54,12]].forEach(([y,w])=>g.fillRect(29-w/2,y,w,1));},
 castle(g){disc(g,C.dred);g.fillStyle=C.ochre;g.beginPath();g.arc(41,17,8,0,7);g.fill();
  g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();poly(g,'#5B4636',[0,50],[12,44],[46,44],[58,50],[58,58],[0,58]);
  g.fillStyle=C.ink;g.fillRect(12,30,30,17);g.fillRect(10,20,9,27);g.fillRect(23,14,10,33);g.fillRect(38,25,8,22);
  poly(g,C.ink,[8,20],[14.5,8],[21,20]);poly(g,C.ink,[21,14],[28,1],[35,14]);poly(g,C.ink,[36,25],[42,15],[48,25]);
  g.fillStyle=C.ochre;[[14,25],[27,19],[27,27],[41,30],[20,36],[34,36]].forEach(p=>g.fillRect(...p,2,3));g.fillRect(26,40,4,7);g.restore();},
 sculptor(g){disc(g,C.sea2);g.lineCap='butt';
  g.save();g.translate(29,30);g.rotate(-.78);g.fillStyle=C.linen;g.fillRect(-2.5,-10,5,34);g.fillStyle=C.red;g.fillRect(-11,-23,22,14);g.fillStyle=C.dred;g.fillRect(-11,-12,22,3);g.restore();
  g.save();g.translate(29,30);g.rotate(.78);g.fillStyle=C.ochre;g.fillRect(-3,-22,6,17);g.fillStyle=C.ink;g.fillRect(-4,-24,8,3);g.fillStyle=C.white;g.fillRect(-2,-5,4,22);poly(g,C.white,[-2,17],[2,17],[4,25],[-4,25]);g.restore();},
 crown(g){disc(g,C.blue);poly(g,C.ochre,[9,20],[18,31],[29,11],[40,31],[49,20],[45,44],[13,44]);g.fillStyle=C.red;g.fillRect(13,38,32,4);g.fillStyle=C.white;for(let x=15;x<45;x+=4)g.fillRect(x,39,2,2);
  g.fillStyle=C.white;[[9,18],[29,9],[49,18]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,2.6,0,7);g.fill()});g.fillStyle=C.red;g.beginPath();g.arc(29,29,3.2,0,7);g.fill();g.fillStyle=C.ochre;g.fillRect(12,45,34,3);},
 zimbru(g){disc(g,C.dred);const O=C.ochre,K=C.ink;
  g.strokeStyle=O;g.lineWidth=4;g.beginPath();g.arc(29,12,14.5,.12*Math.PI,.88*Math.PI);g.stroke();
  poly(g,O,[17,25],[41,25],[38,38],[35,49],[23,49],[20,38]);poly(g,O,[17,27],[7,28],[10,33],[19,33]);poly(g,O,[41,27],[51,28],[48,33],[39,33]);
  g.fillStyle=K;g.fillRect(21,32,4,3);g.fillRect(33,32,4,3);g.fillRect(25,44,2,2);g.fillRect(31,44,2,2);
  poly(g,C.white,[29,5],[31,11],[37,11],[32,15],[34,21],[29,17],[24,21],[26,15],[21,11],[27,11]);},
 barda(g){disc(g,C.blue);g.save();g.translate(23,31);g.rotate(.45);g.scale(.9,.9);g.fillStyle=C.ochre;g.fillRect(-2,-24,4,49);g.fillStyle=C.red;g.fillRect(-2,8,4,3);g.fillRect(-2,15,4,3);
  poly(g,C.white,[2,-19],[9,-22],[18,-26],[20,-14],[18,-2],[9,-7],[2,-9]);poly(g,'#8A8074',[15,-24],[18,-26],[20,-14],[18,-2],[15,-4],[17,-14]);poly(g,C.white,[-2,-18],[-11,-14],[-2,-10]);g.restore();},
 arc(g){disc(g,C.sea2);g.fillStyle=C.linen;g.fillRect(8,8,42,14);g.fillRect(6,47,46,4);
  g.fillStyle=C.sea2;g.beginPath();g.arc(20,24,7,Math.PI,0);g.arc(38,24,7,Math.PI,0);g.fill();
  for(const x of[8,26,44]){g.fillStyle=C.linen;g.fillRect(x,22,6,25);g.fillStyle=C.ochre;g.fillRect(x-1,22,8,3);g.fillRect(x-1,44,8,3);g.fillStyle=C.red;for(let y=27;y<43;y+=4)for(let q=0;q<6;q++)g.fillRect(x+q,y+(q>>1),1,1)}
  g.fillStyle=C.red;for(let x=10;x<50;x+=4)g.fillRect(x,10,2,2);},
 carte(g){disc(g,C.sea);poly(g,C.dred,[6,24],[29,29],[52,24],[52,47],[29,51],[6,47]);poly(g,C.linen,[9,20],[28,26],[28,47],[9,43]);poly(g,C.linen,[49,20],[30,26],[30,47],[49,43]);
  g.fillStyle='#8A8074';for(let i=0;i<4;i++){for(let x=12;x<26;x++)g.fillRect(x,26+i*4+((x-12)*.3|0),1,1);for(let x=32;x<46;x++)g.fillRect(x,30+i*4-((x-32)*.3|0),1,1)}
  poly(g,C.white,[46,4],[43,16],[34,27],[31,31],[33,20]);g.strokeStyle=C.ochre;g.lineWidth=1.5;g.beginPath();g.moveTo(45,6);g.lineTo(29,34);g.stroke();},
 unire(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.linen;g.fillRect(0,0,58,58);g.lineWidth=6;g.strokeStyle=C.blue;g.beginPath();g.arc(20,23,11.5,0,7);g.stroke();g.strokeStyle=C.red;g.beginPath();g.arc(38,23,11.5,0,7);g.stroke();
  g.strokeStyle=C.blue;g.beginPath();g.arc(20,23,11.5,.2,1.2);g.stroke();g.fillStyle=C.ochre;g.fillRect(0,41,58,17);g.fillStyle=C.ink;g.font='900 15px AlegS';g.textAlign='center';g.fillText('1859',29,53);g.restore();},
 coasa(g){disc(g,C.moss);g.lineCap='round';g.strokeStyle='#5B4636';g.lineWidth=3.4;g.beginPath();g.moveTo(17,51);g.lineTo(37,12);g.stroke();g.beginPath();g.moveTo(26,34);g.lineTo(32,37);g.stroke();
  poly(g,C.white,[39,9],[30,7],[19,10],[10,18],[7,28],[13,21],[22,16],[36,15]);g.fillStyle=C.red;g.fillRect(34,14,4,3);
  g.strokeStyle=C.ochre;g.lineWidth=1.6;for(const x of[41,45,49]){g.beginPath();g.moveTo(45,50);g.lineTo(x,32);g.stroke()}g.fillStyle=C.ochre;for(const x of[41,45,49]){g.beginPath();g.ellipse(x,28,1.8,5,0,0,7);g.fill()}},
 steag(g){disc(g,C.sea);g.fillStyle='#5B4636';g.fillRect(13,8,3,46);g.fillStyle=C.ochre;poly(g,C.ochre,[14.5,2],[18,8],[11,8]);poly(g,C.white,[16,11],[30,9],[38,12],[51,10],[51,34],[38,37],[30,34],[16,36]);
  g.fillStyle=C.blue;g.fillRect(16,33,14,3);g.fillRect(30,34,8,2);g.fillStyle=C.red;for(let x=17;x<51;x+=4)g.fillRect(x,37,2,4);
  g.fillStyle=C.ink;poly(g,C.ink,[33,15],[39,21],[36,30],[30,30],[27,21]);g.fillStyle=C.ochre;g.fillRect(32,17,2,11);g.fillRect(29,21,8,2);},
 cocarda(g){disc(g,C.linen);for(const[r,c]of[[17,C.blue],[11.5,C.ochre],[6,C.red]]){g.fillStyle=c;g.beginPath();g.arc(29,23,r,0,7);g.fill()}poly(g,C.red,[20,38],[27,40],[23,55],[19,51],[15,53]);poly(g,C.blue,[38,38],[31,40],[35,55],[39,51],[43,53]);
  poly(g,C.white,[50,6],[46,20],[36,34],[31,40],[34,26]);g.strokeStyle=C.ink;g.lineWidth=1.5;g.beginPath();g.moveTo(49,8);g.lineTo(28,45);g.stroke();},
 tulnic(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.sea2;g.fillRect(0,0,58,58);g.fillStyle=C.ochre;g.beginPath();g.arc(42,16,6,0,7);g.fill();poly(g,C.moss,[-4,50],[12,24],[24,40],[36,20],[62,52],[62,60],[-4,60]);poly(g,C.white,[12,24],[8,31],[12,29],[16,31]);poly(g,C.white,[36,20],[31,28],[36,26],[41,28]);poly(g,C.sea,[0,58],[0,50],[20,46],[40,50],[58,46],[58,58]);
  poly(g,'#5B4636',[6,43],[7,45],[47,38],[54,42],[52,27],[46,33]);g.fillStyle=C.ochre;for(const x of[15,25,35,44])g.fillRect(x,44-(x-7)*.17-3|0,2,6);g.restore();},
 casca(g){disc(g,C.blue);g.fillStyle='#8A8074';g.beginPath();g.arc(29,34,18,Math.PI,0);g.fill();g.fillStyle=C.ink;g.beginPath();g.ellipse(29,35,25,4.5,0,0,7);g.fill();g.fillStyle='#8A8074';g.fillRect(27,11,4,9);g.fillRect(6,33,46,2);
  g.fillStyle=C.ochre;g.beginPath();g.arc(29,27,5,0,7);g.fill();g.fillStyle=C.red;g.fillRect(28,23,2,8);g.fillRect(25,26,8,2);g.strokeStyle='#5B4636';g.lineWidth=2.2;g.beginPath();g.moveTo(12,37);g.quadraticCurveTo(29,64,46,37);g.stroke();},
 aero(g){disc(g,C.sea2);g.fillStyle=C.white;[[12,45,8],[18,48,6],[46,13,7]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r,r*.45,0,0,7);g.fill()});g.save();g.translate(29,28);g.rotate(-.12);
  g.fillStyle=C.linen;g.fillRect(-23,-12,46,7);g.fillStyle=C.red;g.fillRect(-23,-12,5,7);g.fillRect(18,-12,5,7);g.strokeStyle=C.ink;g.lineWidth=1.3;for(const x of[-16,16]){g.beginPath();g.moveTo(x,-6);g.lineTo(0,11);g.stroke()}
  g.fillStyle='#5B4636';g.fillRect(-1.5,-15,3,27);poly(g,C.ochre,[-7,6],[7,6],[5,14],[-5,14]);g.fillStyle=C.ink;for(const x of[-6,6]){g.beginPath();g.arc(x,18,3.4,0,7);g.fill()}g.fillStyle=C.linen;for(const x of[-6,6])g.fillRect(x-1,17,2,2);g.restore();},
 stilou(g){disc(g,C.dred);g.save();g.translate(31,27);g.rotate(.72);g.fillStyle=C.sea;g.fillRect(-5,-25,10,28);g.fillStyle=C.ochre;g.fillRect(-5,-25,10,3);g.fillRect(-5,-3,10,3);g.fillRect(3,-20,2,13);g.fillStyle=C.ink;g.fillRect(-4,3,8,5);poly(g,C.ochre,[-4.5,8],[4.5,8],[1,23],[-1,23]);g.fillStyle=C.ink;g.fillRect(-.6,13,1.4,9);g.restore();
  g.strokeStyle=C.linen;g.lineWidth=2;g.beginPath();g.moveTo(15,46);g.bezierCurveTo(24,40,24,54,32,47);g.bezierCurveTo(37,43,38,51,46,45);g.stroke();},
 racheta(g){disc(g,C.sea);g.fillStyle=C.white;[[10,20],[16,11],[47,38],[43,48],[50,24],[12,35]].forEach(p=>g.fillRect(...p,1.6,1.6));g.fillStyle=C.ochre;g.beginPath();g.arc(45,14,5,0,7);g.fill();g.save();g.translate(27,28);g.rotate(.45);
  poly(g,C.red,[-6,6],[-12,17],[-6,14]);poly(g,C.red,[6,6],[12,17],[6,14]);poly(g,C.linen,[0,-22],[5,-13],[6.5,-3],[6,14],[-6,14],[-6.5,-3],[-5,-13]);poly(g,C.red,[0,-22],[5,-13],[-5,-13]);g.fillStyle=C.blue;g.beginPath();g.arc(0,-4,3.2,0,7);g.fill();g.fillStyle=C.ink;g.fillRect(-4,14,8,2);
  poly(g,C.ochre,[-4,16],[4,16],[0,28]);poly(g,C.red,[-2,16],[2,16],[0,22]);g.restore();},
 efect(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.blue;g.fillRect(0,0,58,58);
  g.fillStyle=C.linen;g.beginPath();g.moveTo(9,36);g.bezierCurveTo(8,26,24,25,38,32);g.quadraticCurveTo(46,36,52,43);g.quadraticCurveTo(30,41,9,40);g.fill();g.fillStyle=C.red;g.beginPath();g.moveTo(9,36);g.bezierCurveTo(8,29,14,27.5,21,27.6);g.lineTo(19,40.3);g.lineTo(9,40);g.fill();
  g.lineCap='round';g.lineWidth=2;for(const[o,c]of[[0,C.ochre],[5,C.white],[10,C.ochre]]){g.strokeStyle=c;g.beginPath();g.moveTo(1,24-o);g.bezierCurveTo(16,20-o,30,21-o,41,28-o*.8);g.quadraticCurveTo(48,33-o*.6,55,41-o*.4);g.stroke()}g.restore();},
 tabela(g){disc(g,C.blue);g.fillStyle='#5B4636';g.fillRect(15,40,4,14);g.fillRect(39,40,4,14);g.fillStyle=C.ochre;g.fillRect(4,16,50,26);g.fillStyle=C.ink;g.fillRect(6,18,46,22);
  const D={1:['.X.','XX.','.X.','.X.','.X.','.X.','XXX'],0:['XXX','X.X','X.X','X.X','X.X','X.X','XXX']};let x=9;for(const c of'1.00'){if(c=='.'){g.fillStyle=C.white;g.fillRect(x,34,2,2);x+=4;continue}D[c].forEach((l,b)=>[...l].forEach((h,a)=>{if(h=='X'){g.fillStyle=C.white;g.fillRect(x+a*3,b<6?22+b*2:34,3,2)}}));x+=12}},
 bocanc(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.sea2;g.fillRect(0,0,58,58);g.fillStyle=C.ochre;g.beginPath();g.arc(44,15,6,0,7);g.fill();g.fillStyle=C.moss;g.fillRect(0,44,58,14);poly(g,C.linen,[-2,58],[14,58],[60,46],[60,44],[40,44]);
  poly(g,'#5B4636',[13,12],[29,12],[29,29],[37,33],[46,36],[48,43],[12,43],[14,30]);g.fillStyle=C.ink;g.fillRect(11,42,38,4);g.fillRect(11,45,11,3);g.fillStyle=C.red;g.fillRect(12,11,18,4);g.fillStyle=C.linen;for(const[y,x]of[[18,24],[22,24],[26,24],[30,28]]){g.fillRect(x,y,6,2)}g.restore();},
 retorta(g){disc(g,C.moss);g.fillStyle=C.linen;g.fillRect(24,8,10,16);g.fillRect(21,6,16,4);poly(g,C.linen,[24,22],[34,22],[48,48],[10,48]);poly(g,C.red,[19,34],[39,34],[45.5,46],[12.5,46]);g.fillStyle=C.ochre;for(const[x,y,q]of[[24,38,2],[32,41,2.4],[27,43,1.5],[36,37,1.6]]){g.beginPath();g.arc(x,y,q,0,7);g.fill()}g.fillStyle=C.sea;g.fillRect(27,12,2,16)},
 astre(g){disc(g,C.sea);g.strokeStyle=C.ochre;g.lineWidth=2;for(const q of[23,15]){g.beginPath();g.arc(29,29,q,0,7);g.stroke()}for(let a=0;a<12;a++){g.save();g.translate(29,29);g.rotate(a*Math.PI/6);g.fillStyle=C.white;g.fillRect(-1,-21,2,4);g.restore()}
  for(let a=0;a<8;a++){g.save();g.translate(29,29);g.rotate(a*Math.PI/4);poly(g,C.red,[-3,-6],[3,-6],[0,-13]);g.restore()}g.fillStyle=C.ochre;g.beginPath();g.arc(29,29,7,0,7);g.fill()},
 litere(g){disc(g,C.blue);const b=(x,y,l,c)=>{g.fillStyle=C.linen;g.fillRect(x,y,17,17);g.fillStyle=c;g.font='900 17px AlegS';g.textAlign='center';g.fillText(l,x+8.5,y+14.5)};b(11,11,'A',C.red);b(30,11,'B',C.ink);b(11,30,'C',C.ink);b(30,30,'D',C.red)},
 pian(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.dred;g.fillRect(0,0,58,58);g.fillStyle=C.ochre;g.fillRect(0,14,58,3);g.fillStyle=C.linen;g.fillRect(0,17,58,30);g.fillStyle=C.ink;for(let x=1;x<58;x+=8)g.fillRect(x,17,1,30);for(const x of[6,14,30,38,46])g.fillRect(x,17,5,18);g.fillRect(0,47,58,2);g.restore()},
 gratii(g){disc(g,'#5B4636');g.fillStyle=C.linen;g.fillRect(13,10,32,38);g.fillStyle=C.sea2;g.fillRect(16,13,26,32);g.fillStyle=C.ochre;g.beginPath();g.arc(34,22,5,0,7);g.fill();g.fillStyle=C.ink;for(const x of[20,27,34])g.fillRect(x,13,3,32);g.fillRect(16,27,26,3)},
 disc(g){disc(g,C.sea2);g.fillStyle=C.ink;g.beginPath();g.ellipse(31,26,18,18,0,0,7);g.fill();g.fillStyle=C.ochre;g.beginPath();g.arc(31,26,16,0,7);g.fill();g.fillStyle='#5B4636';g.beginPath();g.arc(31,26,11,0,7);g.fill();g.fillStyle=C.ochre;g.beginPath();g.arc(31,26,4,0,7);g.fill();g.fillStyle=C.linen;for(const[x,y,w]of[[5,40,14],[8,45,18],[14,50,16]])g.fillRect(x,y,w,2)},
 clepsidra(g){disc(g,C.sea);poly(g,C.linen,[16,12],[42,12],[41,20],[31,29],[41,38],[42,46],[16,46],[17,38],[27,29],[17,20]);
  poly(g,C.ochre,[20,20],[38,20],[30,28],[28,28]);g.fillStyle=C.ochre;g.fillRect(28,27,2,14);poly(g,C.ochre,[29,35],[39,45],[19,45]);
  g.fillStyle=C.red;g.fillRect(12,7,34,6);g.fillRect(12,45,34,6);g.fillStyle=C.linen;for(let x=14;x<45;x+=4){g.fillRect(x,9,2,2);g.fillRect(x,47,2,2)}},
 calculator(g){disc(g,C.sea2);g.fillStyle=C.linen;g.fillRect(9,13,40,27);g.fillStyle=C.ink;g.fillRect(12,16,34,21);g.fillStyle=C.ochre;for(const[x,y]of[[15,19],[23,19],[35,19],[19,25],[27,25],[39,25],[15,31],[31,31],[35,31]])g.fillRect(x,y,3,4);g.fillStyle=C.linen;g.fillRect(25,40,8,5);g.fillRect(16,45,26,4);g.fillStyle=C.red;g.fillRect(41,38,4,1)},
 camera(g){disc(g,C.moss);g.lineCap='round';g.strokeStyle='#5B4636';g.lineWidth=3;for(const x of[14,29,44]){g.beginPath();g.moveTo(29,32);g.lineTo(x,54);g.stroke()}g.fillStyle='#5B4636';g.fillRect(13,13,20,21);g.fillStyle=C.ink;poly(g,C.ink,[33,15],[41,18],[41,29],[33,32]);g.fillStyle=C.ochre;g.fillRect(41,17,6,13);g.fillStyle=C.linen;g.fillRect(47,19,2,9);g.fillRect(16,16,3,15)},
 inot(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.blue;g.fillRect(0,0,58,58);poly(g,C.red,[19,0],[27,0],[32,17],[26,19]);poly(g,C.linen,[39,0],[31,0],[26,17],[32,19]);g.fillStyle=C.ochre;g.beginPath();g.arc(29,27,11,0,7);g.fill();g.fillStyle=C.dred;g.font='900 15px AlegS';g.textAlign='center';g.fillText('5',29,32);g.strokeStyle=C.linen;g.lineWidth=2.6;for(const y of[43,50]){g.beginPath();g.moveTo(-2,y);for(let x=-2;x<60;x+=10)g.quadraticCurveTo(x+2.5,y-5,x+5,y),g.quadraticCurveTo(x+7.5,y+5,x+10,y);g.stroke()}g.restore()},
 spada(g){disc(g,C.dred);g.save();g.translate(29,29);g.rotate(.78);g.fillStyle=C.white;g.fillRect(-2,-23,4,33);poly(g,C.white,[-2,-23],[2,-23],[0,-27]);g.fillStyle=C.ochre;g.fillRect(-8,9,16,3);g.fillStyle=C.ink;g.fillRect(-1.5,12,3,8);g.fillStyle=C.ochre;g.beginPath();g.arc(0,22,3,0,7);g.fill();g.restore();
  g.save();g.translate(29,29);g.rotate(-.78);g.fillStyle='#8A8074';g.fillRect(-1.8,-12,3.6,37);g.fillStyle=C.ochre;for(let a=0;a<8;a++){g.save();g.translate(0,-17);g.rotate(a*Math.PI/4);poly(g,C.ochre,[-3,-5],[3,-5],[0,-10.5]);g.restore()}g.beginPath();g.arc(0,-17,6.5,0,7);g.fill();g.fillStyle=C.red;g.fillRect(-2,17,4,3);g.restore();},
 flag(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.blue;g.fillRect(0,0,20,58);g.fillStyle=C.ochre;g.fillRect(20,0,18,58);g.fillStyle=C.red;g.fillRect(38,0,20,58);g.restore();
  g.globalCompositeOperation='destination-out';poly(g,'#000',[22,19],[29,16],[37,18],[42,25],[42,33],[37,40],[29,42],[21,40],[16,33],[16,25]);g.globalCompositeOperation='source-over';}
};
const Q=[CFG];
const INTRO=0,QL=12.8,OUTRO=3.8,TOTAL=14;
const TB=1.9,TF=3.1,TP=3.8,TW=4.7,CD=4.6,TA=9.2;
let G={};
function build(){
 G.land=MAP.c.map(c=>({a:c.a,p:new Path2D(c.d),l:new Path2D(c.e),col:c.a=='ROU'?C.ro:LAND[NAT[c.a]??c.m%7]}));
 G.all=new Path2D(MAP.c.map(c=>c.d).join(''));G.allL=new Path2D(MAP.c.map(c=>c.e).join(''));G.roL=new Path2D(MAP.c.find(c=>c.a=='ROU').e);G.ro=G.land.find(l=>l.a=='ROU').p;G.lakes=new Path2D(MAP.lakes);
 G.r1=new Path2D(MAP.riv.filter(r=>r.r<=4).map(r=>r.d).join(''));G.r2=new Path2D(MAP.riv.filter(r=>r.r>4&&r.r<=8).map(r=>r.d).join(''));
 G.by={};for(const l of G.land)(G.by[l.col]??=[]).push(l);G.fill=Object.entries(G.by).map(([col,ls])=>{const p=new Path2D();const q=new Path2D();ls.forEach(l=>{p.addPath(l.p);q.addPath(l.l)});return{col,p,q}});
 WEAVE=weave();
 {const[c,g]=mk(32,32);g.strokeStyle='rgba(60,30,8,.20)';g.lineWidth=2.4;g.lineCap='round';for(let i=0;i<4;i++)for(let k=0;k<2;k++){const y=i*8+4,x=k*16+(i%2)*8;for(const o of[0,-32]){g.beginPath();g.moveTo(x+o+2,y+1.5);g.lineTo(x+o+12,y-1.5);g.stroke()}}G.hatch=X.createPattern(c,'repeat')}
 {const[c,g]=mk(96,64);g.strokeStyle='rgba(150,195,210,.30)';g.lineWidth=2.6;g.lineCap='round';for(const[x,y]of[[8,16],[56,48]]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8,y-9,x+16,y);g.quadraticCurveTo(x+24,y+9,x+32,y);g.stroke()}G.wave=X.createPattern(c,'repeat')}
 G.art={};for(const k in ART)G.art[k]=gridFrom(N,N,ART[k],7,PAL);
 G.arts={};for(const k in ART)G.arts[k]=gridFrom(N,N,ART[k],3,PAL);
 G.band=border(91,8);G.band2=border(97,8);G.thin=border(81,7,1);
 const cine=gridFrom(100,24,g=>{g.fillStyle=C.red;g.font='900 29px Aleg';g.textAlign='center';g.letterSpacing='1.5px';g.fillText('CINE E?',50.5,21.5)},8,[C.red]);
 // intro plate
 {const p=patch(900,664);const g=p.g,m=p.m,c=m+450;g.drawImage(G.band2,c-388,m+34);T(g,'Născut aici.',c,m+238,F(104),C.ink);T(g,'Mort acolo.',c,m+344,F(104),C.ink);g.drawImage(cine,c-400,m+366);G.intro=p;T(g,'5 eroi din istoria noastră, câte 5 secunde',c,m+618,F(40,700,'italic'),C.ink);}
 G.qp=Q.map((q,i)=>[0,1].map(a=>{const p=patch(780,212);const g=p.g,c=p.m+390;g.drawImage(G.thin,c-283,p.m+26);T(g,a?'RĂSPUNS':q.titlu,c,p.m+100,fit(g,a?'RĂSPUNS':q.titlu,490,s=>FS(s),34),C.red,'center',5);T(g,a?q.ghicit:'Cine e?',c,p.m+176,F(84),C.ink);return p}));
 // carlig: fraza de pe primul cadru (doua randuri), in locul titlului cu data
 Q.forEach((q,i)=>{if(!q.carlig)return;const p=patch(920,330);const g=p.g,c=p.m+460,sz=Math.min(...q.carlig.map(r=>{let z=76;do{g.font=F(z);if(g.measureText(r).width<=800)break;z-=2}while(z>40);return z}));
  g.drawImage(G.thin,c-283,p.m+28);T(g,q.carlig[0],c,p.m+140,F(sz),C.ink);T(g,q.carlig[1],c,p.m+222,F(sz),C.ink);T(g,'CINE E?',c,p.m+292,FS(46),C.red,'center',8);G.qp[i][0]=p});
 const lab=(t,y,col)=>{const w=y.length>5?290:236,p=patch(w,134,{edge:col,r:8,lw:4});const g=p.g,c=p.m+w/2;T(g,t,c,p.m+49,FS(29),col,'center',4);T(g,y,c,p.m+108,F(y.length>5?60:66),C.ink);return p};
 Q.forEach(q=>{q.st.forEach(e=>e.l&&(e.L=lab(e.l,e.y,C[e.c])));
  const p=patch(860,1010);const g=p.g,m=p.m,c=m+430;g.drawImage(G.art[q.art],c-203,m+44);
  T(g,q.n,c,m+540,fit(g,q.n,780,s=>F(s),94),C.red);g.drawImage(G.thin,c-283,m+566);
  const row=(l,a,b,y,col)=>{T(g,l,m+64,y,FS(30),col,'left',3);T(g,a,m+262,y,fit(g,a,540,s=>F(s,700),50),C.ink,'left');T(g,b,m+262,y+44,F(38,500),C.ink,'left')};
  q.randuri.forEach((w,i)=>row(w[0],w[1],w[2],m+672+i*116,C[w[3]]));
  T(g,q.f[0],c,m+906,F(43,500,'italic'),C.ink);T(g,q.f[1],c,m+956,F(43,500,'italic'),C.ink);q.card=p;
  const hw=q.h.length>14?580:q.h.length>9?460:380,hp=patch(hw,120,{edge:C.ochre});T(hp.g,'INDICIU',hp.m+hw/2,hp.m+44,FS(26),'#8A5E10','center',4);T(hp.g,q.h,hp.m+hw/2,hp.m+94,fit(hp.g,q.h,hw-60,s=>F(s,900,'italic'),56),C.ink);q.hp=hp;
  q.st.forEach(e=>e.P=MAP.pts[e.p]);});
 {const p=patch(900,1010);const g=p.g,m=p.m,c=m+450;g.drawImage(G.band2,c-388,m+38);T(g,'Câte ai',c,m+262,F(120),C.ink);T(g,'ghicit din 3?',c,m+376,F(120),C.red);
  Q.forEach((q,i)=>g.drawImage(G.arts[q.art],m+450+-95,m+412,190,190));
  T(g,'Scrie scorul în comentarii',c,m+676,F(56,700),C.ink);T(g,'și trimite-l unui prieten care știe istorie.',c,m+732,F(41,500,'italic'),C.ink);
  g.drawImage(G.thin,c-283,m+772);T(g,'EPISODUL URMĂTOR',c,m+866,FS(32),C.red,'center',5);T(g,'Știință și medicină',c,m+938,F(74),C.ink);G.out=p;}
 const v0=[790,180,1500];G.v0=v0;
 // vignette
 {const[c,g]=mk(W,H);const r=g.createRadialGradient(540,900,500,540,960,1250);r.addColorStop(0,'rgba(20,8,0,0)');r.addColorStop(1,'rgba(20,8,0,.5)');g.fillStyle=r;g.fillRect(0,0,W,H);g.fillStyle=WEAVE;g.fillRect(0,0,W,H);G.over=c;}
 // ---- forma noua (din 10 ianuarie): "nou": 1 in episoade.json
 Q.forEach((q,i)=>{if(!q.nou)return;
  {const p=patch(980,390),g=p.g,c=p.m+490,sz=Math.min(...q.carlig.map(r=>{let z=100;do{g.font=F(z);if(g.measureText(r).width<=890)break;z-=2}while(z>50);return z}));
   g.drawImage(G.thin,c-283,p.m+30);T(g,q.carlig[0],c,p.m+166,F(sz),C.ink);T(g,q.carlig[1],c,p.m+166+sz*1.12,F(sz),C.ink);T(g,'CINE E?',c,p.m+352,FS(50),C.red,'center',8);G.qp[i][0]=p}
  {const w=650,p=patch(w,q.h2?236:176,{edge:C.ochre});T(p.g,'INDICIU',p.m+w/2,p.m+54,FS(34),'#8A5E10','center',5);const z=fit(p.g,q.h,w-60,s=>F(s,900,'italic'),76);T(p.g,q.h,p.m+w/2,p.m+(q.h2?124:134),z,C.ink);if(q.h2)T(p.g,q.h2,p.m+w/2,p.m+194,z,C.ink);q.hp=p}
  if(q.variante)q.vp=q.variante.map((v,j)=>{const w=650,p=patch(w,112,{edge:C.ochre}),g=p.g;T(g,'ABC'[j],p.m+62,p.m+78,F(66),C.red);T(g,v,p.m+116,p.m+75,fit(g,v,w-150,s=>F(s,700),54),C.ink,'left');return p});
  {const p=patch(880,1060),g=p.g,m=p.m,c=m+440;g.drawImage(G.art[q.art],c-203,m+40);T(g,q.n,c,m+540,fit(g,q.n,800,s=>F(s),104),C.red);
   T(g,q.viata,c,m+602,fit(g,q.viata,800,s=>F(s,500),42),C.ink);g.drawImage(G.thin,c-283,m+634);T(g,'ȘTIAI?',c,m+752,FS(36),C.red,'center',6);q.card=p}
  {const[cv2,g]=mk(880,250),sz=Math.min(...q.surpriza.map(r=>{let z=84;do{g.font=F(z,900,'italic');if(g.measureText(r).width<=750)break;z-=2}while(z>46);return z}));
   q.surpriza.forEach((r,j)=>T(g,r,440,96+j*sz*1.16,F(sz,900,'italic'),C.ink));q.sp={c:cv2}}
 });
 // flights
 }
const CY=900;
function map(v){const s=W/v[2],g=X,lo=s<1,ALL=lo?G.allL:G.all,RO=lo?G.roL:G.ro;g.setTransform(1,0,0,1,0,0);g.fillStyle=C.sea;g.fillRect(0,0,W,H);
 const tf=()=>g.setTransform(s,0,0,s,540-v[0]*s,CY-v[1]*s);tf();
 const l=Math.log2(s),L=Math.floor(l),f=l-L;
 const pat=(p,base,path)=>{for(const[k,a]of[[L,1-f],[L+1,f]]){if(a<.02)continue;const q=base/Math.pow(2,k);p.setTransform(new DOMMatrix([q,0,0,q,0,0]));g.globalAlpha=a;g.fillStyle=p;path?g.fill(path):g.fillRect(v[0]-v[2],v[1]-v[2]*1.2,v[2]*2,v[2]*2.4)}g.globalAlpha=1};
 pat(G.wave,.8);
 g.lineJoin='round';g.lineCap='round';
 for(const[w,c]of[[34,'rgba(120,170,185,.22)'],[18,'rgba(150,195,205,.30)']]){g.lineWidth=w/s;g.strokeStyle=c;g.stroke(ALL)}
 for(const q of G.fill){g.fillStyle=q.col;g.fill(lo?q.q:q.p)}
 pat(G.hatch,.75,ALL);
 g.strokeStyle='#5F8FA3';if(s>1.1){g.globalAlpha=cl((s-1.1)/.8)*.65;g.lineWidth=2/s;g.stroke(G.r2)}g.globalAlpha=.95;g.lineWidth=cl(2+s,2.4,5)/s;g.stroke(G.r1);g.globalAlpha=1;
 g.fillStyle=C.sea2;g.fill(G.lakes);
 g.strokeStyle='rgba(50,28,14,.55)';g.lineWidth=2.2/s;g.stroke(ALL);
 g.strokeStyle=C.linen;g.lineWidth=9/s;g.stroke(RO);
 g.strokeStyle=C.dred;g.lineWidth=5/s;for(const[k,a]of[[L,1-f],[L+1,f]]){if(a<.02)continue;const q=1/Math.pow(2,k);g.setLineDash([13*q,11*q]);g.globalAlpha=a;g.stroke(RO)}g.setLineDash([]);g.globalAlpha=1;
 g.setTransform(1,0,0,1,0,0);
 const S=p=>[540+(p[0]-v[0])*s,CY+(p[1]-v[1])*s];
 const mz=cl(9+s*9,9,34);for(const p of MAP.mt){const[x,y]=S(p);if(x<-60||x>1140||y<-60||y>1980)continue;g.lineWidth=mz*.16;g.strokeStyle='rgba(60,30,15,.75)';for(const[dx,dy,k]of[[-.8,.3,.7],[.9,.35,.65],[0,0,1]]){const a=x+dx*mz,b=y+dy*mz;g.beginPath();g.moveTo(a-mz*.7*k,b+mz*.5*k);g.lineTo(a,b-mz*.6*k);g.lineTo(a+mz*.7*k,b+mz*.5*k);g.stroke()}}
 const txt=(o,font,col,a,hal)=>{if(a<=0)return;g.globalAlpha=a;g.font=font;g.textAlign='center';g.textBaseline='middle';for(const k in o){const[x,y]=S(o[k]);if(x<-200||x>1280||y<-50||y>1970)continue;g.strokeStyle=hal;g.lineWidth=7;g.strokeText(k,x,y);g.fillStyle=col;g.fillText(k,x,y)}g.globalAlpha=1};
 const reg=cl((s-1.25)/.35);g.letterSpacing='3px';
 const ls=cl(24+s*5,24,42);const wl={...MAP.lab};if(reg>0.01)delete wl['ROMÂNIA'];if(s<.95){delete wl['R. MOLDOVA'];delete wl['ELVEȚIA'];delete wl['SLOVACIA']}
 txt(wl,FS(ls),C.ink,.9,'rgba(241,232,212,.55)');
 g.letterSpacing='1px';txt(MAP.reg,F(cl(30+s*5,34,52),700,'italic'),C.white,reg*.95,'rgba(110,15,20,.75)');
 g.letterSpacing='4px';txt(MAP.sea,F(ls+2,700,'italic'),'#BFD8DF',.8,'rgba(36,70,90,.6)');g.letterSpacing='0px';
 return S;}
const put=(p,cx,cy,k=1,a=1,r=0)=>{if(k<=0||a<=0)return;X.save();X.globalAlpha=a;X.translate(cx,cy);X.rotate(r);X.scale(k,k);X.drawImage(p.c,-p.c.width/2,-p.c.height/2);X.restore()};
function route(a,b,k){if(k<=0)return;const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),bend=Math.min(.16*n,150),mx=(a[0]+b[0])/2+(Math.abs(dy)>Math.abs(dx)?bend*.8:0),my=(a[1]+b[1])/2-(Math.abs(dy)>Math.abs(dx)?0:bend);
 const P=t=>[(1-t)**2*a[0]+2*t*(1-t)*mx+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*my+t*t*b[1]];
 const m=Math.max(3,Math.round(n/34));X.lineCap='round';for(let i=0;i<m;i++){const t0=(i+.2)/m,t1=(i+.8)/m;if(t0>k)break;const p=P(t0),q=P(Math.min(t1,k));if(Math.max(p[0],q[0])<-50||Math.min(p[0],q[0])>1130)continue;for(const[w,c,o]of[[17,'rgba(25,8,4,.4)',4],[14,C.linen,0],[8.5,C.red,0]]){X.lineWidth=w;X.strokeStyle=c;X.beginPath();X.moveTo(p[0],p[1]+o);X.lineTo(q[0],q[1]+o);X.stroke()}}}
function pin(p,k,col,solid,pulse){if(k<=0)return;X.save();X.translate(...p);if(pulse!=null){X.globalAlpha=(1-pulse)*.8;X.strokeStyle=C.white;X.lineWidth=5;X.beginPath();X.arc(0,0,20+pulse*60,0,7);X.stroke();X.globalAlpha=1}X.scale(k,k);X.fillStyle='rgba(20,8,4,.4)';X.beginPath();X.arc(0,5,25,0,7);X.fill();X.fillStyle=C.linen;X.beginPath();X.arc(0,0,25,0,7);X.fill();X.lineWidth=7;X.strokeStyle=col;X.beginPath();X.arc(0,0,18,0,7);X.stroke();if(solid){X.fillStyle=col;X.beginPath();X.arc(0,0,9,0,7);X.fill()}X.restore()}
function tag(q,p,k,side,which,wide){k*=cl(p[0]/60)*cl((W-p[0])/60);if(k<=0)return;const L=which?q.ld:q.lb,o=side*(L.h/2+58);let x=p[0],y=p[1]+o;const lim=L.w/2+40;x=cl(x,lim,W-lim-(wide?70:0));
 X.strokeStyle=which?C.red:C.blue;X.lineWidth=5;X.setLineDash([9,8]);X.lineCap='round';X.beginPath();X.moveTo(p[0],p[1]+side*26);X.lineTo(x,p[1]+side*(26+34*Math.min(1,k)));X.stroke();X.setLineDash([]);put(L,x,y,k,1,(which?1:-1)*.012)}
function clock(t){// t 0..5
 const x=165,y=1425,left=Math.min(4,4-t),k=back(pg(t,-.1,.25))*(1-out(pg(t,3.85,4)));if(k<=0)return;const n=Math.ceil(left-1e-6),beat=1-out(pg(t%1,0,.3));X.save();X.translate(x,y);X.scale(k*(1+.07*beat),k*(1+.07*beat));
 X.shadowColor='rgba(15,8,4,.55)';X.shadowBlur=20;X.shadowOffsetY=8;X.fillStyle=C.linen;X.beginPath();X.arc(0,0,112,0,7);X.fill();X.shadowColor='transparent';X.fillStyle=WEAVE;X.fill();
 const m=40;X.lineCap='round';X.lineWidth=10;for(let i=0;i<m;i++){const on=i>=t/4*m,a=-Math.PI/2+(i+.5)/m*Math.PI*2;X.strokeStyle=on?(n<=2?C.red:C.ink):'rgba(35,24,21,.14)';X.beginPath();X.moveTo(Math.cos(a)*84,Math.sin(a)*84);X.lineTo(Math.cos(a)*97,Math.sin(a)*97);X.stroke()}
 T(X,String(Math.max(1,n)),0,41,F(124),n<=2?C.red:C.ink);X.restore()}

// ---- glob dinamic
const D=GLOBE;const land={type:'GeometryCollection',geometries:D.map(d=>d.g)};let VG,STARS;
function globe(rot,R,cy){const g=X,pr=d3.geoOrthographic().rotate(rot).translate([540,cy]).scale(R).clipAngle(90).precision(.4),path=d3.geoPath(pr,g);
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#16303F';g.fillRect(0,0,W,H);
 STARS??=Array.from({length:70},()=>[rnd()*W,rnd()*H,4+rnd()*5]);g.strokeStyle='rgba(214,190,130,.55)';g.lineWidth=2.4;g.lineCap='round';for(const[x,y,z]of STARS){g.beginPath();g.moveTo(x-z,y-z);g.lineTo(x+z,y+z);g.moveTo(x-z,y+z);g.lineTo(x+z,y-z);g.stroke()}
 g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=50;g.fillStyle=C.sea;g.beginPath();g.arc(540,cy,R,0,7);g.fill();g.restore();
 g.save();g.beginPath();g.arc(540,cy,R,0,7);g.clip();G.wave.setTransform(new DOMMatrix([.8,0,0,.8,-rot[0]*3,0]));g.fillStyle=G.wave;g.fillRect(0,0,W,H);
 g.strokeStyle='rgba(150,195,205,.16)';g.lineWidth=2;g.beginPath();path(d3.geoGraticule().step([15,15])());g.stroke();
 g.lineJoin='round';for(const[w,c]of[[30,'rgba(120,170,185,.22)'],[15,'rgba(150,195,205,.30)']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();path(land);g.stroke()}
 for(const d of D){g.fillStyle=d.a=='ROU'?C.ro:LAND[NAT[d.a]??d.m%7];g.beginPath();path(d.g);g.fill()}
 G.hatch.setTransform(new DOMMatrix([.75,0,0,.75,0,0]));g.fillStyle=G.hatch;g.beginPath();path(land);g.fill();g.strokeStyle='rgba(50,28,14,.55)';g.lineWidth=2;g.beginPath();path(land);g.stroke();
 const ro=D.find(d=>d.a=='ROU').g;g.strokeStyle=C.linen;g.lineWidth=6;g.beginPath();path(ro);g.stroke();g.strokeStyle=C.dred;g.lineWidth=3;g.beginPath();path(ro);g.stroke();
 const sh=g.createRadialGradient(540-R*.3,cy-R*.35,R*.3,540,cy,R);sh.addColorStop(0,'rgba(255,240,200,.10)');sh.addColorStop(.6,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(8,14,20,.6)');g.fillStyle=sh;g.fillRect(0,0,W,H);g.restore();
 g.strokeStyle=C.ochre;g.lineWidth=5;g.setLineDash([12,10]);g.beginPath();g.arc(540,cy,R+12,0,7);g.stroke();g.setLineDash([]);
 g.font=FS(30);g.textAlign='center';g.textBaseline='middle';g.letterSpacing='3px';const c0=[-rot[0],-rot[1]];const a=cl((R-430)/60)*cl((900-R)/200);for(const[n,p,sea]of CFG.nume||[]){if(d3.geoDistance(p,c0)>.98)continue;const q=pr(p);g.globalAlpha=.9*a;g.strokeStyle=sea?'rgba(36,70,90,.6)':'rgba(241,232,212,.55)';g.lineWidth=7;g.strokeText(n,...q);g.fillStyle=sea?'#BFD8DF':C.ink;g.fillText(n,...q)}g.globalAlpha=1;g.letterSpacing='0px';
 return pr}
function dash(P,n,k,col){X.lineCap='round';for(let i=0;i<n;i++){const u=(i+.2)/n,w=(i+.8)/n;if(u>k)break;const c=P(u),d=P(Math.min(w,k));for(const[lw,cc,o]of[[17,'rgba(25,8,4,.4)',4],[14,C.linen,0],[8.5,col,0]]){X.lineWidth=lw;X.strokeStyle=cc;X.beginPath();X.moveTo(c[0],c[1]+o);X.lineTo(d[0],d[1]+o);X.stroke()}}}
function lbl(e,p,k,side,wide){if(k<=0)return;const o=side*(e.L.h/2+58),lim=e.L.w/2+34,x=cl(p[0]+(e.dx||0),lim,W-lim-(wide?60:0)),y=p[1]+o;X.strokeStyle=C[e.c];X.lineWidth=5;X.setLineDash([9,8]);X.lineCap='round';X.beginPath();X.moveTo(p[0],p[1]+side*26);X.lineTo(x,p[1]+side*(26+34*Math.min(1,k)));X.stroke();X.setLineDash([]);put(e.L,x,y,k,1,side*.012)}
let V;

let FF=0;// 1 = fundalul trecerii spre inceput, fara fisa
function fisa(t,q){const sus=q.nou?-1600*Math.pow(pg(t,SF-.5,SF),2):0;put(q.card,540,1010+sus,.6+.4*back(pg(t,TA,TA+.4)),pg(t,TA,TA+.12));if(q.nou&&t>=TA+1.1){const k=pg(t,TA+1.1,TA+1.4);put(q.sp,540,1010+sus+380,.7+.3*back(k),k)}}
function draw(t){X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;const q=CFG,st=q.st,A=st[0],Z=st[st.length-1],gone=t>=TA?1-out(pg(t,TA,TA+.2)):1;
 if(!V){V={a:d3.interpolateZoom([G.v0[0],G.v0[1],G.v0[2]*.9],[...A.P,A.w||420])};
  if(!q.glob){const xs=st.map(e=>e.P[0]),ys=st.map(e=>e.P[1]);const w=[(Math.min(...xs)+Math.max(...xs))/2+(q.ox||0),(Math.min(...ys)+Math.max(...ys))/2+(q.oy||0),q.w];V.w=w;V.b=d3.interpolateZoom([...A.P,A.w||420],w)}}
 if(q.glob==2){// ---- doar glob: Romania -> nastere -> moarte
  const RO=[25,46],te=4.4,a=io(pg(t,.15,1.3)),k=io(pg(t,2.1,te)),mid=(p,z,u)=>[p[0]+(z[0]-p[0])*u,p[1]+(z[1]-p[1])*u],m=t<2.1?mid(RO,A.ll,a):mid(A.ll,q.gc,k),R=t<2.1?640+(900-640)*a:900+(q.R-900)*k,cy=CY+40*k,pr=globe([-m[0]-(t>te?(t-te)*.35:0),-m[1],0],R,cy);
  const I=d3.geoInterpolate(A.ll,Z.ll),lift=u=>{const e=pr(I(u)),h=1+.2*Math.sin(Math.PI*u);return[540+(e[0]-540)*h,cy+(e[1]-cy)*h]};
  if(gone>0){dash(lift,24,io(pg(t,2.5,te)),C.red);const b=pr(A.ll),z=pr(Z.ll);pin(b,back(pg(t,1,1.3))*gone,C[A.c],false,t<1.9?pg(t,1.05,1.75):null);lbl(A,b,back(pg(t,1.05,1.4))*gone,A.s||-1,1);pin(z,back(pg(t,te-.05,te+.25))*gone,C[Z.c],1,t<5.2?pg(t,te,te+.8):null);lbl(Z,z,back(pg(t,te+.05,te+.4))*gone,Z.s||-1)}
  X.drawImage(G.over,0,0);
 }else if(q.glob){// ---- harta -> glob
  const tg=2.0,te=4.4;const eu=t<tg+.35;
  if(eu){const v=t<1.45?V.a(io(pg(t,0,1.25))):t<tg?d3.interpolateZoom([...A.P,420],[...A.P,2646])(io(pg(t,1.45,tg)*.5)*2):[...A.P,1080*6371/(2600+(q.R-2600)*io(pg(t,tg,3.5)))];const S=map(v);const b=S(A.P);X.drawImage(G.over,0,0);pin(b,back(pg(t,1,1.3)),C[A.c],false,t<1.8?pg(t,1.05,1.75):null);lbl(A,b,back(pg(t,1.05,1.4)),-1)}
  if(t>=tg){const f=pg(t,tg,tg+.35);let save;if(f<1){save=mk(W,H);save[1].drawImage(cv,0,0)}
   const k=io(pg(t,tg,te)),kR=io(pg(t,tg,3.5)),rot=[-(A.ll[0]+(q.gc[0]-A.ll[0])*k)-(t>te?(t-te)*.35:0),-(A.ll[1]+(q.gc[1]-A.ll[1])*k),0],R=2600+(q.R-2600)*kR,pr=globe(rot,R,CY+40*k);
   const I=d3.geoInterpolate(A.ll,Z.ll),dist=d3.geoDistance(A.ll,Z.ll),lift=u=>{const p=I(u),a=pr(p),h=1+.22*Math.sin(Math.PI*u)*Math.min(1,dist);return[540+(a[0]-540)*h,(CY+40*k)+(a[1]-CY-40*k)*h]};
   if(gone>0){dash(lift,24,io(pg(t,2.5,te)),C.red);const b=pr(A.ll),z=pr(Z.ll);
    pin(b,gone,C[A.c],false,null);lbl(A,b,gone,A.s||-1,1);const kz=back(pg(t,te-.05,te+.25))*gone;pin(z,kz,C[Z.c],1,t<5.2?pg(t,te,te+.8):null);lbl(Z,z,back(pg(t,te+.05,te+.4))*gone,Z.s||-1)}
   X.drawImage(G.over,0,0);if(f<1){X.globalAlpha=1-f;X.drawImage(save[0],0,0);X.globalAlpha=1}}
 }else{// ---- traseu pe harta, cu opriri
  const v=t<1.7?V.a(io(pg(t,0,1.25))):V.b(io(pg(t,1.6,2.9)));if(t>2.9)v[2]*=1-.05*pg(t,2.9,14);const S=map(v);X.drawImage(G.over,0,0);const ps=st.map(e=>S(e.P)),n=st.length-1,t0=2.3,t1=4.7;
  if(gone>0){for(let i=0;i<n;i++){const k=pg(t,t0+(t1-t0)*i/n,t0+(t1-t0)*(i+1)/n);if(k<=0)continue;const a=ps[i],b=ps[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2-L*(q.arc??.12)];dash(u=>[(1-u)**2*a[0]+2*u*(1-u)*m[0]+u*u*b[0],(1-u)**2*a[1]+2*u*(1-u)*m[1]+u*u*b[1]],Math.max(3,Math.round(L/34)),n>1?k:io(k),C.red)}
   st.forEach((e,i)=>{const ti=i?t0+(t1-t0)*i/n-.05:1;const k=back(pg(t,ti,ti+.3))*gone;pin(ps[i],k*(i&&i<n?.72:1),C[e.c],i>0,pg(t,ti+.05,ti+.75)<1&&k>0?pg(t,ti+.05,ti+.75):null);if(e.l)lbl(e,ps[i],back(pg(t,ti+.05,ti+.4))*gone,e.s||-1,1)})}}
 if(t<TA||FF)put(G.qp[0][0],540,q.nou?350:330);else put(G.qp[0][1],540,330,1+.06*Math.sin(Math.PI*pg(t,TA,TA+.3)));
 if(t>=5.1&&t<TA)clock(t-5.2);
 if(q.nou){if(q.vp)q.vp.forEach((p,j)=>put(p,645,1290+j*135,back(pg(t,5.15+j*.12,5.45+j*.12))*gone));else put(q.hp,645,1425,back(pg(t,6.1,6.45))*gone)}
 else put(q.hp,q.h.length>14?620:545,1435,back(pg(t,7,7.35))*gone);
 if(t>=TA&&!FF)fisa(t,q);
}
const SF=(CFG.sfarsit||14)-1/FPS;
window.ready=(async()=>{await Promise.all(['900 40px Aleg','700 40px Aleg','500 40px Aleg','italic 900 40px Aleg','italic 700 40px Aleg','italic 500 40px Aleg','700 40px AlegS','800 40px AlegS'].map(f=>document.fonts.load(f,'aăâîșțȚȘ')));build();return TOTAL})();
window.frame=(n,q=.92)=>{const t=n/FPS,u=CFG.nou?pg(t,SF-.5,SF):0;sd=7;FF=u>0?1:0;draw(t);FF=0;
 if(u>0){const[c,g]=mk(W,H);g.drawImage(cv,0,0);sd=7;draw(0);X.setTransform(1,0,0,1,0,0);X.globalAlpha=1-io(u);X.drawImage(c,0,0);X.globalAlpha=1;fisa(t,CFG)}return cv.toDataURL('image/jpeg',q).slice(23)};
