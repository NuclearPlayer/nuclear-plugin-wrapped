import type { FC } from 'react';

import { NUKI_IMAGE_URL } from '../../config';
import { TITLE_TIMELINE } from './timeline';

export const NukiSticker: FC = () => (
  <img
    src={NUKI_IMAGE_URL}
    alt=""
    className="wrapped-rise w-60 shrink-0 drop-shadow-[6px_6px_0_var(--border)]"
    style={{ animationDelay: `${TITLE_TIMELINE.nukiDelayMs}ms` }}
  />
);
