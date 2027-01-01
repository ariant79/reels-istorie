import os,gzip
import bpy,sys,math,json,numpy as np,random
name,W,H,SP,out=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
random.seed(4);rng=np.random.default_rng(4)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;D=bpy.data
sc.render.engine='CYCLES';sc.cycles.samples=SP;sc.cycles.use_denoising=True;sc.cycles.device='CPU';sc.render.resolution_x=W;sc.render.resolution_y=H;sc.render.filepath=out;sc.render.image_settings.file_format='PNG'
sc.view_settings.view_transform='AgX'
try: sc.view_settings.look='AgX - Medium High Contrast'
except Exception as e: print(e)
w=D.worlds.new('w');sc.world=w;w.use_nodes=True;bg=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
def world(c,s=1):bg.inputs[0].default_value=(*c,1);bg.inputs[1].default_value=s
def mat(n,c=(.8,.8,.8),r=.5,m=0,img=None,bump=None,**k):
    M=D.materials.new(n);M.use_nodes=True;nt=M.node_tree;p=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=m
    for a,v in k.items():p.inputs[a.replace('_',' ')].default_value=v
    if img:
        t=nt.nodes.new('ShaderNodeTexImage');t.image=D.images.load(os.path.join(os.path.dirname(os.path.abspath(__file__)),img));nt.links.new(t.outputs[0],p.inputs['Base Color'])
    if bump:
        sc_,st,di=bump;no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=sc_;no.inputs['Detail'].default_value=8;co=nt.nodes.new('ShaderNodeTexCoord');nt.links.new(co.outputs['Object'],no.inputs['Vector']);b=nt.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=di;nt.links.new(no.outputs[0],b.inputs['Height']);nt.links.new(b.outputs[0],p.inputs['Normal'])
    return M
def obj(n,v,f,M=None,smooth=True,uv=None):
    me=D.meshes.new(n);me.from_pydata([tuple(x) for x in v],[],f);me.update();o=D.objects.new(n,me);sc.collection.objects.link(o)
    if M:me.materials.append(M)
    if smooth:me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    if uv is not None:
        l=me.uv_layers.new();idx=np.zeros(len(me.loops),int);me.loops.foreach_get('vertex_index',idx);l.data.foreach_set('uv',np.asarray(uv)[idx].ravel())
    return o
def grid(nu,nv,fn):
    v=[];uv=[]
    for j in range(nv):
        for i in range(nu):u,t=i/(nu-1),j/(nv-1);v.append(fn(u,t));uv.append((u,t))
    f=[(j*nu+i,j*nu+i+1,(j+1)*nu+i+1,(j+1)*nu+i) for j in range(nv-1) for i in range(nu-1)];return v,f,uv
def lathe(pr,n,M,at=(0,0,0),rot=(0,0,0)):
    v=[(r*math.cos(a*2*math.pi/n),r*math.sin(a*2*math.pi/n),z) for r,z in pr for a in range(n)]
    f=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(pr)-1) for i in range(n)]
    o=obj('l',v,f,M);o.location=at;o.rotation_euler=rot
    es=o.modifiers.new('e','EDGE_SPLIT');es.split_angle=math.radians(38);return o
def box(s,at,M,rot=(0,0,0),bev=.02):
    x,y,z=[q/2 for q in s];v=[(a*x,b*y,c*z) for a in(-1,1) for b in(-1,1) for c in(-1,1)];f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=obj('b',v,f,M,False);o.location=at;o.rotation_euler=rot
    if bev:m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=3
    return o
def area(at,to,size,e,c=(1,1,1)):
    l=D.lights.new('a','AREA');l.size=size;l.energy=e;l.color=c;o=D.objects.new('a',l);sc.collection.objects.link(o);o.location=at;aim(o,to)
def sun(rot,e,c=(1,1,1),ang=.01):
    l=D.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=ang;o=D.objects.new('s',l);sc.collection.objects.link(o);o.rotation_euler=rot
from mathutils import Vector
def aim(o,to):o.rotation_euler=(Vector(to)-Vector(o.location)).to_track_quat('-Z','Y').to_euler()
def cam(at,to,lens,f=None,dist=None):
    c=D.cameras.new('c');c.lens=lens;o=D.objects.new('c',c);sc.collection.objects.link(o);o.location=at;aim(o,to);sc.camera=o
    if f:c.dof.use_dof=True;c.dof.aperture_fstop=f;c.dof.focus_distance=dist or (Vector(to)-Vector(at)).length
def text(s,size,ext,M,at,rot=(0,0,0),parent=None):
    t=D.curves.new('t','FONT');t.body=s;t.size=size;t.extrude=ext;t.bevel_depth=ext*.35;t.align_x='CENTER';t.align_y='CENTER';t.materials.append(M);o=D.objects.new('t',t);sc.collection.objects.link(o);o.location=at;o.rotation_euler=rot
    if parent:o.parent=parent
    return o
def sky(top,hor,s=1):
    nt=w.node_tree;g=nt.nodes.new('ShaderNodeValToRGB');tc=nt.nodes.new('ShaderNodeTexCoord');sp=nt.nodes.new('ShaderNodeSeparateXYZ');nt.links.new(tc.outputs['Generated'],sp.inputs[0]);nt.links.new(sp.outputs[2],g.inputs[0]);g.color_ramp.elements[0].color=(*hor,1);g.color_ramp.elements[0].position=.0;g.color_ramp.elements[1].color=(*top,1);g.color_ramp.elements[1].position=.45
    # nori
    no=nt.nodes.new('ShaderNodeTexNoise');mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.5,1.5,6);nt.links.new(tc.outputs['Generated'],mp.inputs[0]);nt.links.new(mp.outputs[0],no.inputs['Vector']);no.inputs['Scale'].default_value=2.2;no.inputs['Detail'].default_value=9;no.inputs['Roughness'].default_value=.6
    r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.5;r.color_ramp.elements[1].position=.75;nt.links.new(no.outputs[0],r.inputs[0])
    mx=nt.nodes.new('ShaderNodeMixRGB');mx.inputs[2].default_value=(1.0,.80,.66,1);nt.links.new(r.outputs[0],mx.inputs[0]);nt.links.new(g.outputs[0],mx.inputs[1]);nt.links.new(mx.outputs[0],bg.inputs[0]);bg.inputs[1].default_value=s
dark=(.012,.013,.016)
if name=='ceres':
    world((0,0,0),0);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=8,radius=1);o=bpy.context.object;me=o.data;n=len(me.vertices);co=np.zeros(n*3);me.vertices.foreach_get('co',co);P=co.reshape(-1,3);P/=np.linalg.norm(P,axis=1)[:,None]
    h=np.zeros(n)
    for k in range(1500):
        c=rng.normal(size=3);c/=np.linalg.norm(c);r=min(.24,.016*(1-rng.random())**(-.62));d=np.arccos(np.clip(P@c,-1,1))/r;m=d<1.8
        q=d[m];dep=r*.075*rng.uniform(.4,1);h[m]+=np.where(q<1,-dep*(1-q**2.4)+dep*.32*q**6,dep*.32*np.exp(-((q-1)*3.2)**2))
    for f in(2.1,4.3):
        a=rng.normal(size=(6,3))*f;h+=sum(np.sin(P@x+i) for i,x in enumerate(a))*.004/f
    me.vertices.foreach_set('co',(P*(1+h)[:,None]).ravel());me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    M=mat('r',(.20,.185,.17),.95,bump=(38,.55,.02));me.materials.append(M);nt=M.node_tree;p=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED');no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=3.5;no.inputs['Detail'].default_value=10;ra=nt.nodes.new('ShaderNodeValToRGB');ra.color_ramp.elements[0].color=(.09,.082,.075,1);ra.color_ramp.elements[1].color=(.34,.31,.28,1);ra.color_ramp.elements[0].position=.32;ra.color_ramp.elements[1].position=.7;nt.links.new(no.outputs[0],ra.inputs[0]);nt.links.new(ra.outputs[0],p.inputs['Base Color'])
    E=mat('st',(0,0,0));p=next(x for x in E.node_tree.nodes if x.type=='BSDF_PRINCIPLED');p.inputs['Emission Color'].default_value=(1,.95,.9,1);p.inputs['Emission Strength'].default_value=2.2
    v=[];f=[]
    for k in range(260):
        x,y,z=rng.uniform(-16,16),14,rng.uniform(-7,7);s=.008+.03*rng.random()**5;b=len(v);v+=[(x-s,y,z),(x,y,z-s),(x+s,y,z),(x,y,z+s)];f.append((b,b+1,b+2,b+3))
    obj('stars',v,f,E,False);o.rotation_euler=(.4,.2,1.1);sun((math.radians(62),0,math.radians(-52)),5.5,(1,.96,.9),.004);sun((math.radians(100),0,math.radians(120)),.12,(.5,.6,1));cam((0,-6.2,0),(0,0,0),62)
if name=='jar':
    world((.03,.03,.035),.5);T=mat('t',(.05,.045,.04),.28,bump=(6,.05,.02));obj('fl',[(-20,-20,0),(20,-20,0),(20,20,0),(-20,20,0)],[(0,1,2,3)],T,False)
    PO=mat('p',(.86,.84,.80),.16,Coat_Weight=.6,Subsurface_Weight=.15);GO=mat('g',(.86,.58,.24),.2,1);CR=mat('c',(.95,.90,.82),.35,Subsurface_Weight=.5)
    lathe([(0,0),(.93,0),(1,.05),(1.03,.2),(1.03,.95),(.98,1.02),(.93,1.05),(.93,1.3),(.90,1.33),(.86,1.3),(.86,.7)],128,PO)
    def cr(u,t):
        r=u*.86;a=t*2*math.pi;k=1-u;return(r*math.cos(a),r*math.sin(a),1.20+.10*math.sin(3*a*0+a-u*13)*u*(1-u)*2.6+.20*k**2.2)
    v,f,_=grid(90,181,cr);obj('cr',v,f,CR)
    pr=[(0,.5),(.98,.5),(1.05,.46),(1.07,.4),(1.07,.04),(1.05,0),(1.0,0),(1.0,.4),(0,.4)];lathe(pr,160,GO,(1.75,.25,.94),(math.radians(8),math.radians(-68),math.radians(12)))
    GL=mat('gl',(.75,.33,.06),.02,Transmission_Weight=1,IOR=1.45);LI=mat('li',(.95,.93,.88),.02,Transmission_Weight=1,IOR=1.33)
    for x,y in((-1.75,.15),(-2.3,.6),(-1.95,-.75)):
        lathe([(0,0),(.2,0),(.23,.03),(.23,.95),(.2,1.05),(.075,1.18),(.07,1.3),(.1,1.38),(.09,1.62),(.05,1.72),(0,1.74)],64,GL,(x,y,0));lathe([(.232,.25),(.232,.72)],64,PO,(x,y,0))
    area((-4,-3,5),(0,0,.5),3,420,(1,.93,.82));area((4.5,1,3),(0,0,.8),2,240,(.75,.85,1));area((0,5,3.5),(0,0,1),4,160);cam((.1,-9.2,3.2),(.1,0,.78),58,3.5)
if name=='map':
    world((.05,.05,.06),.6);T=mat('t',(.10,.06,.035),.45,bump=(3,.12,.03));obj('fl',[(-20,-20,0),(20,-20,0),(20,20,0),(-20,20,0)],[(0,1,2,3)],T,False)
    nt=T.node_tree;p=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED');wv=nt.nodes.new('ShaderNodeTexNoise');mp=nt.nodes.new('ShaderNodeMapping');tc=nt.nodes.new('ShaderNodeTexCoord');mp.inputs['Scale'].default_value=(.5,9,1);nt.links.new(tc.outputs['Object'],mp.inputs[0]);nt.links.new(mp.outputs[0],wv.inputs['Vector']);wv.inputs['Detail'].default_value=8;ra=nt.nodes.new('ShaderNodeValToRGB');ra.color_ramp.elements[0].color=(.035,.018,.010,1);ra.color_ramp.elements[1].color=(.19,.105,.055,1);ra.color_ramp.elements[0].position=.3;ra.color_ramp.elements[1].position=.72;nt.links.new(wv.outputs[0],ra.inputs[0]);nt.links.new(ra.outputs[0],p.inputs['Base Color'])
    G=json.load(gzip.open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../reel/geo/ukr.json.gz')));cy=49.2
    for a,c,off,rz in(('CZE',(.02,.09,.36),(-.25,0),.03),('SVK',(.55,.03,.04),(.32,-.12),-.07)):
        ge=next(f for f in G['features'] if f['properties']['ADM0_A3']==a)['geometry'];rg=max((ge['coordinates'] if ge['type']=='MultiPolygon' else [ge['coordinates']]),key=lambda r:len(r[0]))[0][:-1]
        pts=[((x-17.6)*math.cos(math.radians(cy))*.62,(y-cy)*.62) for x,y in rg];q=[pts[0]]
        for u in pts:
            if math.dist(u,q[-1])>.022:q.append(u)
        cu=D.curves.new('c','CURVE');cu.dimensions='2D';cu.fill_mode='BOTH';sp=cu.splines.new('POLY');sp.points.add(len(q)-1)
        for i,(x,y) in enumerate(q):sp.points[i].co=(x,y,0,1)
        sp.use_cyclic_u=True;cu.extrude=.13;cu.bevel_depth=.018;cu.bevel_resolution=3;cu.materials.append(mat(a,c,.32,Coat_Weight=.5,bump=(14,.05,.02)));o=D.objects.new(a,cu);sc.collection.objects.link(o);o.location=(*off,.15);o.rotation_euler=(0,0,rz)
    IV=mat('iv',(.9,.88,.82),.4);text('CEHIA',.36,.012,IV,(-1.18,.22,.305),(0,0,.03));text('SLOVACIA',.29,.012,IV,(1.12,-.45,.305),(0,0,-.02))
    area((-4,3,5),(0,0,0),1.6,520,(1,.88,.72));area((5,-2,4),(0,0,0),4,110,(.7,.82,1));cam((.12,-5.7,5.1),(.12,-.08,.1),58,4)
if name=='euro':
    world((.04,.04,.05),.6);T=mat('t',(.02,.03,.05),.35,bump=(200,.2,.004));obj('fl',[(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[(0,1,2,3)],T,False)
    GO=mat('g',(.80,.56,.22),.24,1,bump=(30,.05,.01));SI=mat('s',(.72,.71,.68),.22,1,bump=(30,.05,.01))
    def coin(at,rot,two=False):
        A,B=(SI,GO) if two else(GO,SI)
        n=160;e=D.objects.new('e',None);sc.collection.objects.link(e);e.location=at;e.rotation_euler=rot
        t=.1;pr=[(.70,t-.015),(.93,t-.015),(.95,t+.008),(.985,t+.008),(1,t-.01),(1,-t+.01),(.985,-t-.008),(.95,-t-.008),(.93,-t+.015),(.70,-t+.015)]
        o=lathe(pr,n,A);o.parent=e;o=lathe([(0,t-.02),(.69,t-.02),(.70,t-.015)],n,B);o.parent=e;o=lathe([(0,-t+.02),(.69,-t+.02),(.70,-t+.015)],n,B);o.parent=e
        text('€',1.0,.012,B,(.02,0,t-.012),parent=e)
        for i in range(12):
            a=i*math.pi/6;v=[]
            for z in(t-.02,t+.006):
                for k in range(10):rr=(.07 if k%2==0 else .028);v.append((.815*math.sin(a)+rr*math.sin(k*math.pi/5),.815*math.cos(a)+rr*math.cos(k*math.pi/5),z))
            s=obj('st',v,[tuple(range(19,9,-1)),]+[(k,(k+1)%10,10+(k+1)%10,10+k) for k in range(10)],A,False);s.parent=e
    for i in range(5):coin((-1.9+rng.uniform(-.05,.05),.7+rng.uniform(-.05,.05),.11+i*.217),(0,0,rng.uniform(0,6)),i%2)
    for i in range(3):coin((2.15+rng.uniform(-.05,.05),.9,.11+i*.217),(0,0,rng.uniform(-.4,.4)),i%2==0)
    coin((.15,.25,.93),(math.radians(74),0,math.radians(-9)));coin((-.75,-1.25,.11),(0,0,.25),True);coin((1.35,-.95,.11),(0,0,-.2));coin((3.4,-.3,.11),(0,0,.4),True);coin((-3.2,-.6,.11),(0,0,.7))
    area((-4,-2,5),(0,0,.5),2.5,520,(1,.92,.8));area((4,-4,3),(0,0,.5),2,200,(.8,.88,1));area((0,5,4),(0,0,1),5,260);cam((0,-8.4,3.5),(.1,0,.72),56,3.2)
if name=='road':
    sky((.10,.20,.42),(1.0,.52,.26),.9);AS=mat('as',(.055,.055,.058),.8,bump=(60,.5,.01));GR=mat('gr',(.05,.075,.022),1,bump=(9,1,.12));WH=mat('wh',(.8,.8,.78),.6);RD=mat('rd',(.62,.02,.02),.3,Coat_Weight=.4);WG=mat('wg',(.85,.85,.83),.3,Coat_Weight=.4);ST=mat('stl',(.35,.36,.38),.35,1);YE=mat('ye',(.75,.45,.03),.4)
    obj('g',[(-300,-20,-.06),(300,-20,-.06),(300,400,-.06),(-300,400,-.06)],[(0,1,2,3)],GR,False);obj('r',[(-3.6,-20,0),(3.6,-20,0),(3.6,400,0),(-3.6,400,0)],[(0,1,2,3)],AS,False)
    for y in range(-8,220,6):obj('d',[(-.08,y,.006),(.08,y,.006),(.08,y+3,.006),(-.08,y+3,.006)],[(0,1,2,3)],WH,False)
    for x in(-3.3,3.2):obj('d',[(x,-20,.006),(x+.12,-20,.006),(x+.12,400,.006),(x,400,.006)],[(0,1,2,3)],WH,False)
    box((.42,.42,1.15),(-4.1,5,.55),YE,bev=.03);box((.5,.5,.06),(-4.1,5,1.14),ST);an=math.radians(50);L=.62
    for i in range(9):
        r=.3+L*(i+.5);box((L,.07,.17),(-4.1+r*math.cos(an),4.74,1.0+r*math.sin(an)),RD if i%2==0 else WG,(0,-an,0),.008)
    box((.8,.1,.3),(-4.1-.35*math.cos(an),4.74,1.0-.35*math.sin(an)),ST,(0,-an,0))
    SG=mat('sg',(1,1,1),.35,img='sign.png');v,f,uv=grid(2,2,lambda u,t:(5.0+u*3.3-.2,9,2.0+t*2.2));obj('sg',v,f,SG,False,uv);
    for x in(5.4,7.5):box((.1,.1,4.2),(x,9.08,2),ST,bev=.01)
    TR=mat('tr',(.02,.035,.012),1,bump=(3,1,.4))
    for k in range(170):
        x=rng.choice([-1,1])*rng.uniform(12,190);y=rng.uniform(170,330);s=rng.uniform(3,7);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=s,location=(x,y,s*.6));t=bpy.context.object;t.data.materials.append(TR);t.scale=(1,1,rng.uniform(.8,1.4))
        for q in t.data.vertices:q.co*=1+.16*math.sin(q.co.x*2.1+k)*math.sin(q.co.y*1.9)*math.sin(q.co.z*2.4+k)+rng.uniform(-.045,.045)
    sun((math.radians(74),0,math.radians(-38)),3.2,(1,.72,.45),.02);cam((.5,-7.5,1.75),(.65,6,2.35),30)
if name=='crown':
    world((.025,.027,.035),.5);T=mat('t',(.05,.025,.012),.32,bump=(5,.10,.02));obj('fl',[(-20,-20,0),(20,-20,0),(200,300,0),(-200,300,0)],[(0,1,2,3)],T,False)
    GO=mat('g',(.83,.56,.20),.2,1,bump=(22,.05,.01));RU=mat('ru',(.50,.005,.02),.04,Coat_Weight=1);PE=mat('pe',(.92,.89,.83),.14,Coat_Weight=.8);VE=mat('ve',(.20,.004,.016),.85,Sheen_Weight=.12,bump=(40,.2,.01));PA=mat('pa',(.80,.72,.56),.75,bump=(30,.1,.004));IN=mat('in',(.015,.015,.03),.6)
    e=D.objects.new('e',None);sc.collection.objects.link(e)
    def ad(o,l=(0,0,0),r=(0,0,0)):o.parent=e;o.location=l;o.rotation_euler=r;return o
    ad(lathe([(1.0,0),(1.06,.02),(1.08,.08),(1.04,.12),(1.03,.42),(1.08,.46),(1.06,.52),(1.0,.54),(.97,.5),(.97,.04),(1.0,0)],160,GO))
    n=8
    for k in range(n):
        a=k*2*math.pi/n;R=1.03
        # fleuron
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.12);
        def pet(dx,dz,sx,sz,rot):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=32,ring_count=16);o=bpy.context.object;o.scale=(sx,.05,sz);o.data.materials.append(GO);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));o.parent=e;c,s_=math.cos(a),math.sin(a);o.location=(R*c-dx*s_,R*s_+dx*c,dz);o.rotation_euler=(0,rot,0);o.rotation_mode='ZYX';o.rotation_euler=(0,rot,a+math.pi/2);return o
        D.objects.remove(bpy.context.object)
        pet(0,.82,.10,.34,0);pet(-.15,.72,.09,.19,-.6);pet(.15,.72,.09,.19,.6)
        for (rad,z,M,off) in((.075,1.22,PE,0),(.095,.27,RU if k%2==0 else mat('sa%d'%k,(.01,.03,.35),.04,Coat_Weight=1),0),(.05,.62,PE,math.pi/n),(.05,.27,PE,math.pi/n)):
            bpy.ops.mesh.primitive_uv_sphere_add(radius=rad,segments=40,ring_count=20,location=((R+.02)*math.cos(a+off),(R+.02)*math.sin(a+off),z));o=bpy.context.object;o.data.materials.append(M);o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));o.parent=e
    v,f,_=grid(120,60,lambda u,t:((.97*math.cos(t*math.pi/2))*math.cos(u*2*math.pi)*(1+.035*math.sin(u*2*math.pi*8)),(.97*math.cos(t*math.pi/2))*math.sin(u*2*math.pi)*(1+.035*math.sin(u*2*math.pi*8)),.3+.55*math.sin(t*math.pi/2)));o=obj('ve',v,f,VE);o.parent=e
    # perna
    def cu(u,t):
        x,y=(u-.5)*2,(t-.5)*2;k=(1-abs(x)**3.5)*(1-abs(y)**3.5);return(x*1.75*(1-.09*(1-y*y)*0-.10*(1-abs(y))*0),y*1.45,.32+.36*max(k,0)**.45-.16*math.exp(-(x*x+y*y)*1.2))
    v,f,_=grid(140,140,cu);p=obj('p',v,f,VE);p.rotation_euler=(0,0,.12);v,f,_=grid(140,140,lambda u,t:(lambda q:(q[0],q[1],.64-q[2]))(cu(u,t)));p2=obj('p2',v,f,VE);p2.rotation_euler=(0,0,.12)
    e.location=(0,0,.54);e.rotation_euler=(math.radians(-7),math.radians(5),.2)
    # act + stilou
    v,f,_=grid(30,40,lambda u,t:((u-.5)*2.1,(t-.5)*2.9,.012+.03*(abs(t-.5)*2)**4+.02*(abs(u-.5)*2)**4));pp=obj('pp',v,f,PA);pp.location=(3.05,-.35,0);pp.rotation_euler=(0,0,-.30)
    for k in range(13):
        y=.75-k*.13;L=1.6 if k%4!=3 else 1.0;o=obj('ln',[(-.8,y,.021),(-.8+L,y,.021),(-.8+L,y+.022,.021),(-.8,y+.022,.021)],[(0,1,2,3)],IN,False);o.parent=pp
    text('1947',.30,.001,IN,(0,1.02,.026),parent=pp)
    BK=mat('bk',(.008,.008,.01),.12,Coat_Weight=1);o=lathe([(0,0),(.012,0),(.05,.28),(.07,.3),(.075,1.0),(.09,1.02),(.09,1.75),(.06,1.85),(0,1.86)],48,BK);o.location=(2.55,-1.15,.09);o.rotation_euler=(math.radians(90),0,math.radians(62));o=lathe([(.078,.96),(.096,.97),(.096,1.03),(.078,1.04)],48,GO);o.location=(2.55,-1.15,.09);o.rotation_euler=(math.radians(90),0,math.radians(62))
    area((-4.5,-3,5),(0,0,.9),1.8,560,(1,.86,.66));area((5,2,3.5),(1,0,.6),2.5,170,(.6,.74,1));area((0,5,3),(0,0,1.2),3,140,(1,.8,.6));cam((1.1,-9.6,3.1),(1.1,0,1.02),43,4)
if name=='book':
    world((.03,.03,.035),.5);T=mat('t',(.07,.035,.016),.4,bump=(5,.12,.02));obj('fl',[(-20,-20,0),(20,-20,0),(20,20,0),(-20,20,0)],[(0,1,2,3)],T,False)
    LE=mat('le',(.015,.10,.045),.42,bump=(45,.35,.01));L2=mat('l2',(.20,.03,.015),.42,bump=(45,.35,.01));PG=mat('pg',(.80,.70,.50),.8,bump=(90,.3,.004));GO=mat('g',(.85,.58,.22),.25,1)
    def book(at,rz,M,h=.46):
        for z in(.03,h-.03):o=box((2.7,1.9,.06),(at[0],at[1],at[2]+z),M,(0,0,rz),.02)
        o=box((2.58,1.78,h-.12),(at[0]-.02*math.cos(rz),at[1],at[2]+h/2),PG,(0,0,rz),.005);c,s_=math.cos(rz),math.sin(rz);o=box((2.7,.10,h),(at[0]+.95*s_,at[1]-.95*c,at[2]+h/2),M,(0,0,rz),.045)
    book((-.35,0,0),.10,L2,.42);book((-.2,.02,.42),-.06,LE,.48)
    text('CARTEA JUNGLEI',.215,.004,GO,(-.2+.0-.06,-1.0+.012,.42+.24),(math.radians(90),0,-.06))
    GR=mat('gr',(.03,.17,.035),.35,Coat_Weight=.4,bump=(8,.2,.02))
    for k in range(26):
        a=rng.uniform(-.6,3.6);b=(rng.uniform(1.7,2.9),rng.uniform(-.5,1.3)) if k%2 else (rng.uniform(-3.2,-2.1),rng.uniform(-.5,1.3));L=rng.uniform(1.0,1.9);w_=.17
        def lf(u,t):x=t*L;y=(u-.5)*2*w_*math.sin(math.pi*min(1,t*.96+.04))**.8*(1+.10*math.cos(t*34));return(x*math.cos(.9*t),y,x*.75-.62*x*x/L+.10*abs(u-.5))
        v,f,_=grid(9,40,lf);o=obj('lf',v,f,GR);o.location=(*b,.03);o.rotation_euler=(rng.uniform(-.3,.3),rng.uniform(-.5,.1),a)
    area((-3.5,-4,5),(0,0,.5),2,420,(1,.88,.7));area((4,-1,4),(0,0,.4),3,150,(.7,.9,.8));cam((0,-7.6,3.0),(0,0,.52),56,4)
if name=='star':
    world((.02,.02,.02),.5);CL=mat('cl',(.16,.002,.005),.8,Sheen_Weight=.12,bump=(260,.12,.003));v,f,_=grid(220,160,lambda u,t:((u-.5)*14,(t-.5)*9,.16*math.sin(u*17+2.2*t)+.10*math.sin(u*31-5*t+1)+.06*math.sin(9*t+u*6)));obj('c',v,f,CL)
    GO=mat('g',(.85,.58,.22),.2,1);EN=mat('en',(.55,.006,.012),.1,Coat_Weight=1)
    def st(R,z,h,M):
        v=[(0,0,z+h)]+[((R if k%2==0 else R*.40)*math.sin(k*math.pi/5),(R if k%2==0 else R*.40)*math.cos(k*math.pi/5),z) for k in range(10)]+[((R if k%2==0 else R*.40)*math.sin(k*math.pi/5),(R if k%2==0 else R*.40)*math.cos(k*math.pi/5),z-.16) for k in range(10)]
        o=obj('s',v,[(0,1+(k+1)%10,1+k) for k in range(10)]+[(1+k,1+(k+1)%10,11+(k+1)%10,11+k) for k in range(10)],M,False);o.location=(0,.05,.42);o.rotation_euler=(math.radians(16),0,.12);return o
    st(1.62,0,.30,GO);st(1.38,.075,.33,EN)
    area((-4,-3,5),(0,0,0),1.6,520,(1,.9,.76));area((4,3,4),(0,0,0),2.5,200,(1,.8,.7));cam((0,-6.6,6.9),(0,.02,.30),62,5)
if name=='metro':
    world((.01,.01,.013),.4);CO=mat('co',(.13,.125,.12),.85,bump=(12,.5,.03));YE=mat('y',(.80,.42,.015),.28,Coat_Weight=.6);BR=mat('br',(.16,.05,.02),.4);ST=mat('s',(.5,.5,.52),.25,1);BK=mat('bk',(.02,.02,.025),.08,Coat_Weight=1);TI=mat('ti',(.62,.60,.54),.25,Coat_Weight=.4)
    def em(n,c,s_):
        M=mat(n,c);p=next(x for x in M.node_tree.nodes if x.type=='BSDF_PRINCIPLED');p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=s_;return M
    LI=em('li',(1,.86,.6),14);WI=em('wi',(1,.80,.5),2.6);LA=em('la',(1,.93,.82),6)
    v,f,_=grid(60,2,lambda u,t:(4.6*math.cos(math.pi*u)+.6,-9+t*70,1.2+3.6*math.sin(math.pi*u)));obj('tun',v,f,CO);obj('fl',[(-6,-9,-.4),(6,-9,-.4),(6,61,-.4),(-6,61,-.4)],[(0,1,2,3)],CO,False)
    box((4.0,70,1.1),(4.35,26,.15),TI,bev=.03);box((.16,70,.02),(2.55,26,.71),mat('yl',(.8,.6,.05),.5),bev=0)
    for x in(-1.15,.95):box((.09,70,.12),(x,26,-.3),ST,bev=.01)
    for y in range(-6,50,1):box((3.0,.28,.1),(-.1,y,-.39),BR,bev=.01)
    box((2.9,17,2.55),(-.1,11.6,1.55),YE,bev=.16);box((2.92,17.02,.12),(-.1,11.6,1.02),BR,bev=.01);box((2.6,16.8,.3),(-.1,11.6,2.93),ST,bev=.12);box((2.5,16.6,.4),(-.1,11.6,.05),BK,bev=.03)
    for x in(-.98,-.1,.78):box((.62,.05,.82),(x,3.08,2.0),BK,bev=.04);box((.52,.03,.70),(x,3.06,2.0),WI,bev=.03)
    for y in range(4,20,1):box((.03,.68,.72),(1.36,y+.3,2.0),WI,bev=.02)
    for x in(-1.05,.85):
        o=lathe([(0,.0),(.13,.0),(.16,.03),(.16,.1)],40,LI);o.location=(x,3.06,.78);o.rotation_euler=(math.radians(90),0,0)
    for y in range(-4,48,5):box((.18,1.7,.06),(3.6,y,4.05),LA,bev=.01)
    area((2.2,-3,3.6),(0,3,1.4),2,230,(1,.88,.7));cam((2.0,-4.3,1.75),(.35,5,1.62),30)
if name in('flags','flags2'):
    sky((.05,.15,.42),(.62,.56,.58),1.0)
    def flag(img,at,wd,ph,rot,amp):
        ht=wd*2/3
        def fn(u,t):
            x=u*wd;z=t*ht;k=u**.7
            y=amp*k*(math.sin(5.4*u+ph+.9*t)+.42*math.sin(11.5*u-1.6*t+ph*1.7)+.2*math.sin(19*u+3.4*t+ph))
            return(x*.94+.10*amp*math.sin(9*u+ph),y,z-.10*wd*u*u*(1-t*.35)+.04*wd*k*math.sin(4.6*u+ph+1))
        v,f,uv=grid(260,150,fn);M=mat(img,(1,1,1),.62,img=img,bump=(260,.12,.003),Sheen_Weight=.35);o=obj(img,v,f,M,True,uv);o.location=at;o.rotation_euler=(0,0,rot)
        nt=M.node_tree;p=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED');tr=nt.nodes.new('ShaderNodeBsdfTranslucent');mx=nt.nodes.new('ShaderNodeMixShader');mx.inputs[0].default_value=.28;ti=next(x for x in nt.nodes if x.type=='TEX_IMAGE');nt.links.new(ti.outputs[0],tr.inputs[0]);ou=next(x for x in nt.nodes if x.type=='OUTPUT_MATERIAL');nt.links.new(p.outputs[0],mx.inputs[1]);nt.links.new(tr.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],ou.inputs[0])
        PM=mat('pm',(.75,.76,.78),.25,1);lathe([(0,-9),(.045*wd/3,-9),(.045*wd/3,ht+.25),(0,ht+.25)],32,PM,(at[0]-.05,at[1],at[2]));bpy.ops.mesh.primitive_uv_sphere_add(radius=.085*wd/3,location=(at[0]-.05,at[1],at[2]+ht+.3));s=bpy.context.object;s.data.materials.append(mat('go',(.85,.6,.2),.2,1));s.data.polygons.foreach_set('use_smooth',[True]*len(s.data.polygons))
    flag('ro.png',(-3.25,.3,-1.0),3.05,.6,.10,.30);flag('fr.png' if name=='flags2' else 'eu.png',(.28,-.1,-1.0),3.05,2.5,.06,.30)
    sun((math.radians(50),0,math.radians(-62)),4.6,(1,.86,.70),.02);cam((.05,-10,-1.0),(.05,0,.16 if name=='flags' else .05),51)
bpy.ops.render.render(write_still=True)
