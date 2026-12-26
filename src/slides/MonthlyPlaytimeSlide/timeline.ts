const CARD_DELAY_MS = 250;
const CARD_DURATION_MS = 500;
const CHART_GROW_BEGIN_MS = CARD_DELAY_MS + CARD_DURATION_MS;
const CHART_GROW_DURATION_MS = 400;
const LEGEND_START_MS = CHART_GROW_BEGIN_MS + CHART_GROW_DURATION_MS;
const LEGEND_STAGGER_MS = 90;

export const MONTHLY_TIMELINE = {
  headingDelayMs: 100,
  headingDurationMs: 450,
  cardDelayMs: CARD_DELAY_MS,
  cardDurationMs: CARD_DURATION_MS,
  chartGrowBeginMs: CHART_GROW_BEGIN_MS,
  legendItemDurationMs: 380,
};

export const legendItemDelayMs = (itemIndex: number) =>
  LEGEND_START_MS + itemIndex * LEGEND_STAGGER_MS;
