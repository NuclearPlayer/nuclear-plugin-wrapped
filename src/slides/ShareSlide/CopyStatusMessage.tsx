import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { hardShadow } from '../../design/depth';

export type CopyStatus = 'idle' | 'copied' | 'failed';

const MESSAGES: Record<Exclude<CopyStatus, 'idle'>, string> = {
  copied: 'Copied',
  failed: 'Could not copy the image',
};

type CopyStatusMessageProps = {
  status: Exclude<CopyStatus, 'idle'>;
};

export const CopyStatusMessage: FC<CopyStatusMessageProps> = ({ status }) => (
  <Box
    variant="secondary"
    shadow="none"
    className={`animate-in fade-in zoom-in-75 inline-block h-auto w-auto -rotate-2 px-3 py-1 text-base font-bold duration-300 ease-out ${hardShadow(1.5)}`}
  >
    {MESSAGES[status]}
  </Box>
);
