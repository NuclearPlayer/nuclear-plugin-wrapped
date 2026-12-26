import type { FC } from 'react';

import { formatTimeMillis } from '@nuclearplayer/ui';

import { DropSticker } from '../shared/DropSticker';
import { SKIP_TIMELINE } from './timeline';

const EDGE_PERCENT = 20;

type UsualSkipStickerProps = {
  medianMs: number;
  percent: number;
};

const anchorClass = (percent: number) => {
  if (percent < EDGE_PERCENT) {
    return 'left-0 mb-2 -ml-2';
  }
  if (percent > 100 - EDGE_PERCENT) {
    return 'right-0 mb-2 -mr-2';
  }
  return 'left-1/2 mb-2 -translate-x-1/2';
};

export const UsualSkipSticker: FC<UsualSkipStickerProps> = ({
  medianMs,
  percent,
}) => (
  <DropSticker
    delayMs={SKIP_TIMELINE.stickerDelayMs}
    durationMs={SKIP_TIMELINE.stickerDropMs}
    anchorClassName={anchorClass(percent)}
  >
    You usually skip at {formatTimeMillis(medianMs)}
  </DropSticker>
);
