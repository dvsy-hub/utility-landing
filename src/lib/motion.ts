export const EASE = {
  enter: 'power3.out',
  settle: 'expo.out',
  move: 'power2.inOut',
  exit: 'power3.in',
  breathe: 'sine.inOut',
  pop: 'back.out(1.6)',
} as const;

/** Seconds the scrubbed timeline takes to catch up with the scroll position. */
export const SCRUB = 1.6;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const MEDIA = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
  mobile: '(max-width: 700px)',
} as const;
