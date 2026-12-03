"""P6 hero shots: H1 curve plan, H2 weave plan, H3 contact patch (one wheelset, steel rails, near-monochrome).

    blender -b --factory-startup -P p6_heroes.py -- <out_dir> [first last] [--mode h1|h2|h3] [--frames N] [--res PCT] [--samples S]

Same contract as the P4/P5 hero scripts (render-blender.yml): frames land in <out_dir>/f_%04d.png, `--frames N` is the slot length.
Colours come from style/tokens.json: chalk steel, muted ghosts, grid sleepers, no orange (heat is a 2D overlay in S14).
Axes: X = along the track, Y = left, Z = up. A wheelset is two cones on a solid axle, wide end next to the flange (inboard),
true slope 1 in 20. Shifts are exaggerated (tagged SHIFT SHOWN 50x in the 2D overlay).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "..", "p4-lock", "scenes", "blender"))
import bpy  # noqa: E402
from lock_common import (Args, Mat, T, box, camera, lights, make_obj, mixhex, place_camera, render_loop,  # noqa: E402
                         revolve, setup_scene, smoothstep)

MODES = {"h1": 270, "h2": 210, "h3": 150}
args = Args(MODES, "h1")
sc = setup_scene(args)
lights()
cam = camera(100)

RW, FL_W, FL_H, TREAD = 0.40, 0.06, 0.07, 0.30   # wheel radius, flange width and height, tread width
INNER = 0.48                                     # wheel inner (flange) face from the track centre
RAIL_IN, RAIL_W, RAIL_H = 0.68, 0.14, 0.14       # rail inner face from the centre, head width, height
SLOPE = 1.0 / 20.0
ZC = RAIL_H + RW - 0.008                         # wheel centre height

CHALK = Mat("chalk", T["chalk"])
MUTED = Mat("muted", T["muted"])
GHOST = Mat("ghost", T["muted"], alpha=0.38)
GRIDM = Mat("grid", mixhex(T["grid"], T["muted"], 0.35))
DIM = Mat("dim", mixhex(T["grid"], T["muted"], 0.5))
TRACE = Mat("trace", T["chalk"], emit_color=T["chalk"])
TRACE.set(emit=0.25)
PATCH = Mat("patch", T["chalk"], emit_color=T["chalk"])
PATCH.set(emit=0.0)


def put(ob, mat):
    ob.data.materials.clear()
    ob.data.materials.append(mat.m)
    return ob


def empty(name, loc=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(e)
    e.location = loc
    return e


def wheel_mesh(name, mat, dish=0.05, tread_mat=None):
    r_end = RW - (TREAD - 0.02) * SLOPE
    W = FL_W + TREAD
    segs = [[(0, 0), (RW + FL_H, 0)], [(RW + FL_H, 0), (RW + FL_H, FL_W)], [(RW + FL_H, FL_W), (RW, FL_W + 0.02)],
            [(RW, FL_W + 0.02), (r_end, W)], [(r_end, W), (0.3, W)],
            [(0.3, W), (0.26, W - dish)], [(0.26, W - dish), (0.07, W - dish)], [(0.07, W - dish), (0.07, W - dish + 0.05)],
            [(0.07, W - dish + 0.05), (0.0, W - dish + 0.05)]]
    V, F = revolve(segs, 72)
    ob = make_obj(name, V, F, [mat.m] + ([tread_mat.m] if tread_mat else []), smooth=True)
    if tread_mat:
        per = 72
        for k, poly in enumerate(ob.data.polygons):
            seg = k // per
            poly.material_index = 1 if seg in (1, 2, 3) else 0
    return ob


class Wheelset:
    def __init__(self, tag, mat, spokes=True):
        self.parts = []
        self.wheels = []
        for side in (1, -1):
            piv = empty("%s_piv%d" % (tag, side))
            spin = empty("%s_spin%d" % (tag, side))
            spin.parent = piv
            m = wheel_mesh("%s_w%d" % (tag, side), mat)
            m.parent = spin
            m.rotation_euler = (-math.pi / 2 if side > 0 else math.pi / 2, 0, 0)
            if spokes:
                for k in range(6):
                    sp = put(box("%s_sp%d%d" % (tag, side, k), 0.08, 0.24, -0.012, 0.012, -0.025, 0.025), DIM)
                    sp.parent = spin
                    sp.rotation_euler = (0, k * math.pi / 3, 0)
                    sp.location = (0, side * (FL_W + TREAD - 0.045), 0)
            self.wheels.append((side, piv, spin))
        self.axle = put(box("%s_axle" % tag, -1, 1, -1, 1, -1, 1), mat)
        self.axle.scale = (0.045, INNER, 0.045)

    def place(self, cx, cy, theta, shift, spin):
        nx, ny = -math.sin(theta), math.cos(theta)
        for side, piv, sp in self.wheels:
            off = side * INNER + shift
            piv.location = (cx + nx * off, cy + ny * off, ZC)
            piv.rotation_euler = (0, 0, theta)
            sp.rotation_euler = (0, spin * side * -1.0, 0)
        self.axle.location = (cx + nx * shift, cy + ny * shift, ZC)
        self.axle.rotation_euler = (0, 0, theta)
        # axle is a unit-box scaled along local Y (the lateral direction)


def ribbon(name, pts, half_w, h, mat, z0=0.0):
    """rail: extruded strip along a polyline of (x, y); 4 verts per point."""
    P = np.asarray(pts, float)
    tg = np.gradient(P, axis=0)
    tg /= np.linalg.norm(tg, axis=1, keepdims=True)
    nrm = np.stack([-tg[:, 1], tg[:, 0]], axis=1)
    V, F = [], []
    for p, n in zip(P, nrm):
        for dw, z in ((-half_w, z0), (-half_w, z0 + h), (half_w, z0 + h), (half_w, z0)):
            V.append((p[0] + n[0] * dw, p[1] + n[1] * dw, z))
    for k in range(len(P) - 1):
        a, b = 4 * k, 4 * (k + 1)
        F += [(a, a + 1, b + 1, b), (a + 1, a + 2, b + 2, b + 1), (a + 2, a + 3, b + 3, b + 2), (a + 3, a, b, b + 3)]
    return put(make_obj(name, V, F, [mat.m]), mat)


def sleepers(centre_fn, s_vals, mat, half=1.25, w=0.17, h=0.05):
    for i, s in enumerate(s_vals):
        (x, y), th = centre_fn(s)
        sl = put(box("sl%d" % i, -w / 2, w / 2, -half, half, 0.0, h), mat)
        sl.location = (x, y, 0.0)
        sl.rotation_euler = (0, 0, th)


# ------------------------------------------------------------------ H1: curve plan
R_TRK = 18.0


def trk(s):
    if s < 0:
        return (s, 0.0), 0.0
    return (R_TRK * math.sin(s / R_TRK), R_TRK * (1 - math.cos(s / R_TRK))), s / R_TRK


def build_h1():
    ss = np.arange(-12, 16, 0.2)
    L, Rr = [], []
    for s in ss:
        (x, y), th = trk(s)
        L.append((x - math.sin(th) * (RAIL_IN + RAIL_W / 2), y + math.cos(th) * (RAIL_IN + RAIL_W / 2)))
        Rr.append((x + math.sin(th) * (RAIL_IN + RAIL_W / 2), y - math.cos(th) * (RAIL_IN + RAIL_W / 2)))
    ribbon("railL", L, RAIL_W / 2, RAIL_H, CHALK)
    ribbon("railR", Rr, RAIL_W / 2, RAIL_H, CHALK)
    sleepers(trk, np.arange(-11.5, 15.5, 0.85), GRIDM)
    real = Wheelset("real", CHALK)
    ghost = Wheelset("ghost", GHOST, spokes=False)
    D_MAX = 0.12

    def update(vf, f):
        p = (vf - 1) / (MODES["h1"] - 1)
        t = p * MODES["h1"] / 30.0
        s = -4.0 + 1.6 * t
        (x, y), th = trk(s)
        drift = D_MAX * float(smoothstep(0.2, 5.5, s))      # outward = to the right in a left-hand curve
        spin = s / RW
        real.place(x, y, th, -drift, spin)
        ghost.place(x, y, th, 0.0, spin)
        push = 1.0 - 0.08 * p
        place_camera(cam, (x + 0.9, y + 0.1, 0.0), 16.0 * push, 78.0, 0.0, 100.0)
    return update


# ------------------------------------------------------------------ H2: weave plan
LAM, AMP = 3.4, 0.30


def build_h2():
    xs = np.arange(-16, 17, 0.4)
    ribbon("railL", [(x, RAIL_IN + RAIL_W / 2) for x in xs], RAIL_W / 2, RAIL_H, CHALK)
    ribbon("railR", [(x, -RAIL_IN - RAIL_W / 2) for x in xs], RAIL_W / 2, RAIL_H, CHALK)
    sleepers(lambda s: ((s, 0.0), 0.0), np.arange(-15.5, 16, 0.85), GRIDM)
    for i, x in enumerate(np.arange(-15.6, 16, 1.6)):                       # muted dashed centreline
        put(box("cl%d" % i, x, x + 0.8, -0.018, 0.018, 0.052, 0.062), MUTED)
    ws = Wheelset("real", CHALK)
    NT = 220
    xt = np.linspace(-9.0, 9.0, NT)
    yt = lambda x: AMP * math.sin(2 * math.pi * (x + 9.0) / LAM + 0.9) * 1.0
    trace = put(make_obj("trace", np.zeros((NT * 2, 3)), [(2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2) for k in range(NT - 1)], [TRACE.m]), TRACE)

    def update(vf, f):
        p = (vf - 1) / (MODES["h2"] - 1)
        u = float(np.clip((p - 0.04) / 0.92, 0, 1))
        x = -9.0 + 18.0 * u
        y = yt(x)
        th = math.atan2(AMP * 2 * math.pi / LAM * math.cos(2 * math.pi * (x + 9.0) / LAM + 0.9), 1.0)
        ws.place(x, y, th, 0.0, x / RW)
        V = np.zeros((NT * 2, 3))
        for k in range(NT):
            xk = min(xt[k], x)
            yk = yt(xk)
            V[2 * k] = (xk, yk - 0.022, 0.07)
            V[2 * k + 1] = (xk, yk + 0.022, 0.07)
        trace.data.vertices.foreach_set("co", V.reshape(-1))
        trace.data.update()
        # locked camera, then a slow pull back (max 8 percent) so the pattern grows
        place_camera(cam, (x - 1.3, 0.0, 0.0), 15.0 * (1.0 + 0.08 * max(0.0, (p - 0.25) / 0.75)), 82.0, 0.0, 100.0)
    return update


# ------------------------------------------------------------------ H3: contact patch
def build_h3():
    xs = np.arange(-6, 6.01, 0.25)
    ribbon("rail", [(x, RAIL_IN - INNER + RAIL_W / 2) for x in xs], RAIL_W / 2, RAIL_H, DIM)
    dm = Mat("wheel3", mixhex(T["grid"], T["muted"], 0.7))
    tm = Mat("tread3", mixhex(T["muted"], T["chalk"], 0.55), emit_color=T["chalk"])
    tm.set(emit=0.0)
    pivot = empty("piv", (0, 0, ZC))
    spin = empty("spin")
    spin.parent = pivot
    m = wheel_mesh("w", dm, tread_mat=tm)
    m.parent = spin
    m.rotation_euler = (-math.pi / 2, 0, 0)
    for k in range(6):
        sp = put(box("sp%d" % k, 0.08, 0.24, -0.012, 0.012, -0.025, 0.025), GRIDM)
        sp.parent = spin
        sp.rotation_euler = (0, k * math.pi / 3, 0)
        sp.location = (0, FL_W + TREAD - 0.045, 0)
    for i, x in enumerate(np.arange(-5.5, 6, 0.85)):
        put(box("sl%d" % i, x - 0.085, x + 0.085, -1.0, 1.4, 0.0, 0.05), GRIDM)
    bpy.ops.mesh.primitive_circle_add(vertices=48, radius=1.0, fill_type="NGON", location=(0.06, RAIL_IN - INNER + RAIL_W / 2, RAIL_H + 0.003))
    ell = bpy.context.object
    ell.scale = (0.2, 0.075, 1.0)
    put(ell, PATCH)
    gap0 = RAIL_IN - INNER - FL_W

    def update(vf, f):
        p = (vf - 1) / (MODES["h3"] - 1)
        t = p * MODES["h3"] / 30.0
        shift = gap0 * (1.0 - float(smoothstep(2.3, 3.1, t)))
        pivot.location = (0, shift * 0.98, ZC)
        spin.rotation_euler = (0, -t * 0.9, 0)
        lit = float(smoothstep(3.3, 4.0, t))
        PATCH.set(emit=2.2 * lit)
        tm.set(emit=0.12 * lit)
        ell.hide_render = lit < 0.02
        place_camera(cam, (0.05, 0.25, 0.42), 6.5 * (1.0 - 0.08 * p), 30.0, 115.0, 100.0)
    return update


update = {"h1": build_h1, "h2": build_h2, "h3": build_h3}[args.mode]()
render_loop(args, update, "p6 " + args.mode)
