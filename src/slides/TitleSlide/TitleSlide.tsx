import type { FC } from 'react';

import { Button } from '@nuclearplayer/ui';

import { HalftoneBackground } from './HalftoneBackground';
import { NukiSticker } from './NukiSticker';
import { TITLE_TIMELINE } from './timeline';
import { YearStamp } from './YearStamp';

type TitleSlideProps = {
  year: number;
  onStart: () => void;
  onError: (error: Error) => void;
};

export const TitleSlide: FC<TitleSlideProps> = ({ year, onStart, onError }) => (
  <section className="bg-background relative flex h-full min-h-[600px] items-center justify-center overflow-hidden">
    <HalftoneBackground onError={onError} />
    <div className="relative flex items-end gap-12">
      <div className="flex flex-col items-start gap-2">
        <p
          className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both text-foreground text-5xl font-black tracking-tight uppercase duration-500 ease-out"
          style={{ animationDelay: `${TITLE_TIMELINE.kickerDelayMs}ms` }}
        >
          Nuclear Wrapped
        </p>
        <YearStamp year={year} />
        <div
          className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both pt-6 duration-500 ease-out"
          style={{ animationDelay: `${TITLE_TIMELINE.startButtonDelayMs}ms` }}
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
