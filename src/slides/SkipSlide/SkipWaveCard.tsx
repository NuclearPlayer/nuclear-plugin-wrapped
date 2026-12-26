import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { hardShadow } from '../../design/depth';
import type { SkipWave } from '../../stats/types';
import { animationTiming } from '../shared/timing';
import { SkipWaveform } from './SkipWaveform';
import { TimeLabels } from './TimeLabels';
import { SKIP_TIMELINE } from './timeline';

type SkipWaveCardProps = {
  wave: SkipWave;
};

export const SkipWaveCard: FC<SkipWaveCardProps> = ({ wave }) => (
  <div
    className="animate-in fade-in slide-in-from-bottom-16 fill-mode-both flex max-h-120 min-h-0 flex-1 flex-col ease-out"
    style={animationTiming(
      SKIP_TIMELINE.waveCardDelayMs,
      SKIP_TIMELINE.waveCardDurationMs,
    )}
  >
    <Box
      variant="secondary"
      shadow="none"
      className={`animate-in zoom-in-105 flex h-auto min-h-0 w-auto flex-1 flex-col px-6 pt-16 pb-4 ease-out ${hardShadow(6)}`}
      style={animationTiming(
        SKIP_TIMELINE.punchDelayMs,
        SKIP_TIMELINE.punchDurationMs,
      )}
    >
      <SkipWaveform wave={wave} />
      <TimeLabels cutoffMs={wave.cutoffMs} />
    </Box>
  </div>
);
