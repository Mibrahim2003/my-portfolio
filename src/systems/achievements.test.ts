import { beforeEach, describe, expect, it, vi } from 'vitest';

// zustand persist reads localStorage at store creation — stub before import.
const backing: Record<string, string> = {};
vi.stubGlobal('localStorage', {
  getItem: (k: string) => backing[k] ?? null,
  setItem: (k: string, v: string) => {
    backing[k] = v;
  },
  removeItem: (k: string) => {
    delete backing[k];
  },
});

const { canOpen, useAchievements } = await import('./achievements');
const { SECRETS } = await import('../scene/registry');

beforeEach(() => {
  useAchievements.setState({ found: {}, lastUnlocked: null });
});

describe('achievements store', () => {
  it('unlock records a timestamp and sets the toast', () => {
    useAchievements.getState().unlock('chai');
    const s = useAchievements.getState();
    expect(s.found.chai).toBeTypeOf('number');
    expect(s.lastUnlocked).toBe('chai');
  });

  it('unlock is idempotent — second call keeps the first timestamp', () => {
    useAchievements.getState().unlock('chai');
    const first = useAchievements.getState().found.chai;
    useAchievements.getState().dismissToast();
    useAchievements.getState().unlock('chai');
    expect(useAchievements.getState().found.chai).toBe(first);
    expect(useAchievements.getState().lastUnlocked).toBeNull();
  });

  it('persists found to localStorage', () => {
    useAchievements.getState().unlock('tv');
    const raw = backing['portfolio-achievements'];
    expect(raw).toBeDefined();
    expect(JSON.parse(raw).state.found.tv).toBeTypeOf('number');
  });
});

describe('unlock chain', () => {
  const movieShelf = SECRETS.find((s) => s.id === 'movieShelf')!;
  const chai = SECRETS.find((s) => s.id === 'chai')!;

  it('movieShelf is locked until chess is found', () => {
    expect(canOpen(movieShelf, {})).toBe(false);
    expect(canOpen(movieShelf, { chess: 123 })).toBe(true);
  });

  it('un-gated secrets are always openable', () => {
    expect(canOpen(chai, {})).toBe(true);
  });
});
