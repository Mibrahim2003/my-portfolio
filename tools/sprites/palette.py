"""Scene palettes per time-of-day phase (vision.md §Visual language).

Sky bands are ordered top -> horizon. Bands use hue-shifted ramps, not
lightness-only steps: dusk drifts violet->rose->orange, night stays in
blue-indigo, dawn runs indigo->peach->amber, day runs deep->pale blue.

Keep these in sync with the CSS custom properties in src/index.css
(--silhouette, --rooftop*, --window-glow) — CSS still colors the HUD,
stars canvas and secret-glow accents.
"""

from common import hx

PHASES = ["dawn", "day", "dusk", "night"]

# Top -> horizon. Weights are relative band heights (dithered joins added
# by the generator). 6 bands reads as SNES; horizon band is the widest glow.
SKY = {
    "dawn": [
        (hx("#3a2e63"), 5),
        (hx("#574180"), 5),
        (hx("#8c5480"), 4),
        (hx("#c97a54"), 4),
        (hx("#e8a06b"), 3),
        (hx("#f0bd7a"), 4),
    ],
    "day": [
        (hx("#3a7bd0"), 6),
        (hx("#4a90d9"), 5),
        (hx("#6fb3e8"), 5),
        (hx("#8cc6ef"), 4),
        (hx("#a8d5f2"), 5),
    ],
    "dusk": [
        (hx("#2a1e45"), 5),
        (hx("#3d2b56"), 4),
        (hx("#6e3a63"), 4),
        (hx("#b34a6e"), 4),
        (hx("#e06a52"), 3),
        (hx("#ee8a4e"), 5),
    ],
    "night": [
        (hx("#090c24"), 6),
        (hx("#0d1030"), 5),
        (hx("#141838"), 4),
        (hx("#1a1f4d"), 4),
        (hx("#232a58"), 3),
        (hx("#2a3166"), 3),
    ],
}

# Near skyline is the solid silhouette; far hills sit behind it, lighter
# (atmospheric haze pushes them toward the horizon sky color).
SILHOUETTE = {
    "dawn": hx("#3d2f52"),
    "day": hx("#5a748c"),
    "dusk": hx("#2a1e3d"),
    "night": hx("#131022"),
}
SILHOUETTE_FAR = {
    "dawn": hx("#6a4f70"),
    "day": hx("#7e97ab"),
    "dusk": hx("#4d3159"),
    "night": hx("#1d1836"),
}

WINDOW_GLOW = hx("#ffd27d")
WINDOW_GLOW_DIM = hx("#c9995c")

# Rooftop: wall (brick parapet) and floor (concrete slab), 3-value ramps.
ROOF = {
    "dawn": {
        "wall": hx("#7d6650"),
        "wall_dark": hx("#68523f"),
        "wall_light": hx("#947b5f"),
        "floor": hx("#6b5644"),
        "floor_dark": hx("#5a4738"),
        "floor_light": hx("#7d6650"),
    },
    "day": {
        "wall": hx("#a08464"),
        "wall_dark": hx("#8a6f51"),
        "wall_light": hx("#b59a76"),
        "floor": hx("#8c7358"),
        "floor_dark": hx("#786049"),
        "floor_light": hx("#a08464"),
    },
    "dusk": {
        "wall": hx("#5e4a42"),
        "wall_dark": hx("#4d3b36"),
        "wall_light": hx("#755a4e"),
        "floor": hx("#4f3d3a"),
        "floor_dark": hx("#402f2e"),
        "floor_light": hx("#5e4a42"),
    },
    "night": {
        "wall": hx("#352d44"),
        "wall_dark": hx("#2a2438"),
        "wall_light": hx("#453a55"),
        "floor": hx("#2a2438"),
        "floor_dark": hx("#221d2e"),
        "floor_light": hx("#352d44"),
    },
}

# Shared object ramp anchors (outline color from the global palette).
OUTLINE = hx("#1a1c2c")
