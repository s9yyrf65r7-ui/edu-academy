"""Render Lumi's original rig. From the repo root:
blender -b -t 2 -noaudio -P scripts/animate-lumi.py
Optional -- wave win think outfits. Requires ffmpeg with libwebp_anim.
"""
import bpy
import sys
import os
import runpy
import tempfile
import subprocess
from pathlib import Path
from math import sin, cos, pi, radians
from mathutils import Vector

args = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else ['wave','win','think','outfits']
sys.argv = ['blender','--']
os.environ.pop('LUMI_BLEND',None)
rig = runpy.run_path(str(Path(__file__).with_name('render-lumi.py')))
scene = rig['scene']
model = rig['face'].__globals__
def setup(pose, size, samples):
    model['parent']=None
    rig['body'](pose)
    head=rig['group']('Head',(0,0,2.38),(0,0,-6))
    model['parent']=head
    rig['face'](pose)
    model['parent']=None
    scene.render.resolution_x=scene.render.resolution_y=size
    scene.cycles.samples=samples
    scene.render.image_settings.color_mode='RGBA'
    return head
def clear():
    for ob in list(scene.objects):
        if ob.type not in ('LIGHT','CAMERA'):
            bpy.data.objects.remove(ob,do_unlink=True)
def write(path):
    scene.render.filepath=os.path.abspath(path)
    bpy.ops.render.render(write_still=True)

def outfit(key,colors):
    for k,color in zip(('blue','sky','trim','navy'),colors):
        model[k]=rig['mat'](key+k,color)
    head=setup('read',384,22)
    model['parent']=head
    if key in ['mint','berry']:
        for s in [-1,1]:
            rig['curve']('Glasses',[(s*.61+.395*cos(a*pi/6),-1.141+.05*s*cos(a*pi/6),-.18+.39*sin(a*pi/6)) for a in range(13)],.041,rig['gold'] if key=='berry' else model['navy'])
        rig['curve']('Bridge',[(-.21,-1.16,-.14),(0,-1.2,-.08),(.21,-1.16,-.14)],.038,model['navy'])
    if key in ['sun','royal']:
        for s in [-1,1]:
            rig['star']((s*1.36,-.68,-.25),.15,rig['gold'],(0,12*s,25*s))
    if key=='royal':
        cap=bpy.data.objects['Cap']
        cap.hide_render=True
        for child in cap.children_recursive:
            child.hide_render=True
        model['parent']=cap
        rig['disc']('Crown',(0,0,.06),.85,.29,rig['gold'],.08)
        for i in range(8):
            a=pi*i/4
            x,y=.72*sin(a),-.72*cos(a)
            rig['ball']('Tiara',(x,y,.26),(.262,.195,.38 if i%2 else .50),rig['amber'],(0,0,45*i))
            rig['ball']('Gem',(x,y,.63 if i%2 else .75),(.103,)*3,rig['gold'])
        rig['star']((0,-.96,.28),.19,model['sky'])
    scene.render.image_settings.file_format='WEBP'
    write('lumi-'+key+'.webp')
    clear()

def animate(key,pose,count,size):
    scene.render.image_settings.file_format='PNG'
    head=setup(pose,size,11)
    tail=bpy.data.objects['Brush']
    wave=bpy.data.objects.get('Wave')
    ear=bpy.data.objects['Ear']
    cap=bpy.data.objects['Cap']
    roots=[(ob,ob.location.copy()) for ob in scene.objects if not ob.parent and ob.type not in ('LIGHT','CAMERA')]
    eyes=[(o,o.location.copy(),o.scale.copy()) for o in head.children if o.name.split('.')[0] in ('Eye','Catchlight','Spark')]
    with tempfile.TemporaryDirectory() as temp:
        for i in range(count):
            u=i/(count-1)
            pulse=sin(pi*u)**2
            beat=sin(4*pi*u)
            # Paws stay planted during the dip, followed by a ballistic hop.
            air=max(0,1-((u-.425)/.235)**2) if key=='win' else 0
            dip=(-.124*sin(pi*u/.19)**2 if u<.19 else -.086*sin(pi*(u-.66)/.17)**2 if .66<u<.83 else 0) if key=='win' else 0
            for ob,origin in roots:
                ob.location=origin+Vector((0,0,.29*air+(0 if ob.name.startswith('Paw') else dip)))
            head.rotation_euler[0]=radians(-7*air if key=='win' else (7*beat-3)*pulse)
            head.rotation_euler[1]=radians({'wave':-5+8*beat*pulse,'win':-7+16*air,'think':5-17*pulse}[key])
            head.rotation_euler[2]=radians(-6+10*pulse if wave else -13+17*pulse)
            ear.rotation_euler[1]=radians(-21-10*sin(6*pi*u)*pulse)
            cap.location.z=1.02+max(0,sin(2*pi*(u-.27)))*.07*pulse
            tail.rotation_euler[2]=radians(10*beat*pulse)
            if wave:
                swing=sin(5*pi*u)*sin(pi*u)
                wave.rotation_euler[1]=radians(16+38*swing)
                wave.location.x+=.145*swing
                wave.location.z+=.14*pulse
            # A blink hinges the lids together and carries the highlights with them.
            for eye,origin,scale in eyes:
                openness=1-.94*max(0,1-abs(u-.48)/.105)
                eye.scale.z=scale.z*openness
                eye.location.z=-.182+(origin.z+.182)*openness
            write(os.path.join(temp,'%03d.png'%i))
        subprocess.run(['ffmpeg','-loglevel','error','-y','-framerate','16','-i',temp+'/%03d.png',
            '-c:v','libwebp_anim','-loop','1','-quality','80','-compression_level','5','lumi-'+key+'.webp'],check=True)
    clear()

for k,pose,count,size in [('wave','hello',25,280),('win','cheer',21,224),('think','read',18,180)]:
    if k in args: animate(k,pose,count,size)
if 'outfits' in args:
    for key,colors in [('mint',['13846b','49daba','0c8b73','113855']),('sun',['ed6427','ffb543','e54827','631e3e']),
                       ('berry',['a137b9','ff88dc','981e8c','4b164f']),('royal',['1b185a','7f83ff','18174f','20194a'])]:
        outfit(key,colors)
