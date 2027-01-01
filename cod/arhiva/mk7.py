# motor pentru reel-uri cu o singura personalitate: solo.js + cfg_*.js
s=open('reel6.js').read()
def r(a,c):
    global s
    assert a in s,a
    s=s.replace(a,c)
i=s.index("const Q=[");j=s.index("const INTRO=")
s=s[:i]+"const Q=[CFG];\n"+s[j:]
k=s.index(" flag(g){")
s=s[:k]+""" tabela(g){disc(g,C.blue);g.fillStyle='#5B4636';g.fillRect(15,40,4,14);g.fillRect(39,40,4,14);g.fillStyle=C.ochre;g.fillRect(4,16,50,26);g.fillStyle=C.ink;g.fillRect(6,18,46,22);
  const D={1:['.X.','XX.','.X.','.X.','.X.','.X.','XXX'],0:['XXX','X.X','X.X','X.X','X.X','X.X','XXX']};let x=9;for(const c of'1.00'){if(c=='.'){g.fillStyle=C.white;g.fillRect(x,34,2,2);x+=4;continue}D[c].forEach((l,b)=>[...l].forEach((h,a)=>{if(h=='X'){g.fillStyle=C.white;g.fillRect(x+a*3,b<6?22+b*2:34,3,2)}}));x+=12}},
 bocanc(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.sea2;g.fillRect(0,0,58,58);g.fillStyle=C.ochre;g.beginPath();g.arc(44,15,6,0,7);g.fill();g.fillStyle=C.moss;g.fillRect(0,44,58,14);poly(g,C.linen,[-2,58],[14,58],[60,46],[60,44],[40,44]);
  poly(g,'#5B4636',[13,12],[29,12],[29,29],[37,33],[46,36],[48,43],[12,43],[14,30]);g.fillStyle=C.ink;g.fillRect(11,42,38,4);g.fillRect(11,45,11,3);g.fillStyle=C.red;g.fillRect(12,11,18,4);g.fillStyle=C.linen;for(const[y,x]of[[18,24],[22,24],[26,24],[30,28]]){g.fillRect(x,y,6,2)}g.restore();},
 spada(g){disc(g,C.dred);g.save();g.translate(29,29);g.rotate(.78);g.fillStyle=C.white;g.fillRect(-2,-23,4,33);poly(g,C.white,[-2,-23],[2,-23],[0,-27]);g.fillStyle=C.ochre;g.fillRect(-8,9,16,3);g.fillStyle=C.ink;g.fillRect(-1.5,12,3,8);g.fillStyle=C.ochre;g.beginPath();g.arc(0,22,3,0,7);g.fill();g.restore();
  g.save();g.translate(29,29);g.rotate(-.78);g.fillStyle='#8A8074';g.fillRect(-1.8,-12,3.6,37);g.fillStyle=C.ochre;for(let a=0;a<8;a++){g.save();g.translate(0,-17);g.rotate(a*Math.PI/4);poly(g,C.ochre,[-3,-5],[3,-5],[0,-10.5]);g.restore()}g.beginPath();g.arc(0,-17,6.5,0,7);g.fill();g.fillStyle=C.red;g.fillRect(-2,17,4,3);g.restore();},
"""+s[k:]
# placa de titlu
r("a?'RĂSPUNS':(i?'x':'NĂSCUT ȘI MORT ÎN ACELAȘI ORAȘ'),c,p.m+100,FS(34)","a?'RĂSPUNS':q.titlu,c,p.m+100,fit(g,a?'RĂSPUNS':q.titlu,560,s=>FS(s),34)")
r('TA=9.6','TA=9.2')
r("a?'L-ai ghicit?':'Cine e?'","a?q.ghicit:'Cine e?'")
# cardul: doua randuri libere
a=s.index("  row('NAȘTERE',q.bp");b=s.index("\n",a)
s=s[:a]+"  q.randuri.forEach((w,i)=>row(w[0],w[1],w[2],m+672+i*116,C[w[3]]));"+s[b:]
a=s.index("Q.forEach(q=>{q.lb=lab(");b=s.index("\n",a)
s=s[:a]+"Q.forEach(q=>{q.st.forEach(e=>e.l&&(e.L=lab(e.l,e.y,C[e.c])));"+s[b:]
a=s.index("  q.B=MAP.pts[q.b]");b=s.index("\n {const p=patch(900,1010)",a)
s=s[:a]+"  q.st.forEach(e=>e.P=MAP.pts[e.p]);});"+s[b:]
a=s.index("G.lp=lab(");b=s.index("\n",a);s=s[:a]+s[b+1:]
a=s.index("let V;");b=s.index("window.ready=")
s=s[:a]+r"""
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

function draw(t){X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;const q=CFG,st=q.st,A=st[0],Z=st[st.length-1],gone=t>=TA?1-out(pg(t,TA,TA+.2)):1;
 if(!V){V={a:d3.interpolateZoom([G.v0[0],G.v0[1],G.v0[2]*.9],[...A.P,A.w||420])};
  if(!q.glob){const xs=st.map(e=>e.P[0]),ys=st.map(e=>e.P[1]);const w=[(Math.min(...xs)+Math.max(...xs))/2+(q.ox||0),(Math.min(...ys)+Math.max(...ys))/2+(q.oy||0),q.w];V.w=w;V.b=d3.interpolateZoom([...A.P,A.w||420],w)}}
 if(q.glob){// ---- harta -> glob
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
 if(t<TA)put(G.qp[0][0],540,330);else put(G.qp[0][1],540,330,1+.06*Math.sin(Math.PI*pg(t,TA,TA+.3)));
 if(t>=5.1&&t<TA)clock(t-5.2);
 put(q.hp,545,1435,back(pg(t,7,7.35))*gone);
 if(t>=TA)put(q.card,540,1010,.6+.4*back(pg(t,TA,TA+.4)),pg(t,TA,TA+.12));
}
"""+s[b:]
open('solo.js','w').write(s)
import json
cf={
'nadia':dict(titlu='NĂSCUTĂ AICI. LEGENDĂ ACOLO.',ghicit='Ai ghicit-o?',n='Nadia Comăneci',h='nota 10',art='tabela',glob=1,gc=[-24,44],R=505,
  st=[dict(p='onesti',ll=[26.75,46.26],l='NAȘTERE',y='1961',c='blue'),dict(p='onesti',ll=[-73.57,45.5],l='LA 14 ANI',y='1976',c='red')],
  randuri=[['NAȘTERE','Onești','12 noiembrie 1961','blue'],['NOTA 10','Montréal','18 iulie 1976','red']],
  f=['Prima gimnastă cu nota 10 la Olimpiadă.','Tabela, nepregătită, a afișat „1.00”.'],
  nume=[['CANADA',[-95,58]],['S.U.A.',[-93,40]],['OC. ATLANTIC',[-38,36],1],['BRAZILIA',[-52,-8]],['ALGERIA',[3,27]]]),
'brancusi':dict(titlu='A PORNIT PE JOS SPRE PARIS',ghicit='L-ai ghicit?',n='Constantin Brâncuși',h='sculptor',art='bocanc',w=2600,oy=40,arc=.05,
  st=[dict(p='hobita',l='NAȘTERE',y='1876',c='blue',s=1),dict(p='viena',c='moss'),dict(p='munchen',l='PE DRUM',y='1904',c='moss',s=1),dict(p='paris',l='MOARTE',y='1957',c='red')],
  randuri=[['NAȘTERE','Hobița, Gorj','19 februarie 1876','blue'],['MOARTE','Paris, Franța','16 martie 1957','red']],
  f=['O parte din drum a făcut-o cu trenul,','după ce s-a îmbolnăvit de pneumonie.']),
'radu':dict(titlu='2 IANUARIE · AZI, ACUM 498 DE ANI',ghicit='L-ai ghicit?',n='Radu de la Afumați',h='domnitor',art='spada',w=430,oy=22,
  st=[dict(p='targoviste',l='NAȘTERE',y='1493',c='blue',w=300,s=1),dict(p='valcea',l='UCIS AZI',y='1529',c='red')],
  randuri=[['NAȘTERE','Târgoviște','în jurul anului 1493','blue'],['MOARTE','Râmnicu Vâlcea','2 ianuarie 1529','red']],
  f=['Domn al Țării Românești. Piatra lui','de mormânt amintește 20 de bătălii.']),
}
for k,v in cf.items():
    open(f'cfg_{k}.js','w').write('window.CFG='+json.dumps(v,ensure_ascii=False)+';')
    open(f'solo_{k}.html','w').write('<!doctype html><meta charset=utf-8><link rel=stylesheet href=fonts.css><body style="margin:0;background:#000"><canvas id=c width=1080 height=1920></canvas>'+''.join(f'<script src={x}></script>' for x in['d3-color.min.js','d3-interpolate.min.js','d3-array.min.js','d3-geo.min.js','map7.js','globe.js',f'cfg_{k}.js','solo.js']))
m=open('shot6.mjs').read().replace("file:///home/claude/reel/index6.html","file:///home/claude/reel/solo_'+process.env.K+'.html").replace("`e6_${t}","`${process.env.K}_${t}")
open('solo.mjs','w').write(m)
