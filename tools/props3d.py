# The crate, the present, the coins and the menu pictures, modeled and rendered here from scratch.
# blender -b --factory-startup -P tools/props3d.py -- [names]
import bpy, math, os, sys
from mathutils import Vector
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'tmp', 'props'); os.makedirs(OUT, exist_ok=True)
rgb = lambda h: tuple(((int(h[i:i+2], 16) / 255) ** 2.2) for i in (0, 2, 4)) + (1,)
def mat(h, metal=0, rough=.35, glow=0):
    m = bpy.data.materials.new(h); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = rgb(h); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = .5
    if glow: b.inputs['Emission Color'].default_value = rgb(h); b.inputs['Emission Strength'].default_value = glow
    return m
def done(o, m, bevel=0, smooth=True, parent=None):
    o.data.materials.append(m)
    if bevel: v = o.modifiers.new('b', 'BEVEL'); v.width = bevel; v.segments = 5; v.limit_method = 'ANGLE'
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
        n = o.modifiers.new('n', 'WEIGHTED_NORMAL'); n.keep_sharp = False
    if parent: o.parent = parent
    return o
def box(size, at, m, bevel=.05, parent=None, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at, rotation=rot); o = bpy.context.object; o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False); return done(o, m, bevel, True, parent)
def cyl(r, d, at, m, rot=(0, 0, 0), bevel=.03, parent=None, n=96):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=at, rotation=rot, vertices=n); return done(bpy.context.object, m, bevel, True, parent)
def ball(r, at, m, scale=(1, 1, 1), parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=at, segments=64, ring_count=32); o = bpy.context.object; o.scale = scale; return done(o, m, 0, True, parent)
def ring(R, r, at, m, rot=(0, 0, 0), scale=(1, 1, 1), parent=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, location=at, rotation=rot, major_segments=96, minor_segments=24); o = bpy.context.object; o.scale = scale; return done(o, m, 0, True, parent)
def solid(pts, d, at, m, rot=(0, 0, 0), bevel=.03, parent=None):
    n = len(pts); me = bpy.data.meshes.new('s'); me.from_pydata([(x, y, -d / 2) for x, y in pts] + [(x, y, d / 2) for x, y in pts], [], [tuple(range(n))[::-1], tuple(range(n, n * 2))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)])
    o = bpy.data.objects.new('s', me); bpy.context.collection.objects.link(o); o.location = at; o.rotation_euler = rot; return done(o, m, bevel, True, parent)
def star(r, k=.48, n=5): return [(math.sin(i * math.pi / n) * (r if i % 2 == 0 else r * k), math.cos(i * math.pi / n) * (r if i % 2 == 0 else r * k)) for i in range(n * 2)]
def empty(at=(0, 0, 0), rot=(0, 0, 0)): o = bpy.data.objects.new('e', None); bpy.context.collection.objects.link(o); o.location = at; o.rotation_euler = rot; return o
M = {}
def mats(): M.update(gold=mat('ffae1f', .45, .25), pale=mat('ffdc6e', .4, .22), wood=mat('6a35e0', 0, .3), dark=mat('45209f', 0, .35), pink=mat('ff4f9a', 0, .3), white=mat('ffffff', 0, .3), cyan=mat('25c9f0', 0, .25), navy=mat('1a1450', 0, .3), red=mat('ff4a3d', 0, .28), steel=mat('b9c4ea', .5, .3), glow=mat('ffd76a', 0, .5, 2.2), hot=mat('ff9a2a', 0, .5, 2), teal=mat('18b69a', 0, .35), mint=mat('7af0c8', 0, .35))
def coin(at, rot, s=1, parent=None):
    e = empty(at, rot); e.scale = (s, s, s); e.parent = parent
    cyl(1, .24, (0, 0, 0), M['gold'], bevel=.07, parent=e); ring(.86, .07, (0, 0, .12), M['pale'], parent=e); ring(.86, .07, (0, 0, -.12), M['pale'], parent=e); solid(star(.6), .1, (0, 0, .15), M['pale'], parent=e); return e
def arch(w, r, th, at, m, parent, k=1):
    n = 40; a = [(math.cos(i / n * math.pi) * r, math.sin(i / n * math.pi) * r * k) for i in range(n + 1)]; b = [(math.cos(i / n * math.pi) * (r - th), math.sin(i / n * math.pi) * (r - th) * k) for i in range(n, -1, -1)]
    pts = a + b; N = len(pts); me = bpy.data.meshes.new('a'); f = []
    for i in range(N): f.append((i, (i + 1) % N, N + (i + 1) % N, N + i))
    for i in range(n): f += [(i + 1, i, N - 1 - i, N - 2 - i), (N + i, N + i + 1, 2 * N - 2 - i, 2 * N - 1 - i)]
    me.from_pydata([(-w / 2, x, y) for x, y in pts] + [(w / 2, x, y) for x, y in pts], [], f); o = bpy.data.objects.new('a', me); bpy.context.collection.objects.link(o); o.location = at; return done(o, m, .02, True, parent)
def chest(open_):
    box((2.7, 1.7, 1.15), (0, 0, .62), M['wood'], .1)
    for x in (-1.12, 1.12): box((.34, 1.84, 1.24), (x, 0, .62), M['gold'], .07)
    box((2.86, 1.86, .2), (0, 0, .1), M['gold'], .07); box((2.8, 1.8, .16), (0, 0, 1.16), M['gold'], .06)
    for x in (-1.12, 1.12):
        for z in (.35, .9): ball(.09, (x, -.94, z), M['pale'])
    hinge = empty((0, .86, 1.24), (math.radians(-68) if open_ else 0, 0, 0)); lid = empty((0, -.86, 0)); lid.parent = hinge
    arch(2.62, .86, .1, (0, 0, .02), M['wood'], lid, .95)
    for x in (-1.12, 1.12): arch(.34, .95, .14, (x, 0, .02), M['gold'], lid, .97)
    for x in (-1.26, 1.26): solid([(math.cos(i / 24 * math.pi) * .84, math.sin(i / 24 * math.pi) * .8) for i in range(25)], .08, (x, 0, .02), M['dark'], (math.pi / 2, 0, math.pi / 2), .01, lid)
    box((2.8, .16, .17), (0, -.88, .08), M['gold'], .05, lid)
    box((.62, .2, .66), (0, -.95, -.06), M['gold'], .09, lid); solid(star(.2), .1, (0, -1.07, -.06), M['glow'], (math.pi / 2, 0, 0), .02, lid)
    if open_:
        box((2.3, 1.4, .1), (0, 0, 1.2), M['glow'], .02)
        for i in range(17): coin((math.sin(i * 2.4) * .95, math.cos(i * 1.7) * .42, 1.32 + (i % 4) * .1), (math.sin(i) * .9, math.cos(i * 2) * .8, i), .3)
def bow(e):
    for d in (-1, 1): ring(.4, .13, (d * .44, 0, .3), M['gold'], (math.pi / 2, d * -.5, 0), (1.25, .8, 1.5), e); solid([(0, -.13), (d * .85, -.3), (d * .7, 0), (d * .85, .22), (0, .13)][::d], .06, (0, -.12, .1), M['gold'], (.5, d * .22, d * -.5), .02, e)
    ball(.23, (0, 0, .26), M['pale'], (1.1, 1, .9), e)
def gift(open_):
    box((2, 2, 1.6), (0, 0, .8), M['pink'], .1); box((.42, 2.06, 1.62), (0, 0, .8), M['gold'], .04); box((2.06, .42, 1.62), (0, 0, .8), M['gold'], .04)
    lid = empty((.45, .5, 2.5) if open_ else (0, 0, 1.72), (-.35, .5, .2) if open_ else (0, 0, 0)); box((2.24, 2.24, .46), (0, 0, 0), M['pink'], .1, lid); box((.44, 2.3, .48), (0, 0, 0), M['gold'], .04, lid); box((2.3, .44, .48), (0, 0, 0), M['gold'], .04, lid)
    b = empty((0, 0, .22)); b.parent = lid; b.scale = (1.15,) * 3; bow(b)
    if open_:
        box((1.75, 1.75, .1), (0, 0, 1.58), M['glow'], .02)
        for i in range(8): solid(star(.17 + i % 3 * .05), .08, (math.sin(i * 2.4) * .8, math.cos(i * 2.4) * .6 - .2, 1.95 + i % 4 * .22), M['pale' if i % 2 else 'cyan'], (1.2, i, i * .7), .02)
def coins():
    for i, (x, y, n) in enumerate([(-1.15, .25, 3), (0, .45, 6), (1.15, .3, 4), (-.55, -.75, 2), (.65, -.7, 1)]):
        for k in range(n): coin((x + math.sin(k * 2 + i) * .06, y + math.cos(k * 3 + i) * .05, .14 + k * .25), (0, 0, k + i), .72)
    coin((-1.5, -.95, .72), (1.15, 0, -.35), .74); coin((1.55, -.95, .7), (1.2, 0, .4), .72)
def planet():
    ball(1, (0, 0, 0), M['cyan']); r = empty((0, 0, 0), (.32, -.42, 0))
    ring(1.5, .1, (0, 0, 0), M['gold'], scale=(1, 1, .5), parent=r); ring(1.74, .07, (0, 0, 0), M['pink'], scale=(1, 1, .5), parent=r)
    for x, z, s in ((-.4, .45, .34), (.42, -.3, .42), (.35, .6, .2), (-.5, -.35, .22)): y = -math.sqrt(max(.02, 1 - x * x - z * z)); ball(s, (x * .93, y * .93, z * .93), M['teal'], (1, .35, .8))
def rocket():
    e = empty((0, 0, -.1), (0, .6, 0)); ball(.62, (0, 0, .2), M['white'], (1, 1, 2.1), e); ball(.5, (0, 0, .95), M['red'], (1, 1, 1.35), e); cyl(.27, .2, (0, -.58, .35), M['gold'], (math.pi / 2, 0, 0), .04, e); cyl(.2, .24, (0, -.6, .35), M['cyan'], (math.pi / 2, 0, 0), .04, e)
    for d in (-1, 1): solid([(d * .4, .1), (d * 1.1, -.75), (d * 1.05, -1.15), (d * .35, -.8)][::-d], .16, (0, 0, .05), M['red'], (math.pi / 2, 0, 0), .05, e)
    cyl(.34, .3, (0, 0, -1.1), M['steel'], bevel=.06, parent=e); ball(.3, (0, 0, -1.45), M['hot'], (1, 1, 1.6), e); ball(.16, (0, -.12, -1.4), M['glow'], (1, 1, 1.7), e)
def bag():
    solid([(-1, -1), (1, -1), (.86, .75), (-.86, .75)], .9, (0, 0, 0), M['pink'], (math.pi / 2, 0, 0), .1); ring(.45, .08, (0, -.3, .75), M['white'], (math.pi / 2, 0, 0), (1, 1.15, 1)); ring(.45, .08, (0, .3, .75), M['white'], (math.pi / 2, 0, 0), (1, 1.15, 1)); solid(star(.55), .14, (0, -.5, -.15), M['gold'], (math.pi / 2, 0, 0), .04)
def gear():
    pts = []
    for i in range(8):
        for a, r in ((-.2, .98), (-.13, 1.35), (.13, 1.35), (.2, .98)): t = i * math.pi / 4 + a; pts.append((math.sin(t) * r, math.cos(t) * r))
    e = empty((0, 0, 0), (math.pi / 2, .2, .3)); solid(pts, .5, (0, 0, 0), M['steel'], bevel=.07, parent=e); cyl(.72, .6, (0, 0, 0), M['wood'], bevel=.05, parent=e); cyl(.4, .72, (0, 0, 0), M['gold'], bevel=.08, parent=e)
def speaker(on):
    e = empty((-.35, 0, 0), (0, 0, .25)); solid([(-.75, -.4), (-.2, -.4), (.55, -1.05), (.55, 1.05), (-.2, .4), (-.75, .4)], .55, (0, 0, 0), M['white'], (math.pi / 2, 0, 0), .1, e)
    if on:
        for R in (.55, 1.0): 
            n = 24; a = [(math.cos((i / n - .5) * 1.7) * (R + .1), math.sin((i / n - .5) * 1.7) * (R + .1)) for i in range(n + 1)]; b = [(math.cos((i / n - .5) * 1.7) * (R - .1), math.sin((i / n - .5) * 1.7) * (R - .1)) for i in range(n, -1, -1)]; solid(a + b, .3, (.62, 0, 0), M['cyan'], (math.pi / 2, 0, 0), .05, e)
    else:
        for d in (-1, 1): box((1, .28, .24), (1.25, 0, 0), M['red'], .08, e, (0, d * math.pi / 4, 0))
def friends():
    for x, m, s in ((-.62, 'cyan', .86), (.55, 'pink', 1)): y = .3 if s < 1 else -.2; ball(.52 * s, (x, y, .5 * s), M[m]); ball(.85 * s, (x, y, -.85 * s), M[m], (1, .7, .85)); [ball(.075 * s, (x + d * .17 * s, y - .48 * s, .56 * s), M['navy'], (1, .5, 1.5)) for d in (-1, 1)]
WANT = {'chest': (lambda: chest(False), 720, 5.2, (0, 0, .95), 24), 'chest-open': (lambda: chest(True), 720, 5.2, (0, 0, .95), 24), 'gift': (lambda: gift(False), 720, 5, (0, 0, 1.35), 24), 'gift-open': (lambda: gift(True), 720, 5, (0, 0, 1.75), 24), 'coins': (coins, 720, 5, (0, -.1, .6), 30),
  'coin': (lambda: coin((0, 0, 0), (math.pi / 2, 0, .35), 1), 160, 2.35, (0, 0, 0), 5), 'lobby': (planet, 200, 3.9, (0, 0, 0), 8), 'hangar': (rocket, 200, 3.7, (0, 0, -.05), 5), 'shop': (bag, 200, 3.05, (0, 0, .15), 14), 'settings': (gear, 200, 3, (0, 0, 0), 5), 'sound': (lambda: speaker(True), 200, 3, (.15, 0, 0), 5), 'mute': (lambda: speaker(False), 200, 3, (.15, 0, 0), 5), 'friends': (friends, 200, 3.3, (0, 0, -.35), 8)}
names = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
for name in names or WANT:
    bpy.ops.wm.read_factory_settings(use_empty=True); M.clear(); mats(); make, px, wide, at, up = WANT[name]; make(); sc = bpy.context.scene
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (.32, .26, .6, 1); bg.inputs[1].default_value = .75
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = wide; co = bpy.data.objects.new('c', c); sc.collection.objects.link(co); a = math.radians(up); turn = -.42 if px > 300 and name != 'coins' else 0; T = Vector(at); co.location = T + Vector((math.sin(turn) * math.cos(a), -math.cos(turn) * math.cos(a), math.sin(a))) * 12; co.rotation_euler = (T - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = co
    for p, e, s, col in (((-5, -7, 7), 900, 4, (1, .95, .88)), ((6, -4, 2), 330, 4, (.55, .6, 1)), ((2, 6, 6), 700, 3, (1, .6, .9))): l = bpy.data.lights.new('l', 'AREA'); l.energy = e; l.size = s; l.color = col; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = T + Vector(p); o.rotation_euler = (-Vector(p)).to_track_quat('-Z', 'Y').to_euler()
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.use_denoising = True; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = px; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.filepath = os.path.join(OUT, name + '.png')
    try: p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'OPTIX'; p.get_devices(); [setattr(d, 'use', True) for d in p.devices]; sc.cycles.device = 'GPU'
    except Exception as e: print('CPU', e)
    bpy.ops.render.render(write_still=True)
