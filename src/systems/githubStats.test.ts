import { describe, expect, it } from 'vitest';
import { levelFromCommits, xpProgress } from './githubStats';

describe('levelFromCommits', () => {
  it('follows floor(sqrt(commits / 10))', () => {
    expect(levelFromCommits(0)).toBe(0);
    expect(levelFromCommits(9)).toBe(0);
    expect(levelFromCommits(10)).toBe(1);
    expect(levelFromCommits(39)).toBe(1);
    expect(levelFromCommits(40)).toBe(2);
    expect(levelFromCommits(847)).toBe(9);
    expect(levelFromCommits(1000)).toBe(10);
  });

  it('clamps negatives to level 0', () => {
    expect(levelFromCommits(-5)).toBe(0);
  });
});

describe('xpProgress', () => {
  it('is 0 at a level floor and approaches 1 before the next', () => {
    expect(xpProgress(40)).toBe(0); // exactly level 2
    expect(xpProgress(89)).toBeCloseTo(49 / 50); // one shy of level 3 (90)
  });

  it('stays within [0, 1)', () => {
    for (const c of [0, 5, 10, 123, 847, 4321]) {
      const p = xpProgress(c);
      expect(p).toBeGreaterThanOrEqual(0);
      expect(p).toBeLessThan(1);
    }
  });
});
