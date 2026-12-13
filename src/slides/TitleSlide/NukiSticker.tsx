import type { FC } from 'react';

import { NUKI_IMAGE_URL } from '../../config';
import { TITLE_TIMELINE } from './timeline';

export const NukiSticker: FC = () => (
  <img
    src={NUKI_IMAGE_URL}
    alt=""
    className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both w-60 shrink-0 duration-500 ease-out drop-shadow-[6px_6px_0_var(--border)]"
    style={{ animationDelay: `${TITLE_TIMELINE.nukiDelayMs}ms` }}
  />
);
