import type { FC } from 'react';

import type { RankedArtist } from '../../stats/types';
import { SectionLabel } from '../shared/SectionLabel';
import { CountdownRow } from './CountdownRow';
import { rowDelayMs, TOP_ARTIST_TIMELINE } from './timeline';

type CountdownListProps = {
  runnersUp: RankedArtist[];
};

export const CountdownList: FC<CountdownListProps> = ({ runnersUp }) => (
  <div className="flex min-w-0 flex-col gap-6">
    <SectionLabel
      text="Your top artists"
      delayMs={TOP_ARTIST_TIMELINE.headingDelayMs}
      durationMs={TOP_ARTIST_TIMELINE.headingDurationMs}
    />
    <ol className="flex max-w-136 flex-wrap gap-x-6 gap-y-7">
      {runnersUp.map((artist, index) => (
        <CountdownRow
          key={artist.name}
          artist={artist}
          rank={index + 2}
          delayMs={rowDelayMs(runnersUp.length - 1 - index)}
        />
      ))}
    </ol>
  </div>
);
