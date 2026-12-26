import type { FC } from 'react';

import { formatHour } from '../shared/format';
import { animationTiming } from '../shared/timing';
import { CLOCK_TIMELINE, stampCharDelayMs } from './timeline';

type HourStampProps = {
  hour: number;
};

export const HourStamp: FC<HourStampProps> = ({ hour }) => (
  <p className="text-foreground flex text-[7rem] leading-none font-bold tracking-tighter tabular-nums">
    {[...formatHour(hour)].map((char, index) => (
      <span
        key={index}
        className="animate-in fade-in zoom-in-140 fill-mode-both inline-block ease-out text-shadow-[8px_8px_0_var(--primary)]"
        style={animationTiming(
          stampCharDelayMs(index),
          CLOCK_TIMELINE.entryDurationMs,
        )}
      >
        {char}
      </span>
    ))}
  </p>
);
