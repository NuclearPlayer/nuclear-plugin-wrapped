import type { FC } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';
import { Box } from '@nuclearplayer/ui';

import { hardShadow } from '../../design/depth';
import type { RankedArtist } from '../../stats/types';
import { formatPlaysInTime } from '../shared/format';
import { animationTiming } from '../shared/timing';
import { HeroCard } from './HeroCard';
import { countLetters } from './nameLetters';
import { NameStamp } from './NameStamp';
import { PlayTopTracksButton } from './PlayTopTracksButton';
import { buttonDelayMs, statsDelayMs, TOP_ARTIST_TIMELINE } from './timeline';

type TopArtistHeroProps = {
  api: NuclearPluginAPI;
  artist: RankedArtist;
  slamDelayMs: number;
  impactMs: number;
};

export const TopArtistHero: FC<TopArtistHeroProps> = ({
  api,
  artist,
  slamDelayMs,
  impactMs,
}) => {
  const letterCount = countLetters(artist.name);

  return (
    <div className="flex w-72 shrink-0 flex-col items-start @5xl:w-88">
      <HeroCard artist={artist} slamDelayMs={slamDelayMs} impactMs={impactMs} />
      <Box
        variant="secondary"
        shadow="none"
        className={`animate-in fade-in slide-in-from-bottom-8 fill-mode-both relative z-10 -mt-10 ml-10 flex h-auto w-auto flex-col items-start gap-3 self-stretch px-5 py-4 ease-out ${hardShadow(3)}`}
        style={animationTiming(
          impactMs + TOP_ARTIST_TIMELINE.plateOffsetMs,
          TOP_ARTIST_TIMELINE.plateDurationMs,
        )}
      >
        <NameStamp name={artist.name} impactMs={impactMs} />
        <p
          className="animate-in fade-in slide-in-from-left-6 fill-mode-both text-lg font-bold ease-out"
          style={animationTiming(
            statsDelayMs(impactMs, letterCount),
            TOP_ARTIST_TIMELINE.statsDurationMs,
          )}
        >
          {formatPlaysInTime(artist.plays, artist.msPlayed)}
        </p>
        {artist.playableTracks.length > 0 && (
          <div
            className="animate-in fade-in zoom-in-150 fill-mode-both ease-[cubic-bezier(0.2,1.5,0.4,1)]"
            style={animationTiming(
              buttonDelayMs(impactMs, letterCount),
              TOP_ARTIST_TIMELINE.buttonDurationMs,
            )}
          >
            <PlayTopTracksButton api={api} artist={artist} />
          </div>
        )}
      </Box>
    </div>
  );
};
