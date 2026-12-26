import type { FC } from 'react';

import { animationTiming } from '../shared/timing';
import { splitNameIntoWords } from './nameLetters';
import { letterDelayMs, TOP_ARTIST_TIMELINE } from './timeline';

type NameStampProps = {
  name: string;
  impactMs: number;
};

export const NameStamp: FC<NameStampProps> = ({ name, impactMs }) => (
  <h2 className="text-foreground text-4xl leading-[1.1] font-bold tracking-tight">
    {splitNameIntoWords(name).map(
      ({ letters, firstLetterIndex }, wordIndex) => (
        <span key={firstLetterIndex}>
          {wordIndex > 0 && ' '}
          <span className="inline-flex flex-wrap">
            {letters.map((letter, letterIndex) => (
              <span
                key={letterIndex}
                className="animate-in fade-in zoom-in-250 fill-mode-both inline-block ease-out text-shadow-[5px_5px_0_var(--primary)]"
                style={animationTiming(
                  letterDelayMs(impactMs, firstLetterIndex + letterIndex),
                  TOP_ARTIST_TIMELINE.letterDurationMs,
                )}
              >
                {letter}
              </span>
            ))}
          </span>
        </span>
      ),
    )}
  </h2>
);
