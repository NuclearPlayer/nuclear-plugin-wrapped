import type { FC } from 'react';

import type { SkipWave } from '../../stats/types';
import { useTimelineFlag } from '../shared/useTimelineFlag';
import { PlayedClip } from './PlayedClip';
import { Playhead } from './Playhead';
import { SKIP_TIMELINE } from './timeline';
import { WaveBars } from './WaveBars';

type SkipWaveformProps = {
  wave: SkipWave;
};

const playheadPercent = (isSwept: boolean, medianPercent: number) => {
  if (isSwept) {
    return medianPercent;
  }
  return 0;
};

export const SkipWaveform: FC<SkipWaveformProps> = ({ wave }) => {
  const isGrown = useTimelineFlag(SKIP_TIMELINE.waveStartMs);
  const isSwept = useTimelineFlag(SKIP_TIMELINE.sweepStartMs);
  const medianPercent = (wave.medianMs / wave.cutoffMs) * 100;
  const percent = playheadPercent(isSwept, medianPercent);

  return (
    <div className="relative min-h-0 flex-1">
      <div className="bg-foreground absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full" />
      <WaveBars
        bins={wave.bins}
        peak={wave.peak}
        isGrown={isGrown}
        barClassName="bg-foreground"
      />
      <PlayedClip percent={percent}>
        <WaveBars
          bins={wave.bins}
          peak={wave.peak}
          isGrown={isGrown}
          barClassName="bg-primary border-border border-(length:--border-width)"
        />
      </PlayedClip>
      <Playhead
        percent={percent}
        medianMs={wave.medianMs}
        medianPercent={medianPercent}
      />
    </div>
  );
};
