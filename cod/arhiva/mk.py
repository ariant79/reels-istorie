b=open('bake2.mjs').read()
b=b.replace("barlad:[","sigmaringen:[9.216,48.087],aubonne:[6.391,46.495],cannes:[7.017,43.553],craiova:[23.80,44.32],stefanesti:[24.95,44.87],horea:[22.95,46.47],albaiulia:[23.57,46.07],vladimiri:[23.50,44.81],palermo:[13.36,38.12],vidra:[22.783,46.383],baiadecris:[22.713,46.173],vadeni:[23.27,45.02],muncelu:[27.02,45.96],barlad:[").replace("'Banat':","'Apuseni':[22.33,46.2],'Banat':").replace("map2.js","map3.js")
open('bake3.mjs','w').write(b)
base=open('reel2.js').read()
def ep(n,Q,sub,nxt,sz,art):
    s=base
    i=s.index("const Q=[");j=s.index("const INTRO=");s=s[:i]+"const Q="+Q+";\n"+s[j:]
    k=s.index(" flag(g){");s=s[:k]+art+s[k:]
    for a,c in [("5 domnitori români, câte 5 secunde",sub),("'Regi și oameni de stat',c,m+938,F(66)","'%s',c,m+938,F(%d)"%(nxt,sz))]:
        assert a in s,a; s=s.replace(a,c)
    open(f'reel{n}.js','w').write(s)
    open(f'index{n}.html','w').write(open('index.html').read().replace('map.js','map3.js').replace('src=reel.js',f'src=reel{n}.js'))
    open(f'shot{n}.mjs','w').write(open('shot.mjs').read().replace('index.html',f'index{n}.html').replace('s_${t}','e%d_${t}'%n))
def q(b,d,by,dy,n,bp,bd,dp,dd,f1,f2,h,art,bs,mn,cw):
    import json
    return json.dumps(dict(b=b,d=d,by=by,dy=dy,n=n,bp=bp,bd=bd,dp=dp,dd=dd,f=[f1,f2],h=h,art=art,bs=bs,ds=-bs,min=mn,cw=cw),ensure_ascii=False)
Q3="["+",\n".join([
 q('sigmaringen','sinaia','1839','1914','Carol I','Sigmaringen, Germania','20 aprilie 1839','Sinaia, castelul Peleș','10 octombrie 1914','Coroana lui de oțel a fost turnată','dintr-un tun capturat la Plevna.','primul rege','otel',-1,0,420),
 q('craiova','cannes','1882','1941','Nicolae Titulescu','Craiova','4 martie 1882','Cannes, Franța','17 martie 1941','A prezidat de două ori la rând','Adunarea Ligii Națiunilor.','diplomat','glob',1,0,420),
 q('sinaia','aubonne','1921','2017','Regele Mihai I','Sinaia','25 octombrie 1921','Aubonne, Elveția','5 decembrie 2017','Ultimul rege al României, silit','să abdice la 30 decembrie 1947.','ultimul rege','avion',1,0,420),
 q('stefanesti','bucuresti','1864','1927','Ion I. C. Brătianu','Ștefănești, Argeș','20 august 1864','București','24 noiembrie 1927','Prim-ministru în mai multe rânduri,','inclusiv în Primul Război Mondial.','prim-ministru','act',-1,500,320),
 q('sigmaringen','sinaia','1865','1927','Ferdinand I','Sigmaringen, Germania','24 august 1865','Sinaia','20 iulie 1927','Supranumit „Întregitorul”: rege','în timpul Marii Uniri din 1918.','regele Marii Uniri','lauri',-1,0,420)])+"]"
Q4="["+",\n".join([
 q('horea','albaiulia','1731','1785','Horea','Arada (azi Horea), Alba','1731','Alba Iulia','28 februarie 1785','A condus răscoala țăranilor din 1784,','alături de Cloșca și Crișan.','răscoala din 1784','coasa',-1,330,300),
 q('vladimiri','targoviste','cca. 1780','1821','Tudor Vladimirescu','Vladimiri, Gorj','în jurul anului 1780','Târgoviște','27 mai 1821 (stil vechi)','A condus pandurii în revoluția','din 1821. A fost ucis de eteriști.','comandant de panduri','steag',1,600,320),
 q('bucuresti','palermo','1819','1852','Nicolae Bălcescu','București','29 iunie 1819','Palermo, Italia','29 noiembrie 1852','Istoric și lider al revoluției','din 1848 în Țara Românească.','istoric pașoptist','cocarda',-1,2150,420),
 q('vidra','baiadecris','1824','1872','Avram Iancu','Vidra de Sus, Alba','1824','Baia de Criș, Hunedoara','10 septembrie 1872','„Crăișorul Munților”, conducătorul','moților în revoluția din 1848.','avocat și revoluționar','tulnic',-1,230,300),
 q('vadeni','muncelu','1894','1917','Ecaterina Teodoroiu','Vădeni, azi în Târgu Jiu','14 ianuarie 1894','Muncelu, Vrancea','3 septembrie 1917','„Eroina de la Jiu”: din infirmieră,','comandant de pluton pe front.','sublocotenent','casca',1,820,330)])+"]"
A3=""" otel(g){disc(g,C.dred);const S='#8A8074';poly(g,S,[9,22],[17,30],[20,13],[26,29],[29,8],[32,29],[38,13],[41,30],[49,22],[46,45],[12,45]);g.fillStyle=C.white;g.fillRect(12,38,34,1);g.fillRect(12,44,34,1);for(let x=15;x<45;x+=5)g.fillRect(x,40,2,3);
  g.fillStyle=C.linen;[[9,20],[20,11],[29,7],[38,11],[49,20]].forEach(([x,y])=>{g.beginPath();g.arc(x,y,2.4,0,7);g.fill()});},
 glob(g){disc(g,C.sea);g.fillStyle=C.linen;g.beginPath();g.arc(29,26,16,0,7);g.fill();g.strokeStyle=C.blue;g.lineWidth=1.6;for(const r of[5,11,16]){g.beginPath();g.ellipse(29,26,r,16,0,0,7);g.stroke()}for(const[y,w]of[[17,13],[26,16],[35,13]]){g.beginPath();g.moveTo(29-w,y);g.lineTo(29+w,y);g.stroke()}
  g.fillStyle=C.ochre;for(const s of[-1,1])for(let i=0;i<6;i++){const a=Math.PI/2+s*(.2+i*.33),x=29+Math.cos(a)*22,y=27+Math.sin(a)*22;g.save();g.translate(x,y);g.rotate(a+s*1.9);g.beginPath();g.ellipse(0,0,4.6,2,0,0,7);g.fill();g.restore()}},
 avion(g){disc(g,C.blue);g.fillStyle=C.white;[[12,14,7],[17,13,5],[42,45,8],[48,44,5]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r,r*.45,0,0,7);g.fill()});g.save();g.translate(29,29);g.rotate(.7);
  g.fillStyle=C.linen;g.fillRect(-24,-7,48,9);g.fillStyle=C.ochre;g.fillRect(-3.5,-19,7,38);g.fillRect(-9,14,18,5);g.fillStyle=C.ink;g.fillRect(-7,-21,14,2);g.fillRect(-2,-9,4,5);
  g.fillStyle=C.red;g.fillRect(-20,-6,6,7);g.fillRect(14,-6,6,7);g.fillStyle=C.blue;g.fillRect(-18,-4,2,3);g.fillRect(16,-4,2,3);g.restore();},
 act(g){disc(g,C.sea2);g.fillStyle=C.linen;g.fillRect(14,10,30,38);g.fillStyle=C.ochre;g.fillRect(11,8,36,4);g.fillRect(11,46,36,4);g.fillStyle=C.ink;g.fillRect(20,16,18,2);g.fillStyle='#8A8074';for(let y=21;y<34;y+=3)g.fillRect(18,y,22-(y%2)*5,1);
  poly(g,C.dred,[32,40],[29,51],[33,48],[36,52],[38,40]);g.fillStyle=C.red;g.beginPath();g.arc(35,38,5.5,0,7);g.fill();g.fillStyle=C.ochre;g.fillRect(34,37,2,2);},
 lauri(g){disc(g,C.dred);g.fillStyle=C.ochre;for(const s of[-1,1])for(let i=0;i<8;i++){const a=Math.PI/2+s*(.15+i*.33);for(const k of[-1,1]){const r=20+k*2.6,x=29+Math.cos(a)*r,y=28+Math.sin(a)*r;g.save();g.translate(x,y);g.rotate(a+s*(1.57+k*.55));g.beginPath();g.ellipse(0,0,4.4,1.8,0,0,7);g.fill();g.restore()}}
  g.fillStyle=C.white;g.font='900 16px AlegS';g.textAlign='center';g.fillText('1918',29,34);},
"""
A4=""" coasa(g){disc(g,C.moss);g.lineCap='round';g.strokeStyle='#5B4636';g.lineWidth=3.4;g.beginPath();g.moveTo(17,51);g.lineTo(37,12);g.stroke();g.beginPath();g.moveTo(26,34);g.lineTo(32,37);g.stroke();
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
"""
ep(3,Q3,"5 regi și oameni de stat, câte 5 secunde","Eroi și revoluționari",70,A3)
ep(4,Q4,"5 eroi din istoria noastră, câte 5 secunde","Marii inventatori",76,A4)
