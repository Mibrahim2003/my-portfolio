"""Regenerate every sprite PNG: `npm run sprites`.

Outputs 1:1 assets to public/sprites/ and zoomed previews to
tools/sprites/preview/ (previews are gitignored review aids).
"""

import gen_scene
import gen_objects

if __name__ == "__main__":
    gen_scene.gen_sky()
    gen_scene.gen_skyline()
    gen_scene.gen_rooftop()
    gen_scene.gen_celestial()
    for fn in gen_objects.ALL:
        fn()
    print("all sprites regenerated")
