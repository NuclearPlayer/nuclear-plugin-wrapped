import { type FC, useMemo } from 'react';

import { Box } from '@nuclearplayer/ui';

import { hardShadow } from '../../design/depth';
import type { MonthlyPlaytime } from '../../stats/types';
import { animationTiming } from '../shared/timing';
import { ArtistLegend } from './ArtistLegend';
import { artistSeries, OTHER_SERIES } from './chartSeries';
import { monthRows } from './monthRows';
import { PlaytimeChart } from './PlaytimeChart';
import { MONTHLY_TIMELINE } from './timeline';

type PlaytimeCardProps = {
  playtime: MonthlyPlaytime;
};

export const PlaytimeCard: FC<PlaytimeCardProps> = ({ playtime }) => {
  const artists = useMemo(
    () => artistSeries(playtime.namedArtists),
    [playtime.namedArtists],
  );
  const series = useMemo(() => [OTHER_SERIES, ...artists], [artists]);
  const rows = useMemo(
    () => monthRows(playtime.months, series),
    [playtime.months, series],
  );

  return (
    <Box
      variant="secondary"
      shadow="none"
      className={`animate-in fade-in slide-in-from-bottom-16 fill-mode-both flex h-auto min-h-0 w-auto flex-1 flex-col gap-3 px-6 pt-6 pb-4 ease-out ${hardShadow(6)}`}
      style={animationTiming(
        MONTHLY_TIMELINE.cardDelayMs,
        MONTHLY_TIMELINE.cardDurationMs,
      )}
    >
      <PlaytimeChart rows={rows} series={series} />
      {artists.length > 0 && <ArtistLegend artists={artists} />}
    </Box>
  );
};
