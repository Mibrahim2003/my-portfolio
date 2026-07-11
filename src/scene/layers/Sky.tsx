import { useTimeOfDay } from '../../systems/timeOfDay';

/**
 * Banded sky — three hard-edged horizontal bands driven by the phase palette.
 * Sun/moon live here so the dusk sun can set behind the city silhouette.
 */
export default function Sky() {
  const phase = useTimeOfDay((s) => s.phase);

  // Placeholder sun/moon positions per phase (logical px).
  const body =
    phase === 'dawn'
      ? { x: 64, y: 122, color: '#ffd766' }
      : phase === 'day'
        ? { x: 240, y: 28, color: '#ffe38a' }
        : phase === 'dusk'
          ? { x: 328, y: 118, color: '#ff9d4d' }
          : { x: 380, y: 36, color: '#e8e8f0' };

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div
        className="absolute inset-x-0"
        style={{ top: 0, height: 70, background: 'var(--sky-1)' }}
      />
      <div
        className="absolute inset-x-0"
        style={{ top: 70, height: 60, background: 'var(--sky-2)' }}
      />
      <div
        className="absolute inset-x-0"
        style={{ top: 130, bottom: 0, background: 'var(--sky-3)' }}
      />
      {/* Sun or moon — square placeholder until sprites land */}
      <div
        className="absolute"
        style={{
          left: body.x,
          top: body.y,
          width: 20,
          height: 20,
          background: body.color,
        }}
      />
    </div>
  );
}
