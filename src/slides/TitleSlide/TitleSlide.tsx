import type { FC, ReactNode } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import { HALFTONE_SHADER } from '../../backgrounds/halftoneShader';
import { animationTiming } from '../shared/timing';
import { SlideFrame } from '../SlideFrame';
import { FadeInPlace } from './FadeInPlace';
import { NukiSticker } from './NukiSticker';
import { TITLE_TIMELINE } from './timeline';
import { YearStamp } from './YearStamp';

type TitleSlideProps = {
  api: NuclearPluginAPI;
  children: ReactNode;
};

export const TitleSlide: FC<TitleSlideProps> = ({ api, children }) => (
  <SlideFrame api={api} shader={HALFTONE_SHADER}>
    <div className="m-auto flex flex-wrap items-end justify-center gap-12">
      <div className="flex flex-col items-start gap-2">
        <p className="text-foreground text-5xl font-bold tracking-tight uppercase">
          <FadeInPlace delayMs={TITLE_TIMELINE.headingDelayMs}>
            Nuclear Wrapped
          </FadeInPlace>
        </p>
        <YearStamp />
        <div
          className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both pt-6 ease-out"
          style={animationTiming(
            TITLE_TIMELINE.startButtonDelayMs,
            TITLE_TIMELINE.entryDurationMs,
          )}
        >
          {children}
        </div>
      </div>
      <NukiSticker />
    </div>
  </SlideFrame>
);
