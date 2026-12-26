import type { FC } from 'react';

import { formatTimeMillis } from '@nuclearplayer/ui';

import { animationTiming } from '../shared/timing';
import { SKIP_TIMELINE } from './timeline';

const SEGMENTS = 3;

type TimeLabelsProps = {
  cutoffMs: number;
};

const alignClass = (index: number) => {
  if (index === 0) {
    return '';
  }
  if (index === SEGMENTS) {
    return '-translate-x-full';
  }
  return '-translate-x-1/2';
};

export const TimeLabels: FC<TimeLabelsProps> = ({ cutoffMs }) => (
  <div
    className="animate-in fade-in slide-in-from-top-2 fill-mode-both text-foreground relative mt-3 h-4 shrink-0 text-sm leading-none font-bold whitespace-nowrap ease-out"
    style={animationTiming(
      SKIP_TIMELINE.labelsDelayMs,
      SKIP_TIMELINE.labelsDurationMs,
    )}
  >
    {Array.from({ length: SEGMENTS + 1 }, (_, index) => (
      <span
        key={index}
        className={`absolute top-0 tabular-nums ${alignClass(index)}`}
        style={{ left: `${(index / SEGMENTS) * 100}%` }}
      >
        {formatTimeMillis((cutoffMs * index) / SEGMENTS)}
      </span>
    ))}
  </div>
);
