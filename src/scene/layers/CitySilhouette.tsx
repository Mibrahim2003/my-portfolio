import { useTimeOfDay } from '../../systems/timeOfDay';
import { spriteUrl } from '../sprites';

/**
 * City behind the rooftop: far hills (hazy), near skyline (solid silhouette
 * with mosque + minaret), and a lit-windows overlay at dusk/night.
 * Sprite strips align to the scene: hills y164, skyline y108, horizon y200.
 */
export default function CitySilhouette() {
  const phase = useTimeOfDay((s) => s.phase);
  const windowsLit = phase === 'dusk' || phase === 'night';

  return (
    <div className="absolute inset-0 pixelated" aria-hidden="true">
      <img
        src={spriteUrl(`sprites/skyline/far-${phase}.png`)}
        alt=""
        width={480}
        height={36}
        draggable={false}
        className="absolute left-0"
        style={{ top: 164 }}
      />
      <img
        src={spriteUrl(`sprites/skyline/near-${phase}.png`)}
        alt=""
        width={480}
        height={92}
        draggable={false}
        className="absolute left-0"
        style={{ top: 108 }}
      />
      {windowsLit && (
        <img
          src={spriteUrl(`sprites/skyline/windows-${phase}.png`)}
          alt=""
          width={480}
          height={92}
          draggable={false}
          className="absolute left-0"
          style={{ top: 108 }}
        />
      )}
    </div>
  );
}
