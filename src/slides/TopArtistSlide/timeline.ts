const FIRST_ROW_DELAY_MS = 450;
const ROW_STAGGER_MS = 420;
const BEAT_BEFORE_HERO_MS = 650;
const HERO_SLAM_DURATION_MS = 520;
const LETTER_STAGGER_MS = 45;

export const TOP_ARTIST_TIMELINE = {
  headingDelayMs: 150,
  headingDurationMs: 450,
  rowDurationMs: 480,
  stickerOffsetMs: 260,
  stickerDurationMs: 340,
  heroSlamDurationMs: HERO_SLAM_DURATION_MS,
  punchDurationMs: 320,
  backdropOffsetMs: 40,
  backdropDurationMs: 420,
  badgeOffsetMs: 180,
  badgeDurationMs: 380,
  plateOffsetMs: 120,
  plateDurationMs: 380,
  firstLetterOffsetMs: 300,
  letterDurationMs: 320,
  statsGapMs: 150,
  statsDurationMs: 420,
  buttonGapMs: 250,
  buttonDurationMs: 380,
};

export const rowDelayMs = (countdownPosition: number) =>
  FIRST_ROW_DELAY_MS + countdownPosition * ROW_STAGGER_MS;

export const heroDelayMs = (rowCount: number) =>
  rowDelayMs(rowCount) + BEAT_BEFORE_HERO_MS;

export const impactMs = (rowCount: number) =>
  heroDelayMs(rowCount) + HERO_SLAM_DURATION_MS;

export const letterDelayMs = (impact: number, letterIndex: number) =>
  impact +
  TOP_ARTIST_TIMELINE.firstLetterOffsetMs +
  letterIndex * LETTER_STAGGER_MS;

export const statsDelayMs = (impact: number, letterCount: number) =>
  letterDelayMs(impact, letterCount) + TOP_ARTIST_TIMELINE.statsGapMs;

export const buttonDelayMs = (impact: number, letterCount: number) =>
  statsDelayMs(impact, letterCount) + TOP_ARTIST_TIMELINE.buttonGapMs;
