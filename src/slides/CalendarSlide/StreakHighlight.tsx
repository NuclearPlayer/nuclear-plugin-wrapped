import type { FC } from 'react';

import { useEntryAnimation } from '../shared/useEntryAnimation';
import { dayRow, weekLine } from './calendarGrid';
import { HIGHLIGHT_EASING, type HighlightTiming } from './timeline';
import type { StreakSegment } from './yearCalendar';

type StreakHighlightProps = {
  segment: StreakSegment;
  timing: HighlightTiming;
};

const DRAW_KEYFRAMES: Keyframe[] = [
  { clipPath: 'inset(0 0 100% 0)' },
  { clipPath: 'inset(0)' },
];

export const StreakHighlight: FC<StreakHighlightProps> = ({
  segment,
  timing,
}) => {
  const ref = useEntryAnimation<HTMLDivElement>(
    DRAW_KEYFRAMES,
    timing.delayMs,
    timing.durationMs,
    HIGHLIGHT_EASING,
  );

  return (
    <div
      ref={ref}
      className={`bg-accent-purple pointer-events-none -mx-0.5 -my-[3px] rounded-[6px]`}
      style={{
        gridColumn: weekLine(segment.column),
        gridRow: `${dayRow(segment.firstRow)} / ${dayRow(segment.lastRow + 1)}`,
        zIndex: 0,
      }}
    />
  );
};
