import type { DayLevel } from '../../stats/types';
import type { CalendarCell } from './yearCalendar';

const LEVEL_FILLS: Record<DayLevel, string> = {
  0: 'bg-background',
  1: 'bg-[color-mix(in_oklab,var(--primary)_35%,var(--background))]',
  2: 'bg-[color-mix(in_oklab,var(--primary)_70%,var(--background))]',
  3: 'bg-[color-mix(in_oklab,var(--primary)_85%,var(--foreground))]',
  4: 'bg-[color-mix(in_oklab,var(--primary)_55%,var(--foreground))]',
};

export const cellClasses = (cell: CalendarCell) => {
  if (cell.isTopDay) {
    return 'bg-accent-cyan border-2 border-border';
  }
  return `${LEVEL_FILLS[cell.level]} border-[1.5px] border-[color-mix(in_oklab,var(--border)_55%,transparent)]`;
};
