import type { FC, ReactNode } from 'react';

import { transitionTiming } from '../shared/timing';
import { SKIP_TIMELINE, SWEEP_EASING } from './timeline';

type PlayedClipProps = {
  percent: number;
  children: ReactNode;
};

export const PlayedClip: FC<PlayedClipProps> = ({ percent, children }) => (
  <div
    className="absolute inset-0"
    style={{
      clipPath: `inset(0 ${100 - percent}% 0 0)`,
      ...transitionTiming(
        'clip-path',
        0,
        SKIP_TIMELINE.sweepDurationMs,
        SWEEP_EASING,
      ),
    }}
  >
    {children}
  </div>
);
