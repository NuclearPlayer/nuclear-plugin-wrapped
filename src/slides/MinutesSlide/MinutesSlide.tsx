import type { FC } from 'react';

import { LIQUID_STRIPES_SHADER } from '../../backgrounds/liquidStripesShader';
import { SlideHeading } from '../shared/SlideHeading';
import { SlideFrame } from '../SlideFrame';
import type { ContentSlideProps } from '../types';
import { ListeningTimeCaption } from './ListeningTimeCaption';
import { MinutesCard } from './MinutesCard';
import { MINUTES_TIMELINE } from './timeline';

export const MinutesSlide: FC<ContentSlideProps> = ({ api, stats }) => (
  <SlideFrame api={api} shader={LIQUID_STRIPES_SHADER}>
    <div className="flex h-full flex-col items-center justify-center gap-4">
      <SlideHeading
        text="You listened for"
        delayMs={MINUTES_TIMELINE.headingDelayMs}
        durationMs={MINUTES_TIMELINE.headingDurationMs}
      />
      <MinutesCard minutes={stats.listeningTime.minutes} />
      <ListeningTimeCaption listeningTime={stats.listeningTime} />
    </div>
  </SlideFrame>
);
