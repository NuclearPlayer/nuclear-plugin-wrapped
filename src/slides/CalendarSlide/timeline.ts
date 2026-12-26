import type { CalendarStreak } from './yearCalendar';

const SWEEP_DELAY_MS = 550;
const SWEEP_DURATION_MS = 2400;
const SWEEP_END_MS = SWEEP_DELAY_MS + SWEEP_DURATION_MS;
const CELL_POP_MS = 400;
const HISTORY_LINE_DELAY_MS = SWEEP_END_MS + CELL_POP_MS;
const HISTORY_TAG_OFFSET_MS = 200;
const TOP_DAY_ARROW_DURATION_MS = 400;
const HIGHLIGHT_DELAY_MS = SWEEP_END_MS + TOP_DAY_ARROW_DURATION_MS;
const HIGHLIGHT_BUDGET_MS = 1100;
const LIFT_MAX_MS = 70;
const LIFT_BUDGET_MS = 300;
const PER_CELL_MAX_MS = 45;
const SEGMENT_MIN_DRAW_MS = 90;
const BRACKET_GAP_MS = 80;
const STEM_OFFSET_MS = 180;
const TAG_OFFSET_MS = 200;
const TAG_DURATION_MS = 360;
const COUNT_GAP_MS = 100;
const COUNT_DURATION_MS = 450;
const BLURB_GAP_MS = 250;

export const CALENDAR_TIMELINE = {
  headingDelayMs: 100,
  headingDurationMs: 400,
  panelDelayMs: 250,
  panelDurationMs: 300,
  cellPopMs: CELL_POP_MS,
  topDayArrowDelayMs: SWEEP_END_MS,
  topDayArrowDurationMs: TOP_DAY_ARROW_DURATION_MS,
  historyLineDelayMs: HISTORY_LINE_DELAY_MS,
  historyLineDurationMs: 300,
  historyTagDelayMs: HISTORY_LINE_DELAY_MS + HISTORY_TAG_OFFSET_MS,
  historyTagDurationMs: 360,
  bracketDurationMs: 260,
  stemDurationMs: 120,
  tagDurationMs: TAG_DURATION_MS,
  countDurationMs: COUNT_DURATION_MS,
  punchDurationMs: 300,
  stampDurationMs: 300,
  blurbDurationMs: 500,
};

export const CELL_POP_EASING = 'cubic-bezier(0.2, 1.6, 0.4, 1)';
export const HIGHLIGHT_EASING = 'cubic-bezier(0.45, 0, 0.25, 1)';
export const BRACKET_EASING = 'cubic-bezier(0.2, 0.8, 0.2, 1)';

export type HighlightTiming = {
  delayMs: number;
  durationMs: number;
};

const highlightTimings = (streak: CalendarStreak) => {
  const gaps = streak.segments.length - 1;
  const liftMs = Math.min(LIFT_MAX_MS, LIFT_BUDGET_MS / gaps);
  const perCellMs = Math.min(
    PER_CELL_MAX_MS,
    (HIGHLIGHT_BUDGET_MS - liftMs * gaps) / streak.length,
  );

  let cursorMs = HIGHLIGHT_DELAY_MS;
  return streak.segments.map((segment): HighlightTiming => {
    const cellCount = segment.lastRow - segment.firstRow + 1;
    const timing = {
      delayMs: cursorMs,
      durationMs: Math.max(SEGMENT_MIN_DRAW_MS, cellCount * perCellMs),
    };
    cursorMs += timing.durationMs + liftMs;
    return timing;
  });
};

export const cellDelayMs = (column: number, weekCount: number) =>
  SWEEP_DELAY_MS + (column / weekCount) * SWEEP_DURATION_MS;

export const calendarTimeline = (streak: CalendarStreak) => {
  const highlights = highlightTimings(streak);
  const lastHighlight = highlights[highlights.length - 1];
  const bracketDelayMs =
    lastHighlight.delayMs + lastHighlight.durationMs + BRACKET_GAP_MS;
  const tagDelayMs = bracketDelayMs + TAG_OFFSET_MS;
  const countDelayMs = tagDelayMs + TAG_DURATION_MS + COUNT_GAP_MS;
  const countLandedMs = countDelayMs + COUNT_DURATION_MS;
  return {
    highlights,
    bracketDelayMs,
    stemDelayMs: bracketDelayMs + STEM_OFFSET_MS,
    tagDelayMs,
    countDelayMs,
    punchDelayMs: countLandedMs,
    stampDelayMs: countLandedMs,
    blurbDelayMs: countLandedMs + BLURB_GAP_MS,
  };
};

export type CalendarTimeline = ReturnType<typeof calendarTimeline>;
