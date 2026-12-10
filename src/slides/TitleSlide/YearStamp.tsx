import type { FC } from 'react';

import { TITLE_TIMELINE } from './timeline';

type YearStampProps = {
  year: number;
};

const digitDelay = (index: number) =>
  `${TITLE_TIMELINE.firstDigitDelayMs + index * TITLE_TIMELINE.digitStaggerMs}ms`;

export const YearStamp: FC<YearStampProps> = ({ year }) => (
  <h1
    aria-label={String(year)}
    className="text-foreground flex text-[14rem] leading-none font-black tracking-tighter"
  >
    {String(year)
      .split('')
      .map((digit, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="wrapped-stamp inline-block"
          style={{ animationDelay: digitDelay(index) }}
        >
          {digit}
        </span>
      ))}
  </h1>
);
