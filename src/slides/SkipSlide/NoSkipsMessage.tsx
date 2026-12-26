import type { FC } from 'react';

import { hardShadow, THICK_BORDER } from '../../design/depth';
import { animationTiming } from '../shared/timing';
import { SKIP_TIMELINE } from './timeline';

export const NoSkipsMessage: FC = () => (
  <div className="flex min-h-0 flex-1 items-center justify-center">
    <p
      className={`animate-in fade-in zoom-in-150 -spin-in-6 fill-mode-both surface-accent-yellow border-border -rotate-2 rounded-md px-6 py-3 text-3xl font-bold tracking-tight ease-[cubic-bezier(0.34,1.56,0.64,1)] ${THICK_BORDER} ${hardShadow(4)}`}
      style={animationTiming(
        SKIP_TIMELINE.emptyMessageDelayMs,
        SKIP_TIMELINE.emptyMessageDurationMs,
      )}
    >
      You never skipped a track
    </p>
  </div>
);
