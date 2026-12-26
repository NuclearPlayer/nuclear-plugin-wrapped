const WAVE_START_MS = 700;
const WAVE_SPREAD_MS = 800;
const BAR_GROW_MS = 650;
const SWEEP_START_MS = WAVE_START_MS + WAVE_SPREAD_MS + BAR_GROW_MS;
const SWEEP_DURATION_MS = 1400;
const STICKER_DELAY_MS = SWEEP_START_MS + SWEEP_DURATION_MS;
const STICKER_DROP_MS = 450;
const STICKER_IMPACT_MS = STICKER_DELAY_MS + 270;
const TRACK_CARD_DELAY_MS = STICKER_DELAY_MS + STICKER_DROP_MS + 250;
const TRACK_CARD_DURATION_MS = 550;

export const SKIP_TIMELINE = {
  headingDelayMs: 100,
  headingDurationMs: 450,
  waveCardDelayMs: 250,
  waveCardDurationMs: 500,
  labelsDelayMs: WAVE_START_MS,
  labelsDurationMs: 400,
  waveStartMs: WAVE_START_MS,
  barGrowMs: BAR_GROW_MS,
  sweepStartMs: SWEEP_START_MS,
  sweepDurationMs: SWEEP_DURATION_MS,
  playheadFadeMs: 200,
  stickerDelayMs: STICKER_DELAY_MS,
  stickerDropMs: STICKER_DROP_MS,
  punchDelayMs: STICKER_IMPACT_MS,
  punchDurationMs: 300,
  trackCardDelayMs: TRACK_CARD_DELAY_MS,
  trackCardDurationMs: TRACK_CARD_DURATION_MS,
  countStickerDelayMs: TRACK_CARD_DELAY_MS + TRACK_CARD_DURATION_MS,
  countStickerDurationMs: 380,
  emptyMessageDelayMs: 300,
  emptyMessageDurationMs: 450,
};

export const BAR_GROW_EASING = 'cubic-bezier(0.2, 1.2, 0.3, 1)';
export const SWEEP_EASING = 'cubic-bezier(0.45, 0, 0.15, 1)';

export const barDelayMs = (index: number, barCount: number) =>
  (WAVE_SPREAD_MS * index) / (barCount - 1);
