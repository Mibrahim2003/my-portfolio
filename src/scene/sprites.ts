/** Resolve a public/ sprite path against the deploy base (VITE_BASE). */
export function spriteUrl(path: string): string {
  return import.meta.env.BASE_URL + path;
}
