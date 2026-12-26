import { PANEL_COLOR } from '../../../design/colors';
import type { StatLine } from './content';
import { BORDER_PX, RADIUS_PX, SHADOW_PX, STATS } from './layout';
import { drawPlate, rotated } from './shapes';
import type { CardStyle } from './style';
import { font } from './text';

const INSET_X = BORDER_PX + STATS.paddingXPx;
const INSET_Y = BORDER_PX + STATS.paddingYPx;
const LINE_HEIGHT_PX = STATS.valuePx * STATS.lineHeight;
const HIGHLIGHT_HEIGHT_PX = STATS.valuePx * STATS.highlightHeightRatio;
const LABEL_X = STATS.x + INSET_X;

const widestText = (
  ctx: CanvasRenderingContext2D,
  texts: string[],
  textFont: string,
) => {
  ctx.font = textFont;
  return Math.max(...texts.map((text) => ctx.measureText(text).width));
};

export const drawStats = (
  ctx: CanvasRenderingContext2D,
  lines: StatLine[],
  style: CardStyle,
) => {
  const labelFont = font(style.fontFamily, STATS.labelPx);
  const valueFont = font(style.fontFamily, STATS.valuePx);
  const labelWidth = widestText(
    ctx,
    lines.map((line) => line.label),
    labelFont,
  );
  const valueWidth =
    widestText(
      ctx,
      lines.map((line) => line.value),
      valueFont,
    ) +
    2 * STATS.highlightPaddingPx;
  const valueX = LABEL_X + labelWidth + STATS.columnGapPx;
  const rect = {
    x: STATS.x,
    y: STATS.y,
    width: valueX + valueWidth + INSET_X - STATS.x,
    height: lines.length * LINE_HEIGHT_PX + 2 * INSET_Y,
  };

  const drawLine = (line: StatLine, index: number) => {
    const centerY = rect.y + INSET_Y + (index + 0.5) * LINE_HEIGHT_PX;
    const highlight = style.swatch(line.highlight);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = labelFont;
    ctx.fillStyle = style.swatch(PANEL_COLOR).text;
    ctx.fillText(line.label, LABEL_X, centerY);

    ctx.font = valueFont;
    const highlightWidth =
      ctx.measureText(line.value).width + 2 * STATS.highlightPaddingPx;
    ctx.fillStyle = highlight.fill;
    ctx.fillRect(
      valueX,
      centerY - HIGHLIGHT_HEIGHT_PX / 2,
      highlightWidth,
      HIGHLIGHT_HEIGHT_PX,
    );
    ctx.fillStyle = highlight.text;
    ctx.fillText(line.value, valueX + STATS.highlightPaddingPx, centerY);
  };

  rotated(ctx, rect, STATS.rotationDeg, () => {
    drawPlate(ctx, rect, {
      fill: style.swatch(PANEL_COLOR).fill,
      ink: style.ink,
      borderPx: BORDER_PX,
      shadowPx: SHADOW_PX,
      radiusPx: RADIUS_PX,
    });
    lines.forEach(drawLine);
  });

  return rect;
};
