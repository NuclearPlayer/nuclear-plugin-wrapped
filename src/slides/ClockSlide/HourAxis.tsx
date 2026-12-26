import type { FC } from 'react';

import { padHour } from '../shared/format';
import { animationTiming } from '../shared/timing';
import { CLOCK_TIMELINE } from './timeline';

const axisLabel = (hour: number) => {
  if (hour % 6 !== 0) {
    return '';
  }
  return padHour(hour);
};

export const HourAxis: FC = () => (
  <div
    className="animate-in fade-in slide-in-from-top-2 fill-mode-both flex gap-1 pt-2 ease-out"
    style={animationTiming(
      CLOCK_TIMELINE.axisDelayMs,
      CLOCK_TIMELINE.entryDurationMs,
    )}
  >
    {Array.from({ length: 24 }, (_, hour) => (
      <span
        key={hour}
        className="text-foreground flex-1 text-lg font-bold whitespace-nowrap tabular-nums"
      >
        {axisLabel(hour)}
      </span>
    ))}
  </div>
);
