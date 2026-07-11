"""Scene-scale layers: banded sky, city skyline, rooftop, sun/moon.

Scene geometry (technical-design.md §3): 480x270 logical px, horizon y=200,
back wall y192-210, roof floor y210-270. Layer PNGs are positioned by the
React layers at those offsets; canvases here are sized to their strip.
"""

import random

from common import Canvas, TRANSPARENT, hx
from palette import (
    PHASES,
    SKY,
    SILHOUETTE,
    SILHOUETTE_FAR,
    WINDOW_GLOW,
    WINDOW_GLOW_DIM,
    ROOF,
)

W = 480
SKY_H = 200  # sky strip: scene y0-200
SKYLINE_H = 92  # near skyline strip: scene y108-200
HILLS_H = 36  # far hills strip: scene y164-200
ROOF_H = 78  # rooftop strip: scene y192-270


# ---------------------------------------------------------------- sky ----

def gen_sky() -> None:
    for phase in PHASES:
        bands = SKY[phase]
        total = sum(w for _, w in bands)
        c = Canvas(W, SKY_H)
        # Solid bands by weight.
        y = 0
        edges = []
        for i, (color, weight) in enumerate(bands):
            h = round(weight / total * SKY_H)
            if i == len(bands) - 1:
                h = SKY_H - y
            c.rect(0, y, W, h, color)
            y += h
            if i < len(bands) - 1:
                edges.append((y, color, bands[i + 1][0]))
        # Dithered joins: 2 rows of checker on each side of every boundary.
        for ey, above, below in edges:
            c.checker(0, ey - 1, W, 1, below, parity=0)
            c.checker(0, ey, W, 1, above, parity=1)
        c.save(f"sky/sky-{phase}.png", preview_scale=2)


# ------------------------------------------------------------ skyline ----

# Hand-authored composition: (x, w, h, feature) with h measured up from the
# horizon. Feature adds shape interest: antenna / tank / dish / notches.
BUILDINGS = [
    (0, 34, 30, "notches"),
    (28, 26, 46, "antenna"),
    (58, 34, 26, "tank"),
    (96, 22, 40, None),
    (122, 30, 24, "notches"),
    (156, 40, 34, "dish"),
    (200, 26, 52, "antenna"),
    (230, 36, 28, "tank"),
    (272, 44, 30, "dome"),  # mosque hall — minaret drawn beside it
    (334, 30, 26, "notches"),
    (366, 30, 38, "antenna"),
    (398, 34, 24, None),
    (436, 44, 50, None),  # CCTV host building (registry: cctv at x446)
]

MINARET_X = 320  # dusk sun (x328) sets behind this


def _building(c: Canvas, color, x: int, w: int, h: int, feature: str | None) -> None:
    base = SKYLINE_H  # canvas bottom == horizon
    c.rect(x, base - h, w, h, color)
    if feature == "notches":  # parapet crenellation
        for nx in range(x, x + w - 2, 6):
            c.rect(nx, base - h - 2, 3, 2, color)
    elif feature == "antenna":  # TV aerial: mast with two offset rungs
        ax = x + w // 2
        c.vline(ax, base - h - 9, 9, color)
        c.hline(ax - 3, base - h - 8, 4, color)
        c.hline(ax, base - h - 5, 4, color)
    elif feature == "tank":  # rooftop water tank on short legs
        tx = x + w // 2 - 5
        c.rect(tx, base - h - 8, 10, 6, color)
        c.rect(tx + 1, base - h - 10, 8, 2, color)
        c.vline(tx + 1, base - h - 2, 2, color)
        c.vline(tx + 8, base - h - 2, 2, color)
    elif feature == "dish":
        dx = x + w - 8
        c.rect(dx, base - h - 5, 6, 4, color)
        c.dot(dx + 6, base - h - 6, color)
    elif feature == "dome":  # mosque: central dome + two small corner domes
        cx = x + w // 2
        for r in range(10, 0, -1):
            span = int((10 * 10 - r * r) ** 0.5)
            c.hline(cx - span, base - h - r, span * 2 + 1, color)
        c.vline(cx, base - h - 14, 4, color)  # finial
        c.dot(cx, base - h - 15, color)
        for ex in (x + 4, x + w - 5):
            c.rect(ex - 2, base - h - 4, 5, 4, color)
            c.hline(ex - 1, base - h - 5, 3, color)


def _minaret(c: Canvas, color) -> None:
    base = SKYLINE_H
    x = MINARET_X
    c.rect(x, base - 74, 8, 74, color)  # shaft
    c.rect(x - 3, base - 60, 14, 3, color)  # balcony
    c.rect(x - 2, base - 78, 12, 4, color)  # gallery
    for r in range(5, 0, -1):  # cap dome
        span = int((5 * 5 - r * r) ** 0.5)
        c.hline(x + 4 - span, base - 78 - r, span * 2 + 1, color)
    c.vline(x + 4, base - 87, 4, color)  # finial spike
    c.dot(x + 4, base - 88, color)


def gen_skyline() -> None:
    for phase in PHASES:
        near = Canvas(W, SKYLINE_H)
        color = SILHOUETTE[phase]
        for x, w, h, feature in BUILDINGS:
            _building(near, color, x, w, h, feature)
        _minaret(near, color)
        near.save(f"skyline/near-{phase}.png", preview_scale=2)

        far = Canvas(W, HILLS_H)
        fcolor = SILHOUETTE_FAR[phase]
        _hills(far, fcolor)
        far.save(f"skyline/far-{phase}.png", preview_scale=2)

    _windows()


def _hills(c: Canvas, color) -> None:
    """Rolling hills: piecewise heights with soft (stepped) tops."""
    rng = random.Random(7)
    heights = []
    h = 14
    for x in range(W):
        if x % 24 == 0:
            h = max(6, min(HILLS_H - 4, h + rng.randint(-5, 5)))
        # Peshawar sits in a valley — one taller ridge on the far right.
        bump = 10 if 380 < x < 470 else 0
        heights.append(h + bump)
    # Quantize to 2px steps so the ridge reads pixelated, not noisy.
    for x in range(W):
        hh = (heights[x] // 2) * 2
        c.rect(x, HILLS_H - hh, 1, hh, color)


def _windows() -> None:
    """Lit-window overlays aligned to the near skyline canvas."""
    for phase, fraction, dim_fraction in (("dusk", 0.30, 0.15), ("night", 0.55, 0.15)):
        c = Canvas(W, SKYLINE_H)
        rng = random.Random(42)  # same seed: night is a superset of dusk
        base = SKYLINE_H
        for bx, bw, bh, feature in BUILDINGS:
            if feature == "dome":
                continue  # the mosque glows from its door, not a window grid
            for wy in range(base - bh + 3, base - 4, 7):
                for wx in range(bx + 3, bx + bw - 4, 6):
                    roll = rng.random()
                    if roll < fraction:
                        c.rect(wx, wy, 2, 3, WINDOW_GLOW)
                    elif roll < fraction + dim_fraction:
                        c.rect(wx, wy, 2, 3, WINDOW_GLOW_DIM)
        # Mosque doorway glow.
        c.rect(292, base - 6, 3, 6, WINDOW_GLOW)
        c.save(f"skyline/windows-{phase}.png", preview_scale=2)


# ------------------------------------------------------------ rooftop ----

def gen_rooftop() -> None:
    for phase in PHASES:
        p = ROOF[phase]
        c = Canvas(W, ROOF_H)
        rng = random.Random(11)

        # Parapet wall: scene y192-209 -> canvas rows 0-17.
        c.rect(0, 0, W, 18, p["wall"])
        c.rect(0, 0, W, 2, p["wall_light"])  # coping catches the sky light
        for row, my in enumerate(range(5, 18, 4)):  # mortar courses
            c.hline(0, my, W, p["wall_dark"])
            offset = 5 if row % 2 else 0  # staggered brick joints
            for bx in range(offset, W, 10):
                c.vline(bx, my - 3, 3, p["wall_dark"])

        # Roof floor: scene y210-269 -> canvas rows 18-77.
        c.rect(0, 18, W, ROOF_H - 18, p["floor"])
        c.hline(0, 18, W, p["floor_light"])  # slab front edge highlight
        for sx in range(38, W, 76):  # concrete slab seams
            c.vline(sx, 20, ROOF_H - 20, p["floor_dark"])
        for sy in (34, 52, 68):
            c.hline(0, sy, W, p["floor_dark"])
        # Sparse wear: single-pixel speckle, ~2% density.
        for _ in range(W * (ROOF_H - 20) // 50):
            x = rng.randrange(0, W)
            y = rng.randrange(20, ROOF_H)
            c.dot(x, y, p["floor_dark"] if rng.random() < 0.6 else p["floor_light"])
        # A few water stains near the drain corner.
        for _ in range(3):
            x = rng.randrange(20, W - 30)
            y = rng.randrange(30, ROOF_H - 8)
            w = rng.randrange(6, 14)
            c.checker(x, y, w, 3, p["floor_dark"], parity=rng.randint(0, 1))

        c.save(f"rooftop/rooftop-{phase}.png", preview_scale=2)


# ---------------------------------------------------------- celestial ----

def _sun(name: str, size: int, core, body, rim) -> None:
    c = Canvas(size, size)
    r = size // 2 - 1
    c.disc(size // 2, size // 2, r, rim)
    c.disc(size // 2, size // 2, r - 1, body)
    c.disc(size // 2 - 1, size // 2 - 1, r - 3, core)
    c.save(f"celestial/{name}.png")


def gen_celestial() -> None:
    _sun("sun-dawn", 20, hx("#fff2c9"), hx("#ffd766"), hx("#f0a848"))
    _sun("sun-day", 20, hx("#ffffff"), hx("#ffe38a"), hx("#ffd766"))
    _sun("sun-dusk", 24, hx("#ffcf7d"), hx("#ff9d4d"), hx("#e06a52"))

    # Waxing gibbous moon with craters — the night hit target.
    size = 20
    c = Canvas(size, size)
    c.disc(10, 10, 8, hx("#b8bdd6"))
    c.disc(9, 9, 7, hx("#e8e8f0"))
    for cx, cy, cr in ((6, 7, 2), (12, 12, 2), (10, 5, 1), (5, 13, 1)):
        c.disc(cx, cy, cr, hx("#c5c9de"))
    # Terminator shadow on the right edge, dithered so it reads as shading.
    shade = hx("#8c92b3")
    for y in range(4, 17):
        c.dot(17, y, shade)
        if y % 2 == 0:
            c.dot(16, y, shade)
    c.save("celestial/moon.png")


if __name__ == "__main__":
    gen_sky()
    gen_skyline()
    gen_rooftop()
    gen_celestial()
    print("scene layers done")
