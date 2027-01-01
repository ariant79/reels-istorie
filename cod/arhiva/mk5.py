import json
b=open('bake3.mjs').read()
b=b.replace("vidra:[","bintinti:[23.28,45.915],banesti:[25.77,45.10],benesti:[23.90,44.62],sibiu:[24.15,45.80],nurnberg:[11.08,49.45],vidra:[").replace("map3.js","map5.js")
open('bake5.mjs','w').write(b)
s=open('reel4.js').read()
def r(a,c):
    global s
    assert a in s,a
    s=s.replace(a,c)
def q(b,d,by,dy,n,bp,bd,dp,dd,f1,f2,h,art,bs,mn,cw):
    return json.dumps(dict(b=b,d=d,by=by,dy=dy,n=n,bp=bp,bd=bd,dp=dp,dd=dd,f=[f1,f2],h=h,art=art,bs=bs,ds=-bs,min=mn,cw=cw),ensure_ascii=False)
Q="["+",\n".join([
 q('bintinti','banesti','1882','1913','Aurel Vlaicu','Binținți, Hunedoara','19 noiembrie 1882','Bănești, lângă Câmpina','13 septembrie 1913','S-a prăbușit cu avionul construit de el,','încercând să treacă munții Carpați.','și-a construit avionul','aero',-1,620,320),
 q('benesti','bucuresti','1799','1875','Petrache Poenaru','Benești, Vâlcea','10 ianuarie 1799','București','2 octombrie 1875','A brevetat la Paris, în 1827,','un strămoș al stiloului de azi.','îl ai în penar','stilou',-1,540,320),
 q('sibiu','nurnberg','1894','1989','Hermann Oberth','Sibiu','25 iunie 1894','Nürnberg, Germania','28 decembrie 1989','Unul dintre părinții rachetei','și ai zborului în cosmos.','cu ochii la stele','racheta',1,0,420)])+"]"
i=s.index("const Q=[");j=s.index("const INTRO=");s=s[:i]+"const Q="+Q+";\n"+s[j:]
A=""" aero(g){disc(g,C.sea2);g.fillStyle=C.white;[[12,45,8],[18,48,6],[46,13,7]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r,r*.45,0,0,7);g.fill()});g.save();g.translate(29,28);g.rotate(-.12);
  g.fillStyle=C.linen;g.fillRect(-23,-12,46,7);g.fillStyle=C.red;g.fillRect(-23,-12,5,7);g.fillRect(18,-12,5,7);g.strokeStyle=C.ink;g.lineWidth=1.3;for(const x of[-16,16]){g.beginPath();g.moveTo(x,-6);g.lineTo(0,11);g.stroke()}
  g.fillStyle='#5B4636';g.fillRect(-1.5,-15,3,27);poly(g,C.ochre,[-7,6],[7,6],[5,14],[-5,14]);g.fillStyle=C.ink;for(const x of[-6,6]){g.beginPath();g.arc(x,18,3.4,0,7);g.fill()}g.fillStyle=C.linen;for(const x of[-6,6])g.fillRect(x-1,17,2,2);g.restore();},
 stilou(g){disc(g,C.dred);g.save();g.translate(31,27);g.rotate(.72);g.fillStyle=C.sea;g.fillRect(-5,-25,10,28);g.fillStyle=C.ochre;g.fillRect(-5,-25,10,3);g.fillRect(-5,-3,10,3);g.fillRect(3,-20,2,13);g.fillStyle=C.ink;g.fillRect(-4,3,8,5);poly(g,C.ochre,[-4.5,8],[4.5,8],[1,23],[-1,23]);g.fillStyle=C.ink;g.fillRect(-.6,13,1.4,9);g.restore();
  g.strokeStyle=C.linen;g.lineWidth=2;g.beginPath();g.moveTo(15,46);g.bezierCurveTo(24,40,24,54,32,47);g.bezierCurveTo(37,43,38,51,46,45);g.stroke();},
 racheta(g){disc(g,C.sea);g.fillStyle=C.white;[[10,20],[16,11],[47,38],[43,48],[50,24],[12,35]].forEach(p=>g.fillRect(...p,1.6,1.6));g.fillStyle=C.ochre;g.beginPath();g.arc(45,14,5,0,7);g.fill();g.save();g.translate(27,28);g.rotate(.45);
  poly(g,C.red,[-6,6],[-12,17],[-6,14]);poly(g,C.red,[6,6],[12,17],[6,14]);poly(g,C.linen,[0,-22],[5,-13],[6.5,-3],[6,14],[-6,14],[-6.5,-3],[-5,-13]);poly(g,C.red,[0,-22],[5,-13],[-5,-13]);g.fillStyle=C.blue;g.beginPath();g.arc(0,-4,3.2,0,7);g.fill();g.fillStyle=C.ink;g.fillRect(-4,14,8,2);
  poly(g,C.ochre,[-4,16],[4,16],[0,28]);poly(g,C.red,[-2,16],[2,16],[0,22]);g.restore();},
"""
k=s.index(" flag(g){");s=s[:k]+A+s[k:]
r("INTRO=3,","INTRO=0,");r("INTRO+5*QL","INTRO+3*QL");r("if(i>=5){t-=5*QL","if(i>=3){t-=3*QL");r("put(Q[4].card","put(Q[2].card");r("put(G.qp[4][1]","put(G.qp[2][1]")
r("`ÎNTREBAREA ${i+1} DIN 5`","(i?`ÎNTREBAREA ${i+1} DIN 3`:'NĂSCUT AICI. MORT ACOLO.')")
r("ghicit din 5?","ghicit din 3?");r("(i-2)*164-78,m+428,156,156","(i-1)*220-95,m+412,190,190")
r("330-700*(1-out(pg(t,i?.3:.05,i?.7:.5)))","i?330-700*(1-out(pg(t,.3,.7))):330")
r("'Marii inventatori',c,m+938,F(76)","'Știință și medicină',c,m+938,F(74)")
open('reel5.js','w').write(s)
open('index5.html','w').write(open('index4.html').read().replace('map3.js','map5.js').replace('reel4.js','reel5.js'))
open('shot5.mjs','w').write(open('shot4.mjs').read().replace('index4.html','index5.html').replace('e4_','e5_'))
a=open('snd_s.py').read()
def ra(x,y):
    global a
    assert x in a,x
    a=a.replace(x,y)
ra("T=69.3;","T=42.2;");ra("I=1.5;","I=0.;");ra("range(5):\n    s=I","range(3):\n    s=I");ra("o=I+5*Q","o=I+3*Q");ra("'snd_s.wav'","'snd5.wav'")
i=a.index("for b,m in[(0,74),(.5,77),(1,80)");j=a.index("add(drum(),0,.7)");a=a[:i]+a[j:]
open('snd5.py','w').write(a)
