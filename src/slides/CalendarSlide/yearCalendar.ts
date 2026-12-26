import { dateOf, HISTORY_START_DAY } from '../../stats/listening';
import type { CalendarStats, Streak } from '../../stats/types';
import { monthName } from '../shared/format';

const LEAD_DAYS_BEFORE_HISTORY = 7;

export type StreakSegment = {
  column: number;
  firstRow: number;
  lastRow: number;
};

const daysSinceMonday = (date: Date) => (date.getDay() + 6) % 7;

const LEAD_DAY = HISTORY_START_DAY - LEAD_DAYS_BEFORE_HISTORY;
const FIRST_DAY = LEAD_DAY - daysSinceMonday(dateOf(LEAD_DAY));

const columnOf = (dayIndex: number) => Math.floor((dayIndex - FIRST_DAY) / 7);
const rowOf = (dayIndex: number) => (dayIndex - FIRST_DAY) % 7;

const monthLabels = (dayIndexes: number[]) =>
  dayIndexes
    .filter(
      (dayIndex) => dayIndex === FIRST_DAY || dateOf(dayIndex).getDate() === 1,
    )
    .map((dayIndex) => ({
      column: columnOf(dayIndex),
      text: monthName(dateOf(dayIndex).getMonth()),
    }));

const streakSegments = ({ firstDayIndex, length }: Streak) => {
  const segments: StreakSegment[] = [];
  for (
    let dayIndex = firstDayIndex;
    dayIndex < firstDayIndex + length;
    dayIndex++
  ) {
    const last = segments.at(-1);
    if (last?.column === columnOf(dayIndex)) {
      last.lastRow = rowOf(dayIndex);
    } else {
      segments.push({
        column: columnOf(dayIndex),
        firstRow: rowOf(dayIndex),
        lastRow: rowOf(dayIndex),
      });
    }
  }
  return segments;
};

export const buildYearCalendar = ({
  days,
  biggestDay,
  longestStreak,
}: CalendarStats) => {
  const shownDays = days.slice(FIRST_DAY);
  return {
    cells: shownDays.map(({ dayIndex, level }) => ({
      column: columnOf(dayIndex),
      row: rowOf(dayIndex),
      level,
      isTopDay: dayIndex === biggestDay.dayIndex,
    })),
    monthLabels: monthLabels(shownDays.map((day) => day.dayIndex)),
    weekCount: columnOf(days.length - 1) + 1,
    historyStartColumn: columnOf(HISTORY_START_DAY),
    streak: { ...longestStreak, segments: streakSegments(longestStreak) },
  };
};

export type YearCalendar = ReturnType<typeof buildYearCalendar>;
export type CalendarCell = YearCalendar['cells'][number];
export type CalendarStreak = YearCalendar['streak'];
