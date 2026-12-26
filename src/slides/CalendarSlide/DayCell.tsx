import type { FC } from 'react';

import { animationTiming } from '../shared/timing';
import { dayRow, weekLine } from './calendarGrid';
import { cellClasses } from './dayStyle';
import { CALENDAR_TIMELINE, CELL_POP_EASING, cellDelayMs } from './timeline';
import { TopDayArrow } from './TopDayArrow';
import type { CalendarCell } from './yearCalendar';

type DayCellProps = {
  cell: CalendarCell;
  weekCount: number;
};

const cellLayer = (cell: CalendarCell) => {
  if (cell.isTopDay) {
    return 3;
  }
  return 1;
};

export const DayCell: FC<DayCellProps> = ({ cell, weekCount }) => (
  <div
    className="relative aspect-square"
    style={{
      gridColumn: weekLine(cell.column),
      gridRow: dayRow(cell.row),
      zIndex: cellLayer(cell),
    }}
  >
    <div
      className={`animate-in zoom-in-0 fill-mode-both size-full rounded-[4px] ${cellClasses(cell)}`}
      style={{
        ...animationTiming(
          cellDelayMs(cell.column, weekCount),
          CALENDAR_TIMELINE.cellPopMs,
        ),
        animationTimingFunction: CELL_POP_EASING,
      }}
    />
    {cell.isTopDay && (
      <TopDayArrow column={cell.column} weekCount={weekCount} />
    )}
  </div>
);
