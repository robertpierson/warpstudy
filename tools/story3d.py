# The story scenes of the demo video, modelled, animated and rendered in Blender. Every model is made here in code.
# blender -b --factory-startup -P tools/story3d.py -- <scene> all [part of] | still 1.0 2.5
# Needs tmp/film/ships.json (tools/ships3d.mjs) and tmp/film/cues.json, first.png and last.png (tools/film.mjs).
import bpy, bmesh, json, math, os, random, sys
from mathutils import Matrix, Quaternion, Vector as V
A = sys.argv[sys.argv.index('--') + 1:]; NAME, MODE, REST = A[0], A[1], A[2:]
DIR = 'tmp/film'; FPS = 30; BEAT = 60 / 104; SHIPS = json.load(open(f'{DIR}/ships.json')); META = json.load(open(f'{DIR}/cues.json'))[NAME]; LEN = META['len']
TAPS = sorted(c['t'] for c in META['cues'] if c['k'] == 'key'); R = random.Random(7)
bpy.ops.wm.read_factory_settings(use_empty=True); SC = bpy.context.scene; COL = SC.collection
cl = lambda v: max(0.0, min(1.0, v)); mix = lambda a, b, f: a + (b - a) * f
def ease(v): v = cl(v); return v * v * v * (v * (v * 6 - 15) + 10)
def back(v): v = cl(v); return 1 + 2.7 * (v - 1) ** 3 + 1.7 * (v - 1) ** 2
def rgb(h): return tuple(((int(h[i:i + 2], 16) / 255 + 0.055) / 1.055) ** 2.4 if int(h[i:i + 2], 16) > 10 else int(h[i:i + 2], 16) / 255 / 12.92 for i in (0, 2, 4)) + (1,)
INK, NIGHT, DEEP, DUSK, INDIGO, VIOLET, LILAC = '07061a 100c2e 1b1450 2c2a66 3d2f8f 6d4be0 a07bff'.split(); TEAL, SEA, MINT, CYAN, ICE, STEEL, SILVER, PALE, WHITE = '0f6f86 19b5a5 7af0c8 5ff2ff c8fbff 4d5a94 9fb4d8 dfe9ff ffffff'.split()
CRIMSON, RED, ORANGE, GOLD, BUTTER, CREAM, TAN, PURPLE, PINK, ROSE, MAUVE, SLATE = 'b32a4a ff5a3c ff9a5a ffc247 ffe9a0 fff1d0 d9b8a0 8a3fb0 e84ab8 ffa3dc 7a4a6a 30406e'.split()

# ---------------------------------------------------------------- materials and shapes
MATS = {}
def mat(c, emit=0.0, rough=0.55, key='', alpha=1.0):
    k = (c, emit, rough, key, alpha)
    if k in MATS: return MATS[k]
    m = bpy.data.materials.new(c); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = rgb(c); b.inputs['Roughness'].default_value = rough
    if emit: b.inputs['Emission Color'].default_value = rgb(c); b.inputs['Emission Strength'].default_value = emit
    if alpha < 1: b.inputs['Alpha'].default_value = alpha; m.surface_render_method = 'BLENDED'; b.inputs['Base Color'].default_value = (0, 0, 0, 1); b.inputs['Specular IOR Level'].default_value = 0
    MATS[k] = m; return m
def glow(m, v): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = v
def picture(path, strength=1.0):
    m = bpy.data.materials.new(path); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.abspath(path)); i.extension = 'EXTEND'
    e = t.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value = strength; o = t.nodes.new('ShaderNodeOutputMaterial'); t.links.new(i.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], o.inputs[0]); return m
def add(me, loc=(0, 0, 0), parent=None, rot=(0, 0, 0), m=None):
    o = bpy.data.objects.new(me.name, me); COL.objects.link(o); o.location = loc; o.rotation_euler = rot; o.parent = parent
    if m is not None: me.materials.append(m)
    return o
def empty(loc=(0, 0, 0), parent=None, rot=(0, 0, 0)): o = bpy.data.objects.new('e', None); COL.objects.link(o); o.location = loc; o.rotation_euler = rot; o.parent = parent; return o
def mesh(fn, smooth=False):
    b = bmesh.new(); fn(b); me = bpy.data.meshes.new('m'); b.to_mesh(me); b.free()
    if smooth: me.shade_smooth()
    return me
def cube(b, size, at=(0, 0, 0), bev=0.0, seg=3, mi=0):
    n = len(b.faces); r = bmesh.ops.create_cube(b, size=1, matrix=Matrix.Translation(at) @ Matrix.Diagonal((*size, 1)))
    if bev: bmesh.ops.bevel(b, geom=list({e for v in r['verts'] for e in v.link_edges}), offset=min(bev, min(size) * 0.49), segments=seg, profile=0.5, affect='EDGES')
    b.faces.ensure_lookup_table()
    for f in b.faces[n:] if not bev else [f for f in b.faces if f.material_index == 0 and mi]: f.material_index = mi
def box(size, loc, m, parent=None, bev=0.03, rot=(0, 0, 0), seg=3): return add(mesh(lambda b: cube(b, size, bev=bev, seg=seg), bev > 0), loc, parent, rot, m)
def ball(r, loc, m, parent=None, sc=(1, 1, 1), n=20): return add(mesh(lambda b: bmesh.ops.create_uvsphere(b, u_segments=n, v_segments=max(6, n // 2), radius=r, matrix=Matrix.Diagonal((*sc, 1))), True), loc, parent, m=m)
def rod(r1, r2, h, loc, m, parent=None, rot=(0, 0, 0), n=20): return add(mesh(lambda b: bmesh.ops.create_cone(b, cap_ends=True, segments=n, radius1=r1, radius2=r2, depth=h), n > 8), loc, parent, rot, m)
def ring(r, t, loc, m, parent=None, rot=(0, 0, 0), arc=1.0, n=40):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = t; c.bevel_resolution = 4; s = c.splines.new('POLY'); k = n if arc == 1 else n + 1; s.points.add(k - 1); s.use_cyclic_u = arc == 1
    for i in range(k): a = i / n * math.tau * arc; s.points[i].co = (math.cos(a) * r, math.sin(a) * r, 0, 1)
    o = bpy.data.objects.new('r', c); COL.objects.link(o); c.materials.append(m); o.location = loc; o.rotation_euler = rot; o.parent = parent; return o
def plane(w, h, loc, m, parent=None, rot=(0, 0, 0)):
    """Faces -y, x to the right, z up."""
    me = bpy.data.meshes.new('p'); me.from_pydata([(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new()
    for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]): uv.data[i].uv = c
    return add(me, loc, parent, rot, m)
def lamp(kind, loc, color, watts, size=1.0, to=None, parent=None, spot=0.8, blend=0.4):
    l = bpy.data.lights.new('l', kind); l.energy = watts; l.color = rgb(color)[:3]; o = bpy.data.objects.new('l', l); COL.objects.link(o); o.location = loc; o.parent = parent
    if kind == 'AREA': l.size = size
    elif kind != 'SUN': l.shadow_soft_size = size
    if kind == 'SPOT': l.spot_size = spot; l.spot_blend = blend
    if to is not None: o.rotation_euler = (V(to) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
def limb(o, a, b): a, b = V(a), V(b); d = b - a; o.rotation_mode = 'QUATERNION'; o.location = (a + b) / 2; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); o.scale = (1, 1, max(d.length, 0.01))
def puffs(parent, m): return [ball(0.05, (0, 0, 0), m, parent, n=12) for _ in range(4)]
def puff(ps, at, age, d=(0, -1, 0)):
    f = age / 0.55
    for i, p in enumerate(ps):
        p.hide_render = not 0 <= f < 1; g = 0.35 + f; p.location = V(at) + V(d) * (0.08 + f * (0.16 + i * 0.05)) + V(((i - 1.5) * 0.045 * g, 0, 0.02 + f * 0.07 * (1 + i % 2))); s = math.sin(math.pi * min(1, f * 1.1 + 0.12)) * (0.7 + 0.2 * (i % 3)); p.scale = (s, s, s)

# ---------------------------------------------------------------- the game's own ships
def ship(i, parent=None, loc=(0, 0, 0), size=1.0, parts=0, flat=None):
    """Nose to +x. With parts, gives back a list of pieces so it can be built up."""
    d = SHIPS[i % len(SHIPS)]; slots = [flat or mat(c, 1.6 if k == 4 else 0, 0.35) for k, c in enumerate(d['cols'])]; root = empty(loc, parent); root.scale = (size,) * 3; out = []; tris = d['tris']; n = parts or 1
    if parts: tris = sorted(tris, key=lambda t: -(t[1] + t[4] + t[7]) / 3 + 0.8 * abs(t[3] + t[6] + t[9]) / 3)
    for k in range(n):
        part = tris[len(tris) * k // n:len(tris) * (k + 1) // n]; me = bpy.data.meshes.new('ship'); vs, fs = [], []
        for t in part: b = len(vs); vs += [(t[j], -t[j + 2], t[j + 1]) for j in (1, 4, 7)]; fs.append((b, b + 1, b + 2))
        me.from_pydata(vs, [], fs); [me.materials.append(s) for s in slots]
        for f, t in zip(me.polygons, part): f.material_index = t[0]
        out.append(add(me, parent=root))
    root['jets'] = [c for j in d['jets'] for c in j]; return root, out
def flame(root, c1=CYAN, ln=1.0):
    j = list(root['jets']); fl = []
    for k in range(0, len(j), 3):
        for r, l, c, e in ((0.09, 0.9, c1, 5), (0.045, 0.6, WHITE, 9)): fl.append(rod(0.0, r, l * ln, (j[k] - l * ln / 2, -j[k + 2], j[k + 1]), mat(c, e), root, (0, math.pi / 2, 0), 12))
    return fl
def paper_plane(parent=None):
    def f(b):
        p = [b.verts.new(c) for c in [(1, 0, 0), (-0.7, 0.62, 0.1), (-0.55, 0.1, 0.04), (-0.55, -0.1, 0.04), (-0.7, -0.62, 0.1), (-0.55, 0, -0.32)]]
        for q in [(0, 1, 2), (0, 2, 5), (0, 5, 3), (0, 3, 4)]: b.faces.new([p[i] for i in q])
    return add(mesh(f), parent=parent, m=mat(CREAM, 0.35, 0.8))

# ---------------------------------------------------------------- people: big heads, big eyes, like the little ones in the game
class Person:
    def __init__(s, look, loc=(0, 0, 0), face=0.0, sit=False, parent=None):
        s.root = empty(loc, parent, (0, 0, face)); s.look = look; sk, sh, top, dk = (mat(look[k], 0, 0.6) for k in ('skin', 'shade', 'top', 'dark')); s.body = empty((0, 0, 0), s.root); b = s.body
        box((0.62, 0.38, 0.66), (0, 0, 0.73), top, b, 0.13, seg=5); box((0.5, 0.34, 0.14), (0, 0, 1.03), top, b, 0.07, seg=4)
        if sit: [box((0.22, 0.62, 0.22), (x, -0.2, 0.42), mat(DUSK), b, 0.07) for x in (-0.16, 0.16)]
        else: [box((0.23, 0.26, 0.44), (x, 0, 0.24), mat(DUSK), s.root, 0.06) for x in (-0.15, 0.15)]; [box((0.25, 0.38, 0.13), (x, -0.05, 0.06), mat(WHITE), s.root, 0.05) for x in (-0.15, 0.15)]
        rod(0.1, 0.1, 0.16, (0, 0, 1.1), sh, b); s.head = h = empty((0, 0, 1.13), b)
        box((0.74, 0.64, 0.66), (0, 0, 0.35), sk, h, 0.17, seg=6); box((0.11, 0.09, 0.1), (0, -0.335, 0.27), sh, h, 0.045); [box((0.1, 0.17, 0.2), (x * 0.38, 0.02, 0.31), sk, h, 0.05) for x in (-1, 1)]
        s.eyes, s.pups, s.brows = [], [], []
        for x in (-1, 1):
            e = empty((x * 0.17, -0.318, 0.4), h); ball(0.115, (0, 0, 0), mat(WHITE, 0.12, 0.25), e, (0.92, 0.28, 1.12), 28); p = empty((0, 0, 0), e); ball(0.062, (0, -0.02, 0), mat(INK, 0, 0.15), p, (1, 0.35, 1.15), 20); ball(0.019, (0.02, -0.042, 0.026), mat(WHITE, 2), p, n=10); s.eyes.append(e); s.pups.append(p)
            s.brows.append(box((0.2, 0.05, 0.05), (x * 0.17, -0.335, 0.57), mat(look['hair'], 0, 0.8), h, 0.022))
        s.flat = box((0.17, 0.04, 0.028), (0, -0.325, 0.145), mat('5c1746'), h, 0.012); s.o = ball(0.055, (0, -0.31, 0.14), mat('5c1746'), h, (1, 0.5, 1), 16); s.grin = empty((0, -0.32, 0.15), h); box((0.3, 0.045, 0.12), (0, 0, 0), mat('5c1746'), s.grin, 0.05, seg=5); box((0.25, 0.04, 0.045), (0, -0.012, 0.026), mat(WHITE, 0.1), s.grin, 0.015)
        hm = mat(look['hair'], 0, 0.85); st = look['style']
        if st == 'mop':
            box((0.8, 0.7, 0.3), (0, 0.04, 0.63), hm, h, 0.13, seg=5); box((0.78, 0.28, 0.56), (0, 0.25, 0.4), hm, h, 0.12, seg=4)
            for x, z, a, w in ((-0.27, 0.575, 0.35, 0.24), (-0.07, 0.6, -0.2, 0.24), (0.13, 0.59, 0.25, 0.22), (0.3, 0.565, -0.35, 0.2)): box((w, 0.14, 0.2), (x, -0.32, z), hm, h, 0.05, (0.1, a, 0))
            for x, y, a in ((-0.12, 0.05, -0.5), (0.1, -0.05, 0.4), (0.02, 0.2, 0.1)): box((0.16, 0.14, 0.26), (x, y, 0.8), hm, h, 0.05, (0.2, a, 0))
        if st == 'flat': box((0.78, 0.68, 0.24), (0, 0.02, 0.67), hm, h, 0.07); box((0.77, 0.2, 0.42), (0, 0.27, 0.46), hm, h, 0.07); [box((0.13, 0.09, 0.05), (x, -0.33, 0.03), hm, h, 0.02) for x in (-0.07, 0.07)]
        if st == 'spike': box((0.76, 0.66, 0.16), (0, 0.02, 0.64), hm, h, 0.07); [rod(0.12, 0.0, 0.44, (x * 0.13, y, 0.83 - abs(x) * 0.035), hm, h, (y * 0.9, x * 0.2, 0), 7) for x in range(-2, 3) for y in (-0.14, 0.12)]
        if st == 'cap': cm = mat(RED, 0, 0.6); box((0.8, 0.7, 0.3), (0, 0.02, 0.68), cm, h, 0.14, seg=5); box((0.56, 0.4, 0.05), (0, -0.44, 0.58), mat(CRIMSON), h, 0.024); box((0.3, 0.02, 0.17), (0, -0.335, 0.72), mat(BUTTER), h, 0.03); box((0.77, 0.2, 0.3), (0, 0.27, 0.42), hm, h, 0.07)
        if look.get('phones'):
            c = mat(look['phones'], 1.2, 0.4); ring(0.45, 0.035, (0, 0.02, 0.42), mat(STEEL, 0, 0.3), h, (math.pi / 2, 0, 0), 0.5); [rod(0.17, 0.17, 0.12, (x * 0.43, 0.02, 0.36), mat(SLATE, 0, 0.4), h, (0, math.pi / 2, 0), 28) for x in (-1, 1)]; [ring(0.105, 0.02, (x * 0.495, 0.02, 0.36), c, h, (0, math.pi / 2, 0)) for x in (-1, 1)]
        if st in ('mop', 'flat'): ring(0.2, 0.075, (0, 0.03, 1.06), dk, b, (0.15, 0, 0))
        if st == 'mop': [rod(0.012, 0.012, 0.26, (x, -0.21, 0.88), mat(PALE), b, n=8) for x in (-0.07, 0.07)]
        if st == 'flat': [box((0.635, 0.395, 0.06), (0, 0, z), mat(MINT), b, 0.03) for z in (0.6, 0.76)]
        if st == 'cap': box((0.15, 0.02, 0.6), (0, -0.19, 0.74), mat(BUTTER), b, 0.01)
        s.arms = []
        for x in (-1, 1):
            u, f = (add(mesh(lambda b_, r=r: bmesh.ops.create_cone(b_, cap_ends=True, segments=16, radius1=r, radius2=r * 0.88, depth=1), True), parent=b, m=top) for r in (0.105, 0.095)); j = ball(0.105, (0, 0, 0), top, b, n=14); q = ball(0.115, (x * 0.33, 0, 0.95), top, b, n=14)
            hd = empty((0, 0, 0), b); box((0.16, 0.19, 0.12), (0, 0, 0), sk, hd, 0.05, seg=4); box((0.06, 0.12, 0.06), (-x * 0.09, -0.02, 0.02), sk, hd, 0.025, (0, 0, x * 0.5)); s.arms.append((x, u, f, j, hd))
    def pose(s, lid=0.0, gaze=(0, 0), brow=0.0, mouth='flat', tilt=0.0, nod=0.0, turn=0.0, bob=0.0, hands=((-0.42, -0.1, 0.5), (0.42, -0.1, 0.5)), lean=0.0, mad=0.0):
        s.body.location.z = bob; s.body.rotation_euler = (lean, 0, 0); s.head.rotation_euler = (nod, tilt, turn)
        for i, (e, p, w) in enumerate(zip(s.eyes, s.pups, s.brows)): x = -1 if i == 0 else 1; e.scale = (1, 1, max(0.06, 1 - lid)); p.location = (gaze[0] * 0.042, 0, gaze[1] * 0.045); w.location.z = 0.57 + brow * 0.05 - lid * 0.03; w.rotation_euler = (0, x * (mad - brow * 0.08), 0)
        for o, on in ((s.flat, mouth in ('flat', 'smirk')), (s.o, mouth in ('huss', 'o'))): o.hide_render = not on
        for c in s.grin.children: c.hide_render = mouth != 'grin'
        s.o.scale = (1, 1, 1) if mouth == 'huss' else (1.35, 1, 1.7); s.flat.rotation_euler = (0, -0.28 if mouth == 'smirk' else 0, 0); s.flat.location.x = 0.03 if mouth == 'smirk' else 0
        for (x, u, f, j, hd), t in zip(s.arms, hands):
            a, t = V((x * 0.34, 0, 0.94)), V(t); d = t - a; m = d.length; k = max(0, 0.33 ** 2 - (min(m, 0.65) / 2) ** 2) ** 0.5; bend = V((x * 0.75, 0.35, -0.75)); bend -= bend.project(d) if m > 0.01 else V(); el = (a + t) / 2 + bend.normalized() * k; limb(u, a, el); limb(f, el, t); j.location = el; hd.location = t; hd.rotation_euler = (0, 0, 0)
    @staticmethod
    def mouthpos(): return (0, -0.34, 1.27)
KID = dict(skin=CREAM, shade=TAN, hair=DEEP, style='mop', top=VIOLET, dark=INDIGO, phones=PINK); BORED = dict(skin=TAN, shade=MAUVE, hair='5c3a2a', style='flat', top=TEAL, dark='0f3f66'); DJ = dict(skin='9a6a5a', shade=MAUVE, hair=CYAN, style='spike', top=CRIMSON, dark='5c1746', phones=GOLD); PIZZA = dict(skin=CREAM, shade=TAN, hair='5c1746', style='cap', top=RED, dark=CRIMSON)
def folk_mesh(seed):
    """One party guest as a single light mesh, so there can be a hundred."""
    r = random.Random(seed); cs = [r.choice([CREAM, TAN, 'b98a6a', '7a4f3f']), r.choice([PINK, CYAN, GOLD, MINT, VIOLET, RED, SEA, ROSE, LILAC]), r.choice([DEEP, '5c1746', '5c3a2a', GOLD, INK, PURPLE]), DUSK, INK, WHITE]; up = seed % 3 == 0; b = bmesh.new()
    def put(size, at, mi, bev=0.05, rot=0.0):
        t = bmesh.new(); cube(t, size, bev=bev, seg=2); t.transform(Matrix.Translation(at) @ Matrix.Rotation(rot, 4, 'Y')); [setattr(f, 'material_index', mi) for f in t.faces]; me = bpy.data.meshes.new('t'); t.to_mesh(me); t.free(); b.from_mesh(me); bpy.data.meshes.remove(me)
    put((0.56, 0.34, 0.62), (0, 0, 0.72), 1, 0.11); put((0.2, 0.22, 0.44), (-0.14, 0, 0.22), 3); put((0.2, 0.22, 0.44), (0.14, 0, 0.22), 3); put((0.66, 0.58, 0.6), (0, 0, 1.38), 0, 0.15); put((0.72, 0.64, 0.24), (0, 0.03, 1.66), 2, 0.1); put((0.7, 0.2, 0.46), (0, 0.24, 1.46), 2, 0.08)
    if seed % 4 == 1: put((0.26, 0.26, 0.22), (0, 0.06, 1.86), 2, 0.09)
    if seed % 5 == 2: put((0.74, 0.74, 0.12), (0, -0.06, 1.62), 1, 0.05)
    for x in (-1, 1): put((0.08, 0.03, 0.13), (x * 0.15, -0.29, 1.42), 4, 0.014); put((0.16, 0.18, 0.56), (x * 0.36, 0, 1.12 if up else 0.74), 1, 0.06, x * (0.35 if up else -0.2))
    put((0.12, 0.03, 0.03), (0, -0.29, 1.24), 4, 0.012); me = bpy.data.meshes.new('folk'); b.to_mesh(me); b.free(); [me.materials.append(mat(c, 0, 0.6)) for c in cs]; me.shade_smooth(); return me

# ---------------------------------------------------------------- places
def building(x, y, w, d, h, color=DUSK, seed=1, lit=0.42, trim=VIOLET, cols=(GOLD, ORANGE, BUTTER, CYAN)):
    r = random.Random(seed); root = empty((x, y, 0)); box((w, d, h), (0, 0, h / 2), mat(color, 0, 0.8), root, 0); box((w + 0.16, d + 0.16, 0.16), (0, 0, h), mat(trim, 0.35), root, 0.03); groups = {}
    for side, (ln, off) in enumerate(((w, d), (d, w), (w, d), (d, w))):
        a = side * math.pi / 2; n = int((ln - 0.3) / 0.62);
        for i in range(n):
            for j in range(int((h - 0.7) / 0.85)):
                c = r.choice(cols) if r.random() < lit else NIGHT; u = (i - (n - 1) / 2) * 0.62; z = 0.75 + j * 0.85; o = off / 2 + 0.012; q = [(u - 0.17, z - 0.24), (u + 0.17, z - 0.24), (u + 0.17, z + 0.24), (u - 0.17, z + 0.24)]
                groups.setdefault(c, []).append([(math.cos(a) * p + math.sin(a) * o, math.sin(a) * p - math.cos(a) * o, zz) for p, zz in q])
    for c, qs in groups.items(): me = bpy.data.meshes.new('w'); me.from_pydata([v for q in qs for v in q], [], [tuple(range(i * 4, i * 4 + 4)) for i in range(len(qs))]); add(me, parent=root, m=mat(c, 0 if c == NIGHT else 1.5, 0.3))
    if seed % 3 == 0: rod(0.5, 0.5, 0.9, (w * 0.2, 0, h + 0.9), mat(MAUVE), root); rod(0.62, 0.0, 0.5, (w * 0.2, 0, h + 1.6), mat(CRIMSON), root); [rod(0.04, 0.04, 0.6, (w * 0.2 + a, b, h + 0.3), mat(INK), root, n=6) for a in (-0.35, 0.35) for b in (-0.35, 0.35)]
    if seed % 3 == 1: rod(0.03, 0.02, 1.8, (-w * 0.2, 0, h + 0.9), mat(STEEL), root, n=6); ball(0.07, (-w * 0.2, 0, h + 1.85), mat(RED, 6), root, n=10)
    return root
class Bulbs:
    def __init__(s, lines, r=0.075):
        s.m = [mat(c, 6, key='bulb') for c in (GOLD, PINK, CYAN, MINT)]; pts = [[], [], [], []]
        for a, b, sag in lines:
            a, b = V(a), V(b); n = int((b - a).length / 0.42); c = bpy.data.curves.new('s', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = 0.012; sp = c.splines.new('POLY'); sp.points.add(n)
            for i in range(n + 1): f = i / n; p = a.lerp(b, f) - V((0, 0, 4 * f * (1 - f) * sag)); sp.points[i].co = (*p, 1); pts[i % 4].append(p - V((0, 0, 0.07)))
            o = bpy.data.objects.new('s', c); COL.objects.link(o); c.materials.append(mat(INK))
        for k in range(4): add(mesh(lambda b_: [bmesh.ops.create_icosphere(b_, subdivisions=1, radius=r, matrix=Matrix.Translation(p)) for p in pts[k]], True), m=s.m[k])
    def tick(s, t, on=1.0): [glow(m, on * (9 if (int(t / BEAT) + k) % 4 < 2 else 3.2)) for k, m in enumerate(s.m)]
def stars(n=260, r=70, low=0.12):
    def f(b):
        for _ in range(n): a = R.random() * math.tau; z = low + R.random() * (1 - low); q = (1 - z * z) ** 0.5; s = R.choice((0.05, 0.07, 0.07, 0.12)); bmesh.ops.create_icosphere(b, subdivisions=1, radius=s, matrix=Matrix.Translation((math.cos(a) * q * r, math.sin(a) * q * r, z * r)))
    return add(mesh(f), m=mat(PALE, 4))
class Street:
    """The street party. The stage is at +y, looking down the street towards -y."""
    def __init__(s, guests=70, face_stage=True, clear=(), seed=3, near=-3.0, gap=None):
        r = random.Random(seed); s.g = []; add(mesh(lambda b: cube(b, (60, 90, 0.2), (0, -5, -0.1))), m=mat(SLATE, 0, 0.5)); [box((0.2, 1.6, 0.02), (0, -24 + i * 3.4, 0.01), mat(GOLD, 0.2), None, 0) for i in range(12)]
        y = -30
        while y < 17:
            for sd in (-1, 1): d = 3.4 + r.random() * 1.6; h = 5.5 + r.random() * 6; (lambda *a: None if gap and sd < 0 and abs(y + d / 2 - gap) < 3 else building(*a))(sd * (7.6 + r.random() * 0.4), y + d / 2, 4.2, d, h, r.choice([DUSK, DEEP, '241d5c']), r.randrange(99), 0.45, r.choice([VIOLET, INDIGO, PINK]))
            y += 4.6
        for i in range(9): building(-18 + i * 4.6, 25 + (i % 3) * 3, 3.8, 3.5, 9 + r.random() * 9, DEEP, i + 40, 0.35, INDIGO); building(-18 + i * 4.6, -38 - (i % 3) * 3, 3.8, 3.5, 8 + r.random() * 8, DEEP, i + 60, 0.35, INDIGO)
        s.bulbs = Bulbs([((-5.4, y_, 5.2 + (k % 2) * 0.6), (5.4, y_ + 1.2 * (-1) ** k, 5.2 + ((k + 1) % 2) * 0.6), 0.9) for k, y_ in enumerate(range(-20, 13, 3)) if gap is None or abs(y_ - gap) > 1])
        # the stage
        box((8.6, 3.4, 0.9), (0, 14.2, 0.45), mat(INK, 0, 0.4), None, 0.05); s.edge = mat(PINK, 5, key='edge'); box((8.62, 0.06, 0.08), (0, 12.48, 0.86), s.edge, None, 0); s.bars = []
        for i in range(17): s.bars.append(box((0.32, 0.1, 1), ((i - 8) * 0.44, 15.7, 1.6), mat((PINK, VIOLET, CYAN)[i % 3], 2.6, key='bar'), None, 0.02))
        box((8.2, 0.1, 4.2), (0, 15.8, 3.0), mat(NIGHT, 0, 0.4), None, 0.02); [box((0.16, 0.16, 5.4), (x, 13.2, 2.7), mat(STEEL, 0, 0.3), None, 0.02) for x in (-4.4, 4.4)]; box((9, 0.16, 0.16), (0, 13.2, 5.4), mat(STEEL, 0, 0.3), None, 0.02); s.cones = []
        for x in (-3.5, 3.5):
            for z, q in ((1.75, 0.62), (3.15, 0.44)): box((1.5, 1.1, 1.4), (x, 13.6, z - 0.1), mat(INK, 0, 0.5), None, 0.06); c = rod(q * 0.55, q, 0.14, (x, 13.0, z - 0.1), mat(SLATE, 0, 0.35), None, (math.pi / 2, 0, 0), 32); ball(q * 0.32, (x, 13.02, z - 0.1), mat(SILVER, 0, 0.3), None, (1, 0.6, 1)); ring(q, 0.035, (x, 12.98, z - 0.1), mat(CYAN, 2.5), None, (math.pi / 2, 0, 0)); s.cones.append(c)
        s.spots, s.beams = [], []
        for i, c in enumerate((PINK, CYAN, GOLD, LILAC)): x = (i - 1.5) * 2.4; s.spots.append(lamp('SPOT', (x, 13, 5.3), c, 2600, 0.15, (x, 4, 0), spot=0.75)); s.beams.append(rod(0.05, 2.1, 13, (0, 0, 0), mat(c, 0.55, key='beam', alpha=0.035), None, n=28))
        lamp('AREA', (0, 12, 6), PINK, 700, 7, (0, 2, 0)); lamp('AREA', (0, -8, 9), LILAC, 900, 12, (0, 0, 0)); s.sun = lamp('SUN', (0, 0, 20), LILAC, 0.55, 0.1, (6, 5, 0)); s.sun.data.energy = 0.55
        folks = [folk_mesh(i) for i in range(14)]; tries = 0
        while len(s.g) < guests and tries < 6000:
            tries += 1; x, y = r.uniform(-4.9, 4.9), r.uniform(near, 11.3)
            if any((x - a.location.x) ** 2 + (y - a.location.y) ** 2 < 0.72 for a, *_ in s.g) or any(abs(x - a) < w and abs(y - b) < h for a, b, w, h in clear): continue
            o = bpy.data.objects.new('g', r.choice(folks)); COL.objects.link(o); k = 0.92 + r.random() * 0.2; o.location = (x, y, 0); o.scale = (k, k, k * (0.93 + r.random() * 0.14)); a = (math.pi if face_stage else 0) + r.uniform(-0.6, 0.6); o.rotation_euler = (0, 0, a); s.g.append((o, a, r.random(), r.random()))
        s.conf = [(box((0.07, 0.012, 0.05), (0, 0, 0), mat(c, 0.8), None, 0), r.uniform(-5, 5), r.uniform(-8, 12), r.random(), r.uniform(0.5, 1.0)) for c in (PINK, GOLD, CYAN, MINT) for _ in range(34)]; stars()
    def tick(s, t, on=1.0, dance=1.0, light=1.0):
        s.bulbs.tick(t, light); k = abs(math.sin(t / BEAT * math.pi)) * on
        for i, b in enumerate(s.bars): h = 0.3 + (2.9 * abs(math.sin(t * 5.1 + i * 1.9) * math.cos(t * 2.3 + i * 0.7)) * (0.55 + 0.45 * k)) * on; b.scale.z = h; b.location.z = 1.0 + h / 2
        for i, (sp, bm) in enumerate(zip(s.spots, s.beams)):
            sp.data.energy = 2600 * light * (1 if on > 0.5 else 0.25); a = V((sp.location.x + math.sin(t * 1.3 + i * 1.7) * 3.2, 5 + math.cos(t * 0.9 + i) * 4, 0)); d = a - sp.location; sp.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler(); bm.rotation_mode = 'QUATERNION'; bm.rotation_quaternion = d.to_track_quat('Z', 'Y'); bm.location = sp.location + d.normalized() * 6.5; bm.hide_render = on < 0.5
        for c in s.cones: c.scale = (1, 1, 1 + k * 0.9)
        glow(s.edge, (2 + 6 * k) * light)
        for o, a, p, q in s.g: j = abs(math.sin((t / BEAT + (0.5 if p > 0.5 else 0)) * math.pi)); o.location.z = j * 0.2 * (0.4 + q) * dance; o.rotation_euler = (0, math.sin(t / BEAT * math.pi + p * 6) * 0.13 * dance, a + math.sin(t * 1.2 + p * 9) * 0.25 * dance)
        for o, x, y, p, v in s.conf: f = (p + t * 0.11 * v) % 1; o.location = (x + math.sin(t * 1.7 * v + p * 20) * 0.35, y, 7 * (1 - f)); o.rotation_euler = (t * 3 * v + p * 9, t * 2 + p * 5, p * 7); o.hide_render = dance < 0.5
def phone(parent, loc=(0, 0, 0), rot=(0, 0, 0), wide=False, pic=None, size=1.0):
    o = empty(loc, parent, rot); o.scale = (size,) * 3; w, h = (0.62, 0.34) if wide else (0.24, 0.44); box((w, 0.035, h), (0, 0, 0), mat(INK, 0, 0.3), o, 0.03); plane(w - 0.06 if pic is None else 0.56, h - 0.06 if pic is None else 0.28, (0, -0.0185, 0), pic or mat(ICE, 2.2), o); return o

class Room:
    """The kid's room. He faces -y, towards a window with the party behind it."""
    def __init__(s, cans=3):
        wall, wood = mat('3a2f7a', 0, 0.9), mat('8a5a55', 0, 0.5); box((7, 6, 0.1), (0, 0.4, -0.05), mat('4a3350', 0, 0.7), None, 0); box((7, 0.1, 3.4), (0, 2.4, 1.7), wall, None, 0); [box((0.1, 6, 3.4), (x, 0.4, 1.7), wall, None, 0) for x in (-3.05, 3.05)]; box((7, 6, 0.1), (0, 0.4, 3.4), mat(DEEP), None, 0); [box((0.34, 0.02, 3.4), (x * 0.68, 2.34, 1.7), mat('443789', 0, 0.9), None, 0) for x in range(-4, 5)]; box((6.1, 0.05, 0.16), (0, 2.33, 0.08), mat(INDIGO), None, 0.01)
        for a, b in (((1.5, 3.4), (-2.3, 1.7)), ((1.5, 3.4), (2.3, 1.7)), ((3.2, 1.05), (0, 0.52)), ((3.2, 0.75), (0, 3.03))): box((a[0], 0.12, a[1]), (b[0], -2.55, b[1]), wall, None, 0)
        fr = mat(CREAM, 0, 0.6); [box((3.3, 0.16, 0.1), (0, -2.5, z), fr, None, 0.02) for z in (1.05, 2.66)]; [box((0.09, 0.14, 1.6), (x, -2.5, 1.85), fr, None, 0.02) for x in (-1.6, 0, 1.6)]
        # outside
        r = random.Random(5); [building(-14 + i * 3.3, -16 - (i % 3) * 3, 2.8, 2.8, 4.5 + r.random() * 6 - 5, DUSK, i + 11, 0.5, VIOLET).location.__setattr__('z', -5) for i in range(10)]; s.bulbs = Bulbs([((-6, -9 - k, 2.2 + k * 0.5), (6, -9.5 - k, 2.6 + k * 0.3), 0.9) for k in range(3)], 0.1); stars(160); s.beams = [rod(0.05, 1.3, 14, ((i - 1.5) * 2.4, -12, -4), mat(c, 0.8, key='beam', alpha=0.06), None, n=24) for i, c in enumerate((PINK, CYAN, GOLD, LILAC))]
        s.party = lamp('AREA', (0, -3.4, 2.2), PINK, 60, 2.6, (0, 1, 1)); s.key = lamp('AREA', (-1.5, -2.0, 2.7), BUTTER, 34, 1.4, (0, 0.2, 1.3)); lamp('AREA', (1.9, 1.7, 2.7), PINK, 70, 1.0, (0, 0.2, 1.4)); lamp('AREA', (2.4, -0.6, 3.1), LILAC, 45, 1.6, (0, -0.9, 0.9)); lamp('AREA', (2.4, 1.6, 3.1), ORANGE, 26, 1.2, (1.6, 1.4, 0.6)); lamp('AREA', (0, 1.9, 3.1), VIOLET, 38, 2.2, (0, 0, 1))
        # desk and laptop
        box((2.9, 1.05, 0.09), (0, -0.98, 0.76), wood, None, 0.03); [box((0.1, 0.1, 0.74), (x, y, 0.37), wood, None, 0.02) for x in (-1.3, 1.3) for y in (-1.35, -0.6)]; s.lap = empty((0, -0.86, 0.81)); s.lap.scale = (0.64,) * 3; sil = mat(SILVER, 0, 0.35); box((1.24, 0.66, 0.045), (0, 0.08, 0.02), sil, s.lap, 0.02); s.keys = []
        for j in range(4):
            for i in range(12): s.keys.append(box((0.078, 0.074, 0.03), ((i - 5.5) * 0.092, -0.04 + j * 0.09, 0.052), mat(SLATE, 0, 0.5), s.lap, 0.01, seg=2))
        s.lid = empty((0, -0.25, 0.04), s.lap, (0.24, 0, 0)); box((1.24, 0.04, 0.68), (0, -0.02, 0.34), sil, s.lid, 0.018); s.scr = plane(1.16, 0.58, (0, 0.004, 0.34), mat(NIGHT, 0.6), s.lid, (0, 0, math.pi)); pl = paper_plane(s.lid); pl.scale = (0.16,) * 3; pl.location = (0, -0.05, 0.36); pl.rotation_euler = (math.pi / 2, -0.7, 0); s.glow = lamp('AREA', (0, 0.12, 0.42), PALE, 3.5, 0.9, (0, 2, 0.75), s.lap)
        # a long night
        for i in range(cans): c = (RED, CYAN, GOLD, MINT)[i % 4]; x = -0.86 - (i % 2) * 0.19; y = -0.95 - (i // 2) * 0.2; rod(0.062, 0.062, 0.22, (x, y, 0.92), mat(c, 0, 0.25)); rod(0.052, 0.052, 0.235, (x, y, 0.92), mat(SILVER, 0, 0.2))
        for i in range(cans * 2): ball(0.062, (0.86 + (i * 37 % 40) / 100, -1.25 + (i * 23 % 50) / 100, 0.86), mat((CREAM, PALE)[i % 2], 0, 0.9), None, (1, 0.9, 0.8), 6)
        # behind him: a poster of the ship, notes, a shelf, the door
        box((1.02, 0.03, 1.34), (-1.72, 2.32, 1.95), mat(CREAM), None, 0.01); box((0.92, 0.03, 1.24), (-1.72, 2.305, 1.95), mat('0f3f66'), None, 0); q, _ = ship(0, None, (-1.74, 2.2, 1.95), 0.36); q.rotation_euler = (1.25, -0.6, 0.1); q.scale = (0.36, 0.36, 0.36)
        for i, (x, z, c) in enumerate(((-0.85, 2.42, BUTTER), (-0.6, 2.5, ROSE), (-0.82, 2.13, MINT), (-0.55, 2.2, BUTTER), (0.62, 2.56, ROSE), (0.86, 2.45, BUTTER))): box((0.22, 0.015, 0.22), (x, 2.33, z), mat(c, 0, 0.9), None, 0.004, (0, R.uniform(-0.15, 0.15), 0))
        box((1.0, 0.26, 0.05), (0.75, 2.22, 1.75), wood, None, 0.01); [box((0.09, 0.2, h), (0.35 + i * 0.105, 2.22, 1.775 + h / 2), mat(c, 0, 0.8), None, 0.012) for i, (c, h) in enumerate(((RED, 0.36), (SEA, 0.42), (GOLD, 0.33), (VIOLET, 0.4), (TEAL, 0.44), (PINK, 0.35)))]; ball(0.12, (1.1, 2.2, 1.9), mat(GOLD, 0, 0.5), None); ring(0.19, 0.018, (1.1, 2.2, 1.9), mat(ORANGE), None, (0.5, 0.3, 0))
        s.door = empty((1.98, 2.3, 0)); box((1.02, 0.1, 2.2), (0, 0.02, 1.1), mat(MAUVE), s.door, 0.02); s.leaf = empty((0, -0.03, 0), s.door); box((0.86, 0.08, 2.06), (0, 0, 1.05), mat(CRIMSON, 0, 0.6), s.leaf, 0.02); [box((0.6, 0.05, 0.74), (0, -0.03, z), mat('c43a54', 0, 0.6), s.leaf, 0.03) for z in (0.6, 1.5)]; ball(0.055, (-0.33, -0.09, 1.02), mat(GOLD, 0, 0.2), s.leaf); s.gap = box((0.86, 0.03, 0.045), (0, -0.05, 0.02), mat(BUTTER, 5, key='gap'), s.door, 0); s.feet = [box((0.15, 0.05, 0.05), (x, -0.062, 0.02), mat(INK), s.door, 0) for x in (-0.17, 0.12)]
        box((0.7, 0.12, 0.9), (0, 0.78, 0.98), mat('5a3d8f', 0, 0.8), None, 0.1); box((0.66, 0.6, 0.12), (0, 0.42, 0.34), mat('5a3d8f'), None, 0.05); rod(0.05, 0.05, 0.3, (0, 0.42, 0.16), mat(STEEL)); s.kid = Person(KID, (0, 0.2, 0.02), 0, True); s.puff = puffs(s.kid.body, mat(WHITE, 0.5, 1))
    def tick(s, t, party=1.0):
        c = (PINK, CYAN, GOLD, LILAC)[int(t / BEAT) % 4]; s.party.data.color = rgb(c)[:3]; s.party.data.energy = party * (30 + 55 * (1 - (t / BEAT) % 1)); s.bulbs.tick(t)
        for i, b in enumerate(s.beams): b.rotation_euler = (math.sin(t * 1.1 + i * 2) * 0.3, math.sin(t * 0.9 + i * 1.7) * 0.5, 0)
    def type(s, t, taps, **k):
        past = [x for x in taps if x <= t]; n = len(past); age = t - past[-1] if past else 9; d = max(0, 1 - age / 0.14); left = n % 2; hs = [[-0.2, -0.9, 0.9], [0.2, -0.9, 0.9]]; idle = math.sin(t * 7) * 0.008; hs[left][2] -= d * 0.05; hs[1 - left][2] += d * 0.03 + idle; hs[left][0] += math.sin(n * 2.4) * 0.09; hs[1 - left][0] += math.sin(n * 1.7 + 1) * 0.07
        if 'hands' not in k: k['hands'] = hs
        k.setdefault('mouth', 'huss' if age < 0.2 else 'flat'); k.setdefault('nod', 0.1 + d * 0.05); k.setdefault('lean', 0.1); s.kid.pose(bob=-d * 0.022 + math.sin(t * 2) * 0.006, **k); puff(s.puff, s.kid.mouthpos(), age)
        for i, o in enumerate(s.keys): o.location.z = 0.052 - (0.018 * d if (i * 7 + n * 5) % 24 == 0 else 0)
        return n, age

# ---------------------------------------------------------------- camera
CAM = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); COL.objects.link(CAM); SC.camera = CAM; CAM.rotation_mode = 'QUATERNION'; CAM.data.clip_end = 300
def cam(p, to, lens=35, focus=None, f=2.8, roll=0.0):
    p, to = V(p), V(to); CAM.location = p; CAM.rotation_quaternion = (to - p).to_track_quat('-Z', 'Y') @ Quaternion((0, 0, 1), roll); CAM.data.lens = lens; d = CAM.data.dof; d.use_dof = focus is not None
    if focus is not None: d.focus_distance = (V(focus) - p).length; d.aperture_fstop = f
def fill(o, w, lens):
    """Where the camera must be so a w wide plane fills the picture exactly."""
    CAM.data.lens = lens; bpy.context.view_layer.update(); m = o.matrix_world; n = -(m.to_3x3() @ V((0, 1, 0))).normalized(); s = (m.to_3x3() @ V((1, 0, 0))).length; up = (m.to_3x3() @ V((0, 0, 1))).normalized(); c = m.translation; q = (-n).to_track_quat('-Z', 'Y'); return c + n * (w * s * lens / CAM.data.sensor_width), q
def sway(t, k=1.0): return V((math.sin(t * 0.7) * 0.02, 0, math.sin(t * 0.9 + 1) * 0.014)) * k

# ---------------------------------------------------------------- scenes: each gives back a function that sets one moment
def town():
    s = Street(80, True, near=-9, gap=-14.4); F, wy, wz = -4.85, -14.4, 5.2; wall = mat('3a3480', 0, 0.8); fr = mat(CREAM)
    for size, z, y in (((1.3, 5, 4.45), 2.22, 0), ((1.3, 5, 3.6), 7.75, 0), ((1.3, 1.45, 1.5), wz, 1.775), ((1.3, 1.45, 1.5), wz, -1.775)): box(size, (F - 0.65, wy + y, z), wall, None, 0)
    box((1.5, 5.1, 0.16), (F - 0.65, wy, 9.55), mat(LILAC, 0.35)); box((0.1, 2.2, 1.6), (F - 1.3, wy, wz), mat('5a48b0', 0.35, 0.9), None, 0)
    for y, z, c in ((-1.8, 2.6, GOLD), (0, 2.6, NIGHT), (1.8, 2.6, CYAN), (-1.8, 7.8, NIGHT), (0, 7.8, ORANGE), (1.8, 7.8, NIGHT)): box((0.03, 0.7, 0.95), (F, wy + y, z), mat(c, 0 if c == NIGHT else 1.3), None, 0)
    [box((0.14, 2.3, 0.1), (F, wy, wz + z), fr) for z in (-0.77, 0.77)]; [box((0.14, 0.1, 1.6), (F, wy + y, wz), fr) for y in (-1.08, 1.08)]
    k = Person(KID, (F - 0.72, wy + 0.1, wz - 1.36), math.pi / 2); k.root.scale = (0.72,) * 3; box((0.5, 2.1, 0.08), (F - 0.27, wy, wz - 0.7), mat('8a5a55')); lp = empty((F - 0.3, wy + 0.1, wz - 0.64)); box((0.03, 0.52, 0.3), (0.12, 0, 0.13), mat(SILVER, 0, 0.3), lp, 0.01, (0, 0.2, 0)); lamp('AREA', (F - 0.2, wy + 0.1, wz - 0.4), CYAN, 7, 0.4, (F - 0.8, wy + 0.1, wz)); lamp('AREA', (F + 1.6, wy - 0.8, wz + 0.9), BUTTER, 32, 0.6, (F - 0.7, wy, wz)); ps = puffs(k.body, mat(WHITE, 0.6, 1))
    def f(t):
        s.tick(t, light=1); g = ease((t - 0.7) / 4.4); past = [x for x in TAPS if x <= t]; age = t - past[-1] if past else 9; d = max(0, 1 - age / 0.14); k.pose(mouth='huss' if age < 0.2 else 'flat', nod=0.12, lid=0.25, bob=-0.03 * d, hands=((-0.2, -0.5, 0.82), (0.2, -0.5, 0.82 - d * 0.06))); puff(ps, k.mouthpos(), age)
        a, z = V((1.2, -19.5, 4.2)), V((F + 2.0, wy - 0.95, wz + 0.2)); p = a.lerp(z, g) + V((0, 0, math.sin(g * math.pi) * 1.2)); cam(p + sway(t), V((0, 8, 2.6)).lerp(V((F - 0.6, wy + 0.08, wz - 0.12)), ease((t - 0.7) / 3.4)), mix(26, 42, g))
    return f
def face():
    r = Room(1)
    def f(t): r.tick(t); blink = 0.9 if t % 3.1 < 0.12 else 0.28; r.type(t, TAPS, lid=blink, gaze=(0.5 if math.sin(t * 2.3) > 0 else -0.5, -0.75), brow=-0.3, mad=0.12); g = t / LEN; cam(V((mix(0.6, 0.35, g), mix(-2.45, -2.1, ease(g)), 1.72)) + sway(t, 0.6), (0.1, 0.2, 1.36), 31, (0, -0.1, 1.5), 2.2)
    return f
def build_shot(r, total=1.0):
    holo = empty((0.2, -1.15, 1.58)); q, parts = ship(0, holo, (0, 0, 0), 0.27, 18); wire = mat(CYAN, 1.7, key='holo', alpha=0.5); s2, w2 = ship(0, holo, (0, 0, 0), 0.274, 18, wire); ringo = ring(0.36, 0.006, (0.2, -1.15, 1.32), mat(CYAN, 5)); beam = rod(0.08, 0.36, 0.36, (0.2, -1.15, 1.13), mat(CYAN, 0.6, key='hb', alpha=0.07), None, n=30); code = []; rr = random.Random(9); x, y = -0.52, 0
    for i in range(64):
        w = 0.05 + rr.random() * 0.15
        if x + w > 0.52: y += 1; x = -0.52 + rr.randrange(3) * 0.05
        code.append((y, plane(w, 0.018, (-(x + w / 2), 0.008, 0.6 - y * 0.04), mat(rr.choice((CYAN, LILAC, MINT, GOLD, ROSE)), 1.6), r.lid, (0, 0, math.pi)))); x += w + 0.025
    li = lamp('POINT', (0, -0.6, 1.8), CYAN, 6, 0.3)
    def f(n, age, t, show=1.0):
        for i, p in enumerate(parts): on = n - 1 >= i; a = back(age / 0.32) if n - 1 == i else 1; w2[i].hide_render = not on or show <= 0; w2[i].scale = (a,) * 3; paint = cl((n - 14 - i * 0.2) / 2.0) if n > 13 else 0; p.hide_render = paint <= 0.02 or show <= 0; p.scale = (min(1, paint),) * 3
        for y_, c in code: c.hide_render = show <= 0 or code.index((y_, c)) > 10 + n * 2
        holo.rotation_euler = (0.16, 0.12, 2.7 + t * 0.34); holo.location.z = 1.58 + math.sin(t * 1.6) * 0.015; ringo.hide_render = beam.hide_render = show <= 0; glow(wire, 1.4 + 3 * max(0, 1 - age / 0.25)); li.data.energy = 5 * show * (0.4 + n / 24)
    f.holo = holo; return f
OVER = (V((1.4, 0.5, 1.9)), V((0.05, -0.95, 1.36)))
def build():
    r = Room(3); h = build_shot(r)
    def f(t): r.tick(t); n, age = r.type(t, TAPS, lid=0.25, nod=0.02, tilt=0.03 * math.sin(t)); h(n, age, t); g = ease(t / LEN); cam(OVER[0] + V((mix(0.2, 0, g), mix(0.25, 0, g), mix(0.1, 0, g))) + sway(t) * (1 - g), OVER[1], 30, (0, -0.8, 1.6), 4)
    return f
def dive():
    r = Room(3); h = build_shot(r); pic = picture(f'{DIR}/first.png'); dark = r.scr.data.materials[0]; btn = empty((0, 0.012, 0.31), r.lid); box((0.5, 0.03, 0.17), (0, 0, 0), mat(GOLD, 0.75), btn, 0.02); c = bpy.data.curves.new('t', 'FONT'); c.body = 'Launch'; c.size = 0.115; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = 0.004; tx = bpy.data.objects.new('t', c); COL.objects.link(tx); c.materials.append(mat(INK)); tx.parent = btn; tx.location = (0, 0.02, 0); tx.rotation_euler = (math.pi / 2, 0, math.pi); n = 24
    def f(t):
        r.tick(t, 1 - 0.8 * ease((t - 2) / 1.5)); reach = ease((t - 0.7) / 0.8); push = 1 if 1.5 < t < 1.72 else 0; away = ease((t - 1.8) / 0.6); H = V((0.2, -0.9, 0.9)).lerp(V((0.13, -1.0, 1.15 )), reach * (1 - away)); r.type(9.6 + t, [], lid=0.15, nod=0.02, mouth='flat', hands=(V((-0.2, -0.9, 0.9)).lerp(V((-0.42, -0.3, 0.6)), away), H.lerp(V((0.42, -0.3, 0.6)), away) + V((0, -0.04 * push, 0))), lean=mix(0.1, -0.12, away)); on = t < 1.75
        d = ease((t - 1.6) / 0.62); h(n, 9, 9.6 + t, 1 if d < 0.99 else 0); h.holo.scale = (1 - d * 0.97,) * 3; h.holo.location = V((0.2, -1.15, 1.58)).lerp(V((0, -1.08, 1.16)), d); btn.location.y = 0.012 - push * 0.012
        for o in btn.children: o.hide_render = not on or t < 0.25
        r.scr.data.materials[0] = dark if on else pic; z, q = fill(r.scr, 1.16, 30); g = ease((t - 1.75) / 3.05); r.glow.data.energy = mix(3.5, 0, g); cam(OVER[0], OVER[1], 30); q0 = CAM.rotation_quaternion.copy(); a = OVER[0]; via = V((0.8, -0.25, 1.5)); CAM.location = a.lerp(via, g).lerp(via.lerp(z, g), g); CAM.rotation_quaternion = q0.slerp(q, ease(min(1, g * 1.15))); CAM.data.dof.use_dof = False
        if t >= LEN - 0.12: CAM.location, CAM.rotation_quaternion = z, q
    return f
def phone_():
    s = Street(80, True, [(0, -0.5, 2.4, 1.7), (0, 3, 0.7, 6)], near=-1.5); b = Person(BORED, (0, -2, 0), math.pi); pic = picture(f'{DIR}/last.png'); ph = phone(b.root, (0, -0.86, 1.22), (-0.2, 0, 0), True, None, 1.0); [bpy.data.objects.remove(c) for c in list(ph.children)[1:]]; back_ = plane(0.56, 0.28, (0, 0.0185, 0), pic, ph, (0, 0, math.pi)); lamp('AREA', (0, -1.55, 1.3), ICE, 5, 0.4, (0, -2.0, 1.6))
    def f(t):
        s.tick(t); thumb = 0.015 * math.sin(t * 9); b.pose(lid=0.4, nod=0.28, gaze=(0, -0.7), hands=((-0.33, -0.86, 1.18), (0.33, -0.86, 1.18 + thumb)), bob=0.01 * math.sin(t * 3), lean=-0.14 * (1 - ease((t - 1.6) / 1.5))); z, q = fill(back_, 0.56, 28); g = ease((t - 0.15) / 3.6); a = V((1.25, -3.35, 2.4)); cam(a, (0.1, -0.4, 1.5), 28); q1 = CAM.rotation_quaternion.copy(); via = V((0.78, -1.2, 2.05)); CAM.location = z.lerp(via, g).lerp(via.lerp(a, g), g) + sway(t) * g; CAM.rotation_quaternion = q.slerp(q1, g)
    return f
def bored():
    s = Street(46, False, [(0, 2, 1.0, 2.6)], seed=8, near=2.6); b = Person(BORED, (0, 1, 0)); ph = phone(b.root, (0, -0.66, 1.08), (0.42, 0, 0), True); fc = lamp('AREA', (0, 0.36, 1.05), ICE, 9, 0.5, (0, 1, 1.6)); lamp('AREA', (-2.5, -1.5, 3), PINK, 110, 1.5, (0, 1, 1.3)); lamp('AREA', (2.4, 2.6, 2.6), CYAN, 120, 1.2, (0, 1, 1.4)); ps = puffs(b.body, mat(WHITE, 0.5, 1)); hu = [1.5, 1.8, 2.1]
    def f(t):
        s.tick(t); up, joy = ease((t - 1.05) / 0.25), t > 2.45; past = [x for x in hu if x <= t]; age = t - past[-1] if past else 9; hop = abs(math.sin((t - 2.45) * 7)) * 0.13 if joy else 0; k = 0.02 * math.sin(t * 24) * up * (not joy); b.pose(lid=0.05 if joy else mix(0.55, 0.08, up), gaze=(0, -0.7), brow=1.5 if joy else mix(-0.6, 0.6, up), mouth='grin' if joy else 'huss' if age < 0.2 else 'flat', tilt=mix(0.13, 0, up) + (0.08 * math.sin(t * 9) if joy else 0), nod=0.12, bob=hop, hands=((-0.33, -0.66, 1.05 + k), (0.33, -0.66, 1.05 - k))); ph.location.z = 1.08 + hop; puff(ps, b.mouthpos(), age); fc.data.energy = 7 + 4 * up; g = t / LEN; cam(V((mix(0.5, 0.25, g), mix(-1.5, -1.1, ease(g)), 1.6)) + sway(t), (0, 1, 1.5), 34, (0, 0.7, 1.5), 1.6)
    return f
def dj():
    s = Street(26, True, [(0, 6, 1.7, 4)], seed=5, near=8.4); d = Person(DJ, (0, 14.15, 0.88)); box((2.7, 0.75, 0.95), (0, 13.3, 1.36), mat(DUSK, 0, 0.4), None, 0.06); pads = [box((0.16, 0.03, 0.08), (-1.1 + i * 0.275, 12.915, 1.25), mat((PINK, GOLD, CYAN)[i % 3], 3, key=f'pad{i % 3}'), None, 0.01) for i in range(9)]; dk = []
    for x in (-0.75, 0.75): p = empty((x, 13.3, 1.86)); rod(0.36, 0.36, 0.05, (0, 0, 0), mat(INK, 0, 0.25), p, n=40); rod(0.12, 0.12, 0.06, (0, 0, 0), mat(RED, 0.5), p, n=24); box((0.22, 0.03, 0.055), (0.2, 0, 0.008), mat(SILVER), p, 0.005); dk.append(p)
    ph = phone(d.root, (0.0, -0.66, 1.12), (0.4, 0, 0), True); fc = lamp('AREA', (0, 13.42, 2.0), ICE, 0, 0.5, (0, 14.1, 2.5)); keyl = lamp('AREA', (-2.2, 11.4, 4), PINK, 260, 1.5, (0, 14, 2.2)); lamp('AREA', (2.6, 11.6, 3.4), CYAN, 150, 1.4, (0, 14, 2.2)); ps = puffs(d.body, mat(WHITE, 0.5, 1)); hu = [2.5, 2.8, 3.1]
    def f(t):
        stop = t > 1.9; s.tick(1.9 if stop else t, 0.02 if stop else 1, 0 if stop else 1, 0.35 if stop else 1); b = abs(math.sin(t / BEAT * math.pi)) * (not stop); past = [x for x in hu if x <= t]; age = t - past[-1] if past else 9; look = ease((t - 1.0) / 0.4); up = ease((t - 1.35) / 0.35)
        for i, p in enumerate(dk): p.rotation_euler.z = -(min(t, 1.9) * 4.5 + (math.sin(min(max(t - 1.75, 0), 0.25) * 25) * 0.6 if t > 1.75 else 0))
        a = V((-0.62, -0.62, 1.02)); L = a.lerp(V((-0.33, -0.66, 1.1)), up) + V((math.sin(t * 9) * 0.07 * (1 - up), 0, 0)); r_ = V((0.5, -0.4, 1.55 + b * 0.18)).lerp(V((0.33, -0.66, 1.1)), up); d.pose(lid=0 if stop else 0.35, gaze=(0, -0.7 * look), brow=1.7 if stop else 0, mouth='huss' if stop and age < 0.2 else 'o' if stop and t < 2.4 else 'flat' if stop else 'smirk', nod=0.1 + b * 0.12 * (1 - look), tilt=0.1 * math.sin(t / BEAT * math.pi) * (not stop), bob=b * 0.07, hands=(L, r_)); ph.location.z = mix(0.55, 1.12, up); [setattr(c, 'hide_render', up < 0.05) for c in ph.children]; puff(ps, d.mouthpos(), age); fc.data.energy = 14 * up; keyl.data.energy = 60 if stop else 260
        for i in range(3): glow(pads[i].data.materials[0], 0.4 if stop else (6 if int(t / BEAT * 2) % 3 == i else 1.2))
        g = t / LEN; cam(V((mix(-0.9, -0.3, ease(g)), mix(9.7, 10.7, ease(g)), 2.35)) + sway(t), (0, 14, 2.32), 33, (0, 13.6, 2.4), 2.4)
    return f
def pizza():
    s = Street(40, False, [(0, 2, 1.25, 2.6)], seed=21, near=2.4); p = Person(PIZZA, (-0.15, 1, 0)); ph = phone(p.root, (-0.26, -0.62, 1.16), (0.35, 0, 0.1)); fc = lamp('AREA', (-0.4, 0.42, 1.1), ICE, 12, 0.4, (-0.15, 1, 1.6)); lamp('AREA', (-2.4, -1.4, 3), GOLD, 130, 1.5, (0, 1, 1.3)); lamp('AREA', (2.2, 2.8, 2.6), PINK, 130, 1.2, (0, 1, 1.4)); hold = empty((0, 0, 0)); card = mat('d9a878', 0, 0.8)
    box((0.92, 0.92, 0.12), (0, 0, 0), card, hold, 0.015); box((0.92, 0.92, 0.03), (0, 0.5, 0.42), card, hold, 0.01, (math.pi / 2 - 0.25, 0, 0)); pie = rod(0.4, 0.4, 0.05, (0, 0, 0.08), mat(GOLD, 0.05, 0.5), hold, n=36); ring(0.4, 0.045, (0, 0, 0.09), mat(ORANGE), hold); [rod(0.06, 0.06, 0.02, (math.cos(a) * q, math.sin(a) * q, 0.112), mat(CRIMSON, 0, 0.5), hold, n=16) for a, q in ((0.6, 0.24), (1.9, 0.22), (3.1, 0.26), (4.3, 0.2), (0, 0.02), (5.6, 0.12))]
    sl = empty(); tri = mesh(lambda b: bmesh.ops.create_cone(b, cap_ends=True, segments=3, radius1=0.3, radius2=0.3, depth=0.05)); a_ = add(tri, (0, 0, 0), sl, (0, 0, 0), mat(BUTTER, 0.05)); a_.scale = (0.7, 1, 1); [rod(0.055, 0.055, 0.02, (x, y, 0.035), mat(CRIMSON), sl, n=14) for x, y in ((0, 0.08), (0.07, -0.06), (-0.08, -0.04))]; box((0.09, 0.44, 0.08), (0.14, 0, 0.01), mat(ORANGE), sl, 0.035)
    [setattr(g_[0].rotation_euler, 'z', g_[1]) for g_ in s.g]; phones = [phone(o, (0, -0.42, 1.0), (0.4, 0, 0)) for o, *_ in s.g]; ps = puffs(p.body, mat(WHITE, 0.5, 1)); hu = [0.4, 0.7, 1.0]
    def f(t):
        s.tick(4 + t * 0.15, 0.03, 0, 0.75); past = [x for x in hu if x <= t]; age = t - past[-1] if past else 9; oh = t > 1.85; tip = ease((t - 0.2) / 1.5) * 0.5; k = 0.015 * math.sin(t * 22) * (not oh); p.pose(lid=0 if oh else 0.12, gaze=(0.9, -0.5) if oh else (-0.5, -0.7), brow=1.8 if oh else 0.4, mouth='o' if oh else 'huss' if age < 0.2 else 'flat', nod=0.08, turn=0.3 if oh else -0.12, hands=((-0.3, -0.58, 1.02 + k), (0.62, -0.34, 1.0))); hold.location = (0.62, 0.52, 1.14); hold.rotation_euler = (0.1, tip, 0); puff(ps, p.mouthpos(), age); f_ = max(0, t - 1.15); g = min(f_, 0.95); a = V((0.78, 0.4, 1.24)); sl.location = a + V((g * 0.85, -0.12 * g, -0.1 * g - max(0, g - 0.25) ** 2 * 2.6)); sl.rotation_euler = (0.1, tip + g * 1.7, 0.2); q = t / LEN; cam(V((mix(0.65, 0.5, q), -1.65, 1.62)) + sway(t), (0.24, 1, 1.38), 32, (0.1, 0.6, 1.45), 2.0)
    return f
def crowd():
    s = Street(74, False, [(0, 16, 0, 0)], seed=3, near=-7); [phone(o, (0, -0.42, 1.0), (0.45, 0, 0)) for o, *_ in s.g]; r = random.Random(4); fly = []
    for i in range(26):
        g = r.choice(s.g)[0]; e, _ = (ship(r.randrange(len(SHIPS)), None, (0, 0, -9), 0.42)) if i % 5 else (empty(), 0)
        if i % 5 == 0: paper_plane(e); e.scale = (0.4,) * 3; e['jets'] = [-0.6, 0, 0]
        fl = flame(e, r.choice((CYAN, PINK, GOLD, LILAC)), 2.6); tr = rod(0.0, 0.055, 1, (0, 0, 0), mat(r.choice((CYAN, PINK, GOLD, LILAC)), 3.2, key='trail'), None, n=8); fly.append((e, tr, V((g.location.x, g.location.y - 0.4, 1.1)), 3.35 + i * 0.075 + r.random() * 0.1, r.uniform(-0.5, 0.5), r.uniform(-0.25, 0.4), r.random() * 6))
    up = lamp('AREA', (0, -2, 0.7), ICE, 500, 10, (0, 2, 4)); fr = lamp('AREA', (0, -9, 4), LILAC, 700, 6, (0, 2, 1))
    def f(t):
        go = ease((t - 3.0) / 1.2); s.tick(4 + t * 0.12, 0.05, 0, 0.55); hop = max(0, t - 4.4)
        for o, a, p, q in s.g: o.location.z = abs(math.sin((t + p) * 8)) * 0.28 * min(1, hop * 3); o.rotation_euler = (-0.12 * go, 0, a)
        for e, tr, p0, t0, dx, dy, ph_ in fly:
            a = t - t0; on = a > 0; k = lambda a: p0 + V((dx * a * a * 2.2 + math.sin(a * 3 + ph_) * 0.25, dy * a * 3 + a * a * 1.2, a * 1.2 + a * a * 4.2)); q0 = k(max(0, a)); d = k(max(0, a) + 0.05) - q0; e.location = q0 if on else V((0, 0, -9)); e.rotation_mode = 'QUATERNION'; e.rotation_quaternion = d.to_track_quat('X', 'Z') @ Quaternion((1, 0, 0), math.sin(a * 4 + ph_) * 0.5); sc = 0.42 * back(a / 0.35) if on else 0.001; e.scale = (max(0.001, sc),) * 3; b0 = k(max(0, a - 0.55)); tr.hide_render = a < 0.05
            if a >= 0.05: limb(tr, b0, q0)
        g = ease(t / 3.4); a = V((mix(1.6, 0.4, g), mix(-8.6, -10.4, g), mix(1.6, 3.0, g))); cam(a + sway(t), V((0, 1, 1.5)).lerp(V((0, 3, 5.6)), go), 27)
    return f
def door():
    r = Room(3); look = [1.3, 4.0]
    def f(t):
        r.tick(t, 0.35); k = ease((t - 1.25) / 0.3) * (1 - ease((t - 3.95) / 0.3)); kn = 1.1 < t < 1.65; shake = abs(math.sin((t - 1.1) * 17)) * 0.03 if kn else 0; r.leaf.location.y = -0.03 - shake; [setattr(o, 'hide_render', t < 0.75) for o in r.feet]; smile = 2.9 < t < 4.0; o = dict(lid=0.9 if t % 2.9 < 0.1 else 0.22, gaze=(mix(0, 0.95, k), mix(-0.75, 0.1, k)), brow=mix(-0.2, 0.9, k), turn=0.75 * k, tilt=0.05 * k, nod=mix(0.1, -0.02, k))
        if k > 0.3: o['mouth'] = 'smirk' if smile else 'flat'
        r.type(t, TAPS, **o); g = ease(t / 3.2); cam(V((mix(0.1, 0.3, g), mix(-2.45, -2.35, g), 1.7)) + sway(t, 0.6), (mix(0.6, 0.78, g), 0.9, 1.3), 26, (0, 0.0, 1.45), 5)
    return f
def end():
    stars(700, 60, -0.9); lamp('SUN', (-10, -6, 9), BUTTER, 3.2, to=(6, 6, -3)); lamp('AREA', (4, -6, -2), VIOLET, 900, 5, (0, 0, 0)); pl = empty((13.5, 26, 3.8), None, (0.35, -0.42, 0)); ball(8.2, (0, 0, 0), mat(ORANGE, 0.12, 0.9), pl, n=64); [ring(8.2 * math.cos(a), 0.09 + 0.12 * (i % 2), (0, 0, 8.2 * math.sin(a)), mat(c, 0.1, 0.9), pl, n=90) for i, (a, c) in enumerate(((0.62, BUTTER), (0.4, RED), (0.2, GOLD), (-0.02, BUTTER), (-0.24, RED), (-0.45, CRIMSON), (-0.7, GOLD)))]
    for i in range(9): ring(10.4 + i * 0.42, 0.13, (0, 0, 0), mat((BUTTER, GOLD, ORANGE, ROSE)[i % 4], 0.35), pl, n=120)
    box((0.01, 0.01, 0.01), (0, 0, -50), mat(INK)); s, _ = ship(0, None, (0, 0, 0), 1.35); fl = flame(s, CYAN, 1.9); o1, _ = ship(1, None, (0, 0, 0), 0.6); f1 = flame(o1, GOLD, 1.6); o2, _ = ship(2, None, (0, 0, 0), 0.5); f2 = flame(o2, PINK, 1.6); lamp('AREA', (3, -4, 5), WHITE, 420, 2.5, (2, 0, 0)); dust = [box((0.5, 0.012, 0.012), (0, 0, 0), mat(PALE, 2.5), None, 0) for _ in range(50)]; rr = [(R.uniform(-14, 14), R.uniform(-1, 14), R.uniform(-6, 7), R.uniform(5, 12)) for _ in dust]
    def f(t):
        a = ease(min(1, t / 1.5 + 0.15)); s.location = (mix(-9, 2.05, a) + math.sin(t) * 0.05, 0, -0.75 + math.sin(t * 1.5) * 0.09); s.rotation_euler = (0.55 + math.sin(t * 1.2) * 0.1, -0.1, 0.28); o1.location = (mix(-14, 0.2, ease(t / 2.4)), 5.5, 2.75 + math.sin(t * 1.3) * 0.1); o1.rotation_euler = (0.4, -0.06, 0.2); o2.location = (mix(-17, 5.2, ease(t / 3.0)), 6, -2.6 + math.sin(t * 1.7) * 0.1); o2.rotation_euler = (0.5 + t, -0.05, 0.2)
        for i, q in enumerate(fl + f1 + f2): k = 1 + 0.16 * math.sin(t * 47 + i * 2); q.scale = (k, k, k)
        for o, (x, y, z, v) in zip(dust, rr): o.location = ((x - t * v) % 28 - 14, y, z)
        cam((0, -9.5, 0.5), (0, 0, 0.1), 32, roll=0.0)
    return f

# ---------------------------------------------------------------- render
w = bpy.data.worlds.new('w'); SC.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = rgb('241a6a' if NAME != 'end' else '140f3c'); w.node_tree.nodes['Background'].inputs[1].default_value = 0.42
r = SC.render; r.engine = 'BLENDER_EEVEE'; r.resolution_x, r.resolution_y = 1920, 960; r.resolution_percentage = 100; r.fps = FPS; r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 96; SC.eevee.taa_render_samples = 24; SC.eevee.use_raytracing = False; SC.eevee.use_shadows = True; SC.view_settings.view_transform = 'Standard'; SC.view_settings.look = 'None'; r.use_motion_blur = False; r.use_persistent_data = True
pose = {'phone': phone_}.get(NAME, globals().get(NAME))(); last = round(LEN * FPS); os.makedirs(f'{DIR}/3d', exist_ok=True)
if MODE == 'still': shots = [(f'tmp/s3-{NAME}-{t}.jpg', float(t)) for t in REST]; r.resolution_percentage = 50
else: part, of = (int(REST[0]), int(REST[1])) if REST else (0, 1); shots = [(f'{DIR}/3d/{NAME}-{i:04d}.jpg', i / FPS) for i in range(last * part // of, last * (part + 1) // of)]
import time; t0 = time.time()
for path, t in shots: pose(t); r.filepath = os.path.abspath(path); bpy.ops.render.render(write_still=True)
print(f'DONE {NAME} {len(shots)} pictures, {(time.time() - t0) / len(shots):.2f} s each')
