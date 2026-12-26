import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { animationTiming } from './timing';

type SlideHeadingProps = {
  text: string;
  delayMs: number;
  durationMs: number;
  className?: string;
};

export const SlideHeading: FC<SlideHeadingProps> = ({
  text,
  delayMs,
  durationMs,
  className = '',
}) => (
  <Box
    variant="secondary"
    className={`animate-in fade-in slide-in-from-left-16 fill-mode-both block h-auto w-auto px-5 py-2 text-3xl font-bold tracking-tight uppercase ease-out ${className}`}
    style={animationTiming(delayMs, durationMs)}
  >
    {text}
  </Box>
);
