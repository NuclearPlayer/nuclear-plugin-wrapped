import type { FC } from 'react';

import { transitionTiming } from '../shared/timing';
import { SKIP_TIMELINE, BAR_GROW_EASING } from './timeline';

type WaveBarProps = {
  heightPercent: number;
  delayMs: number;
  isGrown: boolean;
  className: string;
};

const grownScale = (isGrown: boolean) => {
  if (isGrown) {
    return 'scaleY(1)';
  }
  return 'scaleY(0)';
};

export const WaveBar: FC<WaveBarProps> = ({
  heightPercent,
  delayMs,
  isGrown,
  className,
}) => (
  <div className="flex h-full min-w-0 flex-1 items-center justify-center">
    <div
      className={`w-full max-w-6 rounded-full ${className}`}
      style={{
        height: `${heightPercent}%`,
        transform: grownScale(isGrown),
        ...transitionTiming(
          'transform',
          delayMs,
          SKIP_TIMELINE.barGrowMs,
          BAR_GROW_EASING,
        ),
      }}
    />
  </div>
);
