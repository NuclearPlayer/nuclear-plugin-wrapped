const FIRST_ROW_DELAY_MS = 550;
const ROW_STAGGER_MS = 220;

export const TOP_TRACK_TIMELINE = {
  headingDelayMs: 100,
  headingDurationMs: 400,
  labelDelayMs: 300,
  labelDurationMs: 400,
  rowDurationMs: 480,
  rowBadgeOffsetMs: 220,
  rowBadgeDurationMs: 340,
};

export const rowDelayMs = (rowIndex: number) =>
  FIRST_ROW_DELAY_MS + rowIndex * ROW_STAGGER_MS;
