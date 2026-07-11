import { SCENE_OBJECTS } from '../registry';
import { useTimeOfDay } from '../../systems/timeOfDay';
import { canOpen, useAchievements } from '../../systems/achievements';
import { useSecretUi } from '../../systems/secrets';

/**
 * Interactive object layer. Renders the registry as keyboard-focusable
 * buttons — flat placeholder colors until sprites land (Phase 2 art pass).
 * Chain-locked secrets render as a dim "?" until their parent is found.
 */
export default function Objects() {
  const phase = useTimeOfDay((s) => s.phase);
  const found = useAchievements((s) => s.found);
  const open = useSecretUi((s) => s.open);

  // Placeholder avatar: at the telescope corner at night/dawn, mid-roof otherwise.
  const avatarX = phase === 'night' || phase === 'dawn' ? 396 : 96;

  return (
    <div className="absolute inset-0">
      {/* Avatar (not interactive) — 16×24 placeholder, idle frames later */}
      <div
        className="absolute"
        style={{
          left: avatarX,
          top: 186,
          width: 16,
          height: 24,
          background: '#c98f68',
        }}
        aria-hidden="true"
      />
      {SCENE_OBJECTS.filter((o) => !o.phases || o.phases.includes(phase)).map(
        (o) => {
          const locked = o.secret ? !canOpen(o.secret, found) : false;
          return (
            <button
              key={o.id}
              type="button"
              aria-label={locked ? 'A locked shelf — something opens it' : o.ariaLabel}
              className="absolute cursor-pointer font-mono text-[10px] leading-none text-white/70"
              style={{
                left: o.pos.x,
                top: o.pos.y,
                width: o.hitArea.w,
                height: o.hitArea.h,
                background: locked
                  ? 'rgba(255,255,255,0.15)'
                  : o.placeholder ?? 'transparent',
              }}
              onClick={() => {
                if (o.secret && !locked) open(o.secret.id);
              }}
            >
              {locked ? '?' : ''}
            </button>
          );
        },
      )}
    </div>
  );
}
