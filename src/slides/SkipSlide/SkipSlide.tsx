import type { FC } from 'react';

import { HALFTONE_SHADER } from '../../backgrounds/halftoneShader';
import { SlideHeading } from '../shared/SlideHeading';
import { SlideFrame } from '../SlideFrame';
import type { ContentSlideProps } from '../types';
import { MostSkippedCard } from './MostSkippedCard';
import { NoSkipsMessage } from './NoSkipsMessage';
import { SkipWaveCard } from './SkipWaveCard';
import { SKIP_TIMELINE } from './timeline';

export const SkipSlide: FC<ContentSlideProps> = ({ api, stats }) => (
  <SlideFrame api={api} shader={HALFTONE_SHADER} fillsHeight>
    <div className="mx-auto flex h-full w-full max-w-5xl flex-col justify-center gap-4">
      <SlideHeading
        text="When you skip"
        delayMs={SKIP_TIMELINE.headingDelayMs}
        durationMs={SKIP_TIMELINE.headingDurationMs}
        className="shrink-0 self-start"
      />
      {stats.skips === null && <NoSkipsMessage />}
      {stats.skips !== null && (
        <>
          <SkipWaveCard wave={stats.skips.wave} />
          <MostSkippedCard track={stats.skips.mostSkipped} />
        </>
      )}
    </div>
  </SlideFrame>
);
