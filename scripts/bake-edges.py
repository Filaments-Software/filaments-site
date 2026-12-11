"""Bake Bloodsigil's edge masks from the game's own blotch textures.

Neither the wiki nor the landing page draws borders. Every edge (active-state
stain, dried rule, gutter seam, panel frame, card, CTA slot) is one of the
WebP masks written by this script, grown from the game's `blotch_bg_left.png`,
`blotch_bg_right.png` and `blotch-sparse.png` alpha channels.

Two rules keep the output usable in CSS:

1. alpha is 0 on all four canvas edges, so a browser can stretch the mask to
   any size without producing a straight cut;
2. each mask is baked at (or very near) the size it is displayed at, because
   the grain is the point and resampling it crushes it.

Run from the repo root with the game assets checked out locally:

    python3 scripts/bake-edges.py

Outputs land in public/images/bloodsigil/edges/ and are referenced from
src/styles/globals.css. Change a size here, change the matching CSS box there.
"""

import numpy as np
from PIL import Image
from pathlib import Path

SRC = Path("/mnt/blue/sboxprojects/bloodsigil/Assets/textures/ui")
OUT = Path(__file__).resolve().parent.parent / "public/images/bloodsigil/edges"
OUT.mkdir(parents=True, exist_ok=True)

def alpha_of(name):
    return np.asarray(Image.open(SRC / name).convert("RGBA"))[:, :, 3].astype(np.float32) / 255.0

BL = alpha_of("blotch_bg_left.png")
BR = alpha_of("blotch_bg_right.png")
SP = alpha_of("blotch-sparse.png")

def norm(a, lo=6, hi=96):
    lo, hi = np.percentile(a, lo), np.percentile(a, hi)
    return np.clip((a - lo) / max(hi - lo, 1e-6), 0, 1)

def smoothstep(x):
    x = np.clip(x, 0, 1); return x * x * (3 - 2 * x)

def resize(a, w, h):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8), "L")
    return np.asarray(im.resize((w, h), Image.BICUBIC)).astype(np.float32) / 255.0

def feather(a, px):
    h, w = a.shape
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy))
    return a * smoothstep(d / float(px))

def taper_x(a, frac, p=1.0):
    h, w = a.shape; x = np.arange(w) / max(w - 1, 1)
    return a * (smoothstep(np.minimum(x, 1 - x) / frac) ** p)[None, :]

def taper_y(a, frac, p=1.0):
    h, w = a.shape; y = np.arange(h) / max(h - 1, 1)
    return a * (smoothstep(np.minimum(y, 1 - y) / frac) ** p)[:, None]

def save(a, name, color=(140, 14, 24), grad=None):
    a = np.clip(a, 0, 1); h, w = a.shape
    rgba = np.zeros((h, w, 4), np.uint8)
    if grad is None:
        rgba[..., :3] = color
    else:
        x = np.linspace(0, 1, w)
        stops = np.array([g[0] for g in grad])
        cols = np.array([g[1] for g in grad], dtype=np.float32)
        rgb = np.stack([np.interp(x, stops, cols[:, i]) for i in range(3)], axis=1)
        rgba[..., :3] = np.clip(rgb, 0, 255).round().astype(np.uint8)[None, :, :]
    rgba[..., 3] = (a * 255).round().astype(np.uint8)
    img = Image.fromarray(rgba, "RGBA")
    img.save(OUT / name, "WEBP", lossless=True, method=6)
    edge = max(a[0].max(), a[-1].max(), a[:, 0].max(), a[:, -1].max())
    print(f"{name:22s} {w:4d}x{h:<4d} {(OUT / name).stat().st_size/1024:5.1f} KB  edge={edge:.3f}")


def place(src, w, h, scale, ox, oy):
    bh, bw = src.shape
    nw, nh = max(2, int(w * scale)), max(2, int(h * scale))
    r = resize(src, nw, nh)
    canvas = np.zeros((h, w), np.float32)
    x0 = int((w - nw) / 2 + ox * w); y0 = int((h - nh) / 2 + oy * h)
    sx0, sy0 = max(0, -x0), max(0, -y0)
    dx0, dy0 = max(0, x0), max(0, y0)
    dx1, dy1 = min(w, x0 + nw), min(h, y0 + nh)
    if dx1 <= dx0 or dy1 <= dy0:
        return canvas
    canvas[dy0:dy1, dx0:dx1] = r[sy0:sy0 + (dy1 - dy0), sx0:sx0 + (dx1 - dx0)]
    return canvas


def window(h, w, soft=0.42):
    yy, xx = np.mgrid[0:h, 0:w]
    u = np.abs(xx / (w - 1) - 0.5) * 2
    v = np.abs(yy / (h - 1) - 0.5) * 2
    return smoothstep((1 - np.maximum(u, v)) / soft)


def ink(w, h, name, g=0.85):
    mass = np.maximum.reduce([
        place(BR, w, h, 1.02, 0.0, -0.02),
        place(BL, w, h, 0.86, 0.10, 0.06),
        place(BR, w, h, 0.62, -0.24, 0.10),
    ])
    grain = norm(resize(SP, w, h))
    mass = mass * (0.62 + 0.38 * grain) ** g
    a = mass * window(h, w)
    sp = np.clip((norm(resize(SP, w, h)) - 0.80) / 0.20, 0, 1) ** 1.8
    a = np.clip(a + 0.30 * sp * np.clip(window(h, w, 0.7) - a, 0, 1), 0, 1)
    a = feather(a, 8)
    save(a, name, grad=INK_GRAD)


INK_GRAD = [(0.0, (125, 15, 25)), (0.45, (193, 18, 31)), (1.0, (168, 16, 32))]
ink(560, 68, "ink.webp")
ink(460, 58, "ink-rail.webp")


def blur_x(a, k):
    k = max(1, int(k)); half = k // 2
    pad = np.pad(a, ((0, 0), (half + 1, half)), mode="edge")
    c = np.cumsum(pad, axis=1)
    return ((c[:, k:] - c[:, :-k]) / k)[:, : a.shape[1]]


def rule_from_ink(name, w, h):
    a = np.asarray(Image.open(OUT / "ink.webp").convert("RGBA"))[..., 3] / 255.0
    prof = a.mean(axis=0); prof = prof / max(prof.max(), 1e-6)
    prof = resize(prof[None, :], w, 1)[0]
    swell = norm(resize(blur_x(SP[210:260, 40:2100], 150), w, 1), 4, 96)[0]
    prof = np.clip(prof * (0.58 + 0.42 * swell), 0, 1)
    g = norm(resize(SP, w, h))
    yy = np.linspace(-1, 1, h)[:, None]
    r = (prof[None, :] * np.exp(-(yy ** 2) / 0.34)) * (0.66 + 0.46 * g)
    r = taper_x(np.clip(r, 0, 1), 0.055, 0.7)
    save(feather(r, 3), name, color=(140, 14, 24))


rule_from_ink("rule.webp", 900, 11)
rule_from_ink("rule-thin.webp", 620, 8)


def seam(w, h, name):
    slice_ = SP[:, 1740:1790]
    base = norm(resize(slice_, w, h)) ** 1.45
    base = np.maximum.reduce([base, np.roll(base, int(h * 0.29), axis=0), np.roll(base, int(h * 0.64), axis=0)])
    s = base * (0.45 + 0.55 * norm(resize(np.roll(slice_, 34, axis=0), w, h)) ** 1.1)
    s = feather(s, 9)
    s = taper_y(s, 0.11, 0.8)
    xx = np.arange(w)[None, :] / (w - 1)
    s = s * np.clip(1.18 - (xx ** 1.5), 0, 1)
    save(np.clip(s, 0, 1), name, grad=SEAM_GRAD)


SEAM_GRAD = [(0.0, (125, 15, 25)), (0.42, (168, 16, 32)), (1.0, (92, 10, 17))]
seam(74, 900, "seam.webp")


def seam_patches(w, h, name):
    """Narrow fold stain: densest at the seam, arriving in patches along the
    page so it reads as soaked paper rather than a drawn line."""
    slice_ = SP[:, 1690:1770]
    base = norm(resize(slice_, w, h)) ** 1.5
    col = norm(resize(slice_, 1, h)[:, 0], 5, 95)
    base = base * (0.55 + 0.70 * col[:, None])
    base = feather(base, 8)
    base = taper_y(base, 0.06, 0.9)
    xx = np.arange(w)[None, :] / (w - 1)
    base = base * np.clip(1.3 - (xx ** 1.15), 0, 1)
    save(np.clip(base, 0, 1), name, grad=SEAM_GRAD)


seam_patches(44, 900, "seam-thin.webp")


def frame(w, h, thick, shift, name, decay=0.55, corner_mix=0.0, flip=0, soft=7.0, bite=None):
    """A worn frame. All variants keep the same silhouette language; what
    changes is which crop of the blotch supplies the dirt and how hard the
    edge decays, so a grid of frames reads as a set instead of a stamp."""
    src = np.roll(np.roll(BR, shift, axis=1), shift // 3, axis=0)
    if flip:
        src = np.flipud(src) if flip == 1 else np.fliplr(src)
    crop = src[120:540, 200:840]
    field = norm(resize(crop, w, h)) ** 1.6
    low = resize(norm(resize(crop, 22, 22)), w, h)

    yy, xx = np.mgrid[0:h, 0:w]
    e = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)).astype(np.float32)
    e_mod = e + (field - 0.5) * thick * 0.95

    cx = np.minimum(xx, w - 1 - xx) / max(w, 1)
    cy = np.minimum(yy, h - 1 - yy) / max(h, 1)
    corner = np.exp(-((cx / 0.14) ** 2 + (cy / 0.17) ** 2))

    t = thick * (0.45 + 1.0 * low + corner_mix * 1.4 * corner)
    inside = np.clip((t - e_mod) / (thick * 0.8), 0, 1)
    out = inside * (0.22 + 0.78 * field) * smoothstep(e / soft)
    out = np.clip(out * (1 - decay * smoothstep((field - 0.66) / 0.34) * inside ** 2), 0, 1)

    if bite:
        # Tear one corner away so a grid of tiles does not look stamped.
        bx = 0.0 if bite[1] == "l" else w
        by = 0.0 if bite[0] == "t" else h
        gx = np.exp(-(((xx - bx) / (w * 0.34)) ** 2))
        gy = np.exp(-(((yy - by) / (h * 0.38)) ** 2))
        out = out * (1 - 0.92 * gx * gy)

    save(np.clip(out, 0, 1), name)


# Same silhouette for every variant; only the dirt crop and a narrow decay
# range change, so a grid of frames reads as a set rather than a stamp.
FRAMES = [
    ("a", 0.42, 0.00, 0),
    ("b", 0.62, 0.22, 1),
    ("c", 0.80, 0.45, 2),
]

for i, (tag, decay, cmix, flip) in enumerate(FRAMES):
    frame(880, 210, 16, i * 170, f"frame-callout-{tag}.webp", decay, cmix, flip, soft=7)
    frame(150, 128, 9, 240 + i * 170, f"frame-tile-{tag}.webp", decay, cmix, flip, soft=3.0, bite=("t" if i == 0 else "b") + ("l" if i != 2 else "r"))
    frame(360, 66, 10, 430 + i * 170, f"frame-slot-{tag}.webp", decay, cmix, flip, soft=4.5, bite=None)

def drip(name):
    slice_ = BR[240:420, 560:640]
    d = norm(resize(slice_, 44, 150)) ** 1.4
    yy = np.arange(150)[:, None] / 149.0
    bulb = np.exp(-((yy - 0.82) ** 2) / (2 * 0.06 ** 2))
    xx = np.arange(44)[None, :] / 43.0
    d = d * np.clip(1.0 - np.abs(xx - 0.5) / ((0.25 + 0.75 * bulb) / 2), 0, 1) ** 0.5
    d = taper_y(d, 0.06, 0.9)
    save(feather(d, 6), name, color=(140, 14, 24))


drip("drip.webp")

