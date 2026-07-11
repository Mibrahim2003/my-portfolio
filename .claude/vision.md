# vision.md — Ibrahim's Portfolio

## What this is

A personal portfolio that is a place, not a document. The visitor lands inside a pixel-art scene — a rooftop in Peshawar — that lives on the visitor's actual local clock. The sky, light, and objects change through dawn, day, dusk, and night. Professional content (projects, GitHub stats, contact) is findable within ten seconds. Everything else — personality, taste, hobbies, humor — is hidden inside the scene as interactive secrets the visitor discovers by exploring.

The site should feel like visiting Ibrahim's world, not reading his resume.

## What this is NOT

- Not luxury minimalism / "Awwwards-core": no oversized serif hero type, no muted beige palettes, no smooth-scroll parallax, no "Creative Developer" tagline over a gradient.
- Not a template. If a section could appear on anyone else's portfolio unchanged, it doesn't belong here.
- Not corporate-polished. Handmade texture is a feature. Slight roughness is intentional.
- Not a gimmick collection. Every interactive element must reveal something true about Ibrahim. A minigame that says nothing about him is filler and gets cut.

## Aesthetic identity (the named influences)

1. **Pixel art / 16-bit retro** — SNES-era rendering: banded skies, chunky sprites, limited palettes, hard pixel edges (`image-rendering: pixelated`). No anti-aliasing, no gradients inside sprites.
2. **Cozy game aesthetic** — the warmth of Stardew Valley, A Short Hike, Night in the Woods. Gentle, inviting, a little melancholic at dusk. Softness lives here.
3. **Boyhood nostalgia (Peshawar edition)** — this is the masculine register: rooftops, kites, street cricket, chai, a dumbbell in the corner, cassette tapes, a telescope pointed at the sky. Warm and soft, but unmistakably a boy's world. Not aggressive, not "gamer RGB." Think Ghibli boyhood, localized.
4. **Indie web / handmade web** — the site is built and grown by one person, visibly. It has a heartbeat: new secrets get added over time, and the site says so.
5. **Discovery-driven design** — the site rewards curiosity. Nothing screams for attention; things wait to be found.

Tension to hold: professional credibility on the surface, personal soul underneath. A recruiter skimming for 30 seconds gets projects and stats. A curious person exploring for 10 minutes gets Ibrahim.

## The scene

One continuous rooftop scene, side view, occupying the full hero viewport.

**Fixed elements (always visible):**
- Rooftop floor with low boundary wall (Peshawar-style flat roof)
- City silhouette behind: low buildings, a minaret, distant hills
- Sky occupying the top ~60% — this is the time-of-day canvas
- Ibrahim's pixel avatar somewhere in the scene (idle animation: 2–3 frames)
- Stats HUD panel (game-style, monospace, bordered box): name, "level," commit count, streak, XP bar
- A small achievement counter in a corner: "Secrets found: 3 / 12"

**Time-of-day states (driven by visitor's real local time):**
- **Dawn (5–8am):** peach/amber banded sky, sun low, kites beginning to appear, avatar at the telescope packing up
- **Day (8am–5pm):** blue banded sky, full light, kites flying, laundry line, city awake
- **Dusk (5–8pm):** the signature state — orange/pink/violet bands, sun setting behind the minaret silhouette, windows lighting up one by one, chai steam from a cup on the wall
- **Night (8pm–5am):** deep blue/indigo, stars (twinkle animation), moon, city windows lit, avatar at the telescope, laptop glow

The story is Ibrahim's day, told by what's visible when. No text narration needed — the scene changing IS the story: mornings for the sky, days for building, nights for code and stars.

Manual override: a small sun/moon toggle lets visitors scrub through all four states (counts as a discoverable interaction itself).

## Surface layer (the 10-second content)

Visible without any discovery:
- Name, one-line identity ("AI student building things in Peshawar" — final wording Ibrahim's call, but plain and honest, no buzzwords)
- Project cards below or beside the scene, each with a pixel icon, one-line description, stack tags, and links (GitHub / live / paper). Projects: ORBITRACE, SafeWatch, Outlier, RepLog, ORBITVIEW — plus room to grow.
- Live GitHub stats in the HUD (real data, see technical-design.md)
- Contact / GitHub / LinkedIn links, styled as pixel signage in the scene or plain footer

## Hidden layer — the complete secrets list

Each secret = a clickable object in the scene → an interaction → a reveal about Ibrahim. Achievement unlocks on completion. Full scope (this is the complete site, not a wishlist):

1. **Telescope** → opens a live view of the actual night sky over the visitor's location right now (moon phase, visible planets, a few named bright stars). Fallback location: Peshawar. Reveal: astronomy is real to him, not decoration. (Reuses ORBITVIEW knowledge.)
2. **Chessboard on the rooftop table** → a playable daily puzzle (real puzzle, one per day). Solving it slides open a hidden shelf. Reveal: chess player returning to the game.
3. **Movie shelf** (unlocked by the chess puzzle) → favorite films as pixel-art posters; hovering gives a one-line "why I love this." Reveal: taste in film.
4. **Old TV set** → click to turn on, click again to flip channels; each channel is a favorite TV show rendered as a tiny pixel scene with a one-liner. Static/noise frames between channels. Reveal: taste in shows.
5. **Dumbbell in the corner** → shows current gym stats (lifts, streak) as a game stat card. Reveal: training is part of the routine.
6. **Kite** → click to grab the string; arrow keys / touch drag fly it for ~15 seconds against the sky, small wind physics, score = airtime. Reveal: Peshawar boyhood, pure play.
7. **Chai cup on the wall** → steam animation, click for a rotating line: a thought, a favorite quote, or an unpopular opinion (small curated pool, one random per click). Reveal: voice and humor.
8. **Arcade cabinet** → ORBITRACE teaser: a tiny top-down pixel F1 car doing laps on a mini circuit, with a "read the project" link. Reveal: the flagship project, presented as a toy.
9. **CCTV pole on a far building** → camera pans; clicking shows a mock detection overlay ("no fights detected, Peshawar is calm today") linking to SafeWatch. Reveal: the project with civic purpose, with humor.
10. **Notebook on the desk** → flips open to Outlier: the Zee markhor mascot, a mini GPA-dial animation, link to the app. Reveal: the product he's shipping.
11. **Radio / cassette player** → plays lo-fi or a track he actually loves (muted by default, explicit click to enable audio). Reveal: what he listens to while building.
12. **The moon (night only)** → clicking the moon at night flips the whole scene into a "star map mode" for a few seconds: constellations drawn over the sky with their names. Time-gated secret — only findable at night, which teaches visitors the site changes with time. Reveal: the site is alive.

**Likes / dislikes panel:** one of the secrets (chai cup or notebook back page) includes a plain two-column pixel note — "things I like / things I don't." Honest, specific, short. This is where "expressing myself completely" gets a direct home without becoming an About Me essay.

## Achievements system

- Every secret has a name and pixel badge (e.g. "Stargazer," "Grandmaster's Apprentice," "Kite Runner," "Channel Surfer").
- Counter always visible but quiet. Finding all secrets triggers a small celebration (confetti in pixel style + a final hidden message from Ibrahim to the visitor).
- Progress persists per browser.
- New secrets over time: the counter total growing from 12 to 13 is itself the announcement. A tiny "last secret added: <date>" line gives the site a heartbeat.

## Visual language rules

- **Palette:** limited, warm. Sky bands per time-of-day are the primary color story. Sprites use a constrained palette (~24–32 colors total across the site). Dusk oranges/violets are the signature.
- **Typography:** pixel font (e.g. a bitmap-style font) for HUD, labels, achievements. A clean readable font for project descriptions and any paragraph text — pixel fonts are for flavor, never for body copy.
- **Motion:** small, loopy, handmade. 2–4 frame sprite animations (steam, twinkle, kite bob, avatar idle). No smooth easing on scene elements — stepped animation keeps the pixel feel. Respect reduced-motion preferences.
- **Sound:** off by default, always. Tiny optional SFX (click blips, TV static, wind) behind an explicit toggle.
- **Softness + boyhood together:** softness comes from palette, dusk light, chai steam, gentle animation. Boyhood comes from the objects (kite, cricket bat leaning on the wall as set dressing, dumbbell, arcade). Neither is stated in words; both are felt.

## Content voice

- Plain, direct, a bit playful. No buzzwords, no "passionate about leveraging."
- Urdu allowed where natural (a sign in the scene, a chai-cup line). It signals place without excluding anyone.
- Every one-liner (movie posters, TV channels, chai quotes) is written by Ibrahim, not generated filler. The writing is part of the self-expression.

## Success criteria

- A recruiter finds projects + GitHub + contact in under 10 seconds without discovering a single secret.
- A curious visitor finds at least 2 secrets in the first 2 minutes without instructions.
- The site looks obviously different at day vs night — screenshots at both times should look like two related but distinct posters.
- Nothing in it could be mistaken for a template.
