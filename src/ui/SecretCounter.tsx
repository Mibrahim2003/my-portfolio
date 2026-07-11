import { SECRETS } from '../scene/registry';
import { useAchievements } from '../systems/achievements';

/** Quiet, always-visible progress (vision.md): "Secrets found: 3 / 12". */
export default function SecretCounter() {
  const found = useAchievements((s) => s.found);
  const count = Object.keys(found).length;

  return (
    <div className="absolute bottom-2 right-2 border border-white/40 bg-black/50 px-2 py-1 font-mono text-xs text-white/80">
      Secrets found: {count} / {SECRETS.length}
    </div>
  );
}
