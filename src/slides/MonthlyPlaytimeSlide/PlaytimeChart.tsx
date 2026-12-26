import type { FC } from 'react';
import {
  Bar,
  BarChart,
  BarStack,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { monthName } from '../shared/format';
import type { ChartSeries } from './chartSeries';
import type { MonthRow } from './monthRows';
import { SegmentTooltip } from './SegmentTooltip';
import { MONTHLY_TIMELINE } from './timeline';

type PlaytimeChartProps = {
  rows: MonthRow[];
  series: ChartSeries[];
};

const STACK_RADIUS: [number, number, number, number] = [4, 4, 0, 0];
const INK = 'var(--border)';
const AXIS_TICK = {
  className:
    'fill-muted-foreground font-heading text-sm font-extrabold tabular-nums',
};
const AXIS_LINE = { stroke: INK, className: 'stroke-(length:--border-width)' };
const ACTIVE_BAR = { className: 'stroke-4' };

const percentLabel = (percent: number) => `${percent}%`;

export const PlaytimeChart: FC<PlaytimeChartProps> = ({ rows, series }) => (
  <div className="min-h-0 flex-1">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={rows}>
        <CartesianGrid
          vertical={false}
          stroke={INK}
          strokeOpacity={0.25}
          strokeDasharray="6 6"
          className="stroke-(length:--border-width)"
        />
        <XAxis
          dataKey="month"
          tickFormatter={monthName}
          tickLine={false}
          axisLine={AXIS_LINE}
          tick={AXIS_TICK}
        />
        <YAxis
          tickFormatter={percentLabel}
          allowDecimals={false}
          tickLine={false}
          axisLine={false}
          tick={AXIS_TICK}
          width={48}
        />
        <Tooltip
          cursor={false}
          shared={false}
          content={<SegmentTooltip series={series} />}
        />
        <BarStack radius={STACK_RADIUS}>
          {series.map((item) => (
            <Bar
              key={item.key}
              name={item.key}
              dataKey={(row: MonthRow) =>
                row.segments[item.key].yearShare * 100
              }
              fill={item.color}
              stroke={INK}
              className="stroke-(length:--border-width)"
              activeBar={ACTIVE_BAR}
              maxBarSize={112}
              animationBegin={MONTHLY_TIMELINE.chartGrowBeginMs}
            />
          ))}
        </BarStack>
      </BarChart>
    </ResponsiveContainer>
  </div>
);
