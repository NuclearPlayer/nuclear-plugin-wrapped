import type { FC, ReactNode } from 'react';

import { animationTiming } from '../shared/timing';
import { CALENDAR_TIMELINE } from './timeline';

type PunchFrameProps = {
  punchDelayMs: number;
  children: ReactNode;
};

export const PunchFrame: FC<PunchFrameProps> = ({ punchDelayMs, children }) => (
  <div
    className="animate-in zoom-in-104 fill-mode-forwards flex h-full flex-col justify-center gap-4 p-6 ease-out"
    style={animationTiming(punchDelayMs, CALENDAR_TIMELINE.punchDurationMs)}
  >
    {children}
  </div>
);
