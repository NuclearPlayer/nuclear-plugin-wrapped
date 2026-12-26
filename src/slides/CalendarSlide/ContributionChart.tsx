import type { FC } from 'react';

import {
  CALENDAR_ROWS,
  calendarColumns,
  MONTH_ROW,
  weekLine,
} from './calendarGrid';
import { DayCell } from './DayCell';
import { HistoryMarker } from './HistoryMarker';
import { StreakBracket } from './StreakBracket';
import { StreakHighlight } from './StreakHighlight';
import type { CalendarTimeline } from './timeline';
import type { YearCalendar } from './yearCalendar';

type ContributionChartProps = {
  calendar: YearCalendar;
  timeline: CalendarTimeline;
};

export const ContributionChart: FC<ContributionChartProps> = ({
  calendar,
  timeline,
}) => {
  const { cells, monthLabels, weekCount, historyStartColumn, streak } =
    calendar;

  return (
    <div
      className="isolate grid min-w-0 gap-1 pt-8"
      style={{
        gridTemplateColumns: calendarColumns(weekCount, historyStartColumn),
        gridTemplateRows: CALENDAR_ROWS,
      }}
    >
      {monthLabels.map((label) => (
        <span
          key={label.text}
          className="text-foreground w-0 overflow-visible text-[13px] font-bold whitespace-nowrap"
          style={{ gridColumn: weekLine(label.column), gridRow: MONTH_ROW }}
        >
          {label.text}
        </span>
      ))}
      {cells.map((cell) => (
        <DayCell
          key={`${cell.column}-${cell.row}`}
          cell={cell}
          weekCount={weekCount}
        />
      ))}
      <HistoryMarker />
      {streak.segments.map((segment, index) => (
        <StreakHighlight
          key={segment.column}
          segment={segment}
          timing={timeline.highlights[index]}
        />
      ))}
      <StreakBracket
        streak={streak}
        weekCount={weekCount}
        timeline={timeline}
      />
    </div>
  );
};
