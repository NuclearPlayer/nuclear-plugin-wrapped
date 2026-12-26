import type { FC } from 'react';

import { Box } from '@nuclearplayer/ui';

import { formatDuration } from '../shared/format';
import { longMonthName } from '../shared/format';
import type { ChartSeries } from './chartSeries';
import type { MonthRow } from './monthRows';

type TooltipItem = {
  name?: string | number;
  payload: MonthRow;
};

type SegmentTooltipProps = {
  series: ChartSeries[];
  active?: boolean;
  payload?: TooltipItem[];
};

const formatShare = (percent: number) => {
  if (percent < 1) {
    return 'Less than 1%';
  }
  return `${Math.round(percent)}%`;
};

export const SegmentTooltip: FC<SegmentTooltipProps> = ({
  series,
  active,
  payload,
}) => {
  const item = payload?.[0];
  const segment = series.find((candidate) => candidate.key === item?.name);
  if (!active || item === undefined || segment === undefined) {
    return null;
  }
  const playtime = item.payload.segments[segment.key];
  const month = item.payload.month;

  return (
    <Box
      variant="secondary"
      shadow="none"
      className="flex h-auto w-max max-w-64 flex-col gap-0.5 border-2 px-3 py-2 shadow-[4px_4px_0_var(--border)]"
    >
      <p className="text-base leading-tight font-bold wrap-break-word">
        {segment.name}
      </p>
      <p className="text-sm font-bold">{longMonthName(month)}</p>
      <p className="text-sm font-bold tabular-nums">
        {`${formatDuration(playtime.msPlayed)}, ${formatShare(playtime.monthShare * 100)} of the month`}
      </p>
    </Box>
  );
};
