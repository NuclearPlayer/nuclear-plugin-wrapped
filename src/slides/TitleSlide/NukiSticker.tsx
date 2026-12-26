import type { FC } from 'react';

import { NUKI_RECEIPT_URL } from '../../config';
import { animationTiming } from '../shared/timing';
import { TITLE_TIMELINE } from './timeline';

export const NukiSticker: FC = () => (
  <img
    src={NUKI_RECEIPT_URL}
    alt=""
    className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both aspect-square w-60 shrink-0 object-contain object-bottom drop-shadow-[calc(var(--shadow-x)*3)_calc(var(--shadow-y)*3)_0_var(--border)] ease-out"
    style={animationTiming(
      TITLE_TIMELINE.nukiDelayMs,
      TITLE_TIMELINE.entryDurationMs,
    )}
  />
);
