export function isClient(): boolean {
  return typeof window !== "undefined";
}

export function prefersReducedMotion(): boolean {
  if (!isClient()) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isMobileViewport(): boolean {
  if (!isClient()) return false;
  return window.innerWidth < 768;
}
