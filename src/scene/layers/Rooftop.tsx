/** Flat Peshawar roof: floor slab + low boundary wall along the back edge. */
export default function Rooftop() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* Back boundary wall */}
      <div
        className="absolute inset-x-0"
        style={{ top: 192, height: 18, background: 'var(--rooftop-wall)' }}
      />
      {/* Roof floor */}
      <div
        className="absolute inset-x-0"
        style={{ top: 210, bottom: 0, background: 'var(--rooftop)' }}
      />
    </div>
  );
}
