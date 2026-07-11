import { useEffect, useRef } from 'react';
import { useTimeOfDay } from '../../systems/timeOfDay';

// Deterministic hash — linear formulas produce visible lattice lines.
function hash(i: number, salt: number): number {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

// Fixed star field (logical px) — stable across renders, redrawn per mount.
const STARS: Array<[number, number]> = Array.from({ length: 42 }, (_, i) => [
  Math.floor(hash(i, 1) * 480),
  Math.floor(hash(i, 2) * 172) + 4,
]);

/**
 * Canvas star layer. Night only for now; twinkle animation comes in the
 * polish phase (and must respect prefers-reduced-motion).
 */
export default function Stars() {
  const phase = useTimeOfDay((s) => s.phase);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || phase !== 'night') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#e8e8f0';
    for (const [x, y] of STARS) ctx.fillRect(x, y, 1, 1);
  }, [phase]);

  if (phase !== 'night') return null;

  return (
    <canvas
      ref={ref}
      width={480}
      height={180}
      className="absolute left-0 top-0"
      aria-hidden="true"
    />
  );
}
