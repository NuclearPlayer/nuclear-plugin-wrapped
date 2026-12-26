import type { MonthPlaytime, PlaytimeSegment } from '../../stats/types';
import type { ChartSeries } from './chartSeries';

export type MonthRow = {
  month: number;
  segments: Record<string, PlaytimeSegment>;
};

const EMPTY_SEGMENT: PlaytimeSegment = {
  msPlayed: 0,
  yearShare: 0,
  monthShare: 0,
};

const segmentOf = (series: ChartSeries, month: MonthPlaytime) => {
  if (series.artistKey === null) {
    return month.other;
  }
  return (
    month.artists.find((artist) => artist.artistKey === series.artistKey) ??
    EMPTY_SEGMENT
  );
};

export const monthRows = (months: MonthPlaytime[], series: ChartSeries[]) =>
  months.map((month): MonthRow => ({
    month: month.month,
    segments: Object.fromEntries(
      series.map((item) => [item.key, segmentOf(item, month)]),
    ),
  }));
