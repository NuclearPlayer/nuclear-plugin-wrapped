import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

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
    className="animate-in fade-in zoom-in-75 inline-block h-auto w-auto -rotate-2 px-3 py-1 text-base font-bold shadow-[3px_3px_0_var(--border)] duration-300 ease-out"
  >
    {MESSAGES[status]}
  </Box>
);
