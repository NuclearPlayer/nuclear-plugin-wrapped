import { groupBy, maxBy, median } from 'es-toolkit';

import type { HistoryEntry } from '@nuclearplayer/plugin-sdk';

import { trackKey } from './plays';
import type { SkippedTrack, SkipStats, SkipWave } from './types';

const FIRST_COUNTED_POSITION_MS = 1000;
const BIN_MS = 5_000;
const MAX_BIN_COUNT = 120;
const CUTOFF_STEP_MS = 30_000;
const MIN_CUTOFF_MS = 60_000;
const CUTOFF_PERCENTILE = 0.95;

type Skip = HistoryEntry & { endPositionMs: number };

const isSkip = (play: HistoryEntry): play is Skip =>
  play.endReason === 'skipped' &&
  play.endPositionMs !== null &&
  play.endPositionMs >= FIRST_COUNTED_POSITION_MS;

const cutoff = (sorted: number[]) => {
  const percentile = sorted[Math.ceil(CUTOFF_PERCENTILE * sorted.length) - 1];
  return Math.max(
    MIN_CUTOFF_MS,
    Math.ceil(percentile / CUTOFF_STEP_MS) * CUTOFF_STEP_MS,
  );
};

const binPositions = (positions: number[], cutoffMs: number) => {
  const binCount = Math.min(cutoffMs / BIN_MS, MAX_BIN_COUNT);
  const bins = new Array<number>(binCount).fill(0);
  for (const position of positions) {
    if (position < cutoffMs) {
      bins[Math.floor((position / cutoffMs) * binCount)] += 1;
    }
  }
  return bins;
};

const getSkipWave = (skips: Skip[]): SkipWave => {
  const sorted = skips
    .map((skip) => skip.endPositionMs)
    .sort((first, second) => first - second);
  const cutoffMs = cutoff(sorted);
  const bins = binPositions(sorted, cutoffMs);

  return { bins, peak: Math.max(...bins), cutoffMs, medianMs: median(sorted) };
};

const getMostSkippedTrack = (skips: Skip[]): SkippedTrack => {
  const trackSkips = maxBy(
    Object.values(groupBy(skips, trackKey)),
    (group) => group.length,
  )!;
  const [{ title, artists, artworkUrl }] = trackSkips;
  return { title, artists, artworkUrl, skips: trackSkips.length };
};

export const getSkipStats = (plays: HistoryEntry[]): SkipStats | null => {
  const skips = plays.filter(isSkip);
  if (skips.length === 0) {
    return null;
  }
  return { wave: getSkipWave(skips), mostSkipped: getMostSkippedTrack(skips) };
};
