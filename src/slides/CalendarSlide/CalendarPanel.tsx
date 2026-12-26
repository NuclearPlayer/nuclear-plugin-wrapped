import type { FC, ReactNode } from 'react';

import { Box } from '@nuclearplayer/ui';

import { hardShadow, THICK_BORDER } from '../../design/depth';
import { animationTiming } from '../shared/timing';
import { CALENDAR_TIMELINE } from './timeline';

type CalendarPanelProps = {
  children: ReactNode;
};

export const CalendarPanel: FC<CalendarPanelProps> = ({ children }) => (
  <Box
    variant="secondary"
    shadow="none"
    className={`animate-in fade-in slide-in-from-bottom-4 fill-mode-both flex h-auto items-center justify-evenly gap-8 bg-[color-mix(in_oklab,var(--primary)_15%,var(--background))] bg-none px-6 py-5 ease-out ${THICK_BORDER} ${hardShadow(4)}`}
    style={animationTiming(
      CALENDAR_TIMELINE.panelDelayMs,
      CALENDAR_TIMELINE.panelDurationMs,
    )}
  >
    {children}
  </Box>
);
