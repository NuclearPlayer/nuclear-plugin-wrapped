import type { FC } from 'react';

import { barDelayMs } from './timeline';
import { WaveBar } from './WaveBar';

const MIN_BAR_PERCENT = 6;

type WaveBarsProps = {
  bins: number[];
  peak: number;
  isGrown: boolean;
  barClassName: string;
};

const barHeightPercent = (count: number, peak: number) =>
  Math.max(MIN_BAR_PERCENT, (count / peak) * 100);

export const WaveBars: FC<WaveBarsProps> = ({
  bins,
  peak,
  isGrown,
  barClassName,
}) => (
  <div className="absolute inset-0 flex gap-1">
    {bins.map((count, index) => (
      <WaveBar
        key={index}
        heightPercent={barHeightPercent(count, peak)}
        delayMs={barDelayMs(index, bins.length)}
        isGrown={isGrown}
        className={barClassName}
      />
    ))}
  </div>
);
