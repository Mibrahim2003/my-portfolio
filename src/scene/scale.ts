export const LOGICAL_W = 480;
export const LOGICAL_H = 270;

/**
 * Integer scaling only when the scene fits at 1x or larger — fractional
 * upscaling blurs pixels (technical-design.md §3). Below 480px viewport
 * width the scene cannot fit at 1x, so it shrinks fractionally; with
 * image-rendering: pixelated this stays acceptably crisp.
 */
export function computeScale(viewportW: number, viewportH: number): number {
  if (viewportW < LOGICAL_W) return viewportW / LOGICAL_W;
  const k = Math.floor(Math.min(viewportW / LOGICAL_W, viewportH / LOGICAL_H));
  return Math.max(1, k);
}
