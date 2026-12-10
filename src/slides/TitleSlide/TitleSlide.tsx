import type { FC } from 'react';

import { HalftoneBackground } from './HalftoneBackground';
import { NukiSticker } from './NukiSticker';
import { TitleSlideStyles } from './TitleSlideStyles';
import { TITLE_TIMELINE } from './timeline';
import { YearStamp } from './YearStamp';

type TitleSlideProps = {
  year: number;
  onError: (error: Error) => void;
};

export const TitleSlide: FC<TitleSlideProps> = ({ year, onError }) => (
  <section className="bg-background relative flex h-full min-h-[600px] items-center justify-center overflow-hidden">
    <TitleSlideStyles />
    <HalftoneBackground onError={onError} />
    <div className="pointer-events-none relative flex items-end gap-12">
      <div className="flex flex-col items-start gap-2">
        <p
          className="wrapped-rise text-foreground text-5xl font-black tracking-tight uppercase"
          style={{ animationDelay: `${TITLE_TIMELINE.kickerDelayMs}ms` }}
        >
          Nuclear Wrapped
        </p>
        <YearStamp year={year} />
      </div>
      <NukiSticker />
    </div>
  </section>
);
