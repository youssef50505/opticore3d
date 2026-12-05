"""
OptiCore 3D - procedural cable model for Blender (run inside Blender).

Units: 1 Blender unit = 1 mm. The cable runs along +Z. Node names follow
docs/PROJECT-PACK.md section 4.3, so the web app can find each layer by name.

Run from the Blender MCP:  exec(open(r"<repo>/tools/blender/build_cable.py").read())
Output: public/models/cable.glb  (glTF 2.0, Draco compressed)

All sizes below are DISPLAY sizes (illustrative layout, not a datasheet). The real
cable dimensions must come from the manufacturer datasheet (see the references page).
"""
import math
import os

import bmesh  # noqa: F401  (kept for later edits)
import bpy
from mathutils import Vector

REPO = os.environ.get("OPTICORE_REPO", r"c:\Users\yhsn5\Downloads\project-fiber")
OUT = os.path.join(REPO, "public", "models", "cable.glb")

# ---- Layout (mm) ---------------------------------------------------------
STRIP_STEP = 6.0          # each inner layer sticks out this much more than the one above it
L_SHEATH = 50.0
L_ARAMID = L_SHEATH + STRIP_STEP
L_WATER = L_ARAMID + STRIP_STEP
L_FRP = L_WATER + 2 * STRIP_STEP * 0 + 6.0
L_TUBE = L_WATER + STRIP_STEP
L_FIBER = L_TUBE + STRIP_STEP

R_SHEATH = (3.9, 4.7)     # inner, outer
R_ARAMID = (3.55, 3.85)
R_WATER = (3.05, 3.5)
R_FRP = 1.0
TUBE_ORBIT = 2.0          # distance from axis to tube centre
R_TUBE = (0.82, 1.0)      # inner, outer
R_FIBER = 0.13
LAY_PITCH = 45.0          # one full helix turn every 45 mm

# TIA-598 colour order (to be confirmed against the official table, see PROJECT-PACK 6.2)
TIA = [
    ("Blue", "#0072CE"), ("Orange", "#F58220"), ("Green", "#2E9B4A"), ("Brown", "#7B4A25"),
    ("Slate", "#7A8691"), ("White", "#F4F4F0"), ("Red", "#D32F2F"), ("Black", "#1C1C1C"),
    ("Yellow", "#F2D12B"), ("Violet", "#7E4FA3"), ("Rose", "#F29CB7"), ("Aqua", "#2CC4D9"),
]

# ---- Scene reset ---------------------------------------------------------
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)
for m in list(bpy.data.meshes):
    bpy.data.meshes.remove(m)
for m in list(bpy.data.materials):
    bpy.data.materials.remove(m)
bpy.context.scene.unit_settings.system = "METRIC"
bpy.context.scene.unit_settings.scale_length = 0.001


def hex_rgba(h, a=1.0):
    h = h.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    # sRGB -> linear for Blender's colour inputs
    lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (lin(r), lin(g), lin(b), a)


_mats = {}


def material(name, hex_color, rough=0.5, alpha=1.0, metallic=0.0, emissive=None):
    if name in _mats:
        return _mats[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = hex_rgba(hex_color)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metallic
    b.inputs["Alpha"].default_value = alpha
    if emissive:
        b.inputs["Emission Color"].default_value = hex_rgba(emissive)
        b.inputs["Emission Strength"].default_value = 0.6
    if alpha < 1.0:
        m.surface_render_method = "BLENDED"
    _mats[name] = m
    return m


def make_object(name, verts, faces, mat, parent=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(mat)
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    if parent:
        ob.parent = parent
    return ob


def empty(name, parent=None):
    e = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(e)
    if parent:
        e.parent = parent
    return e


# ---- Geometry builders ---------------------------------------------------
def straight_ring(r_in, r_out, z0, z1, seg=48):
    """Hollow cylinder along Z with flat end rings."""
    v, f = [], []
    for z in (z0, z1):
        for r in (r_out, r_in):
            for i in range(seg):
                a = 2 * math.pi * i / seg
                v.append((r * math.cos(a), r * math.sin(a), z))
    # index helper: layer 0..3 = (z0,out) (z0,in) (z1,out) (z1,in)
    def idx(layer, i):
        return layer * seg + (i % seg)
    for i in range(seg):
        f.append((idx(0, i), idx(0, i + 1), idx(2, i + 1), idx(2, i)))      # outer wall
        f.append((idx(1, i + 1), idx(1, i), idx(3, i), idx(3, i + 1)))      # inner wall
        f.append((idx(0, i + 1), idx(0, i), idx(1, i), idx(1, i + 1)))      # end at z0
        f.append((idx(2, i), idx(2, i + 1), idx(3, i + 1), idx(3, i)))      # end at z1
    return v, f


def straight_rod(r, z0, z1, seg=24):
    v, f = [], []
    for z in (z0, z1):
        for i in range(seg):
            a = 2 * math.pi * i / seg
            v.append((r * math.cos(a), r * math.sin(a), z))
    for i in range(seg):
        j = (i + 1) % seg
        f.append((i, j, seg + j, seg + i))
    f.append(tuple(reversed(range(seg))))
    f.append(tuple(range(seg, 2 * seg)))
    return v, f


def helix_frame(orbit, pitch, z, phase):
    """Position and frame of a helix of radius `orbit` around Z at height z."""
    k = 2 * math.pi / pitch
    th = k * z + phase
    pos = Vector((orbit * math.cos(th), orbit * math.sin(th), z))
    tangent = Vector((-orbit * k * math.sin(th), orbit * k * math.cos(th), 1.0)).normalized()
    er = Vector((math.cos(th), math.sin(th), 0.0))      # radial: already perpendicular to tangent
    b = tangent.cross(er).normalized()
    return pos, tangent, er, b


def sweep(orbit, phase, z0, z1, r_out, r_in=None, offset=(0.0, 0.0), steps=96, radial=16):
    """Tube (or rod) swept along a helix. offset = (radial, binormal) shift of the centre line."""
    v, f = [], []
    rings = []
    for s in range(steps + 1):
        z = z0 + (z1 - z0) * s / steps
        pos, _t, er, b = helix_frame(orbit, LAY_PITCH, z, phase)
        c = pos + er * offset[0] + b * offset[1]
        ring_out = []
        for i in range(radial):
            a = 2 * math.pi * i / radial
            ring_out.append(len(v))
            v.append(tuple(c + er * (r_out * math.cos(a)) + b * (r_out * math.sin(a))))
        ring_in = []
        if r_in:
            for i in range(radial):
                a = 2 * math.pi * i / radial
                ring_in.append(len(v))
                v.append(tuple(c + er * (r_in * math.cos(a)) + b * (r_in * math.sin(a))))
        rings.append((ring_out, ring_in))
    for s in range(steps):
        for i in range(radial):
            j = (i + 1) % radial
            o0, o1 = rings[s][0], rings[s + 1][0]
            f.append((o0[i], o1[i], o1[j], o0[j]))
            if r_in:
                i0, i1 = rings[s][1], rings[s + 1][1]
                f.append((i0[j], i1[j], i1[i], i0[i]))
    first, last = rings[0], rings[-1]
    if r_in:
        for i in range(radial):
            j = (i + 1) % radial
            f.append((first[0][j], first[0][i], first[1][i], first[1][j]))
            f.append((last[0][i], last[0][j], last[1][j], last[1][i]))
    else:
        f.append(tuple(reversed(first[0])))
        f.append(tuple(last[0]))
    return v, f


# ---- Build ---------------------------------------------------------------
root = empty("OptiCore_Root")
cable = empty("Cable_Group", root)

v, f = straight_ring(*R_SHEATH, 0.0, L_SHEATH, seg=64)
make_object("Sheath", v, f, material("Sheath", "#4A5560", rough=0.65), cable)

v, f = straight_ring(*R_ARAMID, 0.0, L_ARAMID, seg=48)
make_object("AramidYarn", v, f, material("Aramid", "#E6C34A", rough=0.8), cable)

v, f = straight_ring(*R_WATER, 0.0, L_WATER, seg=48)
make_object("WaterBlock", v, f, material("WaterBlock", "#7FD1E8", rough=0.2, alpha=0.45), cable)

v, f = straight_rod(R_FRP, 0.0, L_FRP, seg=32)
# FRP is the centre strength member; it ends level with the tubes so the tubes can be seen
make_object("FRP_Center", v, f, material("FRP", "#B7BCC3", rough=0.5), cable)

# Annulus that shows the cut face of the sheath at z = 0 (cross-section cap)
v, f = straight_ring(R_SHEATH[0], R_SHEATH[1], -0.05, 0.0, seg=64)
make_object("CrossSectionCap", v, f, material("Cap", "#2F3942", rough=0.8), cable)

# 12 fibres per tube: 9 on an outer ring + 3 inner (layout is illustrative, not a datasheet)
FIBER_SLOTS = [(0.52 * math.cos(2 * math.pi * k / 9), 0.52 * math.sin(2 * math.pi * k / 9)) for k in range(9)]
FIBER_SLOTS += [(0.16 * math.cos(2 * math.pi * k / 3 + 0.5), 0.16 * math.sin(2 * math.pi * k / 3 + 0.5)) for k in range(3)]

for t in range(6):
    phase = 2 * math.pi * t / 6
    name, col = TIA[t]
    v, f = sweep(TUBE_ORBIT, phase, 0.0, L_TUBE, R_TUBE[1], R_TUBE[0], steps=96, radial=20)
    tube = make_object(f"BufferTube_{t + 1:02d}", v, f, material(f"Tube_{name}", col, rough=0.25, alpha=0.42), cable)
    tube["tia598_color"] = name
    for k, off in enumerate(FIBER_SLOTS):
        fname, fcol = TIA[k]
        v, f = sweep(TUBE_ORBIT, phase, 0.0, L_FIBER, R_FIBER, None, offset=off, steps=64, radial=6)
        fib = make_object(f"Fiber_{k + 1:02d}", v, f, material(f"Fiber_{fname}", fcol, rough=0.4), tube)
        fib["tia598_color"] = fname
        # unique object names per tube (Blender requires unique names) - keep the spec prefix
        fib.name = f"Fiber_{k + 1:02d}" if t == 0 else f"Fiber_{k + 1:02d}.t{t + 1}"

empty("Fiber_Group", root)  # filled by the web app (procedural, different scale: 1 unit = 10 um)

# ---- Export --------------------------------------------------------------
os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.object.select_all(action="DESELECT")
bpy.ops.export_scene.gltf(
    filepath=OUT,
    export_format="GLB",
    export_apply=True,
    export_yup=True,
    export_draco_mesh_compression_enable=True,
    export_draco_mesh_compression_level=7,
    export_draco_position_quantization=14,
    export_draco_normal_quantization=10,
    export_extras=True,
)
tris = sum(len(o.data.polygons) for o in bpy.data.objects if o.type == "MESH")
print("objects:", len(bpy.data.objects), "polys:", tris, "->", OUT, os.path.getsize(OUT), "bytes")
