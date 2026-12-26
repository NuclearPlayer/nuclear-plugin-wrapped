export const HISTORY_LINE = 'history';
export const MONTH_ROW = 1;
export const BRACKET_ROW = 9;

export const CALENDAR_ROWS = '18px repeat(7, auto) auto';

export const dayRow = (weekday: number) => MONTH_ROW + 1 + weekday;

export const weekLine = (weekIndex: number) => `week-${weekIndex}`;

const weekTrack = (weekIndex: number) =>
  `[${weekLine(weekIndex)}] minmax(0, 17px)`;

export const calendarColumns = (
  weekCount: number,
  historyStartColumn: number,
) => {
  const tracks = Array.from({ length: weekCount }, (_, weekIndex) =>
    weekTrack(weekIndex),
  );
  tracks.splice(historyStartColumn, 0, `[${HISTORY_LINE}] 8px`);
  return `${tracks.join(' ')} [${weekLine(weekCount)}]`;
};
