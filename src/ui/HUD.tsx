import {
  levelFromCommits,
  useGithubStats,
  xpProgress,
} from '../systems/githubStats';

/**
 * Game-style stats panel (vision.md): name, level, commits, streak, XP bar.
 * Reads the build-time stats JSON — fake numbers until Phase 4's pipeline.
 */
export default function HUD() {
  const stats = useGithubStats();
  if (!stats) return null;

  const level = levelFromCommits(stats.totalCommits);
  const xp = Math.round(xpProgress(stats.totalCommits) * 100);

  return (
    <div className="absolute left-2 top-2 border-2 border-white/60 bg-black/50 p-2 font-mono text-xs text-white">
      <div className="flex items-baseline gap-2">
        <span className="font-bold">IBRAHIM</span>
        <span
          title="level = floor(sqrt(commits / 10)). Yes, really."
          className="text-amber-300"
        >
          LV {level}
        </span>
      </div>
      <div className="mt-1 text-white/80">
        commits {stats.totalCommits} · streak {stats.currentStreak}d
      </div>
      <div
        className="mt-1 h-2 w-36 border border-white/60"
        role="progressbar"
        aria-label="XP toward next level"
        aria-valuenow={xp}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="h-full bg-amber-300" style={{ width: `${xp}%` }} />
      </div>
      {stats.stub && (
        <div className="mt-1 text-[10px] text-white/40">sample data</div>
      )}
    </div>
  );
}
