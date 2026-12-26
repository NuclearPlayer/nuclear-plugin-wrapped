import type { FC } from 'react';

import { FadeInPlace } from './FadeInPlace';
import { TITLE_TIMELINE } from './timeline';

export const YearStamp: FC = () => (
  <h1 className="text-foreground flex text-[14rem] leading-none font-bold tracking-tighter">
    {'2026'.split('').map((digit, index) => (
      <FadeInPlace
        key={index}
        delayMs={
          TITLE_TIMELINE.firstDigitDelayMs +
          index * TITLE_TIMELINE.digitStaggerMs
        }
        className="text-shadow-[8px_8px_0_var(--primary)]"
      >
        {digit}
      </FadeInPlace>
    ))}
  </h1>
);
