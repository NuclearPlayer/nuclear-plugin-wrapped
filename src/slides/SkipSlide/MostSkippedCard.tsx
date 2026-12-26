import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { PURPLE } from '../../design/colors';
import { hardShadow, THICK_BORDER } from '../../design/depth';
import type { SkippedTrack } from '../../stats/types';
import { Artwork } from '../shared/Artwork';
import { animationTiming } from '../shared/timing';
import { SkipCountSticker } from './SkipCountSticker';
import { SkippedTrackText } from './SkippedTrackText';
import { SKIP_TIMELINE } from './timeline';

type MostSkippedCardProps = {
  track: SkippedTrack;
};

export const MostSkippedCard: FC<MostSkippedCardProps> = ({ track }) => (
  <Box
    variant="secondary"
    shadow="none"
    className={`animate-in fade-in slide-in-from-bottom-24 -spin-in-6 fill-mode-both relative flex h-auto w-auto shrink-0 items-center gap-4 self-end p-3 ease-[cubic-bezier(0.2,1.5,0.4,1)] ${THICK_BORDER} ${hardShadow(4)}`}
    style={animationTiming(
      SKIP_TIMELINE.trackCardDelayMs,
      SKIP_TIMELINE.trackCardDurationMs,
    )}
  >
    <div
      className={`border-border bg-background size-20 shrink-0 -rotate-3 overflow-hidden rounded-md ${THICK_BORDER} ${hardShadow(2)}`}
    >
      <Artwork
        name={track.title}
        artworkUrl={track.artworkUrl}
        fallbackColor={PURPLE}
        letterClassName="text-4xl leading-none"
      />
    </div>
    <SkippedTrackText title={track.title} artists={track.artists.join(', ')} />
    <SkipCountSticker skips={track.skips} />
  </Box>
);
