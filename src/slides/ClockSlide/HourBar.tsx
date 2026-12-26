import type { FC } from 'react';

import { DropSticker } from '../shared/DropSticker';
import { formatHour } from '../shared/format';
import { transitionTiming } from '../shared/timing';
import { BAR_GROW_EASING, barDelayMs, CLOCK_TIMELINE } from './timeline';

type HourBarProps = {
  hour: number;
  heightPercent: number;
  isPeak: boolean;
  isGrown: boolean;
};

const fillClass = (isPeak: boolean) => {
  if (isPeak) {
    return 'surface-primary';
  }
  return 'bg-background';
};

const shownHeight = (heightPercent: number, isGrown: boolean) => {
  if (isGrown) {
    return `${heightPercent}%`;
  }
  return '0%';
};

export const HourBar: FC<HourBarProps> = ({
  hour,
  heightPercent,
  isPeak,
  isGrown,
}) => (
  <div className="flex h-full flex-1 items-end">
    <div
      className={`border-border relative w-full rounded-t-sm border-x-(length:--border-width) border-t-(length:--border-width) ${fillClass(isPeak)}`}
      style={{
        height: shownHeight(heightPercent, isGrown),
        ...transitionTiming(
          'height',
          barDelayMs(hour),
          CLOCK_TIMELINE.barGrowMs,
          BAR_GROW_EASING,
        ),
      }}
    >
      {isPeak && (
        <DropSticker
          delayMs={CLOCK_TIMELINE.stickerDelayMs}
          durationMs={CLOCK_TIMELINE.stickerDropMs}
          anchorClassName="left-1/2 mb-3 -translate-x-1/2"
        >
          {formatHour(hour)}
        </DropSticker>
      )}
    </div>
  </div>
);
