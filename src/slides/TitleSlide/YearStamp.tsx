import type { FC } from 'react';

import { TITLE_TIMELINE } from './timeline';

type YearStampProps = {
  year: number;
};

const digitDelay = (index: number) =>
  `${TITLE_TIMELINE.firstDigitDelayMs + index * TITLE_TIMELINE.digitStaggerMs}ms`;

export const YearStamp: FC<YearStampProps> = ({ year }) => (
  <h1 className="text-foreground flex text-[14rem] leading-none font-black tracking-tighter">
    {String(year)
      .split('')
      .map((digit, index) => (
        <span
          key={index}
          className="animate-in fade-in zoom-in-140 fill-mode-both inline-block duration-500 ease-out text-shadow-[8px_8px_0_var(--primary)]"
          style={{ animationDelay: digitDelay(index) }}
        >
          {digit}
        </span>
      ))}
  </h1>
);
