import { SCENE_OBJECTS } from '../registry';
import { useTimeOfDay } from '../../systems/timeOfDay';
import { canOpen, useAchievements } from '../../systems/achievements';
import { useSecretUi } from '../../systems/secrets';
import { spriteUrl } from '../sprites';

/**
 * Interactive object layer. Renders the registry as keyboard-focusable
 * buttons showing their sprites (sprite size == hit area by design).
 * Chain-locked secrets render as a dim "?" until their parent is found.
 */
export default function Objects() {
  const phase = useTimeOfDay((s) => s.phase);
  const found = useAchievements((s) => s.found);
  const open = useSecretUi((s) => s.open);

  // Avatar: at the telescope corner at night/dawn, mid-roof otherwise.
  const avatarX = phase === 'night' || phase === 'dawn' ? 396 : 88;

  return (
    <div className="absolute inset-0 pixelated">
      {/* Avatar (not interactive) — 2-frame idle via steps() on the sheet */}
      <div
        className="avatar-idle absolute"
        style={{
          left: avatarX,
          top: 208,
          width: 16,
          height: 24,
          backgroundImage: `url(${spriteUrl('sprites/avatar/avatar-idle.png')})`,
        }}
        aria-hidden="true"
      />
      {SCENE_OBJECTS.filter((o) => !o.phases || o.phases.includes(phase)).map(
        (o) => {
          const locked = o.secret ? !canOpen(o.secret, found) : false;
          const showSprite = !locked && o.placeholder !== undefined;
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
                background: locked ? 'rgba(16,13,26,0.55)' : 'transparent',
                border: locked ? '1px solid rgba(255,255,255,0.25)' : 'none',
                color: 'rgba(255,255,255,0.45)',
              }}
              onClick={() => {
                if (o.secret && !locked) open(o.secret.id);
              }}
            >
              {showSprite && (
                <img
                  src={spriteUrl(o.sprite)}
                  alt=""
                  width={o.hitArea.w}
                  height={o.hitArea.h}
                  draggable={false}
                  className="pointer-events-none absolute left-0 top-0"
                />
              )}
              {locked ? '?' : ''}
            </button>
          );
        },
      )}
    </div>
  );
}
