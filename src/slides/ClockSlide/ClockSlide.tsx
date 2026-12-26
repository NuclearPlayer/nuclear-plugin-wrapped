import type { FC } from 'react';

import { SOUND_RINGS_SHADER } from '../../backgrounds/soundRingsShader';
import { SlideFrame } from '../SlideFrame';
import type { ContentSlideProps } from '../types';
import { HourChart } from './HourChart';
import { PeakHeadline } from './PeakHeadline';

export const ClockSlide: FC<ContentSlideProps> = ({ api, stats }) => (
  <SlideFrame api={api} shader={SOUND_RINGS_SHADER} fillsHeight>
    <div className="flex h-full items-stretch gap-10 p-10">
      <PeakHeadline peakHour={stats.hourly.peakHour} />
      <HourChart listening={stats.hourly} />
    </div>
  </SlideFrame>
);
