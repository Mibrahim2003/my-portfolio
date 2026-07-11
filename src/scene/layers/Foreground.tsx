import { useTimeOfDay } from '../../systems/timeOfDay';
import type { Phase } from '../../systems/timeOfDay';
import { spriteUrl } from '../sprites';

/**
 * Set dressing — non-interactive props that sell the rooftop (Phase 2 art).
 * Decorative only, so the whole layer ignores pointer events; interactive
 * objects stay in the registry (CLAUDE.md law).
 */
const DRESSING: Array<{
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  phases?: Phase[];
}> = [
  { src: 'sprites/dressing/water-tank.png', x: 360, y: 194, w: 26, h: 32 },
  { src: 'sprites/dressing/cricket-bat.png', x: 46, y: 198, w: 10, h: 24 },
  { src: 'sprites/dressing/plant.png', x: 458, y: 248, w: 16, h: 16 },
  {
    src: 'sprites/dressing/clothesline.png',
    x: 140,
    y: 206,
    w: 76,
    h: 26,
    phases: ['dawn', 'day'],
  },
];

export default function Foreground() {
  const phase = useTimeOfDay((s) => s.phase);

  return (
    <div
      className="pointer-events-none absolute inset-0 pixelated"
      aria-hidden="true"
    >
      {DRESSING.filter((d) => !d.phases || d.phases.includes(phase)).map(
        (d) => (
          <img
            key={d.src}
            src={spriteUrl(d.src)}
            alt=""
            width={d.w}
            height={d.h}
            draggable={false}
            className="absolute"
            style={{ left: d.x, top: d.y }}
          />
        ),
      )}
    </div>
  );
}
