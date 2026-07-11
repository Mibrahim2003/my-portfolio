import { useEffect } from 'react';
import { SECRETS } from '../scene/registry';
import { useAchievements } from '../systems/achievements';

/** Pixel badge slide-in on unlock; auto-dismisses. Confetti waits for Phase 6. */
export default function AchievementToast() {
  const lastUnlocked = useAchievements((s) => s.lastUnlocked);
  const dismissToast = useAchievements((s) => s.dismissToast);

  useEffect(() => {
    if (!lastUnlocked) return;
    const id = setTimeout(dismissToast, 3500);
    return () => clearTimeout(id);
  }, [lastUnlocked, dismissToast]);

  if (!lastUnlocked) return null;
  const def = SECRETS.find((s) => s.id === lastUnlocked);
  if (!def) return null;

  return (
    <div
      role="status"
      className="fixed left-1/2 top-4 z-[60] -translate-x-1/2 border-2 border-white/80 bg-[#1c1830] px-4 py-2 font-mono text-sm text-white shadow-[4px_4px_0_rgba(0,0,0,0.5)]"
    >
      <span aria-hidden="true">{def.achievement.badge} </span>
      Achievement: {def.achievement.name}
    </div>
  );
}
