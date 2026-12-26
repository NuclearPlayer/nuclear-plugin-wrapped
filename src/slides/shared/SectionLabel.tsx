import type { FC } from 'react';

import { animationTiming } from './timing';

type SectionLabelProps = {
  text: string;
  delayMs: number;
  durationMs: number;
};

export const SectionLabel: FC<SectionLabelProps> = ({
  text,
  delayMs,
  durationMs,
}) => (
  <p
    className="animate-in fade-in slide-in-from-top-4 fill-mode-both bg-foreground text-background self-start rounded-md px-3 py-1 text-xl font-bold tracking-tight uppercase ease-out"
    style={animationTiming(delayMs, durationMs)}
  >
    {text}
  </p>
);
