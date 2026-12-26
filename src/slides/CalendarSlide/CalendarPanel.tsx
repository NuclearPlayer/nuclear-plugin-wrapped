import type { FC, ReactNode } from 'react';

import { Box } from '@nuclearplayer/ui';

import { animationTiming } from '../shared/timing';
import { CALENDAR_TIMELINE } from './timeline';

type CalendarPanelProps = {
  children: ReactNode;
};

export const CalendarPanel: FC<CalendarPanelProps> = ({ children }) => (
  <Box
    variant="secondary"
    shadow="none"
    className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both flex h-auto items-center justify-evenly gap-8 border-4 bg-[color-mix(in_oklab,var(--primary)_15%,var(--background))] bg-none px-6 py-5 shadow-[8px_8px_0_var(--border)] ease-out"
    style={animationTiming(
      CALENDAR_TIMELINE.panelDelayMs,
      CALENDAR_TIMELINE.panelDurationMs,
    )}
  >
    {children}
  </Box>
);
