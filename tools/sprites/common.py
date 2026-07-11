"""Shared pixel-art drawing helpers.

Every generator draws at 1 image px = 1 logical scene px, RGBA.
All randomness is seeded so `npm run sprites` is reproducible.
"""

from __future__ import annotations

import os
from PIL import Image

# public/sprites, relative to repo root (tools/sprites/../..)
REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT_DIR = os.path.join(REPO_ROOT, "public", "sprites")
PREVIEW_DIR = os.path.join(REPO_ROOT, "tools", "sprites", "preview")

TRANSPARENT = (0, 0, 0, 0)


def hx(s: str) -> tuple[int, int, int, int]:
    """'#rrggbb' -> RGBA tuple."""
    s = s.lstrip("#")
    return (int(s[0:2], 16), int(s[2:4], 16), int(s[4:6], 16), 255)


class Canvas:
    def __init__(self, w: int, h: int, bg=TRANSPARENT):
        self.w = w
        self.h = h
        self.img = Image.new("RGBA", (w, h), bg)
        self.px = self.img.load()

    def dot(self, x: int, y: int, c) -> None:
        if 0 <= x < self.w and 0 <= y < self.h:
            self.px[x, y] = c

    def rect(self, x: int, y: int, w: int, h: int, c) -> None:
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                self.dot(xx, yy, c)

    def hline(self, x: int, y: int, w: int, c) -> None:
        self.rect(x, y, w, 1, c)

    def vline(self, x: int, y: int, h: int, c) -> None:
        self.rect(x, y, 1, h, c)

    def outline(self, x: int, y: int, w: int, h: int, c) -> None:
        self.hline(x, y, w, c)
        self.hline(x, y + h - 1, w, c)
        self.vline(x, y, h, c)
        self.vline(x + w - 1, y, h, c)

    def checker(self, x: int, y: int, w: int, h: int, c, parity: int = 0) -> None:
        """Checkerboard dither of color c over the area (leaves other pixels)."""
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                if (xx + yy) % 2 == parity:
                    self.dot(xx, yy, c)

    def disc(self, cx: int, cy: int, r: int, c) -> None:
        """Filled pixel circle (integer midpoint-ish, reads round at small sizes)."""
        for yy in range(cy - r, cy + r + 1):
            for xx in range(cx - r, cx + r + 1):
                dx, dy = xx - cx, yy - cy
                if dx * dx + dy * dy <= r * r + max(0, r // 2):
                    self.dot(xx, yy, c)

    def paste(self, other: "Canvas", x: int, y: int) -> None:
        self.img.alpha_composite(other.img, (x, y))

    def save(self, rel_path: str, preview_scale: int = 4) -> None:
        """Write 1:1 PNG under public/sprites/ and a zoomed preview for review."""
        out = os.path.join(OUT_DIR, rel_path)
        os.makedirs(os.path.dirname(out), exist_ok=True)
        self.img.save(out)
        prev = os.path.join(PREVIEW_DIR, rel_path)
        os.makedirs(os.path.dirname(prev), exist_ok=True)
        self.img.resize(
            (self.w * preview_scale, self.h * preview_scale), Image.NEAREST
        ).save(prev)
