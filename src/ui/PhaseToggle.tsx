import { PHASES, useTimeOfDay } from '../systems/timeOfDay';

const LABELS: Record<string, string> = {
  dawn: 'Dawn',
  day: 'Day',
  dusk: 'Dusk',
  night: 'Night',
};

/**
 * Manual time-of-day override (vision.md: the sun/moon toggle is itself a
 * discoverable interaction). Plain buttons for Phase 1; pixel styling later.
 */
export default function PhaseToggle() {
  const { phase, mode, setManualPhase, setAuto } = useTimeOfDay();

  return (
    <div
      className="absolute right-2 top-2 flex items-center gap-1 rounded-sm border border-white/30 bg-black/40 p-1 font-mono text-xs"
      role="group"
      aria-label="Time of day"
    >
      {PHASES.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => setManualPhase(p)}
          aria-pressed={phase === p && mode === 'manual'}
          className={`px-1.5 py-0.5 ${
            phase === p ? 'bg-white/90 text-black' : 'text-white/80 hover:bg-white/20'
          }`}
        >
          {LABELS[p]}
        </button>
      ))}
      <button
        type="button"
        onClick={setAuto}
        aria-pressed={mode === 'auto'}
        className={`px-1.5 py-0.5 ${
          mode === 'auto' ? 'bg-white/90 text-black' : 'text-white/80 hover:bg-white/20'
        }`}
        title="Follow your local clock"
      >
        Auto
      </button>
    </div>
  );
}
