import type { FC } from 'react';

import { animationTiming } from '../shared/timing';
import { useEntryAnimation } from '../shared/useEntryAnimation';
import { BRACKET_ROW, HISTORY_LINE, MONTH_ROW } from './calendarGrid';
import { BRACKET_EASING, CALENDAR_TIMELINE, CELL_POP_EASING } from './timeline';

const DRAW_KEYFRAMES: Keyframe[] = [
  { transform: 'scaleY(0)' },
  { transform: 'scaleY(1)' },
];

export const HistoryMarker: FC = () => {
  const lineRef = useEntryAnimation<HTMLDivElement>(
    DRAW_KEYFRAMES,
    CALENDAR_TIMELINE.historyLineDelayMs,
    CALENDAR_TIMELINE.historyLineDurationMs,
    BRACKET_EASING,
  );

  return (
    <div
      className="pointer-events-none relative"
      style={{
        gridColumn: HISTORY_LINE,
        gridRow: `${MONTH_ROW} / ${BRACKET_ROW}`,
        zIndex: 2,
      }}
    >
      <div
        ref={lineRef}
        className="border-border absolute -top-1 -bottom-1 left-1/2 origin-top border-l-(length:--border-width) border-dashed"
      />
      <span
        className="animate-in fade-in zoom-in-90 slide-in-from-left-2 fill-mode-both surface-accent-yellow border-border absolute bottom-full left-1/2 mb-1 rounded-t-md rounded-br-md border-(length:--border-width) px-2 py-0.5 text-xs font-bold whitespace-nowrap uppercase"
        style={{
          ...animationTiming(
            CALENDAR_TIMELINE.historyTagDelayMs,
            CALENDAR_TIMELINE.historyTagDurationMs,
          ),
          animationTimingFunction: CELL_POP_EASING,
        }}
      >
        Listening history added to Nuclear
      </span>
    </div>
  );
};
