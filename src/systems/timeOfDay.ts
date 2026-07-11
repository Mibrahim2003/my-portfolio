import { create } from 'zustand';

export type Phase = 'dawn' | 'day' | 'dusk' | 'night';

export const PHASES: readonly Phase[] = ['dawn', 'day', 'dusk', 'night'];

/**
 * Fixed hour windows (technical-design.md §3):
 * dawn 5–8, day 8–17, dusk 17–20, night 20–5.
 * Later refinement: suncalc sunrise/sunset when geolocation is granted.
 */
export function phaseForHour(hour: number): Phase {
  if (hour >= 5 && hour < 8) return 'dawn';
  if (hour >= 8 && hour < 17) return 'day';
  if (hour >= 17 && hour < 20) return 'dusk';
  return 'night';
}

export type TimeMode = 'auto' | 'manual';

interface TimeOfDayState {
  phase: Phase;
  mode: TimeMode;
  /** Manual override from the sun/moon toggle — leaves the clock alone. */
  setManualPhase: (phase: Phase) => void;
  /** Back to the visitor's real local time. */
  setAuto: () => void;
  /** Re-check the clock; no-op while in manual mode. */
  syncWithClock: () => void;
}

export const useTimeOfDay = create<TimeOfDayState>((set, get) => ({
  phase: phaseForHour(new Date().getHours()),
  mode: 'auto',
  setManualPhase: (phase) => set({ phase, mode: 'manual' }),
  setAuto: () =>
    set({ mode: 'auto', phase: phaseForHour(new Date().getHours()) }),
  syncWithClock: () => {
    const { mode, phase } = get();
    if (mode !== 'auto') return;
    const next = phaseForHour(new Date().getHours());
    if (next !== phase) set({ phase: next });
  },
}));

/** Starts the once-a-minute clock re-check. Returns a cleanup function. */
export function startClock(): () => void {
  const id = setInterval(() => useTimeOfDay.getState().syncWithClock(), 60_000);
  return () => clearInterval(id);
}
