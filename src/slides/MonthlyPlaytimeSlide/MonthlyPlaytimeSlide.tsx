import type { FC } from 'react';

import { HALFTONE_SHADER } from '../../backgrounds/halftoneShader';
import { SlideHeading } from '../shared/SlideHeading';
import { SlideFrame } from '../SlideFrame';
import type { ContentSlideProps } from '../types';
import { PlaytimeCard } from './PlaytimeCard';
import { MONTHLY_TIMELINE } from './timeline';

export const MonthlyPlaytimeSlide: FC<ContentSlideProps> = ({ api, stats }) => (
  <SlideFrame api={api} shader={HALFTONE_SHADER} fillsHeight>
    <div className="mx-auto flex h-full w-full max-w-5xl flex-col gap-4">
      <SlideHeading
        text="Your playtime by month"
        delayMs={MONTHLY_TIMELINE.headingDelayMs}
        durationMs={MONTHLY_TIMELINE.headingDurationMs}
        className="shrink-0 self-start"
      />
      <PlaytimeCard playtime={stats.monthlyPlaytime} />
    </div>
  </SlideFrame>
);
