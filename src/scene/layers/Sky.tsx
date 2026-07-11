import { useTimeOfDay } from '../../systems/timeOfDay';
import { spriteUrl } from '../sprites';

/**
 * Banded sky sprite (per-phase PNG, dithered joins) plus the sun/moon.
 * They live here so the dusk sun can set behind the city silhouette.
 */
const BODY = {
  dawn: { src: 'celestial/sun-dawn.png', x: 64, y: 122, size: 20 },
  day: { src: 'celestial/sun-day.png', x: 240, y: 28, size: 20 },
  dusk: { src: 'celestial/sun-dusk.png', x: 314, y: 128, size: 24 },
  night: { src: 'celestial/moon.png', x: 380, y: 36, size: 20 },
} as const;

export default function Sky() {
  const phase = useTimeOfDay((s) => s.phase);
  const body = BODY[phase];

  return (
    <div className="absolute inset-0 pixelated" aria-hidden="true">
      <img
        src={spriteUrl(`sprites/sky/sky-${phase}.png`)}
        alt=""
        width={480}
        height={200}
        draggable={false}
        className="absolute left-0 top-0"
      />
      <img
        src={spriteUrl(`sprites/${body.src}`)}
        alt=""
        width={body.size}
        height={body.size}
        draggable={false}
        className="absolute"
        style={{ left: body.x, top: body.y }}
      />
    </div>
  );
}
