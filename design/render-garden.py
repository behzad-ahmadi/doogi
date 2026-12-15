"""Render the Doogi mascot hero: blender -b -t 4 --python design/render-garden.py."""
import bpy, math, random
from mathutils import Vector
b=bpy
b.ops.wm.read_factory_settings(use_empty=True)
random.seed(17)
def matte(name,color,rough=.52):
    m=b.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Roughness'].default_value=rough
    return m
grass=matte('Apple moss',(.28,.47,.12)); deep=matte('Wild basil',(.055,.20,.095)); leaf=matte('Pistachio',(.42,.64,.20)); stem=matte('Stem',(.16,.29,.085))
amber=matte('Walnut honey',(.52,.245,.097)); caramel=matte('Walnut fold',(.61,.30,.109)); cream=matte('Shell highlights',(.79,.43,.18)); bark=matte('Island earth',(.42,.23,.105))
ink=matte('Espresso',(.068,.032,.018),.28); eye=matte('Eye glint',(1,.95,.8),.25); cheek=matte('Rose',(.88,.30,.21)); butter=matte('Golden seeds',(1,.63,.17),.36); ivory=matte('Pebble',(.72,.60,.39))
def ball(name,loc,scale,mat,seg=28,rings=16):
    b.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=rings,location=loc)
    ob=b.context.object;ob.name=name;ob.scale=scale;ob.data.materials.append(mat)
    for p in ob.data.polygons:p.use_smooth=True
    return ob
def tube(name,pts,r,mat):
    cu=b.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.resolution_u=16;cu.bevel_depth=r;cu.bevel_resolution=4
    sp=cu.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
    for p,co in zip(sp.bezier_points,pts):p.co=co;p.handle_left_type=p.handle_right_type='AUTO'
    ob=b.data.objects.new(name,cu);b.context.collection.objects.link(ob);ob.data.materials.append(mat)
    return ob
ball('Soil',(0,0,-.10),(2.62,1.98,.49),bark)
ball('Garden island',(0,0,.14),(2.63,1.99,.40),grass)
for i in range(13):
    x=-2.13+i*.33;y=-.52+.28*math.sin(i*.65)
    a=ball('Stepping stone',(x,y,.51-(x/2.5)**2*.15),(.20,.126,.055),ivory,16,8);a.rotation_euler.z=random.uniform(-.6,.6)
# Character looks toward camera on -Y axis.
ball('Walnut',(.04,.04,1.39),(.83,.56,.91),amber)
for i in range(12):
    a=math.tau*i/12
    pts=[]
    for j in range(11):
        u=-1.42+j*.284;w=a+.07*math.sin(j*1.65+i)
        pts.append((.04+.80*math.cos(u)*math.cos(w),.04+.535*math.cos(u)*math.sin(w),1.39+.86*math.sin(u)))
    tube('Walnut sculpted seam',pts,.027,caramel if i%2 else cream)
ball('Face',(.04,-.356,1.39),(.63,.24,.538),amber)
for x in [-.19,.27]:
    ball('Eye',(x,-.572,1.49),(.064,.046,.09),ink)
    ball('Glint',(x-.016,-.609,1.52),(.021,.014,.025),eye,16,8)
for x in [-.351,.431]: ball('Blush',(x,-.552,1.34),(.092,.025,.048),cheek)
tube('Smile',[(-.08,-.596,1.36),(.04,-.608,1.283),(.16,-.597,1.36)],.021,ink)
for side in [-1,1]:
    ball('Shoe',(.04+side*.31,-.14,.63),(.25,.36,.15),deep)
    if side==1:
        tube('Wave',[(.72,0,1.39),(.99,-.01,1.53),(1.15,-.03,1.82)],.074,caramel)
        ball('Waving mitten',(1.16,-.034,1.86),(.126,.108,.125),cream)
    else:
        tube('Arm',[(-.62,0,1.30),(-.86,-.015,1.15),(-.92,-.13,1.04)],.071,caramel)
        ball('Mitten',(-.92,-.13,1.04),(.13,.105,.113),cream)
tube('Hat sprout',[(.04,.02,2.14),(.04,.03,2.36),(.16,.04,2.59)],.048,stem)
for x,y,z,turn in [(-.12,.035,2.46,.56),(.27,.035,2.59,-.59)]:
    o=ball('Sprout leaf',(x,y,z),(.23,.081,.099),leaf);o.rotation_euler.y=turn
for x,y,s in [(-1.72,.69,.8),(1.60,.79,.9),(1.97,-.39,.51),(-1.51,-.89,.44),(.65,1.28,.6),(-.81,1.29,.55)]:
    for side in [-1,0,1]:
        tube('Fern stem',[(x,y,.39),(x+side*.13*s,y,.55+.16*s),(x+side*.31*s,y,.54+.39*s)],.021,stem)
        p=ball('Fern leaf',(x+side*.29*s,y,.58+.38*s),(.24*s,.075*s,.10*s),leaf if side%2 else deep,16,8)
        p.rotation_euler.y=-side*.64
for x,y,s in [(-1.38,.36,1),(1.48,.26,.81),(.75,-.91,.73),(-1.97,-.05,.64),(-.81,1.16,.65)]:
    stemtop=.57+.48*s
    tube('Flower stem',[(x,y,.47),(x+.04,y,stemtop)],.026*s,stem)
    for i in range(5):
        a=math.tau*i/5
        o=ball('Daisy petal',(x+.04+.091*s*math.cos(a),y-.004,stemtop+.091*s*math.sin(a)),(.081*s,.044*s,.078*s),eye,16,10)
    ball('Daisy pollen',(x+.04,y-.045,stemtop),(.071*s,.038*s,.068*s),butter,16,10)
for x,y,z,s in [(-1.62,-.20,1.45,.19),(1.83,.08,1.46,.16),(-1.18,.21,2.31,.10),(1.49,.18,2.40,.11),(.92,-.64,2.14,.075)]:
    b.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=s,location=(x,y,z))
    ob=b.context.object;ob.name='Word seed';ob.scale=(.72,.72,1.36);ob.data.materials.append(butter)
def point(obj,target):obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(4.0,-9.6,5.1));cam=b.context.object;point(cam,(0,0,1.12));cam.data.type='ORTHO';cam.data.ortho_scale=6.0
s=b.context.scene;s.camera=cam
for name,loc,power,color,size in [('Sun',(-4,-5,7),850,(1,.84,.64),5),('Softbox',(4,-4,4),330,(.86,.94,1),5),('Rim',(1,5,5),700,(1,.90,.68),3)]:
    b.ops.object.light_add(type='AREA',location=loc);l=b.context.object;l.name=name;l.data.energy=power;l.data.color=color;l.data.shape='DISK';l.data.size=size;point(l,(0,0,1))
s.world=b.data.worlds.new('Studio');s.world.use_nodes=True;s.world.node_tree.nodes.get('Background').inputs[0].default_value=(.40,.43,.32,1);s.world.node_tree.nodes.get('Background').inputs[1].default_value=.35
s.render.engine='CYCLES';s.cycles.samples=34;s.cycles.use_denoising=False
s.render.resolution_x=850;s.render.resolution_y=700;s.render.resolution_percentage=100;s.render.film_transparent=True
s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.filepath='/tmp/doogi-garden.png'
b.ops.render.render(write_still=True)
