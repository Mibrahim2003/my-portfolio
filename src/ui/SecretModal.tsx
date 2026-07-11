import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  type ComponentType,
  type LazyExoticComponent,
} from 'react';
import {
  SECRETS,
  type SecretId,
  type SecretProps,
} from '../scene/registry';
import { useSecretUi } from '../systems/secrets';
import { useAchievements } from '../systems/achievements';

// Stable lazy components — created once per module load, never per render.
const LAZY: ReadonlyMap<
  SecretId,
  LazyExoticComponent<ComponentType<SecretProps>>
> = new Map(SECRETS.map((s) => [s.id, lazy(s.loader)]));

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Shared modal shell for secrets, styled as a pixel dialog box.
 * Traps focus, closes on Esc and backdrop click (technical-design.md §10).
 */
export default function SecretModal() {
  const openId = useSecretUi((s) => s.openId);
  const close = useSecretUi((s) => s.close);
  const unlock = useAchievements((s) => s.unlock);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openId) return;
    const panel = panelRef.current;
    panel?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const focusables = panel.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [openId, close]);

  if (!openId) return null;
  const def = SECRETS.find((s) => s.id === openId);
  const Body = def ? LAZY.get(def.id) : undefined;
  if (!def || !Body) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={close}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={def.achievement.name}
        tabIndex={-1}
        className="w-full max-w-md border-4 border-double border-white/80 bg-[#1c1830] p-5 text-white shadow-[6px_6px_0_rgba(0,0,0,0.5)] outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between gap-2">
          <span className="font-mono text-xs text-white/40">
            {def.achievement.badge} secret
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="border border-white/40 px-2 font-mono text-sm hover:bg-white/20"
          >
            ×
          </button>
        </div>
        <Suspense
          fallback={<p className="font-mono text-sm text-white/50">loading…</p>}
        >
          <Body onUnlock={() => unlock(def.id)} onClose={close} />
        </Suspense>
      </div>
    </div>
  );
}
