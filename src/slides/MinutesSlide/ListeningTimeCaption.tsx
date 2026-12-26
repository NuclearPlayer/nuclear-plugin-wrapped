import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import type { ListeningTime } from '../../stats/types';
import { formatDays, formatHours } from '../shared/format';
import { animationTiming } from '../shared/timing';
import { MINUTES_TIMELINE } from './timeline';

type ListeningTimeCaptionProps = {
  listeningTime: ListeningTime;
};

export const ListeningTimeCaption: FC<ListeningTimeCaptionProps> = ({
  listeningTime,
}) => (
  <Box
    variant="secondary"
    className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both mt-6 block h-auto w-auto px-5 py-3 text-2xl font-bold tracking-tight tabular-nums ease-out"
    style={animationTiming(
      MINUTES_TIMELINE.captionDelayMs,
      MINUTES_TIMELINE.captionDurationMs,
    )}
  >
    That's{' '}
    <span className="surface-accent-yellow px-2">
      {formatHours(listeningTime.hours)}
    </span>{' '}
    or{' '}
    <span className="surface-accent-cyan px-2">
      {formatDays(listeningTime.days)}
    </span>{' '}
    of music
  </Box>
);
