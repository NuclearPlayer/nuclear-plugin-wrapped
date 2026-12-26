const WAVE_START_MS = 700;
const BAR_STAGGER_MS = 45;
const BAR_GROW_MS = 700;
const WAVE_END_MS = WAVE_START_MS + 23 * BAR_STAGGER_MS + BAR_GROW_MS;
const FIRST_STAMP_CHAR_DELAY_MS = 450;
const STAMP_CHAR_STAGGER_MS = 110;

export const CLOCK_TIMELINE = {
  entryDurationMs: 500,
  headlineCardDelayMs: 100,
  headingDelayMs: 250,
  chartCardDelayMs: 300,
  axisDelayMs: WAVE_START_MS,
  waveStartMs: WAVE_START_MS,
  barGrowMs: BAR_GROW_MS,
  stickerDelayMs: WAVE_END_MS,
  stickerDropMs: 450,
};

export const BAR_GROW_EASING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

export const barDelayMs = (hour: number) => hour * BAR_STAGGER_MS;

export const stampCharDelayMs = (index: number) =>
  FIRST_STAMP_CHAR_DELAY_MS + index * STAMP_CHAR_STAGGER_MS;
