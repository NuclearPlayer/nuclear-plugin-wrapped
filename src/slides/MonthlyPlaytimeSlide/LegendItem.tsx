import type { FC } from 'react';

import { animationTiming } from '../shared/timing';
import type { ChartSeries } from './chartSeries';
import { MONTHLY_TIMELINE } from './timeline';

type LegendItemProps = {
  artist: ChartSeries;
  delayMs: number;
};

export const LegendItem: FC<LegendItemProps> = ({ artist, delayMs }) => (
  <li
    className="animate-in fade-in zoom-in-0 fill-mode-both flex items-center gap-2 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
    style={animationTiming(delayMs, MONTHLY_TIMELINE.legendItemDurationMs)}
  >
    <span
      className="border-border size-4 shrink-0 rounded-sm border-(length:--border-width)"
      style={{ backgroundColor: artist.color }}
    />
    <span className="text-foreground text-base leading-tight font-bold">
      {artist.name}
    </span>
  </li>
);
