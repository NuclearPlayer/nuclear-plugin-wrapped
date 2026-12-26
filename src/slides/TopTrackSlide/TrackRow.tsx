import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { artworkFallbackColor } from '../../design/colors';
import { hardShadow } from '../../design/depth';
import type { RankedTrack } from '../../stats/types';
import { Artwork } from '../shared/Artwork';
import { RankSticker } from '../shared/RankSticker';
import { animationTiming } from '../shared/timing';
import { TOP_TRACK_TIMELINE } from './timeline';

type TrackRowProps = {
  track: RankedTrack;
  rank: number;
  value: string;
  delayMs: number;
};

export const TrackRow: FC<TrackRowProps> = ({
  track,
  rank,
  value,
  delayMs,
}) => (
  <li>
    <Box
      variant="secondary"
      shadow="none"
      className={`animate-in fade-in slide-in-from-bottom-6 fill-mode-both h-auto items-center gap-3 p-1.5 pr-3 ease-[cubic-bezier(0.2,1.5,0.4,1)] ${hardShadow(2)}`}
      style={animationTiming(delayMs, TOP_TRACK_TIMELINE.rowDurationMs)}
    >
      <div className="relative shrink-0">
        <div className="border-border size-12 overflow-hidden rounded-sm border-(length:--border-width)">
          <Artwork
            name={track.title}
            artworkUrl={track.artworkUrl}
            fallbackColor={artworkFallbackColor(rank)}
            letterClassName="text-3xl leading-none"
          />
        </div>
        <RankSticker
          rank={rank}
          size="compactRow"
          delayMs={delayMs + TOP_TRACK_TIMELINE.rowBadgeOffsetMs}
          durationMs={TOP_TRACK_TIMELINE.rowBadgeDurationMs}
        />
      </div>
      <div className="min-w-0 flex-1 leading-tight wrap-anywhere">
        <p className="font-bold">{track.title}</p>
        <p className="text-sm font-bold">{track.artists.join(', ')}</p>
      </div>
      <p className="shrink-0 text-sm font-bold whitespace-nowrap tabular-nums">
        {value}
      </p>
    </Box>
  </li>
);
