import type { FC } from 'react';

import type { ChartSeries } from './chartSeries';
import { LegendItem } from './LegendItem';
import { legendItemDelayMs } from './timeline';

type ArtistLegendProps = {
  artists: ChartSeries[];
};

export const ArtistLegend: FC<ArtistLegendProps> = ({ artists }) => (
  <ul className="border-border flex shrink-0 flex-wrap gap-x-5 gap-y-2 border-t-(length:--border-width) pt-3">
    {artists.map((artist, index) => (
      <LegendItem
        key={artist.key}
        artist={artist}
        delayMs={legendItemDelayMs(index)}
      />
    ))}
  </ul>
);
