import type { FC } from 'react';

import { THICK_BORDER } from '../../design/depth';
import { animationTiming, transitionTiming } from '../shared/timing';
import { SKIP_TIMELINE, SWEEP_EASING } from './timeline';
import { UsualSkipSticker } from './UsualSkipSticker';

type PlayheadProps = {
  percent: number;
  medianMs: number;
  medianPercent: number;
};

export const Playhead: FC<PlayheadProps> = ({
  percent,
  medianMs,
  medianPercent,
}) => (
  <div
    className="animate-in fade-in fill-mode-both bg-foreground absolute -inset-y-3 w-1 -translate-x-1/2 rounded-full"
    style={{
      ...animationTiming(
        SKIP_TIMELINE.sweepStartMs,
        SKIP_TIMELINE.playheadFadeMs,
      ),
      left: `${percent}%`,
      ...transitionTiming(
        'left',
        0,
        SKIP_TIMELINE.sweepDurationMs,
        SWEEP_EASING,
      ),
    }}
  >
    <span
      className={`bg-background border-border absolute top-1/2 left-1/2 size-5 -translate-1/2 rounded-full ${THICK_BORDER}`}
    />
    <UsualSkipSticker medianMs={medianMs} percent={medianPercent} />
  </div>
);
