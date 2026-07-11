import { useTimeOfDay } from '../../systems/timeOfDay';
import { spriteUrl } from '../sprites';

/** Flat Peshawar roof: brick parapet (y192-209) + concrete floor (y210-269). */
export default function Rooftop() {
  const phase = useTimeOfDay((s) => s.phase);

  return (
    <div className="absolute inset-0 pixelated" aria-hidden="true">
      <img
        src={spriteUrl(`sprites/rooftop/rooftop-${phase}.png`)}
        alt=""
        width={480}
        height={78}
        draggable={false}
        className="absolute left-0"
        style={{ top: 192 }}
      />
    </div>
  );
}
