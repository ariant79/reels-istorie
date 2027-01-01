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
if name=='flags':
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
    flag('ro.png',(-3.25,.3,-1.0),3.05,.6,.10,.30);flag('eu.png',(.28,-.1,-1.0),3.05,2.5,.06,.30)
    sun((math.radians(50),0,math.radians(-62)),4.6,(1,.86,.70),.02);cam((.05,-10,-1.0),(.05,0,.16),51)
bpy.ops.render.render(write_still=True)
