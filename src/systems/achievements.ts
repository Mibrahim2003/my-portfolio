import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { SecretDef, SecretId } from '../scene/registry';

interface AchievementsState {
  /** secretId → unlock timestamp (ms). Persisted per browser. */
  found: Partial<Record<SecretId, number>>;
  /** Most recent unlock — drives the toast. Not persisted. */
  lastUnlocked: SecretId | null;
  unlock: (id: SecretId) => void;
  dismissToast: () => void;
}

export const useAchievements = create<AchievementsState>()(
  persist(
    (set, get) => ({
      found: {},
      lastUnlocked: null,
      unlock: (id) => {
        if (get().found[id] !== undefined) return; // already found — idempotent
        set((s) => ({
          found: { ...s.found, [id]: Date.now() },
          lastUnlocked: id,
        }));
      },
      dismissToast: () => set({ lastUnlocked: null }),
    }),
    {
      name: 'portfolio-achievements',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ found: s.found }),
    },
  ),
);

/** Chain gating: a secret with unlockedBy needs its parent found first. */
export function canOpen(
  def: SecretDef,
  found: Partial<Record<SecretId, number>>,
): boolean {
  return !def.unlockedBy || found[def.unlockedBy] !== undefined;
}
