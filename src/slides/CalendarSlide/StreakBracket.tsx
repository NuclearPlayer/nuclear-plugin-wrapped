import type { FC } from 'react';

import { hardShadow } from '../../design/depth';
import { formatDateRange } from '../shared/format';
import { animationTiming } from '../shared/timing';
import { useEntryAnimation } from '../shared/useEntryAnimation';
import { BRACKET_ROW, weekLine } from './calendarGrid';
import {
  BRACKET_EASING,
  CALENDAR_TIMELINE,
  CELL_POP_EASING,
  type CalendarTimeline,
} from './timeline';
import type { CalendarStreak } from './yearCalendar';

type StreakBracketProps = {
  streak: CalendarStreak;
  weekCount: number;
  timeline: CalendarTimeline;
};

const EDGE_COLUMNS = 6;

const DRAW_KEYFRAMES: Keyframe[] = [
  { transform: 'scaleX(0)' },
  { transform: 'scaleX(1)' },
];

const tagAlignment = (centerColumn: number, weekCount: number) => {
  if (centerColumn < EDGE_COLUMNS) {
    return 'items-start';
  }
  if (centerColumn >= weekCount - EDGE_COLUMNS) {
    return 'items-end';
  }
  return 'items-center';
};

export const StreakBracket: FC<StreakBracketProps> = ({
  streak,
  weekCount,
  timeline,
}) => {
  const lineRef = useEntryAnimation<HTMLDivElement>(
    DRAW_KEYFRAMES,
    timeline.bracketDelayMs,
    CALENDAR_TIMELINE.bracketDurationMs,
    BRACKET_EASING,
  );
  const firstColumn = streak.segments[0].column;
  const lastColumn = streak.segments[streak.segments.length - 1].column;

  return (
    <div
      className={`relative mt-1 flex flex-col ${tagAlignment((firstColumn + lastColumn) / 2, weekCount)}`}
      style={{
        gridColumn: `${weekLine(firstColumn)} / ${weekLine(lastColumn + 1)}`,
        gridRow: BRACKET_ROW,
        zIndex: 2,
      }}
    >
      <div
        ref={lineRef}
        className="border-border h-2 self-stretch rounded-b-sm border-x-(length:--border-width) border-b-(length:--border-width)"
      />
      <div
        className="animate-in fade-in fill-mode-both bg-border h-2 w-0.5 self-center"
        style={animationTiming(
          timeline.stemDelayMs,
          CALENDAR_TIMELINE.stemDurationMs,
        )}
      />
      <span
        className={`animate-in fade-in zoom-in-90 slide-in-from-top-2 fill-mode-both surface-accent-purple border-border -rotate-1 rounded-md border-(length:--border-width) px-2 py-0.5 text-sm font-bold whitespace-nowrap uppercase ${hardShadow(1.5)}`}
        style={{
          ...animationTiming(
            timeline.tagDelayMs,
            CALENDAR_TIMELINE.tagDurationMs,
          ),
          animationTimingFunction: CELL_POP_EASING,
        }}
      >
        {formatDateRange(streak.firstDate, streak.lastDate)}
      </span>
    </div>
  );
};
