import type { FC } from 'react';

import { SOUND_RINGS_SHADER } from '../../backgrounds/soundRingsShader';
import type { RankedTrack } from '../../stats/types';
import { formatPlays } from '../shared/format';
import { formatDuration } from '../shared/format';
import { SlideHeading } from '../shared/SlideHeading';
import { SlideFrame } from '../SlideFrame';
import type { ContentSlideProps } from '../types';
import { TOP_TRACK_TIMELINE } from './timeline';
import { TrackList } from './TrackList';

const listeningTimeOf = (track: RankedTrack) => formatDuration(track.msPlayed);

const playCountOf = (track: RankedTrack) => formatPlays(track.plays);

export const TopTrackSlide: FC<ContentSlideProps> = ({ api, stats }) => (
  <SlideFrame api={api} shader={SOUND_RINGS_SHADER}>
    <div className="mx-auto flex h-full w-full max-w-5xl flex-col gap-4">
      <SlideHeading
        text="Your top tracks"
        delayMs={TOP_TRACK_TIMELINE.headingDelayMs}
        durationMs={TOP_TRACK_TIMELINE.headingDurationMs}
        className="shrink-0 self-start"
      />
      <div className="my-auto grid grid-cols-2 gap-8 pl-2">
        <TrackList
          label="Top tracks by playtime"
          tracks={stats.topTracks.byPlaytime}
          valueOf={listeningTimeOf}
        />
        <TrackList
          label="Top tracks by number of plays"
          tracks={stats.topTracks.byPlays}
          valueOf={playCountOf}
        />
      </div>
    </div>
  </SlideFrame>
);
