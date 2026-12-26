import type { FC, ReactNode } from 'react';

import { animationTiming } from './timing';

type DropStickerProps = {
  delayMs: number;
  durationMs: number;
  anchorClassName: string;
  children: ReactNode;
};

export const DropSticker: FC<DropStickerProps> = ({
  delayMs,
  durationMs,
  anchorClassName,
  children,
}) => (
  <span
    className={`animate-in fade-in slide-in-from-top-24 zoom-in-150 spin-in-45 fill-mode-both surface-accent-yellow border-border shadow-shadow absolute bottom-full -rotate-6 rounded-md border-(length:--border-width) px-3 py-1 text-xl font-bold whitespace-nowrap tabular-nums ease-[cubic-bezier(0.34,1.56,0.64,1)] ${anchorClassName}`}
    style={animationTiming(delayMs, durationMs)}
  >
    {children}
  </span>
);
