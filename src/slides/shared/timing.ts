export const animationTiming = (delayMs: number, durationMs: number) => ({
  animationDelay: `${delayMs}ms`,
  animationDuration: `${durationMs}ms`,
});

export const transitionTiming = (
  property: string,
  delayMs: number,
  durationMs: number,
  easing: string,
) => ({
  transitionProperty: property,
  transitionDelay: `${delayMs}ms`,
  transitionDuration: `${durationMs}ms`,
  transitionTimingFunction: easing,
});
