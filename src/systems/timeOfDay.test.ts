import { describe, expect, it } from 'vitest';
import { phaseForHour, useTimeOfDay } from './timeOfDay';

describe('phaseForHour', () => {
  it('maps each boundary to the correct phase', () => {
    expect(phaseForHour(0)).toBe('night');
    expect(phaseForHour(4)).toBe('night');
    expect(phaseForHour(5)).toBe('dawn');
    expect(phaseForHour(7)).toBe('dawn');
    expect(phaseForHour(8)).toBe('day');
    expect(phaseForHour(16)).toBe('day');
    expect(phaseForHour(17)).toBe('dusk');
    expect(phaseForHour(19)).toBe('dusk');
    expect(phaseForHour(20)).toBe('night');
    expect(phaseForHour(23)).toBe('night');
  });
});

describe('useTimeOfDay store', () => {
  it('manual override sets phase and mode without touching the clock', () => {
    useTimeOfDay.getState().setManualPhase('dusk');
    expect(useTimeOfDay.getState().phase).toBe('dusk');
    expect(useTimeOfDay.getState().mode).toBe('manual');
  });

  it('syncWithClock is a no-op in manual mode', () => {
    useTimeOfDay.getState().setManualPhase('dusk');
    useTimeOfDay.getState().syncWithClock();
    expect(useTimeOfDay.getState().phase).toBe('dusk');
  });

  it('setAuto returns to the real clock phase', () => {
    useTimeOfDay.getState().setManualPhase('dusk');
    useTimeOfDay.getState().setAuto();
    const state = useTimeOfDay.getState();
    expect(state.mode).toBe('auto');
    expect(state.phase).toBe(phaseForHour(new Date().getHours()));
  });
});
