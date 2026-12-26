import type { FC, ReactNode } from 'react';

import { Box } from '@nuclearplayer/ui';

import { type ColorToken, CYAN, YELLOW } from '../../design/colors';
import type { ListeningTime } from '../../stats/types';
import { formatDays, formatHours } from '../shared/format';
import { animationTiming } from '../shared/timing';
import { MINUTES_TIMELINE } from './timeline';

type HighlightProps = {
  color: ColorToken;
  children: ReactNode;
};

const Highlight: FC<HighlightProps> = ({ color, children }) => (
  <span className={`px-2 ${color.className}`}>{children}</span>
);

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
    <Highlight color={YELLOW}>{formatHours(listeningTime.hours)}</Highlight> or{' '}
    <Highlight color={CYAN}>{formatDays(listeningTime.days)}</Highlight> of
    music
  </Box>
);
