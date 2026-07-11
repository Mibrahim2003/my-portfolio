import { useTimeOfDay } from '../../systems/timeOfDay';

// Placeholder skyline: [x, width, height] rects sitting on the horizon line.
const HORIZON = 200; // logical y where building bases meet the rooftop wall
const BUILDINGS: Array<[number, number, number]> = [
  [0, 42, 34],
  [50, 30, 52],
  [88, 46, 28],
  [142, 26, 44],
  [176, 52, 36],
  [236, 34, 58],
  [278, 44, 30],
  [352, 40, 40],
  [400, 34, 26],
  [442, 38, 48],
];

// Window grid per building at dusk/night — placeholder: a few lit squares.
const WINDOWS: Array<[number, number]> = [
  [58, 160],
  [64, 170],
  [150, 168],
  [244, 152],
  [250, 164],
  [360, 172],
  [450, 162],
  [456, 174],
];

/** City behind the rooftop: distant hills, low buildings, one minaret. */
export default function CitySilhouette() {
  const phase = useTimeOfDay((s) => s.phase);
  const windowsLit = phase === 'dusk' || phase === 'night';

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* Distant hills */}
      <div
        className="absolute"
        style={{
          left: 0,
          top: 172,
          width: 480,
          height: HORIZON - 172,
          background: 'var(--silhouette)',
          opacity: 0.5,
        }}
      />
      {/* Buildings */}
      {BUILDINGS.map(([x, w, h]) => (
        <div
          key={x}
          className="absolute"
          style={{
            left: x,
            top: HORIZON - h,
            width: w,
            height: h,
            background: 'var(--silhouette)',
          }}
        />
      ))}
      {/* Minaret: shaft + dome + finial, placeholder rects */}
      <div
        className="absolute"
        style={{
          left: 318,
          top: HORIZON - 78,
          width: 10,
          height: 78,
          background: 'var(--silhouette)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: 315,
          top: HORIZON - 86,
          width: 16,
          height: 8,
          background: 'var(--silhouette)',
        }}
      />
      <div
        className="absolute"
        style={{
          left: 321,
          top: HORIZON - 92,
          width: 4,
          height: 6,
          background: 'var(--silhouette)',
        }}
      />
      {/* Lit windows at dusk/night */}
      {windowsLit &&
        WINDOWS.map(([x, y]) => (
          <div
            key={`${x}-${y}`}
            className="absolute"
            style={{
              left: x,
              top: y,
              width: 3,
              height: 4,
              background: 'var(--window-glow)',
            }}
          />
        ))}
    </div>
  );
}
