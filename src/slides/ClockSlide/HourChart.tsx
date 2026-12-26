import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { hardShadow } from '../../design/depth';
import type { HourlyListening } from '../../stats/types';
import { animationTiming } from '../shared/timing';
import { useTimelineFlag } from '../shared/useTimelineFlag';
import { HourAxis } from './HourAxis';
import { HourBar } from './HourBar';
import { CLOCK_TIMELINE } from './timeline';

type HourChartProps = {
  listening: HourlyListening;
};

export const HourChart: FC<HourChartProps> = ({ listening }) => {
  const isGrown = useTimelineFlag(CLOCK_TIMELINE.waveStartMs);

  return (
    <Box
      variant="secondary"
      shadow="none"
      className={`animate-in fade-in slide-in-from-right-16 fill-mode-both flex h-auto w-auto min-w-0 flex-1 flex-col px-6 pt-16 pb-4 ease-out ${hardShadow(6)}`}
      style={animationTiming(
        CLOCK_TIMELINE.chartCardDelayMs,
        CLOCK_TIMELINE.entryDurationMs,
      )}
    >
      <div className="border-border flex min-h-0 flex-1 items-end gap-1 border-b-(length:--border-width)">
        {listening.shareOfPeak.map((share, hour) => (
          <HourBar
            key={hour}
            hour={hour}
            heightPercent={share * 100}
            isPeak={hour === listening.peakHour}
            isGrown={isGrown}
          />
        ))}
      </div>
      <HourAxis />
    </Box>
  );
};
