import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { hardShadow } from '../../design/depth';
import { animationTiming } from '../shared/timing';
import { HourStamp } from './HourStamp';
import { CLOCK_TIMELINE } from './timeline';

type PeakHeadlineProps = {
  peakHour: number;
};

export const PeakHeadline: FC<PeakHeadlineProps> = ({ peakHour }) => (
  <Box
    variant="secondary"
    shadow="none"
    className={`animate-in fade-in slide-in-from-left-16 fill-mode-both flex h-auto w-auto shrink-0 flex-col gap-4 self-center px-8 pt-5 pb-8 ease-out ${hardShadow(6)}`}
    style={animationTiming(
      CLOCK_TIMELINE.headlineCardDelayMs,
      CLOCK_TIMELINE.entryDurationMs,
    )}
  >
    <h2
      className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both text-3xl font-bold tracking-tight uppercase ease-out"
      style={animationTiming(
        CLOCK_TIMELINE.headingDelayMs,
        CLOCK_TIMELINE.entryDurationMs,
      )}
    >
      Your top hour
    </h2>
    <HourStamp hour={peakHour} />
  </Box>
);
