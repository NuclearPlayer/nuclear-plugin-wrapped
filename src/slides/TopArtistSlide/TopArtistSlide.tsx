import type { FC } from 'react';

import { PAPER_LAYERS_SHADER } from '../../backgrounds/paperLayersShader';
import { animationTiming } from '../shared/timing';
import { SlideFrame } from '../SlideFrame';
import type { ContentSlideProps } from '../types';
import { CountdownList } from './CountdownList';
import { heroDelayMs, impactMs, TOP_ARTIST_TIMELINE } from './timeline';
import { TopArtistHero } from './TopArtistHero';

export const TopArtistSlide: FC<ContentSlideProps> = ({ api, stats }) => {
  const [topArtist, ...runnersUp] = stats.topArtists;
  const impact = impactMs(runnersUp.length);

  return (
    <SlideFrame api={api} shader={PAPER_LAYERS_SHADER}>
      <div
        className="animate-in zoom-in-105 slide-in-from-top-2 flex flex-1 flex-wrap-reverse content-center items-center justify-center gap-10 py-6 ease-out"
        style={animationTiming(impact, TOP_ARTIST_TIMELINE.punchDurationMs)}
      >
        {runnersUp.length > 0 && <CountdownList runnersUp={runnersUp} />}
        <TopArtistHero
          api={api}
          artist={topArtist}
          slamDelayMs={heroDelayMs(runnersUp.length)}
          impactMs={impact}
        />
      </div>
    </SlideFrame>
  );
};
