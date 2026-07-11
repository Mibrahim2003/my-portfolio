import { useEffect, useState } from 'react';

export interface GithubStats {
  generatedAt: string;
  year: number;
  totalCommits: number;
  currentStreak: number;
  longestStreak: number;
  topLanguages: string[];
  /** True until the Phase 4 CI pipeline replaces the stub. */
  stub?: boolean;
}

/**
 * Tongue-in-cheek level formula (technical-design.md §5) — documented in
 * the HUD tooltip. level = floor(sqrt(totalCommits / 10)).
 */
export function levelFromCommits(totalCommits: number): number {
  return Math.floor(Math.sqrt(Math.max(0, totalCommits) / 10));
}

/** Progress (0..1) from the current level's floor to the next level. */
export function xpProgress(totalCommits: number): number {
  const level = levelFromCommits(totalCommits);
  const floor = 10 * level * level;
  const ceil = 10 * (level + 1) * (level + 1);
  return (Math.max(0, totalCommits) - floor) / (ceil - floor);
}

/** Loads the build-time stats JSON. Null while loading or on failure. */
export function useGithubStats(): GithubStats | null {
  const [stats, setStats] = useState<GithubStats | null>(null);
  useEffect(() => {
    let alive = true;
    fetch(`${import.meta.env.BASE_URL}data/github-stats.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (alive && data) setStats(data as GithubStats);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return stats;
}
