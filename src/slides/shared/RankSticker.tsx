import type { FC } from 'react';

import { rankColor } from '../../design/colors';
import { animationTiming } from './timing';

type RankStickerSize = 'hero' | 'row' | 'compactRow';

const SIZE_CLASSES: Record<RankStickerSize, string> = {
  hero: '-top-5 -left-5 size-16 text-4xl',
  row: '-top-4 -left-4 size-14 text-3xl',
  compactRow: '-top-3 -left-4 size-8 text-base',
};

type RankStickerProps = {
  rank: number;
  size: RankStickerSize;
  delayMs: number;
  durationMs: number;
};

export const RankSticker: FC<RankStickerProps> = ({
  rank,
  size,
  delayMs,
  durationMs,
}) => (
  <span
    className={`animate-in zoom-in-0 spin-in-90 fill-mode-both border-border absolute z-10 flex -rotate-6 items-center justify-center rounded-md border-4 leading-none font-bold shadow-[4px_4px_0_var(--border)] ease-[cubic-bezier(0.2,1.6,0.4,1)] ${SIZE_CLASSES[size]} ${rankColor(rank).className}`}
    style={animationTiming(delayMs, durationMs)}
  >
    {rank}
  </span>
);
