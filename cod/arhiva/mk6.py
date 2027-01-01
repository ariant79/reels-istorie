import json
s=open('reel5.js').read()
def r(a,c):
    global s
    assert a in s,a
    s=s.replace(a,c)
i=s.index("const Q=[");j=s.index("const INTRO=")
q=dict(b='bucuresti',d='bucuresti',by='1886',dy='1972',n='Henri Coandă',bp='București',bd='7 iunie 1886',dp='București',dd='25 noiembrie 1972',f=['În 1910 și-a expus avionul la Paris.','„Efectul Coandă” îi poartă numele.'],h='inventator',art='efect',bs=-1,ds=1,min=2000,cw=420)
s=s[:i]+"const Q=["+json.dumps(q,ensure_ascii=False)+"];\n"+s[j:]
k=s.index(" flag(g){")
s=s[:k]+""" efect(g){g.save();g.beginPath();g.arc(29,29,28.6,0,7);g.clip();g.fillStyle=C.blue;g.fillRect(0,0,58,58);
  g.fillStyle=C.linen;g.beginPath();g.moveTo(9,36);g.bezierCurveTo(8,26,24,25,38,32);g.quadraticCurveTo(46,36,52,43);g.quadraticCurveTo(30,41,9,40);g.fill();g.fillStyle=C.red;g.beginPath();g.moveTo(9,36);g.bezierCurveTo(8,29,14,27.5,21,27.6);g.lineTo(19,40.3);g.lineTo(9,40);g.fill();
  g.lineCap='round';g.lineWidth=2;for(const[o,c]of[[0,C.ochre],[5,C.white],[10,C.ochre]]){g.strokeStyle=c;g.beginPath();g.moveTo(1,24-o);g.bezierCurveTo(16,20-o,30,21-o,41,28-o*.8);g.quadraticCurveTo(48,33-o*.6,55,41-o*.4);g.stroke()}g.restore();},
"""+s[k:]
r("`ÎNTREBAREA ${i+1} DIN 3`","'x'")
r("INTRO+3*QL+OUTRO","14")
r("'Ai ghicit?':'Cine e?'","'L-ai ghicit?':'Cine e?'")
r("'NĂSCUT AICI. MORT ACOLO.'","'NĂSCUT ȘI MORT ÎN ACELAȘI ORAȘ'")
r("G.fly=[];","G.lp=lab('PARIS','1910',C.moss);G.fly=[];")
r("(i-1)*220-95","-95")
# cronometru de 4 secunde
r("left=5-t","left=4-t");r("pg(t,4.85,5)","pg(t,3.85,4)");r("i>=t/5*m","i>=t/4*m")
i=s.index("function draw(t){");j=s.index("window.ready=")
s=s[:i]+"""let V;
function draw(t){X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;const q=Q[0],P=MAP.pts.paris,B=q.B;
 if(!V){const w=[(B[0]+P[0])/2+30,(B[1]+P[1])/2+20,Math.abs(B[0]-P[0])/.62];V={w,a:d3.interpolateZoom([G.v0[0],G.v0[1],G.v0[2]*.9],q.vb),b:d3.interpolateZoom(q.vb,[...P,460]),c:d3.interpolateZoom([...P,460],w)}}
 let v=t<1.7?V.a(io(pg(t,0,1.25))):t<3.7?V.b(io(pg(t,1.7,2.8))):V.c(io(pg(t,3.7,4.8)));if(t>4.8)v=[v[0],v[1],V.w[2]*(1-.06*pg(t,4.8,14))];
 const S=map(v);X.drawImage(G.over,0,0);const b=S(B),p=S(P),TA=9.2,gone=t>=TA?1-out(pg(t,TA,TA+.2)):1;
 if(gone>0){route(b,p,io(pg(t,1.7,2.8)));
  if(t>3.9){const k=io(pg(t,3.9,4.8));/* intoarcerea, arc de jos */const m=[(b[0]+p[0])/2,(b[1]+p[1])/2+150],F=u=>[(1-u)**2*p[0]+2*u*(1-u)*m[0]+u*u*b[0],(1-u)**2*p[1]+2*u*(1-u)*m[1]+u*u*b[1]],n=Math.max(3,Math.round(Math.hypot(b[0]-p[0],b[1]-p[1])/34));X.lineCap='round';for(let i=0;i<n;i++){const u=(i+.2)/n;if(u>k)break;const c=F(u),d=F(Math.min((i+.8)/n,k));for(const[w,col,o]of[[17,'rgba(25,8,4,.4)',4],[14,C.linen,0],[8.5,C.blue,0]]){X.lineWidth=w;X.strokeStyle=col;X.beginPath();X.moveTo(c[0],c[1]+o);X.lineTo(d[0],d[1]+o);X.stroke()}}}
  const pk=back(pg(t,2.65,2.95))*gone;pin(p,pk,C.moss,1,t<3.7?pg(t,2.8,3.5):null);const lk=back(pg(t,2.8,3.15))*gone*cl(p[0]/60);put(G.lp,cl(p[0],165,915),p[1]-125,lk);
  pin(b,back(pg(t,1,1.3))*gone,C.blue,t>4.7,t<1.7?pg(t,1.05,1.7):t>4.7&&t<5.5?pg(t,4.7,5.4):null);
  tag(q,b,back(pg(t,1.05,1.4))*gone,-1,0,t>3.7);tag(q,b,back(pg(t,4.7,5.05))*gone,1,1,true)}
 if(t<TA)put(G.qp[0][0],540,330);else put(G.qp[0][1],540,330,1+.06*Math.sin(Math.PI*pg(t,TA,TA+.3)));
 if(t>=5.1&&t<TA)clock(t-5.2);
 put(q.hp,545,1435,back(pg(t,7,7.35))*gone);
 if(t>=TA)put(q.card,540,1010,.6+.4*back(pg(t,TA,TA+.4)),pg(t,TA,TA+.12));
}
"""+s[j:]
s=s.replace("q.f2=d3.interpolateZoom(q.vd,q.vw);","q.f2=q.f1;")
open('reel6.js','w').write(s)
open('index6.html','w').write(open('index5.html').read().replace('reel5.js','reel6.js'))
open('shot6.mjs','w').write(open('shot5.mjs').read().replace('index5.html','index6.html').replace('e5_','e6_'))
a=open('snd5.py').read();a=a.replace('T=42.2;','T=14.;');i=a.index("for i in range(3):");j=a.index("X=np.stack([L,Rr],1)")
a=a[:i]+"""s=0.
seg(s,9.5,arp,.17)
for b,m in mel:add(pluck(m,1.5,.75),s+b*B,.26,.1)
for b in(2,4,6,8):add(drum(),s+b*B,.42)
for t0,d in((0,1.2),(1.7,1.1),(3.7,1.1)):add(whoosh(d),t0,.10,.2)
for p in(1.05,2.7,4.75):add(tone(180,.25,22,(1,.4)),p,.35)
c=5.2;seg(c,7,[50,50,57,50,50,50,57,50],.13)
for k in range(4):
    add(tick(k>=2),c+k,.30);add(drum(),c+k,.22+.08*k)
    if k>=1:add(tick(0),c+k+.5,.16)
add(tone(1174,.7,7,(1,.3)),7.05,.07)
a=9.2;add(drum(1),a,.7)
for j,m in enumerate([50,57,62,66,69,74,78]):add(pluck(m,2.8,.7),a+j*.022,.27,(j-3)*.1)
for j,f in enumerate([1174.7,1480,1760]):add(tone(f,1.6,3.5,(1,.25)),a+.08*j,.06)
for b,m in[(1.5,81),(2,80),(3,77),(3.5,76),(4,74),(5.5,69),(6,74)]:add(pluck(m,1.8,.75),a+b*B,.22)
for b in(2,4,6):add(drum(),a+b*B,.35)
"""+a[j:]
a=a.replace("'snd5.wav'","'snd6.wav'");open('snd6.py','w').write(a)
