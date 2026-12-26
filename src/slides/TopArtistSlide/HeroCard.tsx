import type { FC } from 'react';

import { artworkFallbackColor } from '../../design/colors';
import { hardShadow, THICK_BORDER } from '../../design/depth';
import type { RankedArtist } from '../../stats/types';
import { Artwork } from '../shared/Artwork';
import { RankSticker } from '../shared/RankSticker';
import { animationTiming } from '../shared/timing';
import { TOP_ARTIST_TIMELINE } from './timeline';

type HeroCardProps = {
  artist: RankedArtist;
  slamDelayMs: number;
  impactMs: number;
};

export const HeroCard: FC<HeroCardProps> = ({
  artist,
  slamDelayMs,
  impactMs,
}) => (
  <div className="relative size-52 shrink-0">
    <div
      className={`animate-in zoom-in-0 spin-in-45 fill-mode-both bg-accent-purple border-border absolute inset-0 rotate-9 rounded-md ease-[cubic-bezier(0.2,1.6,0.4,1)] ${THICK_BORDER}`}
      style={animationTiming(
        impactMs + TOP_ARTIST_TIMELINE.backdropOffsetMs,
        TOP_ARTIST_TIMELINE.backdropDurationMs,
      )}
    />
    <div
      className={`animate-in fade-in zoom-in-300 -spin-in-30 fill-mode-both border-border bg-background absolute inset-0 -rotate-3 overflow-hidden rounded-md ease-[cubic-bezier(0.55,0,0.9,0.4)] ${THICK_BORDER} ${hardShadow(5)}`}
      style={animationTiming(
        slamDelayMs,
        TOP_ARTIST_TIMELINE.heroSlamDurationMs,
      )}
    >
      <Artwork
        name={artist.name}
        artworkUrl={artist.artworkUrl}
        fallbackColor={artworkFallbackColor(1)}
        letterClassName="text-9xl"
      />
    </div>
    <RankSticker
      rank={1}
      size="hero"
      delayMs={impactMs + TOP_ARTIST_TIMELINE.badgeOffsetMs}
      durationMs={TOP_ARTIST_TIMELINE.badgeDurationMs}
    />
  </div>
);
