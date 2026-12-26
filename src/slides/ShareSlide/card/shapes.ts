import { rankColor } from '../../../design/colors';
import {
  LABEL_STICKER,
  LABEL_STICKER_HEIGHT_PX,
  RADIUS_PX,
  RANK_STICKER,
  type Rect,
} from './layout';
import type { CardStyle, Swatch } from './style';
import { drawCenteredText, font } from './text';

export type PlateStyle = {
  fill: string;
  ink: string;
  borderPx: number;
  shadowPx: number;
  radiusPx: number;
};

const DEGREES_TO_RADIANS = Math.PI / 180;

export const rotated = (
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  degrees: number,
  draw: () => void,
) => {
  const centerX = rect.x + rect.width / 2;
  const centerY = rect.y + rect.height / 2;
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(degrees * DEGREES_TO_RADIANS);
  ctx.translate(-centerX, -centerY);
  draw();
  ctx.restore();
};

const roundedRect = (
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  radiusPx: number,
) => {
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.width, rect.height, radiusPx);
};

const insetRect = (rect: Rect, insetPx: number): Rect => ({
  x: rect.x + insetPx,
  y: rect.y + insetPx,
  width: rect.width - 2 * insetPx,
  height: rect.height - 2 * insetPx,
});

export const drawPlateShadow = (
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  plate: PlateStyle,
) => {
  if (plate.shadowPx === 0) {
    return;
  }
  ctx.fillStyle = plate.ink;
  roundedRect(
    ctx,
    { ...rect, x: rect.x + plate.shadowPx, y: rect.y + plate.shadowPx },
    plate.radiusPx,
  );
  ctx.fill();
};

export const fillPlate = (
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  plate: PlateStyle,
) => {
  ctx.fillStyle = plate.fill;
  roundedRect(ctx, rect, plate.radiusPx);
  ctx.fill();
};

export const clipToRoundedRect = (
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  radiusPx: number,
) => {
  roundedRect(ctx, rect, radiusPx);
  ctx.clip();
};

export const strokePlate = (
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  plate: PlateStyle,
) => {
  ctx.strokeStyle = plate.ink;
  ctx.lineWidth = plate.borderPx;
  roundedRect(
    ctx,
    insetRect(rect, plate.borderPx / 2),
    plate.radiusPx - plate.borderPx / 2,
  );
  ctx.stroke();
};

export const drawPlate = (
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  plate: PlateStyle,
) => {
  drawPlateShadow(ctx, rect, plate);
  fillPlate(ctx, rect, plate);
  strokePlate(ctx, rect, plate);
};

export const drawLabelSticker = (
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  swatch: Swatch,
  style: CardStyle,
) => {
  const label = text.toUpperCase();
  ctx.font = font(style.fontFamily, LABEL_STICKER.textPx);
  const rect = {
    x,
    y,
    width: ctx.measureText(label).width + 2 * LABEL_STICKER.paddingXPx,
    height: LABEL_STICKER_HEIGHT_PX,
  };

  rotated(ctx, rect, LABEL_STICKER.rotationDeg, () => {
    drawPlate(ctx, rect, {
      fill: swatch.fill,
      ink: style.ink,
      borderPx: LABEL_STICKER.borderPx,
      shadowPx: LABEL_STICKER.shadowPx,
      radiusPx: RADIUS_PX,
    });
    drawCenteredText(ctx, label, rect, swatch.text);
  });
};

export const drawRankSticker = (
  ctx: CanvasRenderingContext2D,
  rank: number,
  x: number,
  y: number,
  style: CardStyle,
) => {
  const swatch = style.swatch(rankColor(rank));
  const rect = {
    x,
    y,
    width: RANK_STICKER.sizePx,
    height: RANK_STICKER.sizePx,
  };

  rotated(ctx, rect, RANK_STICKER.rotationDeg, () => {
    drawPlate(ctx, rect, {
      fill: swatch.fill,
      ink: style.ink,
      borderPx: RANK_STICKER.borderPx,
      shadowPx: RANK_STICKER.shadowPx,
      radiusPx: RANK_STICKER.radiusPx,
    });
    ctx.font = font(style.fontFamily, RANK_STICKER.textPx);
    drawCenteredText(ctx, String(rank), rect, swatch.text);
  });
};
