import type { Rect } from './layout';
import {
  clipToRoundedRect,
  drawPlateShadow,
  fillPlate,
  type PlateStyle,
  strokePlate,
} from './shapes';
import type { Swatch } from './style';
import { drawCenteredText, font } from './text';

const FALLBACK_LETTER_RATIO = 0.6;

type ArtworkFallback = {
  name: string;
  swatch: Swatch;
  fontFamily: string;
};

const drawCoverImage = (
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  rect: Rect,
) => {
  const scale = Math.max(
    rect.width / image.naturalWidth,
    rect.height / image.naturalHeight,
  );
  const sourceWidth = rect.width / scale;
  const sourceHeight = rect.height / scale;
  const sourceX = (image.naturalWidth - sourceWidth) / 2;
  const sourceY = (image.naturalHeight - sourceHeight) / 2;
  ctx.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    rect.x,
    rect.y,
    rect.width,
    rect.height,
  );
};

const drawFallbackArtwork = (
  ctx: CanvasRenderingContext2D,
  rect: Rect,
  fallback: ArtworkFallback,
) => {
  ctx.fillStyle = fallback.swatch.fill;
  ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
  ctx.font = font(fallback.fontFamily, rect.height * FALLBACK_LETTER_RATIO);
  drawCenteredText(
    ctx,
    [...fallback.name][0].toUpperCase(),
    rect,
    fallback.swatch.text,
  );
};

export const drawArtwork = (
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement | null,
  rect: Rect,
  plate: PlateStyle,
  fallback: ArtworkFallback,
) => {
  drawPlateShadow(ctx, rect, plate);
  ctx.save();
  clipToRoundedRect(ctx, rect, plate.radiusPx);
  if (image === null) {
    drawFallbackArtwork(ctx, rect, fallback);
  } else {
    fillPlate(ctx, rect, plate);
    drawCoverImage(ctx, image, rect);
  }
  ctx.restore();
  strokePlate(ctx, rect, plate);
};
