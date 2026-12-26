import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { hardShadow } from '../../design/depth';
import { animationTiming } from '../shared/timing';
import { MinutesCount } from './MinutesCount';
import { MINUTES_TIMELINE } from './timeline';

type MinutesCardProps = {
  minutes: number;
};

export const MinutesCard: FC<MinutesCardProps> = ({ minutes }) => (
  <div
    className="animate-in fade-in zoom-in-250 spin-in-12 fill-mode-both -rotate-2 ease-in"
    style={animationTiming(
      MINUTES_TIMELINE.cardDelayMs,
      MINUTES_TIMELINE.cardDurationMs,
    )}
  >
    <div
      className="animate-in zoom-in-110 fill-mode-forwards ease-out"
      style={animationTiming(
        MINUTES_TIMELINE.punchDelayMs,
        MINUTES_TIMELINE.punchDurationMs,
      )}
    >
      <Box
        variant="secondary"
        shadow="none"
        className={`flex h-auto w-auto items-baseline gap-5 px-10 pt-4 pb-6 ${hardShadow(6)}`}
      >
        <MinutesCount minutes={minutes} />
        <span
          className="animate-in fade-in zoom-in-200 fill-mode-both inline-block text-5xl font-bold tracking-tight uppercase ease-out"
          style={animationTiming(
            MINUTES_TIMELINE.minutesWordDelayMs,
            MINUTES_TIMELINE.minutesWordDurationMs,
          )}
        >
          minutes
        </span>
      </Box>
    </div>
  </div>
);
