# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Read `.claude/vision.md` (what and why) and `.claude/technical-design.md` (how, incl. the phased plan in §13) before implementing anything. This file is the short rule sheet.

## Commands

```
npm run dev          # Vite dev server (http://localhost:5173)
npm run typecheck    # tsc -b --noEmit
npm test             # vitest run (all tests)
npx vitest run src/systems/timeOfDay.test.ts   # single test file
npm run build        # tsc -b && vite build → dist/
```

Before marking any task done: `npm run typecheck && npm test && npm run build`. Plus `npm run validate:content` once the content schema exists (Phase 5+).

Browser verification (no Playwright browsers installed): drive headless Edge via `playwright-core` — `chromium.launch({ channel: 'msedge', headless: true })` in a Node script, import from the project's `node_modules` by absolute `file:///` URL if the script lives outside the repo. Screenshot all four phases via the Dawn/Day/Dusk/Night toggle buttons.

## Architecture

Static site, no backend, no client-side tokens ever. Deployed via GitHub Pages (`deploy.yml`); `VITE_BASE` env var controls the Vite `base` path.

### Scene engine

- Logical canvas is **480×270 px**. `Scene.tsx` computes an integer scale factor (`scene/scale.ts`), sizes a wrapper to `480k×270k`, and renders a 480×270 div with `transform: scale(k)` — children position in logical px and never know about screen px. `useScale()` (context) exposes `k` for canvas overlays. Fractional scaling only below 480px viewport width.
- Layer z-order (absolutely positioned, in `scene/layers/`): Sky → Stars (canvas, night only) → CitySilhouette → Rooftop → Objects → Foreground. Scene geometry: back wall y 192–210, roof floor y 210–270, horizon y 200.
- **Time of day** (`systems/timeOfDay.ts`): zustand store, phase from visitor's clock (dawn 5–8, day 8–17, dusk 17–20, night 20–5), re-checked per minute; manual override via `ui/PhaseToggle`. The phase sets a `phase-<name>` class on the scene root; each class swaps the full CSS custom-property palette (`--sky-1..3`, `--light`, `--window-glow`, `--silhouette`, `--rooftop*`) defined in `src/index.css`. Layers style with `var(...)` and re-render off the store.

### The object registry (law)

Every interactive scene object is a `SceneObject` entry in `src/scene/registry.ts` — position, hit area (min 24×24 logical px), optional `phases` visibility, optional `SecretDef`. Never hardwire a secret into `Scene.tsx` or a layer.

Secret flow: `Objects` layer renders registry entries as `<button>`s → click calls `useSecretUi.open(id)` → `ui/SecretModal` (focus trap, Esc, backdrop close) lazy-loads the component from `src/secrets/<name>/index.tsx` (one folder = one chunk) → component calls `onUnlock()` → `useAchievements.unlock(id)` (idempotent, persisted to localStorage) → toast + counter update. Chain gating: `SecretDef.unlockedBy` + `canOpen()` (e.g. movieShelf requires chess); locked objects render as a dim "?".

Adding secret #13 = one registry entry + one folder under `src/secrets/` + content. `SECRETS` and the counter total derive from the registry; update `LAST_SECRET_ADDED`.

Registry invariants are enforced by `src/scene/registry.test.ts` (unique ids, hit-area minimums, in-bounds, no same-phase overlaps, valid `unlockedBy`).

### Data

- `public/data/github-stats.json` — written by CI nightly (`stats.yml`, Phase 4); currently a stub with `"stub": true`, which the HUD surfaces as "sample data". Level formula: `floor(sqrt(commits/10))` (`systems/githubStats.ts`).
- `public/data/content.json` (Phase 5+) — all personal content (movies, shows, chai lines, likes/dislikes, lifts). Editing content never touches code.
- Project cards: `src/surface/projects.ts`. One-liners are Ibrahim's own words — never generate filler copy for them.

## Non-negotiable rules

1. **Pixel discipline.** Integer scaling, `image-rendering: pixelated` on sprites, no gradients/anti-aliasing inside sprites, stepped animations (`steps()`), never smooth easing on scene elements.
2. **Respect `prefers-reduced-motion`** — every loop gets a static fallback; secrets remain reachable.
3. **Accessibility:** scene objects are real `<button>`s with `aria-label`s; modals trap focus and close on Esc; HUD contrast ≥ 4.5:1 in all four phases.
4. **Performance budget (hard):** initial JS < 150KB gzipped; every secret stays a `React.lazy` chunk; canvas loops pause on `document.hidden`.
5. **Sound off by default.** Audio only after an explicit user click.

## Commit style

Conventional Commits (`feat:`, `fix:`, `chore:`...), subject ≤ 50 chars.
