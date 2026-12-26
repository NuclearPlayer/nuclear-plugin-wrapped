import type { FC } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';
import { Button } from '@nuclearplayer/ui';

import { HALFTONE_SHADER } from '../../backgrounds/halftoneShader';
import { SlideBackground } from '../../backgrounds/SlideBackground';
import { animationTiming } from '../shared/timing';
import { FadeInPlace } from './FadeInPlace';
import { NukiSticker } from './NukiSticker';
import { TITLE_TIMELINE } from './timeline';
import { YearStamp } from './YearStamp';

type TitleSlideProps = {
  api: NuclearPluginAPI;
  onStart: () => void;
};

export const TitleSlide: FC<TitleSlideProps> = ({ api, onStart }) => (
  <section className="bg-background relative flex h-full items-center justify-center overflow-hidden">
    <SlideBackground api={api} shader={HALFTONE_SHADER} />
    <div className="relative flex items-end gap-12">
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
          <Button size="lg" onClick={onStart}>
            Start
          </Button>
        </div>
      </div>
      <NukiSticker />
    </div>
  </section>
);
