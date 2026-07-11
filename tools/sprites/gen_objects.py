"""Interactive object sprites (registry hit-area sized), avatar, set dressing.

Craft rules: 1px dark outline (palette.OUTLINE), 3-value ramps with the
light source top-left, no anti-aliasing, silhouette first.
"""

from common import Canvas, hx
from palette import OUTLINE

O = OUTLINE


# ------------------------------------------------------------- objects ----

def dumbbell() -> None:
    c = Canvas(24, 24)
    steel, steel_hi, iron, iron_hi = hx("#6e7681"), hx("#9aa3ad"), hx("#3c4048"), hx("#565b66")
    # Plates (outer then inner pair), bar through the middle.
    for x, w, h, y in ((1, 4, 16, 4), (17, 4, 16, 4), (5, 3, 12, 6), (14, 3, 12, 6)):
        c.rect(x, y, w, h, iron)
        c.outline(x, y, w, h, O)
        c.vline(x + 1, y + 1, h - 2, iron_hi)
    c.rect(8, 10, 8, 4, steel)
    c.hline(8, 10, 8, steel_hi)
    c.hline(8, 13, 8, O)
    c.save("objects/dumbbell.png")


def tv() -> None:
    c = Canvas(28, 26)
    wood, wood_dk, wood_hi = hx("#6b4a35"), hx("#4d3526"), hx("#8a6247")
    screen, glint = hx("#242f3e"), hx("#46586e")
    c.vline(9, 0, 6, O)   # rabbit-ear antennas
    c.vline(10, 1, 5, O)
    c.vline(18, 1, 5, O)
    c.dot(17, 0, O)
    c.rect(1, 5, 26, 18, wood)
    c.outline(1, 5, 26, 18, O)
    c.hline(2, 6, 24, wood_hi)
    c.rect(4, 8, 15, 12, screen)
    c.outline(4, 8, 15, 12, O)
    c.vline(6, 10, 4, glint)
    c.vline(7, 10, 2, glint)
    for ky in (9, 13, 17):  # dials on the right panel
        c.rect(22, ky, 3, 2, wood_dk)
        c.dot(22, ky, wood_hi)
    c.rect(4, 23, 4, 3, wood_dk)  # feet
    c.rect(20, 23, 4, 3, wood_dk)
    c.save("objects/tv.png")


def arcade() -> None:
    c = Canvas(28, 40)
    body, body_dk, body_hi = hx("#7a3b4f"), hx("#5c2c3c"), hx("#96506a")
    screen, track = hx("#1c2440"), hx("#4a5a8c")
    marquee = hx("#ffcd75")
    c.rect(2, 0, 24, 40, body)
    c.outline(2, 0, 24, 40, O)
    c.vline(3, 1, 38, body_hi)
    c.vline(24, 1, 38, body_dk)
    c.rect(4, 2, 20, 5, body_dk)  # marquee box
    c.rect(6, 3, 16, 3, marquee)
    c.hline(2, 7, 24, O)
    c.rect(5, 9, 18, 13, screen)  # screen with a tiny circuit teaser
    c.outline(5, 9, 18, 13, O)
    c.hline(8, 13, 8, track)
    c.vline(15, 13, 5, track)
    c.hline(10, 17, 6, track)
    c.dot(9, 12, hx("#c94f4f"))  # the car
    c.hline(2, 22, 24, O)  # control deck
    c.rect(4, 23, 20, 5, body_hi)
    c.dot(9, 24, O)  # joystick
    c.vline(9, 22, 2, O)
    c.rect(15, 25, 2, 2, hx("#ffcd75"))  # buttons
    c.rect(19, 25, 2, 2, hx("#c94f4f"))
    c.hline(2, 28, 24, O)
    c.rect(4, 30, 20, 8, body_dk)  # cabinet front
    c.save("objects/arcade.png")


def radio() -> None:
    c = Canvas(26, 24)
    shell, shell_dk, shell_hi = hx("#8a6a4a"), hx("#6b5138"), hx("#a5825d")
    cream = hx("#d8cfc0")
    c.vline(22, 0, 8, O)  # antenna
    c.dot(23, 0, O)
    c.hline(8, 2, 10, O)  # handle
    c.vline(8, 2, 5, O)
    c.vline(17, 2, 5, O)
    c.rect(1, 7, 24, 15, shell)
    c.outline(1, 7, 24, 15, O)
    c.hline(2, 8, 22, shell_hi)
    for gy in range(10, 20, 2):  # speaker grille
        c.hline(3, gy, 7, shell_dk)
    c.rect(12, 10, 11, 6, cream)  # cassette window
    c.outline(12, 10, 11, 6, O)
    c.dot(14, 13, O)  # spools
    c.dot(20, 13, O)
    c.rect(12, 18, 3, 2, shell_dk)  # buttons
    c.rect(16, 18, 3, 2, shell_dk)
    c.rect(20, 18, 3, 2, shell_dk)
    c.save("objects/radio.png")


def chessboard() -> None:
    c = Canvas(32, 26)
    wood, wood_dk = hx("#7a5a3c"), hx("#5c4128")
    sq_l, sq_d = hx("#d8c49a"), hx("#8a5a34")
    # Board seen slightly from above, resting on a small table.
    c.rect(2, 2, 28, 12, sq_l)
    c.outline(2, 2, 28, 12, O)
    for row in range(3):
        for col in range(7):
            if (row + col) % 2 == 0:
                c.rect(3 + col * 4, 3 + row * 4, 4, 4, sq_d)
    c.rect(3, 3 + 8, 28 - 2, 2, sq_d)  # bottom row trim
    # Two pieces silhouetted above the board edge.
    c.rect(8, 0, 2, 3, O)
    c.dot(8, 0, hx("#f4f4f4"))
    c.rect(22, 0, 2, 3, O)
    # Table under the board.
    c.rect(4, 14, 24, 3, wood)
    c.hline(4, 14, 24, wood_dk)
    c.rect(6, 17, 3, 9, wood_dk)
    c.rect(23, 17, 3, 9, wood_dk)
    c.save("objects/chessboard.png")


def movie_shelf() -> None:
    c = Canvas(24, 30)
    wood, wood_dk, wood_hi = hx("#5a4632"), hx("#40311f"), hx("#75603f")
    c.rect(0, 0, 24, 30, wood)
    c.outline(0, 0, 24, 30, O)
    c.vline(1, 1, 28, wood_hi)
    for sy in (9, 19):
        c.hline(1, sy, 22, O)
        c.hline(1, sy + 1, 22, wood_dk)
    # Top shelf: film reels.
    for rx in (5, 12):
        c.disc(rx, 5, 3, hx("#565b66"))
        c.dot(rx, 5, O)
    c.rect(17, 2, 4, 6, hx("#8a3a3a"))
    # Middle shelf: tape spines.
    for i, col in enumerate(("#b13e53", "#3e6ab1", "#38b764", "#ffcd75")):
        c.rect(3 + i * 5, 12, 3, 6, hx(col))
        c.hline(3 + i * 5, 12, 3, O)
    # Bottom shelf: books leaning.
    c.rect(3, 22, 3, 6, hx("#6a5a8a"))
    c.rect(7, 23, 3, 5, hx("#b5763b"))
    c.rect(11, 22, 3, 6, hx("#4a7a5c"))
    c.rect(16, 24, 5, 4, hx("#8a6a4a"))  # one lying flat
    c.save("objects/movie-shelf.png")


def notebook() -> None:
    c = Canvas(26, 24)
    desk, desk_dk = hx("#8a6a4a"), hx("#6b5138")
    page, page_sh, ink = hx("#f0ead8"), hx("#cfc7ae"), hx("#5a6a8a")
    c.rect(0, 14, 26, 6, desk)  # desk top
    c.hline(0, 14, 26, desk_dk)
    c.rect(2, 20, 3, 4, desk_dk)
    c.rect(21, 20, 3, 4, desk_dk)
    # Open notebook on the desk.
    c.rect(3, 6, 20, 9, page)
    c.outline(3, 6, 20, 9, O)
    c.vline(13, 7, 7, page_sh)  # spine
    for ly in (8, 10, 12):
        c.hline(5, ly, 6, ink)
        c.hline(15, ly, 6, ink)
    # Zee the markhor doodle: tiny horned head on the right page.
    c.dot(19, 8, O)
    c.dot(21, 7, O)
    c.rect(19, 9, 3, 2, hx("#8a6a4a"))
    # Pencil beside it.
    c.hline(6, 16, 6, hx("#ffcd75"))
    c.dot(12, 16, O)
    c.save("objects/notebook.png")


def chai() -> None:
    c = Canvas(24, 26)
    cup, cup_sh, band = hx("#f0ead8"), hx("#cfc7ae"), hx("#b5763b")
    steam = hx("#e8e4f0")
    # Steam curls (static frame; animated pixels come in Phase 6).
    c.dot(10, 1, steam)
    c.dot(11, 2, steam)
    c.dot(10, 3, steam)
    c.dot(14, 2, steam)
    c.dot(13, 3, steam)
    c.dot(14, 4, steam)
    # Cup with a painted band and a handle.
    c.rect(6, 8, 12, 10, cup)
    c.outline(6, 8, 12, 10, O)
    c.vline(7, 9, 8, hx("#ffffff"))
    c.hline(7, 12, 10, band)
    c.rect(18, 10, 3, 5, O)
    c.rect(19, 11, 1, 3, cup)
    # Chai surface.
    c.hline(7, 9, 10, hx("#a5683a"))
    # Saucer.
    c.rect(4, 18, 16, 2, cup)
    c.outline(4, 18, 16, 2, O)
    c.hline(6, 20, 12, cup_sh)
    c.save("objects/chai.png")


def telescope() -> None:
    c = Canvas(28, 40)
    tube, tube_hi, leg = hx("#3b6a8a"), hx("#5a8fb3"), hx("#4d4438")
    # Tube pointing up-right at ~40 degrees, drawn as stepped 3px segments.
    for i in range(8):
        x = 6 + i * 2
        y = 22 - i * 2
        c.rect(x, y, 4, 3, tube)
        c.dot(x + 1, y, tube_hi)
    c.rect(22, 4, 4, 4, O)  # objective end cap
    c.rect(4, 24, 4, 3, O)  # eyepiece
    # Mount and tripod.
    c.rect(12, 22, 3, 4, O)
    c.vline(13, 26, 4, leg)
    for i in range(9):  # spread legs
        c.dot(13 - i, 26 + i, leg)
        c.dot(13 + i, 26 + i, leg)
        if i > 5:
            c.dot(13 - i, 27 + i, O)
            c.dot(13 + i, 27 + i, O)
    c.vline(13, 30, 9, leg)  # center leg
    c.save("objects/telescope.png")


def kite() -> None:
    c = Canvas(28, 26)
    red, red_dk, spar = hx("#c94f4f"), hx("#9c3535"), hx("#f0d7a0")
    # Diamond: verts (14,0) (26,9) (14,18) (2,9).
    for y in range(19):
        half = (9 * (9 - abs(y - 9))) // 9 + (3 if y in (8, 9, 10) else 0)
        half = min(half, 12)
        if half > 0:
            c.hline(14 - half, y, half * 2, red)
    for y in range(19):  # left half in shadow
        half = (9 * (9 - abs(y - 9))) // 9 + (3 if y in (8, 9, 10) else 0)
        half = min(half, 12)
        if half > 0:
            c.hline(14 - half, y, half, red_dk)
    c.vline(14, 0, 19, spar)  # spars
    c.hline(3, 9, 23, spar)
    # Tail with two bows.
    c.dot(14, 19, O)
    c.dot(13, 20, O)
    c.dot(14, 21, O)
    c.rect(12, 22, 2, 2, hx("#ffcd75"))
    c.dot(15, 24, O)
    c.rect(16, 24, 2, 2, hx("#38b764"))
    c.save("objects/kite.png")


def cctv() -> None:
    c = Canvas(26, 28)
    cam, cam_hi, pole = hx("#5a6a7a"), hx("#7d8fa1"), hx("#3c4048")
    # Camera housing angled down-left, on a short mast.
    c.rect(4, 3, 14, 7, cam)
    c.outline(4, 3, 14, 7, O)
    c.hline(5, 4, 12, cam_hi)
    c.rect(2, 5, 3, 4, O)  # lens hood
    c.dot(3, 6, hx("#1c2440"))
    c.dot(16, 4, hx("#c94f4f"))  # rec light
    c.rect(17, 5, 4, 2, cam)  # rear bracket to mast
    c.vline(20, 6, 21, pole)
    c.vline(21, 6, 21, O)
    c.rect(17, 26, 8, 2, pole)  # base plate on the building roof
    c.save("objects/cctv.png")


# ---------------------------------------------------------------- avatar --

def avatar() -> None:
    """16x24, two idle frames side by side (32x24): breathe + blink."""
    hair, skin, kurta, kurta_sh, shalwar, sandal = (
        hx("#241c2e"), hx("#c98f68"), hx("#7a9a8a"), hx("#5f7d6e"),
        hx("#e0d8c6"), hx("#5c4128"),
    )
    sheet = Canvas(32, 24)

    def frame(f: Canvas, breathe: int, blink: bool) -> None:
        # Head.
        f.rect(5, 1 + breathe, 7, 4, hair)
        f.rect(4, 2 + breathe, 9, 2, hair)
        f.rect(5, 4 + breathe, 7, 4, skin)
        if blink:
            f.hline(6, 6 + breathe, 2, hair)
            f.hline(9, 6 + breathe, 2, hair)
        else:
            f.dot(7, 6 + breathe, hair)
            f.dot(10, 6 + breathe, hair)
        # Kurta torso with arms.
        f.rect(4, 8 + breathe, 9, 8, kurta)
        f.vline(4, 8 + breathe, 8, kurta_sh)
        f.rect(3, 9 + breathe, 2, 6, kurta)
        f.rect(12, 9 + breathe, 2, 6, kurta)
        f.rect(3, 15 + breathe, 2, 2, skin)  # hands
        f.rect(12, 15 + breathe, 2, 2, skin)
        # Shalwar.
        f.rect(5, 16, 3, 6, shalwar)
        f.rect(9, 16, 3, 6, shalwar)
        # Sandals.
        f.rect(4, 22, 4, 2, sandal)
        f.rect(9, 22, 4, 2, sandal)

    f1 = Canvas(16, 24)
    frame(f1, 0, False)
    f2 = Canvas(16, 24)
    frame(f2, 1, True)
    sheet.paste(f1, 0, 0)
    sheet.paste(f2, 16, 0)
    sheet.save("avatar/avatar-idle.png")


# ----------------------------------------------------------- dressing ----

def water_tank() -> None:
    c = Canvas(26, 32)
    body, body_hi, body_sh, frame = hx("#9aa8b0"), hx("#c2ccd1"), hx("#6e7d86"), hx("#4d4438")
    c.rect(3, 4, 20, 18, body)
    c.outline(3, 4, 20, 18, O)
    c.rect(5, 2, 16, 2, body)  # domed lid
    c.hline(5, 2, 16, O)
    c.vline(5, 5, 16, body_hi)
    c.vline(6, 5, 12, body_hi)
    c.vline(21, 5, 16, body_sh)
    c.hline(4, 12, 18, body_sh)  # weld seam
    # Stand.
    c.rect(3, 22, 20, 2, frame)
    c.vline(5, 24, 7, frame)
    c.vline(20, 24, 7, frame)
    c.hline(5, 28, 16, frame)
    c.rect(3, 30, 5, 2, O)
    c.rect(18, 30, 5, 2, O)
    c.save("dressing/water-tank.png")


def cricket_bat() -> None:
    c = Canvas(10, 24)
    blade, blade_hi, grip = hx("#d8b880"), hx("#ecd3a3"), hx("#8a3a3a")
    c.rect(4, 0, 2, 7, grip)  # handle
    c.rect(2, 7, 6, 15, blade)
    c.outline(2, 7, 6, 15, O)
    c.vline(3, 8, 13, blade_hi)
    c.hline(3, 21, 4, O)
    c.save("dressing/cricket-bat.png")


def plant() -> None:
    c = Canvas(16, 16)
    pot, pot_hi, leaf, leaf_dk = hx("#b5763b"), hx("#d19354"), hx("#38b764"), hx("#265c42")
    for x, y in ((7, 1), (5, 2), (9, 2), (3, 4), (7, 3), (11, 4), (5, 5), (9, 5)):
        c.dot(x, y, leaf)
        c.dot(x + 1, y + 1, leaf_dk)
    c.vline(7, 4, 5, leaf_dk)  # stem
    c.rect(4, 9, 8, 2, pot)  # rim
    c.outline(4, 9, 8, 2, O)
    c.rect(5, 11, 6, 4, pot)
    c.outline(5, 11, 6, 4, O)
    c.vline(6, 11, 3, pot_hi)
    c.save("dressing/plant.png")


def clothesline() -> None:
    """Day/dawn set dressing: two poles, a sagging line, three garments."""
    c = Canvas(76, 26)
    pole, rope = hx("#4d4438"), hx("#d8cfc0")
    c.vline(1, 0, 24, pole)
    c.vline(74, 0, 24, pole)
    c.rect(0, 24, 4, 2, O)
    c.rect(72, 24, 4, 2, O)
    # Sagging line: 1px dip in the middle.
    c.hline(2, 2, 24, rope)
    c.hline(26, 3, 24, rope)
    c.hline(50, 2, 24, rope)
    # Kurta.
    c.rect(8, 3, 8, 8, hx("#7a9a8a"))
    c.rect(6, 4, 2, 4, hx("#7a9a8a"))
    c.rect(16, 4, 2, 4, hx("#5f7d6e"))
    # Shalwar hanging by the waist.
    c.rect(30, 4, 7, 4, hx("#e0d8c6"))
    c.rect(30, 8, 3, 6, hx("#e0d8c6"))
    c.rect(34, 8, 3, 6, hx("#cfc7ae"))
    # Dupatta / cloth.
    c.rect(54, 3, 9, 7, hx("#b34a6e"))
    c.vline(54, 3, 7, hx("#8a3a56"))
    c.save("dressing/clothesline.png")


ALL = [
    dumbbell, tv, arcade, radio, chessboard, movie_shelf, notebook, chai,
    telescope, kite, cctv, avatar, water_tank, cricket_bat, plant, clothesline,
]

if __name__ == "__main__":
    for fn in ALL:
        fn()
    print(f"{len(ALL)} object sprites done")
