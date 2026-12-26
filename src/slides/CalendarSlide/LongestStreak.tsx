import type { FC } from 'react';

import { hardShadow } from '../../design/depth';
import { animationTiming } from '../shared/timing';
import { CALENDAR_TIMELINE, type CalendarTimeline } from './timeline';

type LongestStreakProps = {
  dayCount: number;
  timeline: CalendarTimeline;
};

const dayWord = (dayCount: number) => {
  if (dayCount === 1) {
    return 'day';
  }
  return 'days';
};

export const LongestStreak: FC<LongestStreakProps> = ({
  dayCount,
  timeline,
}) => (
  <div
    className="animate-in fade-in zoom-in-250 spin-in-8 fill-mode-both text-foreground flex shrink-0 -rotate-2 flex-col items-center gap-3 font-bold whitespace-nowrap ease-in"
    style={animationTiming(
      timeline.countDelayMs,
      CALENDAR_TIMELINE.countDurationMs,
    )}
  >
    <span
      className={`animate-in fade-in zoom-in-200 fill-mode-both surface-accent-purple border-border rounded-md border-(length:--border-width) px-3 py-1 text-2xl tracking-tight uppercase ease-out ${hardShadow(1.5)}`}
      style={animationTiming(
        timeline.stampDelayMs,
        CALENDAR_TIMELINE.stampDurationMs,
      )}
    >
      Longest streak
    </span>
    <span className="flex items-baseline gap-3 tracking-tighter">
      <span className="text-8xl leading-none tabular-nums text-shadow-[6px_6px_0_var(--primary)]">
        {dayCount}
      </span>
      <span className="text-4xl">{dayWord(dayCount)}</span>
    </span>
  </div>
);
