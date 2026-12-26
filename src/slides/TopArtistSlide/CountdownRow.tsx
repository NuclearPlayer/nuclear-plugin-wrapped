import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { artworkFallbackColor } from '../../design/colors';
import type { RankedArtist } from '../../stats/types';
import { Artwork } from '../shared/Artwork';
import { formatDuration } from '../shared/format';
import { RankSticker } from '../shared/RankSticker';
import { animationTiming } from '../shared/timing';
import { TOP_ARTIST_TIMELINE } from './timeline';

type CountdownRowProps = {
  artist: RankedArtist;
  rank: number;
  delayMs: number;
};

export const CountdownRow: FC<CountdownRowProps> = ({
  artist,
  rank,
  delayMs,
}) => (
  <li
    className="animate-in fade-in slide-in-from-left-[140%] -spin-in-6 fill-mode-both flex items-center gap-3 ease-[cubic-bezier(0.2,1.5,0.4,1)]"
    style={animationTiming(delayMs, TOP_ARTIST_TIMELINE.rowDurationMs)}
  >
    <div className="relative shrink-0">
      <div className="border-border bg-background size-[8.5rem] overflow-hidden rounded-md border-4 shadow-[6px_6px_0_var(--border)]">
        <Artwork
          name={artist.name}
          artworkUrl={artist.artworkUrl}
          fallbackColor={artworkFallbackColor(rank)}
          letterClassName="text-6xl"
        />
      </div>
      <RankSticker
        rank={rank}
        size="row"
        delayMs={delayMs + TOP_ARTIST_TIMELINE.stickerOffsetMs}
        durationMs={TOP_ARTIST_TIMELINE.stickerDurationMs}
      />
    </div>
    <Box
      variant="secondary"
      shadow="none"
      className="flex h-auto w-28 flex-col gap-1 px-2 py-1.5 shadow-[3px_3px_0_var(--border)]"
    >
      <span className="text-sm leading-tight font-bold wrap-anywhere">
        {artist.name}
      </span>
      <span className="text-xs font-bold whitespace-nowrap">
        {formatDuration(artist.msPlayed)}
      </span>
    </Box>
  </li>
);
