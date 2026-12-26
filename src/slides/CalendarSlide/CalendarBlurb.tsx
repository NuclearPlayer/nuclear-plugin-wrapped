import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { hardShadow, THICK_BORDER } from '../../design/depth';
import type { CalendarStats } from '../../stats/types';
import { formatDuration, formatLongDate } from '../shared/format';
import { animationTiming } from '../shared/timing';
import { CALENDAR_TIMELINE } from './timeline';

type CalendarBlurbProps = {
  stats: CalendarStats;
  delayMs: number;
};

export const CalendarBlurb: FC<CalendarBlurbProps> = ({ stats, delayMs }) => (
  <Box
    variant="secondary"
    shadow="none"
    className={`animate-in fade-in slide-in-from-bottom-4 fill-mode-both block h-auto w-auto max-w-3xl self-start px-4 py-2 text-base leading-snug font-medium ease-out ${THICK_BORDER} ${hardShadow(3)}`}
    style={animationTiming(delayMs, CALENDAR_TIMELINE.blurbDurationMs)}
  >
    You played music on {stats.activeDays} of {stats.totalDays} days. Your top
    day was {formatLongDate(stats.biggestDay.date)}, with{' '}
    {formatDuration(stats.biggestDay.totalMs)} of music.
  </Box>
);
