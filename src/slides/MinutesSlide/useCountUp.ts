import { useEffect, useState } from 'react';

const easeOutQuart = (progress: number) => 1 - (1 - progress) ** 4;

export const useCountUp = (
  target: number,
  delayMs: number,
  durationMs: number,
) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const startsAt = performance.now() + delayMs;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - startsAt) / durationMs));
      setValue(Math.round(target * easeOutQuart(progress)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, delayMs, durationMs]);

  return value;
};
