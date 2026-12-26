import { useLayoutEffect, useRef } from 'react';

export const useEntryAnimation = <Element extends HTMLElement>(
  keyframes: Keyframe[],
  delayMs: number,
  durationMs: number,
  easing: string,
) => {
  const ref = useRef<Element>(null);

  useLayoutEffect(() => {
    const animation = ref.current?.animate(keyframes, {
      delay: delayMs,
      duration: durationMs,
      easing,
      fill: 'both',
    });
    return () => animation?.cancel();
  }, [keyframes, delayMs, durationMs, easing]);

  return ref;
};
