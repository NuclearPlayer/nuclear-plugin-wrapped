import type { FC, ReactNode } from 'react';

import { useEntryAnimation } from '../shared/useEntryAnimation';
import { TITLE_TIMELINE } from './timeline';

type FadeInPlaceProps = {
  delayMs: number;
  className?: string;
  children: ReactNode;
};

const FADE_KEYFRAMES: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];

export const FadeInPlace: FC<FadeInPlaceProps> = ({
  delayMs,
  className = '',
  children,
}) => {
  const ref = useEntryAnimation<HTMLSpanElement>(
    FADE_KEYFRAMES,
    delayMs,
    TITLE_TIMELINE.entryDurationMs,
    'ease-out',
  );

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  );
};
