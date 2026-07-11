import { useEffect, useState } from 'react';
import { computeScale, LOGICAL_H, LOGICAL_W } from './scale';
import { ScaleContext } from './useScale';
import { useTimeOfDay } from '../systems/timeOfDay';
import Sky from './layers/Sky';
import Stars from './layers/Stars';
import CitySilhouette from './layers/CitySilhouette';
import Rooftop from './layers/Rooftop';
import Objects from './layers/Objects';
import Foreground from './layers/Foreground';
import PhaseToggle from '../ui/PhaseToggle';
import HUD from '../ui/HUD';
import SecretCounter from '../ui/SecretCounter';

function useSceneScale(): number {
  const [k, setK] = useState(() =>
    computeScale(window.innerWidth, window.innerHeight),
  );
  useEffect(() => {
    const onResize = () =>
      setK(computeScale(window.innerWidth, window.innerHeight));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return k;
}

/**
 * Scene container: fixed 480×270 logical canvas, scaled by an integer
 * factor and letterboxed with the sky color (technical-design.md §3).
 * Layer z-order: Sky → Stars → CitySilhouette → Rooftop → Objects → Foreground.
 */
export default function Scene() {
  const k = useSceneScale();
  const phase = useTimeOfDay((s) => s.phase);

  return (
    <section
      className={`phase-${phase} relative flex h-svh w-full items-center justify-center overflow-hidden`}
      style={{ background: 'var(--sky-1)' }}
      aria-label="Ibrahim's rooftop in Peshawar"
    >
      <ScaleContext.Provider value={k}>
        <div style={{ width: LOGICAL_W * k, height: LOGICAL_H * k }}>
          <div
            className="pixelated relative origin-top-left"
            style={{
              width: LOGICAL_W,
              height: LOGICAL_H,
              transform: `scale(${k})`,
            }}
          >
            <Sky />
            <Stars />
            <CitySilhouette />
            <Rooftop />
            <Objects />
            <Foreground />
          </div>
        </div>
        <PhaseToggle />
        <HUD />
        <SecretCounter />
      </ScaleContext.Provider>
    </section>
  );
}
