import type { FC } from 'react';

import { hardShadow } from '../../design/depth';
import { animationTiming } from '../shared/timing';
import { CALENDAR_TIMELINE } from './timeline';

type TopDayArrowProps = {
  column: number;
  weekCount: number;
};

const EDGE_COLUMNS = 2;
const ARROW_PATH = 'M8 1 V18 M2.5 12.5 L8 18.5 L13.5 12.5';

const alignment = (column: number, weekCount: number) => {
  if (column < EDGE_COLUMNS) {
    return 'left-0 items-start';
  }
  if (column >= weekCount - EDGE_COLUMNS) {
    return 'right-0 items-end';
  }
  return 'left-1/2 -translate-x-1/2 items-center';
};

export const TopDayArrow: FC<TopDayArrowProps> = ({ column, weekCount }) => (
  <div
    className={`animate-in fade-in slide-in-from-top-6 fill-mode-both pointer-events-none absolute bottom-full z-10 flex flex-col ease-out ${alignment(column, weekCount)}`}
    style={animationTiming(
      CALENDAR_TIMELINE.topDayArrowDelayMs,
      CALENDAR_TIMELINE.topDayArrowDurationMs,
    )}
  >
    <span
      className={`surface-accent-cyan border-border rounded-md border-(length:--border-width) px-2 py-0.5 text-sm font-bold whitespace-nowrap uppercase ${hardShadow(1.5)}`}
    >
      Top day
    </span>
    <svg
      className="-mt-px block overflow-visible"
      width="16"
      height="22"
      viewBox="0 0 16 22"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={ARROW_PATH} stroke="var(--background)" strokeWidth="8" />
      <path d={ARROW_PATH} stroke="var(--border)" strokeWidth="3" />
    </svg>
  </div>
);
