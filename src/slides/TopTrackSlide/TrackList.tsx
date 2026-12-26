import type { FC } from 'react';

import type { RankedTrack } from '../../stats/types';
import { SectionLabel } from '../shared/SectionLabel';
import { rowDelayMs, TOP_TRACK_TIMELINE } from './timeline';
import { TrackRow } from './TrackRow';

type TrackListProps = {
  label: string;
  tracks: RankedTrack[];
  valueOf: (track: RankedTrack) => string;
};

export const TrackList: FC<TrackListProps> = ({ label, tracks, valueOf }) => (
  <div className="flex min-w-0 flex-col gap-3">
    <SectionLabel
      text={label}
      delayMs={TOP_TRACK_TIMELINE.labelDelayMs}
      durationMs={TOP_TRACK_TIMELINE.labelDurationMs}
    />
    <ol className="flex flex-col gap-2">
      {tracks.map((track, index) => (
        <TrackRow
          key={track.key}
          track={track}
          rank={index + 1}
          value={valueOf(track)}
          delayMs={rowDelayMs(index)}
        />
      ))}
    </ol>
  </div>
);
