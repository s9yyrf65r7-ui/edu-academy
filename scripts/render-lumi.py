"""Generate the original EDU Academy mascot in Blender 4.3.
Run from the repo root: blender -b -t 2 -noaudio -P scripts/render-lumi.py -- read hello
Set LUMI_SIZE and LUMI_SAMPLES to reduce time for preview renders.
To save an editable studio with one collection per pose instead of renders:
LUMI_BLEND=Lumi.blend blender -b -P scripts/render-lumi.py
"""
import bpy
import sys
import os
from math import sin, cos, pi, radians, exp
from mathutils import Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.use_denoising = False
scene.cycles.max_bounces = 4
scene.cycles.diffuse_bounces = 2
scene.cycles.glossy_bounces = 2
scene.cycles.sample_clamp_indirect = 2
scene.cycles.use_adaptive_sampling = False
scene.render.film_transparent = True
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'WEBP'
scene.render.image_settings.quality = 94
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'Khronos PBR Neutral'
scene.view_settings.exposure = -.42
scene.world = bpy.data.worlds.new('Studio')
scene.world.color = (.34, .41, .65)

def mat(name, code, rough=.42, metal=0, glow=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    rgb = tuple((int(code[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
    b.inputs['Base Color'].default_value = rgb
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if glow:
        b.inputs['Emission Color'].default_value = rgb
        b.inputs['Emission Strength'].default_value = glow
    m.diffuse_color = rgb
    return m

fox = mat('Apricot','ff7920',.46)
cream = mat('Vanilla','fff0cd')
white = mat('Snow','fff9f0')
rose = mat('Inner ear','fc765e')
peach = mat('Blush','fa8062')
ink = mat('Espresso','2d1929',.28)
eye = mat('Glass','191020',.135,.24)
dot = mat('Catchlight','ffffff',.24,0,.8)
tongue = mat('Tongue','ff5463')
blue = mat('Blueberry','164ae5')
sky = mat('Sky blue','589cff')
navy = mat('Navy','141b48')
trim = mat('Trim','283b88')
amber = mat('Honey','ffac12',.26,.34)
gold = mat('Gold','ffca29',.24,.42)
pages = mat('Ivory pages','ffe4a3')
parent = None

def finish(o,name,m):
    o.name = name
    o.parent = parent
    if m: o.data.materials.append(m)
    if o.type == 'MESH':
        for poly in o.data.polygons: poly.use_smooth = True
    return o

def group(name,loc,rot):
    o = bpy.data.objects.new(name, None)
    scene.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = tuple(map(radians,rot))
    return finish(o,name,None)

def ball(name,loc,scale,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,location=loc)
    o = bpy.context.object
    o.scale = scale
    o.rotation_euler = tuple(map(radians,rot))
    return finish(o,name,m)

def bevel(o,b):
    if b:
        mod=o.modifiers.new('Rolled edge','BEVEL')
        mod.width=b
        mod.segments=5
        mod.harden_normals=True
        o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return o

def block(name,loc,scale,m,b=.08,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    o=bpy.context.object
    o.dimensions=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    o.rotation_euler=tuple(map(radians,rot))
    return bevel(finish(o,name,m),b)

def disc(name,loc,r,h,m,b=.03,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=r, depth=h, location=loc)
    o=bpy.context.object
    o.rotation_euler=tuple(map(radians,rot))
    return bevel(finish(o,name,m),b)

def curve(name,path,r,m):
    data=bpy.data.curves.new(name,'CURVE')
    data.dimensions='3D'
    data.resolution_u=16
    data.bevel_depth=r
    data.bevel_resolution=5
    data.use_fill_caps=True
    line=data.splines.new('BEZIER')
    line.bezier_points.add(len(path)-1)
    for p,v in zip(line.bezier_points,path):
        p.co=v[:3]
        p.handle_left_type=p.handle_right_type='AUTO'
        if len(v)>3: p.radius=v[3]
    o=bpy.data.objects.new(name,data)
    scene.collection.objects.link(o)
    return finish(o,name,m)

def surface(name,verts,faces,m,sub=2):
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    o=bpy.data.objects.new(name,mesh)
    scene.collection.objects.link(o)
    if sub:
        mod=o.modifiers.new('Satin','SUBSURF')
        mod.levels=mod.render_levels=sub
    return finish(o,name,m)

# Lathed silhouettes with a smooth ivory/orange seam built into the topology.
def loft(name,rings,m,split=None,n=36):
    verts,faces=[],[]
    for i,(x,y,z,rx,ry,*extra) in enumerate(rings):
        for j in range(n):
            a=2*pi*j/n
            dz=extra[0](a) if extra else 0
            verts.append((x+rx*sin(a), y-ry*cos(a),z+dz))
            if i:
                k=(i-1)*n
                l=(j+1)%n
                faces.append((k+j,k+l,k+n+l,k+n+j))
    k=(len(rings)-1)*n
    faces.extend([tuple(reversed(range(n))),tuple(range(k,k+n))])
    o=surface(name,verts,faces,m)
    if split:
        o.data.materials.append(split[1])
        for p in list(o.data.polygons)[:n*split[0]]: p.material_index=1
        o.data.polygons[-2].material_index=1
    return o

def star(loc,r,m,rot=(0,0,0),points=5):
    verts=[(x*rad,y,z*rad) for y in (-r*.16,r*.16) for i in range(2*points)
           for x,z,rad in [(sin(i*pi/points),cos(i*pi/points),r if i%2==0 else .58*r)]]
    k=points*2
    faces=[tuple(reversed(range(k))),tuple(range(k,2*k))]
    faces.extend((i,(i+1)%k,(i+1)%k+k,i+k) for i in range(k))
    o=bevel(surface('Star',verts,faces,m,0),r*.13)
    o.location=loc
    o.rotation_euler=tuple(map(radians,rot))
    return o

def face(pose):
    global parent
    head=parent
    for s in (-1,1):
        parent=group('Ear',(s*.90,.04,.69),(0,21*s,16*s))
        loft('Outer',[(0,0,-.55,.52,.33),(0,0,.06,.57,.37),(0,0,.69,.36,.25),
            (0,0,1.10,.14,.12),(0,0,1.17,.04,.04)],fox)
        loft('Inner',[(0,-.32,-.15,.42,.09),(0,-.30,.26,.38,.095),
            (0,-.23,.65,.19,.075),(0,-.14,.91,.035,.03)],rose)
        parent=head
    def seam(a):
        u=abs(sin(a))
        if cos(a)<0: return -.34
        return .39*exp(-((u-.51)/.28)**2)-.075*exp(-(u/.12)**2)-.23*u**8
    loft('Lumi',[(0,0,-1.18,.25,.24),(0,-.03,-1.15,.78,.67),(0,0,-.97,1.27,.89),
        (0,0,-.67,1.62,1.04),(0,0,-.43,1.68,1.07,lambda a:.46*seam(a)),
        (0,0,-.22,1.62,1.08,seam),(0,0,.23,1.48,1.045,lambda a:.63*seam(a)),
        (0,.01,.64,1.39,.94),(0,0,1.03,1.09,.73),(0,0,1.26,.52,.38),
        (0,0,1.27,.15,.13)],fox,(5,cream),80)
    for s in (-1,1):
        # Cheek tufts, brow and eyes.
        loft('Ruff',[(s*1.12,-.16,-.87,.08,.08),(s*1.28,-.14,-.69,.27,.39),
          (s*1.53,-.13,-.45,.29,.27),(s*1.78,-.13,-.22,.04,.04)],cream)
        ball('Blush',(s*.99,-.842,-.49),(.194,.036,.10),peach,(0,-5*s,29*s))
        ball('Brow',(s*.62,-.958,.307),(.166,.064,.043),ink,(0,s*13,18*s))
        if pose=='cheer' or (pose in ('hello','mail') and s==1):
            curve('Wink',[(s*.395,-1.054,-.24,.4),(s*.60,-1.064,-.09,1),
                (s*.79,-.978,-.215,.38)],.067,ink)
        else:
            ball('Eye',(s*.615,-1.00,-.182),(.215,.12,.267),eye,(-7,0,17*s))
            ball('Catchlight',(s*.615-.049,-1.117-.017*s,-.091),(.058,.024,.061),dot)
            ball('Spark',(s*.615+.062,-1.119+.022*s,-.238),(.024,.014,.025),dot)
    loft('Nose',[(0,-1.144,-.40,.035,.025),(0,-1.166,-.334,.124,.082),
          (0,-1.144,-.23,.177,.084),(0,-1.12,-.2,.073,.02)],ink)
    loft('Smile',[(0,-1.01,-.81,.06,.035),(0,-1.051,-.74,.19,.043),
        (0,-1.062,-.54,.254,.045),(0,-1.05,-.51,.27,.035,lambda a:.085*sin(a)**2)],ink)
    ball('Tongue',(0,-1.096,-.692),(.138,.024,.076),tongue,(10,0,0))
    if pose=='voice':
        curve('Headband',[(-1.57,0,-.13),(-1.43,.04,1.02),(0,.03,1.49),
            (1.43,.04,1.02),(1.57,0,-.13)],.134,blue)
        for s in (-1,1):
            ball('Padding',(s*1.526,-.20,-.08),(.30,.46,.575),navy)
            ball('Headphone',(s*1.717,-.22,-.065),(.23,.412,.493),blue)
            ball('Inlay',(s*1.83,-.355,-.03),(.13,.25,.327),sky)
        curve('Boom',[(1.69,-.61,-.201),(1.57,-1.11,-.68),(.84,-1.24,-.80)],.055,navy)
        ball('Mic',(.785,-1.24,-.8),(.23,.147,.145),navy)
    else:
        parent=group('Cap',(-.12,-.14,1.02),(4,-7,0))
        disc('Cap band',(0,0,.064),.96,.38,navy,.1)
        block('Mortarboard',(0,0,.289),(1.96,1.96,.148),trim,.07,(0,0,45))
        disc('Button',(0,0,.41),.112,.086,gold,.04)
        curve('Cord',[(0,0,.42),(.91,-.48,.39),(1.10,-.58,.22),(1.15,-.72,-.27)],.036,amber)
        ball('Knot',(1.15,-.72,-.26),(.098,.098,.101),gold)
        loft('Tassel',[(1.16,-.74,-.64,.148,.113),(1.16,-.74,-.57,.14,.11),
            (1.15,-.74,-.28,.062,.06)],amber)
        parent=head


def body(pose):
    global parent
    loft('Brush',[(1.00,.68,.06,.22,.21),(1.38,.68,.21,.56,.45),
        (1.69,.68,.60,.59,.56),(1.80,.69,1.05,.51,.44,lambda a:.08*cos(a*5)),
        (1.87,.69,1.44,.32,.28),(2.12,.69,1.79,.035,.038)],cream,(3,fox))
    loft('Jacket',[(0,0,.03,.87,.58),(0,0,.09,1.02,.76),(0,0,.64,1.04,.74),
        (0,0,1.26,.72,.62),(0,0,1.55,.44,.47)],blue)
    for s in (-1,1):
        ball('Paw',(s*.71,-.47,.262),(.46,.51,.29),cream)
        ball('Hood',(s*.52,-.30,1.09),(.67,.54,.32),sky,(0,-s*18,0))
        curve('Cord',[(.31*s,-.68,1.06),(.29*s,-.738,.75),(.33*s,-.783,.61)],.034,white)
    tilted = pose in ('hello','cheer')
    if pose=='read':
        for s in (-1,1):
            parent=group('Book',(s*.59,-1.045,.65),(-12,-s*14,s*13))
            block('Pages',(0,.087,0),(1.19,.28,1.01),pages,.06)
            block('Cover',(0,-.074,-.021),(1.248,.082,1.074),blue,.04)
            block('Spine',(-s*.565,-.115,-.015),(.112,.04,1.046),sky,.019)
            if s==1:
                star((0,-.14,.02),.272,gold)
            else:
                for i in range(3):
                    block('Line',(0,-.121,.208-.155*i),(.534-.046*i,.039,.037),sky,.018)
            parent=None
        block('Binding',(0,-1.19,.519),(.344,.191,1.05),blue,.08,(-12,0,0))
        block('Bookmark',(.371,-1.23,.113),(.18,.033,.28),amber,.015,(0,-20,0))
    elif pose=='hello':
        parent=group('Pencil',(-1.197,-.74,1),(-7,-22,3))
        disc('Pencil',(0,0,0),.166,1.44,amber)
        disc('Ferrule',(0,0,-.689),.176,.126,sky)
        disc('Eraser',(0,0,-.826),.16,.19,rose,.065)
        loft('Nib',[(0,0,.705,.164,.164),(0,0,.97,.061,.061),(0,0,1.10,.021,.021)],ink,(1,pages))
        parent=None
    elif pose=='mail':
        parent=group('Letter',(0,-.96,.625),(-12,6,0))
        block('Envelope',(0,0,0),(2.18,.228,1.10),white,.098)
        for side in (-1,1):
            curve('Fold',[(side*1.03,-.122,.461),(0,-.122,-.153)],.016,sky)
            curve('Fold',[(side*.976,-.122,-.431),(side*.385,-.122,.065)],.013,sky)
            ball('Seal',(.095*side,-.16,.005),(.14,.07,.217),tongue,(0,side*33,0))
        parent=None
    elif pose=='wallet':
        for i in range(3):
            disc('Stack',(-.669,-1.06,.21+.155*i),.531,.162,amber,.032)
        parent=group('Token',(.275,-1.16,.736),(0,14,16))
        disc('Coin',(0,0,0),.736,.185,gold,.053,(90,0,0))
        disc('Inset',(0,-.089,0),.61,.045,amber,.022,(90,0,0))
        star((0,-.191,0),.494,pages)
        parent=None
    elif pose=='cheer':
        for s in (-1,1):
            block('Ribbon',(s*.23,-.879,.959),(.25,.095,.923),tongue,.042,(-12,s*34,0))
        disc('Medal',(0,-.941,.614),.524,.134,gold,.055,(90,0,0))
        star((0,-1.072,.62),.364,pages)
    for s in (-1,1):
        if tilted and s==1:
            ball('Sleeve',(1,-.38,.817),(.35,.34,.63),blue,(0,36,0))
            parent=group('Wave',(1.425,-.795,1.22),(0,16,0))
            ball('Paw',(0,0,0),(.345,.289,.425),cream)
            ball('Pad',(0,-.271,-.078),(.171,.047,.141),rose)
            for x in [-1,0,1]:
                ball('Toe',(x*.15,-.221,.218-abs(x)*.05),(.068,.048,.077),rose)
            parent=None
        else:
            ball('Sleeve',(s*.992,-.446,.74),(.339,.394,.477),blue,(0,s*21,0))
            ball('Hand',(s*1.099,-.966,.698),(.318,.287,.313),fox)
            ball('Mitten',(s*1.073,-1.117,.681),(.306,.218,.268),cream)

icons={'heart','crown','flame','star','stage','drill','exam','talk','done','phrase','situation'}

def badge(pose):
    global parent
    parent=group('Badge',(0,0,2.0),(-8,-8,-12))
    red=mat('Berry','f31848',.236,.13)
    if pose=='heart':
        points=64
        verts,faces=[],[]
        for i in range(1,32):
            a=pi*i/32
            for j in range(points):
                t=2*pi*j/points
                x=2*sin(t)**3
                z=(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)+2.5)/8
                verts.append((x*sin(a),.91*cos(a),z*sin(a)))
                if i>1:
                    k=(i-2)*points
                    nxt=(j+1)%points
                    faces.append((k+j,k+nxt,k+points+nxt,k+points+j))
        faces.extend([tuple(reversed(range(points))),tuple(range(points*30,points*31))])
        surface('Heart',verts,faces,red)
        ball('Gleam',(-1,-.767,.85),(.28,.071,.149),rose,(8,-38,-14))
    elif pose=='flame':
        def fire(name,w,h,y,m):
            loft(name,[(x*w,y,z*h/2-2.0,rx*w,rx*w*.63) for x,z,rx in
               [(0,0,.32),(0,.2,.96),(0,.96,1.66),(.06,2.12,1.38),(.35,2.79,.81),
                (.29,3.55,.47),(-.28,4.32,.045)]],m)
        fire('Flame',1,2.0,0,fox)
        loft('Spark',[(-.5,-.1,.07,.45,.32),(-.83,0,.53,.77,.35),
            (-1.24,0,.98,.44,.28),(-1.32,0,1.76,.04,.03)],fox)
        fire('Inner',.57,1.13,-.75,mat('Yellow','ffdc2e',.27,0,.36))
    elif pose=='star':
        star((0,0,0),2.21,gold,(0,16,-7))
    elif pose=='crown':
        block('Base',(0,0,-1.2),(3.4,1.24,.47),amber,.22)
        block('Crown',(0,0,-.478),(3.44,1.26,.944),gold,.21)
        for i in (-1,0,1):
            loft('Peak',[(1.06*i,0,-.816,.63,.54),(1.05*i,0,-.39,.87,.71),
               (1.43*i,0,.57,.53,.51),(1.89*i,0,1.7-.58*abs(i),.18,.184)],gold)
            ball('Pearl',(1.90*i,0,1.695-.58*abs(i)),(.292,)*3,gold)
        block('Sapphire',(0,-.704,-.17),(.63,.24,.63),blue,.115,(0,45,0))
    elif pose=='stage':
        for s in (-1,1):
            parent=None
            parent=group('Open',(s*.95,0,2),(-9,-s*12,s*12))
            block('Bound',(0,0,0),(2,.6,3.3),blue,.22)
            block('Pages',(0,-.21,.03),(1.88,.51,3.14),pages,.19)
            block('Page',(0,-.439,0),(1.84,.12,3.05),white,.06)
            for i in range(3):
                block('Word',(0,-.501,.61-i*.49),(1.16-.07*i,.097,.14),sky,.04)
        parent=None
        block('Ribbon',(.64,-.82,3.15),(.389,.12,1.22),fox,.04,(0,-11,0))
    elif pose=='drill':
        block('Card',(-.34,.4,0),(2.87,.49,3.64),blue,.238,(0,-17,0))
        parent=group('Flip',(.31,-.27,0),(0,21,0))
        block('Card',(0,0,0),(2.87,.49,3.64),sky,.238)
        star((0,-.367,0),1.179,gold)
    elif pose=='exam':
        block('Clipboard',(0,0,0),(3.17,.54,3.74),amber,.239)
        block('Paper',(0,-.288,0),(2.87,.18,3.33),white,.08)
        block('Clip',(0,-.338,1.61),(1.61,.3,.81),blue,.15)
        curve('Check',[(-.96,-.41,.03),(-.36,-.41,-.49),(.99,-.41,.69)],.223,blue)
    elif pose=='talk':
        block('Bubble',(0,0,.33),(4.13,1.57,2.88),blue,.773)
        block('Tail',(-.68,.04,-.73),(1.32,.817,1.68),blue,.294,(0,25,0))
        for x in (-1,0,1):
            ball('Dot',(x,-.80,.28),(.28,.14,.28),white)
    elif pose=='phrase':
        disc('Compass',(0,0,0),2.02,.92,amber,.181,(90,0,0))
        disc('Dial',(0,-.478,0),1.68,.22,blue,.11,(90,0,0))
        parent=group('Needle',(0,-.644,0),(0,43,0))
        for s,m in [(1,white),(-1,rose)]:
            bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=.535,radius2=.057,
                depth=1.548,location=(0,0,s*.75),rotation=(pi if s<0 else 0,0,0))
            bevel(finish(bpy.context.object,'Needle',m),.052)
        ball('Pivot',(0,-.38,0),(.31,.259,.31),gold)
    elif pose=='situation':
        loft('Pin',[(0,0,-2.14,.11,.08),(0,0,-1.47,.72,.44),(0,0,.24,1.98,.813),
            (0,0,1.46,1.55,.62),(0,0,2.01,.944,.35),(0,0,2.17,.23,.09)],red)
        disc('Dot',(0,-.714,.656),.713,.196,white,.091,(90,0,0))
    elif pose=='done':
        disc('Medallion',(0,0,0),2.03,.82,blue,.239,(90,0,0))
        curve('Check',[(-1.04,-.517,.03),(-.35,-.517,-.635),(1.11,-.517,.568)],.275,white)
        for x,z in [(-1.04,.03),(1.11,.568)]:
            ball('Tip',(x,-.517,z),(.275,)*3,white)

def build(pose):
    global parent
    parent=None
    if pose in icons:
        badge(pose)
    else:
        body(pose)
        parent=group('Head',(0,0,2.38),(0,{'hello':-5,'read':5,'cheer':-7,'voice':-3,'mail':6}.get(pose,1),-13 if pose=='read' else -6))
        face(pose)
    parent=None
    scene.cycles.samples=int(os.getenv('LUMI_SAMPLES',32 if pose in icons else 48))
    size=128 if pose in icons else 480
    scene.render.resolution_x=scene.render.resolution_y=int(os.getenv('LUMI_SIZE',size))
    scene.render.filepath=os.path.abspath('lumi-'+pose+'.webp')
    if studio:
        collection=bpy.data.collections.new(pose.capitalize())
        scene.collection.children.link(collection)
        for obj in list(scene.collection.objects):
            if obj.type not in ('LIGHT','CAMERA'):
                collection.objects.link(obj)
                scene.collection.objects.unlink(obj)
        collection.hide_render=collection.hide_viewport=(len(scene.collection.children)>1)
        return
    bpy.ops.render.render(write_still=True)
    for o in list(scene.objects):
        if o.type not in ('LIGHT','CAMERA'):
            bpy.data.objects.remove(o,do_unlink=True)

def aim(o,target=(0,0,2)):
    o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()

def light(name,loc,energy,size,color):
    bpy.ops.object.light_add(type='AREA',location=loc)
    ob=bpy.context.object
    ob.data.shape='DISK'
    ob.data.energy=energy
    ob.data.size=size
    ob.data.color=color
    ob.name=name
    aim(ob)

light('Window',(-4.3,-4.8,7.4),760,4.7,(1,.89,.76))
light('Bounce',(4,-4.5,4.2),300,5,(.64,.8,1))
light('Rim',(3.5,2.4,5.6),840,3,(1,.78,.62))
bpy.ops.object.camera_add(location=(.19,-14,5.25))
scene.camera=bpy.context.object
aim(scene.camera,(.19,0,2.02))
scene.camera.data.type='ORTHO'
scene.camera.data.ortho_scale=4.97
poses=['read','hello','cheer','wallet','mail','voice']
studio=os.getenv('LUMI_BLEND')
selection=(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else poses+([] if studio else sorted(icons)))
for pose in selection:
    if pose not in poses and pose not in icons:
        raise ValueError('Unknown pose')
    build(pose)

if studio:
    scene.name='EDU Academy | Lumi'
    scene.render.filepath='//Lumi.webp'
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active=None
    for area in bpy.context.screen.areas:
        if area.type=='VIEW_3D':
            space=area.spaces.active
            space.region_3d.view_perspective='CAMERA'
            space.shading.color_type='MATERIAL'
            space.overlay.show_overlays=False
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(studio),compress=True)
