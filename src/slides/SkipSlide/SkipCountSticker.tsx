import type { FC } from 'react';

import { formatCount } from '../shared/format';
import { animationTiming } from '../shared/timing';
import { SKIP_TIMELINE } from './timeline';

type SkipCountStickerProps = {
  skips: number;
};

const skipCountText = (skips: number) => {
  if (skips === 1) {
    return 'skipped once';
  }
  return `skipped ${formatCount(skips)} times`;
};

export const SkipCountSticker: FC<SkipCountStickerProps> = ({ skips }) => (
  <span
    className="animate-in zoom-in-0 spin-in-90 fill-mode-both surface-accent-orange border-border absolute -top-5 -right-5 rotate-6 rounded-md border-4 px-3 py-1 text-lg font-bold whitespace-nowrap tabular-nums shadow-[4px_4px_0_var(--border)] ease-[cubic-bezier(0.2,1.6,0.4,1)]"
    style={animationTiming(
      SKIP_TIMELINE.countStickerDelayMs,
      SKIP_TIMELINE.countStickerDurationMs,
    )}
  >
    {skipCountText(skips)}
  </span>
);
