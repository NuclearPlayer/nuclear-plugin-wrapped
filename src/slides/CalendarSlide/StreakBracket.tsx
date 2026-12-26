import type { FC } from 'react';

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
        className="border-border h-[9px] self-stretch rounded-b-[3px] border-[3px] border-t-0"
      />
      <div
        className="animate-in fade-in fill-mode-both bg-border h-[7px] w-[3px] self-center"
        style={animationTiming(
          timeline.stemDelayMs,
          CALENDAR_TIMELINE.stemDurationMs,
        )}
      />
      <span
        className={`animate-in fade-in zoom-in-90 slide-in-from-top-2 fill-mode-both surface-accent-purple border-border -rotate-[1.5deg] rounded-md border-2 px-2 py-0.5 text-sm font-bold whitespace-nowrap uppercase shadow-[3px_3px_0_var(--border)]`}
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
