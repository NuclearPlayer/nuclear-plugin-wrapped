import type { FC } from 'react';

import { formatCount } from '../shared/format';
import { MINUTES_TIMELINE } from './timeline';
import { useCountUp } from './useCountUp';

type MinutesCountProps = {
  minutes: number;
};

const NUMBER_CLASSES =
  'col-start-1 row-start-1 text-right text-[7rem] leading-none font-bold tracking-tighter tabular-nums text-shadow-[8px_8px_0_var(--primary)]';

export const MinutesCount: FC<MinutesCountProps> = ({ minutes }) => {
  const count = useCountUp(
    minutes,
    MINUTES_TIMELINE.countDelayMs,
    MINUTES_TIMELINE.countDurationMs,
  );

  return (
    <span className="text-foreground grid">
      <span className={`invisible ${NUMBER_CLASSES}`}>
        {formatCount(minutes)}
      </span>
      <span className={NUMBER_CLASSES}>{formatCount(count)}</span>
    </span>
  );
};
