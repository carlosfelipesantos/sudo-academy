"""Sudo Academy · Arquitetura do campus, Blender 5.3 / Cycles.

Execute em uma pasta de saída para gerar os WebP usados em assets/.
Cada comando cria uma cena nova em segundo plano. A ordem dos parâmetros
é nome, resolução horizontal, amostras e escala ortográfica.

blender -b --factory-startup -P ../art/campus.py -- campus 2720 20 40
blender -b --factory-startup -P ../art/campus.py -- campus-night 2560 21 40
blender -b --factory-startup -P ../art/campus.py -- campus-tall 1536 15 31.36
blender -b --factory-startup -P ../art/campus.py -- campus-tall-night 1536 17 31.36
blender -b --factory-startup -P ../art/campus.py -- places 648 15 10

Ao mover uma ilha ou mudar a câmera, atualize os pontos de navegação
em places, no arquivo app/campus.js.
"""
import bpy,bmesh,math,sys,os,random
from math import pi,cos,sin,atan2
from mathutils import Vector, Matrix
if not bpy.app.background or '--factory-startup' not in sys.argv or bpy.data.filepath:
    raise RuntimeError('Use o Blender em segundo plano e com a cena inicial, conforme os exemplos acima.')
args=sys.argv[sys.argv.index("--")+1:]
name,res,samples = args[:3]
random.seed(12)
rnd=random.uniform
pick=random.choice
s=bpy.context.scene
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
s.render.engine='CYCLES'
s.cycles.samples=int(samples)
s.cycles.use_denoising=True
s.cycles.max_bounces=5
s.cycles.diffuse_bounces=3
s.cycles.use_adaptive_sampling=True
s.cycles.adaptive_threshold=.025
s.render.resolution_x=int(res)
tall='tall' in name
night='night' in name
s.render.resolution_y=round(int(res)*(1.28 if tall else .625))
s.render.resolution_percentage=100
s.render.image_settings.file_format='WEBP'
s.render.image_settings.quality=95
s.render.image_settings.color_mode='RGB'
s.view_settings.view_transform='Khronos PBR Neutral'
s.view_settings.exposure=-.33
s.world.use_nodes=True
s.world.node_tree.nodes.get('Background').inputs['Color'].default_value=(.72,.81,1,1)
def paint(code,rough=.51,metal=0,emit=0):
    mat=bpy.data.materials.new(code)
    mat.use_nodes=True
    p=mat.node_tree.nodes.get('Principled BSDF')
    c=tuple((int(code[i:i+2],16)/255)**2.2 for i in [0,2,4])+(1,)
    p.inputs['Base Color'].default_value=c
    p.inputs['Roughness'].default_value=rough
    p.inputs['Metallic'].default_value=metal
    if emit:
        p.inputs['Emission Color'].default_value=c
        p.inputs['Emission Strength'].default_value=emit
    return mat
ivory,white,sand,stone,grey,ink,navy,coal,orange,coral,honey,yellow,royal,blue,teal,violet,pink,wood,green,mint,leaf,pine,deep=[paint(c) for c in 'fff2cf fffdf5 eac997 e9e4d9 a2b1ba 1d232d 183960 35435a ff5818 f43728 ffa03b ffce20 254bdb 4499fa 15af9a 7845f5 ff70ad ac5b26 88ce49 38bb76 a9cf4d 149760 066855'.split()]
glass=paint('162941',.2,.25)
metal=paint('c4cfd9',.27,.54)
phosphor=paint('b9ff80',.43,0,1.8)
water=paint('71d6ee',.53)
nt=water.node_tree
noise=nt.nodes.new('ShaderNodeTexNoise')
noise.inputs['Scale'].default_value=3.5
noise.inputs['Detail'].default_value=2
ramp=nt.nodes.new('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].color=(.065,.49,.78,1) if not night else (.014,.11,.34,1)
ramp.color_ramp.elements[1].color=(.25,.84,.78,1) if not night else (.036,.28,.52,1)
nt.links.new(noise.outputs[0],ramp.inputs[0])
nt.links.new(ramp.outputs[0],nt.nodes.get('Principled BSDF').inputs['Base Color'])
surf=paint('a5ebec')
foam=paint('ddfaff')
aqua=paint('4abdc9')
cache={}
def obj(mesh,p,r=0,parent=None):
    ob=bpy.data.objects.new('Part',mesh)
    s.collection.objects.link(ob)
    ob.parent=parent
    ob.location=p
    ob.rotation_euler=r if isinstance(r,tuple) else (0,0,r)
    return ob
def group(x=0,y=0,z=0,r=0,g=None):
    return obj(None,(x,y,z),r,g)
def shape(key,mat,p,r,g,build,bevel=0,smooth=False):
    k=(key,mat,bevel)
    if k not in cache:
        m=bpy.data.meshes.new('Mesh')
        bm=bmesh.new()
        build(bm)
        if bevel:
            bmesh.ops.bevel(bm,geom=list(bm.edges)+list(bm.verts),offset=bevel,segments=5 if bevel>.085 else 3,affect='EDGES',clamp_overlap=True)
        bm.normal_update()
        bm.to_mesh(m)
        bm.free()
        m.materials.append(mat)
        if smooth or bevel:
            for f in m.polygons:f.use_smooth=True
        cache[k]=m
    ob=obj(cache[k],p,r,g)
    if bevel:
        n=ob.modifiers.new('Normals','WEIGHTED_NORMAL')
        n.weight=75
    return ob
def box(g,x,y,z,w,d,h,mat,b=.02,r=0):
    def build(bm):
        bmesh.ops.create_cube(bm,size=1,matrix=Matrix.Diagonal(Vector((w,d,h,1))))
    return shape(('b',w,d,h),mat,(x,y,z),r,g,build,min(b,w*.47,h*.47,d*.47))
def cyl(g,x,y,z,rad,h,mat,b=.01,r=0,top=None,n=48):
    if top==None:top=rad
    def build(bm):
        bmesh.ops.create_cone(bm,cap_ends=True,cap_tris=False,segments=n,radius1=rad,radius2=top,depth=h)
    return shape(('c',rad,top,h,n),mat,(x,y,z),r,g,build,min(h*.46,b))
def egg(g,x,y,z,rx,ry,rz,mat,r=0):
    def build(bm):
        bmesh.ops.create_uvsphere(bm,u_segments=28,v_segments=18,radius=1)
    ob=shape('e',mat,(x,y,z),r,g,build,0,True)
    ob.scale=(rx,ry,rz)
    return ob
def ring(g,x,y,z,R,t,mat,r=0):
    def build(bm):
        N=72
        path=[[bm.verts.new(((R+t*cos(j*pi/6))*cos(i*2*pi/N),(R+t*cos(j*pi/6))*sin(i*2*pi/N),t*sin(j*pi/6))) for j in range(12)] for i in range(N)]
        for a in range(N):
            for j in range(12):bm.faces.new((path[a-1][j-1],path[a][j-1],path[a][j],path[a-1][j]))
    return shape(('r',R,t),mat,(x,y,z),r,g,build,0,True)
def slab(g,x,y,z,w,d,h,r,mat,b=.022):
    def build(bm):
        loop=[]
        for i,(sx,sy) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
            for j in range(10):
                angle=(i+j/9)*pi/2
                loop.append(bm.verts.new(((w*.5-r)*sx+r*cos(angle),(d*.5-r)*sy+r*sin(angle),-h*.5)))
        f=bm.faces.new(loop)
        ret=bmesh.ops.extrude_face_region(bm,geom=[f])
        bmesh.ops.translate(bm,vec=(0,0,h),verts=[v for v in ret['geom'] if isinstance(v,bmesh.types.BMVert)])
        bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    return shape(('s',w,d,h,r),mat,(x,y,z),0,g,build,min(b,h*.45))
front=(pi/2,0,0)
def letters(g,x,y,z,val,size,mat):
    cv=bpy.data.curves.new('Type','FONT')
    cv.body=val
    cv.size=size
    cv.align_x='CENTER'
    cv.align_y='CENTER'
    cv.extrude=.008
    cv.bevel_depth=.004
    cv.materials.append(mat)
    return obj(cv,(x,y,z),front,g)
def island(x,y,ang,w,d):
    g=group(x,y,0,ang)
    for z,ex,h,m in [(-.64,.86,.025,surf),(-.615,.5,.03,foam),(-.4,0,.53,sand),(-.17,.035,.16,ivory),(-.05,0,.15,stone)]:
        slab(g,0,0,z,w+ex,d+ex,h,1+ex*.5,m)
    for i in [-1,1]:
        for a in [-1,1]:
            for j in range(2):
                cyl(g,i*(w/2-.3-.13*j),a*(d/2-1.1-.45*j),.11,.079,.17,coal)
    return g
def tree(g,x,y,sz,mat=None):
    a=group(x,y,.03,rnd(0,pi),g)
    a.scale=(sz,)*3
    mat=mat or pick([leaf,mint,pine,green])
    cyl(a,0,0,.41,.064,.8,wood,.008,top=.04)
    if random.random()<.62:
        egg(a,0,0,.99,.375,.38,.59,mat)
        egg(a,.13,-.06,.86,.3,.3,.36,mat)
        egg(a,-.16,.08,.84,.26,.26,.37,mat)
    else:
        for i in range(3):
            cyl(a,0,0,.72+i*.36,.44-.07*i,.72,mat,.045,top=.06,n=16)
def lawn(g,x,y,w,d):
    slab(g,x,y,.074,w,d,.12,min(.38,min(w,d)*.48),green,.04)
    for i in range(6):
        k=rnd(.1,.24)
        egg(g,x+rnd(-w*.4,w*.4),y+rnd(-d*.39,d*.39),.18,k,k,k,pick([mint,pine,leaf]))
def bench(g,x,y,r=0):
    a=group(x,y,.01,r,g)
    for i in [-1,1]:
        box(a,i*.3,0,.12,.05,.26,.25,navy)
    for i in [-1,0,1]:
        box(a,0,i*.1,.26,.85,.085,.06,honey)
    box(a,0,.135,.36,.85,.06,.2,honey)
def flag(g,x,y,m=orange,h=1.7):
    cyl(g,x,y,h*.5,.023,h,ivory,.006)
    cyl(g,x,y,.135,.085,.22,navy)
    box(g,x+.242,y,h-.19,.45,.036,.32,m)
    egg(g,x,y,h,.05,.05,.05,yellow)
def person(g,x,y,m=None,r=0):
    a=group(x,y,.025,r,g)
    a.scale=(.85,)*3
    skin=pick([sand,wood,honey])
    for i in [-1,1]:
        cyl(a,.043*i,0,.13,.037,.24,coal,.01,(i*.26,0,0))
        box(a,.043*i,-.06*i,.04,.08,.11,.06,white)
    m=m or pick([coral,royal,yellow,white,violet])
    box(a,0,0,.31,.22,.15,.25,m,.065)
    egg(a,0,0,.49,.09,.086,.095,skin)
    egg(a,0,.015,.545,.1,.095,.065,ink)
def lamp(g,x,y):
    cyl(g,x,y,.56,.025,1.12,coal)
    cyl(g,x,y,.15,.06,.25,coal)
    egg(g,x,y,1.17,.105,.105,.115,white)
def bridge(x,y,X,Y):
    L=math.hypot(x-X,y-Y)
    g=group((x+X)/2,(y+Y)/2,0,atan2(Y-y,X-x))
    box(g,0,0,-.21,L,1.07,.39,ivory,.05)
    for i in [-1,1]:
        box(g,0,.51*i,.04,L,.07,.1,orange)
        box(g,0,.51*i,.31,L,.04,.045,ivory)
        for j in range(-int(L),int(L)+1):
            cyl(g,j*.47,i*.51,.19,.021,.25,orange)
    for j in range(-int(L),int(L)+1):
        box(g,j*.47,0,-.015,.21,.04,.018,white,0)
    for x in [-L*.28,L*.28]:
        box(g,x,0,-.52,.3,1,.59,stone)
# Ocean
box(None,0,0,-.72,85,85,.16,water,0)
for i in range(710):
    x=rnd(-21,21)
    y=rnd(-21,21)
    w=rnd(.08,.54)
    col=pick([surf,surf,aqua,foam])
    egg(None,x,y,-.637,w*.5,rnd(.015,.043),.009,col,rnd(-.1,.1))
    if i%3==0:egg(None,x+w*.3,y+.083,-.637,w*.24,.022,.008,col)
# Central computing school
def studio():
    g=island(0,-1,-.415,8.4,7.6)
    for a in [-1,1]:
        lawn(g,a*3.35,.8,1.22,4.8)
        for j in range(4):tree(g,a*(3.27+rnd(-.15,.15)),-.83+j*1.14,rnd(.68,1.15))
    for j in range(5):
        box(g,0,-2.96+.184*j,.045+j*.065,3.18,.58,.085+.064*j,ivory,.026)
    slab(g,0,.35,.19,5.44,5.14,.35,.55,ivory,.055)
    # ventilation
    a=group(0,.64,.32,0,g)
    slab(a,0,0,.32,4.56,3.27,.62,.39,orange,.055)
    slab(a,0,0,.61,4.28,2.95,.12,.33,ink)
    box(a,0,.21,2.22,4.34,3.03,3.24,orange,.36)
    box(a,0,-1.304,2.16,3.79,.24,2.76,coral,.11)
    box(a,0,-1.386,2.19,3.66,.242,2.64,ink,.12)
    box(a,0,-1.452,2.19,3.49,.212,2.47,glass,.104)
    for i in range(10):
        box(a,0,-1.564,1.08+.238*i,3.15,.006,.009,navy,0)
    for i in [-1,1]:
        box(a,-.62,-1.579,2.31+i*.25,.89,.046,.187,phosphor,.015,(0,.635*i,0))
    box(a,.6,-1.58,1.792,.91,.04,.18,phosphor)
    for i in range(12):
        box(a,2.17,-.755+i*.165,2.89,.022,.075,.88,ink)
    for i in range(6):
        box(a,2.17,-.82+i*.16,1.39,.025,.069,.54,ink)
    letters(a,-1.39,-1.655,.326,'sudo',.396,white)
    box(a,1,-1.649,.32,1.45,.042,.105,ink)
    cyl(a,.025,-1.645,.32,.07,.04,phosphor,r=front)
    # keyboard
    k=group(0,-1.925,.19,.0,g)
    slab(k,0,0,.27,4.19,1.35,.22,.16,ivory)
    for j in range(4):
        for i in range(13):
            if j==0 and i in range(3,10):continue
            m=orange if i==12 or (i==0 and j==3) else (coal if i in [0,1,11] else white)
            box(k,(i-6)*.3,-.438+j*.289,.43,.257,.255,.163,m,.035)
    box(k,0,-.438,.43,2.05,.255,.163,honey,.035)
    for a in [-1,1]:
        bench(g,a*2.5,-2.88)
        lamp(g,a*3.27,-2.15)
    person(g,-.8,-3.28)
    person(g,1.88,-3.32,yellow)
    person(g,2.16,-3.2,royal)
    flag(g,-2.88,-1.7)
    return g
lx,ly,rx,ry,ax,ay,fx,fy=(-4.43,9.42,4.44,9.47,-4.52,-10.88,4.52,-10.9) if tall else (-8.56,5.06,8.53,5.11,-8.4,-6.09,8.55,-6.19)
def library():
    g=island(lx,ly,.43,6.6,5.7)
    # Books bound as architecture
    for i,(m,ang,h) in enumerate([(royal,-.11,.68),(honey,.067,.52),(mint,-.074,.56),(coral,0,.75)]):
        a=group(0,.43,.09+sum([.72,.56,.6][:i]),ang,g)
        slab(a,0,0,h*.5,4.45,2.8,h-.125,.085,ivory)
        for j in range(3):
            box(a,2.226,0,.19+j*.079,.012,2.74,.012,sand)
        for j in (0,h):
            slab(a,0,0,j,4.67,3.05,.095,.087,m)
        box(a,0,-1.414,h*.5,4.66,.31,h+.077,m,.15)
        for k in [-1,1]:
            for z in [1.84,1.98]:box(a,k*z,-1.566,h*.5,.057,.029,h*.87,ivory)
        if i==3:letters(a,0,-1.581,h*.51,'A    B    C',.4,white)
        else:box(a,0,-1.567,h*.5,1.32,.025,.056,ivory)
        if i in [0,3]:
            box(a,2.438,-.58,h*.49,.63,.43,.04,orange if i==0 else yellow)
    # roof reading garden
    for j in [-1,1]:
        a=group(0,.32,2.85,(0,-j*.245,0),g)
        box(a,.87*j,0,0,1.74,1.95,.076,navy,.034)
        box(a,.86*j,0,.099,1.711,1.89,.14,white,.038)
        for k in range(6):box(a,j*.85,.57-.212*k,.172,1.07 if k!=5 else .67,.052,.018,grey)
    lawn(g,-2.62,.2,1,3.13)
    for j in range(3):tree(g,-2.56,1.34-j*1.23,rnd(.75,1.14))
    lawn(g,2.58,1.36,.95,2.12)
    tree(g,2.57,1.59,1)
    flag(g,2.68,-1.49,royal)
    bench(g,-1.54,-1.93)
    person(g,-.74,-2.09)
    person(g,.48,-1.69)
    lamp(g,-2.53,-1.87)
    return g
def rocket():
    g=island(rx,ry,-.44,6.5,5.76)
    for z,r,h,m in [(.18,1.94,.32,white),(.38,1.78,.12,navy),(.53,1.56,.22,grey),(.69,1.2,.1,orange)]:
        cyl(g,-.39,.16,z,r,h,m,.04)
    a=group(-.39,.16,.68,0,g)
    for i in range(12):
        t=pi*i/6
        box(a,1.69*cos(t),1.69*sin(t),-.236,.128,.058,.02,white,.01,t)
    cyl(a,0,0,.21,.535,.41,ink,top=.37)
    cyl(a,0,0,.6,.565,.51,royal,.04,top=.815)
    cyl(a,0,0,1.57,.815,1.425,white,.032)
    cyl(a,0,0,2.31,.82,.139,royal)
    egg(a,0,0,2.331,.813,.813,1.2,royal)
    for i in range(4):
        t=pi*.5*i
        f=group(0,0,0,t,a)
        box(f,1,0,.73,.39,.184,1.19,orange,.067,(0,-.39,0))
        box(f,.87,0,.64,.59,.185,.55,orange,.067)
    for t in [0,pi/2,-pi/2]:
        f=group(0,0,0,t,a)
        cyl(f,0,-.795,1.67,.418,.16,metal,r=front)
        cyl(f,0,-.91,1.67,.34,.106,glass,r=front)
        egg(f,-.113,-.973,1.76,.071,.039,.071,white)
    # gantry tower
    box(g,1.46,1.09,1.54,.43,.44,3.07,navy)
    for i in range(5):
        box(g,1.46,1.09,.5+i*.52,.62,.62,.145,orange)
        for j in [-1,1]:
            box(g,1.46+j*.24,.799,.3+i*.52,.057,.064,.5,ivory)
    box(g,.95,1.09,2.54,1.4,.47,.23,orange)
    flag(g,1.46,1.09,royal,3.99)
    lawn(g,-2.53,0,.82,3.32)
    for j in range(3):tree(g,-2.54,1.08-j*1.08,.7+j*.137)
    lawn(g,2.48,.31,.94,3.7)
    for j in range(3):tree(g,2.52,1.57-j*1.14,1)
    person(g,1.12,-1.67);person(g,1.43,-1.98)
    lamp(g,-2.28,-1.84)
    return g
def arena():
    g=island(ax,ay,-.406,6.83,6.45)
    # round colosseum
    a=group(0,.24,0,.38,g)
    cyl(a,0,0,.245,2.52,.45,violet,.063)
    for i in range(32):
        t=i*pi/16
        b=group(0,0,0,t,a)
        h=1.19+.56*cos(t)
        box(b,0,2.31,h/2+.42,.423,.307,h,white,.05)
        box(b,0,2.32,h+.417,.47,.41,.12,violet)
        if i%4==0:
            flag(b,0,2.34,orange if i%8==0 else violet,h+1.66)
        for j in range(3):
            box(b,0,1.79+j*.183,.52+.21*j+.162*cos(t),.355+j*.034,.205,.14,[violet,pink,violet][j])
    cyl(a,0,0,.47,1.7,.162,navy,.022)
    ring(a,0,0,.551,1.48,.02,white)
    # trophy
    cyl(a,0,0,.765,.586,.38,ink,.055)
    box(a,0,-.56,.761,.52,.075,.191,yellow)
    cyl(a,0,0,1.19,.409,.51,honey,.025,top=.2)
    for j in [-1,1]:
        ring(a,.745*j,0,2.09,.421,.095,honey,front)
    egg(a,0,0,1.989,.696,.696,.711,yellow)
    cyl(a,0,0,2.186,.698,.56,yellow,.054,top=.826)
    ring(a,0,0,2.5,.809,.058,honey)
    cyl(a,0,0,2.475,.756,.035,honey)
    for j in [-1,1]:
        lawn(g,2.819*j,.12,.84,4.87)
        for k in range(4):tree(g,j*2.86,1.72-k*1.13,rnd(.65,1.1))
        lamp(g,j*2.14,-2.39)
    person(g,1.11,-2.52);person(g,.75,-2.41)
    return g
def forum():
    g=island(fx,fy,.45,6.93,6.56)
    # Campus auditorium
    slab(g,0,.49,.22,5.22,3.61,.37,.61,ivory)
    slab(g,0,.57,.91,4.84,3.36,1.15,.59,navy)
    for i in range(9):
        box(g,-1.83+i*.46,-1.112,.946,.075,.103,1.25,white)
    for j in [-1,1]:
        for i in range(5):
            box(g,j*2.413,-.53+i*.52,.946,.09,.104,1.25,white)
    for j in range(4):
        box(g,-.32,-2.32+.277*j,.07+j*.053,2.39,.62,.126+.09*j,stone)
    slab(g,0,.49,1.59,5.42,3.81,.36,.67,honey)
    slab(g,0,.49,1.83,5.27,3.65,.12,.56,yellow)
    for x,y,z,mat in [(.67,.96,3.29,royal),(-.698,-.29,2.99,yellow)]:
        k=group(x,y,z,0,g)
        box(k,0,0,0,2.72,.74,1.57,mat,.37)
        box(k,-.526 if x<0 else .576,0,-.664,.665,.451,.65,mat,.11,(0,pi/4,0))
        for i in [-1,0,1]:
            cyl(k,i*.557,-.37,.04,.138,.044,ink if x<0 else white,r=front)
    for j in [-1,1]:
        lawn(g,j*2.81,-1.54,.91,2.1)
        tree(g,j*2.85,-1.71,1.1)
        tree(g,j*2.86,-.59,.8)
    person(g,-1.16,-2.57)
    person(g,.21,-2.17);person(g,.65,-2.12)
    bench(g,1.83,-2.256)
    return g
for x,y in [(lx,ly),(rx,ry),(ax,ay),(fx,fy)]:
    a=atan2(y+1,x)
    bridge(3.33*cos(a),-1+3.33*sin(a),x-2.57*cos(a),y-2.57*sin(a))
if not tall:
    for x in [-8.47,8.6]:
        bridge(x,2.67,x,-3.7)
else:
    bridge(-1.89,9.5,1.9,9.5)
    bridge(-1.89,-10.9,1.89,-10.9)
zones=[studio(),library(),rocket(),arena(),forum()]
def ferry(x,y,ang,size):
    g=group(x,y,-.557,ang)
    g.scale=(size,)*3
    for i in [-1,1]:
        egg(g,i*.59,-1.4,-.067,.085,1.76,.034,foam,i*.19)
        egg(g,i*.49,-1.23,-.064,.038,1.64,.035,white,i*.19)
    slab(g,0,0,.054,.861,2.27,.31,.424,orange)
    slab(g,0,0,.243,.921,2.23,.164,.44,ivory)
    box(g,0,.07,.43,.747,1.2,.36,glass,.17)
    slab(g,0,.07,.66,.82,1.36,.152,.26,white)
    cyl(g,0,-.31,.881,.112,.35,coral)
for arr in ([(-6.71,.38,-.24,.71),(6.49,-2.99,-1.22,.65),(1.34,5.66,-1.07,.75)] if tall else [(-4.1,-9.96,-.92,.83),(2.36,8.36,.98,.87),(-13.21,.28,.36,.92),(13.53,-1.15,-2.46,.69)]):
    ferry(*arr)
for x,y in ([(-4.23,4.2),(6.54,1.1),(-3.26,-6)] if tall else [(4.17,4.76),(-5.22,6.39),(5.31,-9.51),(-13.62,-5.45),(-2.23,-6.35),(1,4.96),(12.36,1.02)]):
    ring(None,x,y,-.63,.323,.017,foam)
    cyl(None,x,y,-.56,.168,.2,orange,.015)
    cyl(None,x,y,-.376,.074,.29,ivory)
    cyl(None,x,y,-.273,.079,.105,orange)
# Little nature reserves at edges
for x,y in ([(-10.78,-5.59),(11,3.59),(-2,19.2),(5,-20.1)] if tall else [(-16.94,8.05),(-16.63,-8.65),(16.93,9.45),(15.8,-10.27),(-2.22,13.85),(5.72,-15.97)]):
    for i in range(6):
        tx=x+rnd(-1.87,1.87)
        ty=y+rnd(-1.63,1.63)
        r=rnd(.72,1.57)
        cyl(None,tx,ty,-.651+i*.003,r+.31,.041,surf,.011)
        cyl(None,tx,ty,-.48+i*.011,r,.74,sand,.117)
        cyl(None,tx,ty,-.065+i*.019,r,.22,green,.085)
        tree(None,tx,ty,rnd(.82,1.7))
        tree(None,tx-.4,ty-.4,.74)
bpy.ops.object.light_add(type='SUN',location=(-9,-7,17))
sun=bpy.context.object
sun.data.energy=3.15
sun.data.angle=.157
sun.data.color=(1,.91,.77)
sun.rotation_euler=Vector((8,6,-13)).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(0,-40,30))
cam=bpy.context.object
cam.rotation_euler=Vector((0,40,-30)).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO'
cam.data.ortho_scale=float(args[3]) if len(args)>3 else 40
s.camera=cam
if night:
    s.world.node_tree.nodes.get('Background').inputs['Color'].default_value=(.15,.205,.54,1)
    sun.data.energy=1.76
    sun.data.color=(.43,.6,1)
    s.view_settings.exposure=0
    def radiance(m,c,f):
        bs=m.node_tree.nodes.get('Principled BSDF')
        bs.inputs['Emission Color'].default_value=(*c,1)
        bs.inputs['Emission Strength'].default_value=f
    radiance(orange,(1,.108,.014),.29)
    radiance(honey,(1,.32,.06),.76)
    radiance(royal,(.03,.115,1),.38)
    radiance(navy,(.91,.29,.013),.57)
    radiance(violet,(.295,.032,1),.43)
    radiance(foam,(.12,.65,1),.2)
    def light(x,y,z,col,power,radius):
        bpy.ops.object.light_add(type='POINT',location=(x,y,z))
        a=bpy.context.object.data
        a.energy=power
        a.color=col
        a.shadow_soft_size=radius
    for x,y in [(0,-1),(ax,ay),(lx,ly),(rx,ry),(fx,fy)]:
        light(x-1.7,y-3.6,2.37,(1,.52,.155),153,1.28)
        light(x+2.5,y+1.5,3.9,(.23,.37,1),192,1.13)
        light(x+1.16,y-3.78,.6,(1,.38,.09),37,.34)
    light(-1.5,-2.46,1.8,(.67,1,.3),15,.6)
    light(rx-.29,ry-.15,1.19,(1,.151,.014),150,.46)
    light(ax,ay,3.6,(1,.51,.047),125,.65)
if name=='places':
    s.render.film_transparent=True
    s.render.image_settings.color_mode='RGBA'
    s.render.resolution_y=round(int(res)*.78)
    def owner(o):
        while o.parent:o=o.parent
        return o
    for ind,t in enumerate(['cursos','biblioteca','mercado','arena','comunidade']):
        ob=zones[ind]
        for part in s.objects:
            if part.type in ['MESH','FONT']:part.hide_render=(owner(part)!=ob)
        cam.location.x=ob.location.x
        cam.location.y=ob.location.y-40
        cam.location.z=30.57 if ind else 30.88
        cam.data.ortho_scale=9.45 if ind else 11.35
        s.render.filepath=os.path.abspath('ilha-'+t+'.webp')
        bpy.ops.render.render(write_still=True)
else:
    s.render.filepath=os.path.abspath(name+'.webp')
    bpy.ops.render.render(write_still=True)
