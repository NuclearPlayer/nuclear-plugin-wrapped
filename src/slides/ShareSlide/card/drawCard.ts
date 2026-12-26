import { PAGE, PRIMARY } from '../../../design/colors';
import type { CardContent, CardImages } from './content';
import { drawFooter } from './footer';
import {
  CARD_SCALE,
  CARD_WIDTH,
  DOT_PATTERN,
  FOOTER,
  FRAME_BORDER_PX,
  HEADER,
  MIN_CARD_HEIGHT,
  NUKI,
  type Rect,
  SECTION_GAP_PX,
} from './layout';
import { rasterize } from './rasterize';
import { rotated } from './shapes';
import { drawStats } from './statsPlate';
import type { CardStyle } from './style';
import { font } from './text';
import { drawTopArtist } from './topArtist';
import { drawTrackList } from './trackList';

const KICKER = 'NUCLEAR WRAPPED';

const drawBackground = (
  ctx: CanvasRenderingContext2D,
  cardHeight: number,
  style: CardStyle,
) => {
  ctx.fillStyle = style.swatch(PAGE).fill;
  ctx.fillRect(0, 0, CARD_WIDTH, cardHeight);

  ctx.save();
  ctx.globalAlpha = DOT_PATTERN.opacity;
  ctx.fillStyle = style.swatch(PRIMARY).fill;
  ctx.beginPath();
  for (
    let y = DOT_PATTERN.spacingPx / 2;
    y < cardHeight;
    y += DOT_PATTERN.spacingPx
  ) {
    for (
      let x = DOT_PATTERN.spacingPx / 2;
      x < CARD_WIDTH;
      x += DOT_PATTERN.spacingPx
    ) {
      ctx.moveTo(x + DOT_PATTERN.radiusPx, y);
      ctx.arc(x, y, DOT_PATTERN.radiusPx, 0, 2 * Math.PI);
    }
  }
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = style.ink;
  ctx.lineWidth = FRAME_BORDER_PX;
  ctx.strokeRect(
    FRAME_BORDER_PX / 2,
    FRAME_BORDER_PX / 2,
    CARD_WIDTH - FRAME_BORDER_PX,
    cardHeight - FRAME_BORDER_PX,
  );
};

const drawHeader = (ctx: CanvasRenderingContext2D, style: CardStyle) => {
  const textColor = style.swatch(PAGE).text;
  const yearText = '2026';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  ctx.font = font(style.fontFamily, HEADER.kickerPx);
  ctx.fillStyle = textColor;
  ctx.fillText(KICKER, HEADER.x, HEADER.kickerY);
  const kickerWidth = ctx.measureText(KICKER).width;

  ctx.font = font(style.fontFamily, HEADER.yearPx);
  ctx.fillStyle = style.swatch(PRIMARY).fill;
  ctx.fillText(
    yearText,
    HEADER.x + HEADER.yearShadowPx,
    HEADER.yearY + HEADER.yearShadowPx,
  );
  ctx.fillStyle = textColor;
  ctx.fillText(yearText, HEADER.x, HEADER.yearY);
  const yearWidth = ctx.measureText(yearText).width + HEADER.yearShadowPx;

  return HEADER.x + Math.max(kickerWidth, yearWidth);
};

const nukiRect = (nuki: HTMLImageElement, area: Rect): Rect => {
  const aspect = nuki.naturalWidth / nuki.naturalHeight;
  const width = Math.min(area.width, NUKI.maxWidthPx, area.height * aspect);
  const height = width / aspect;
  return {
    x: area.x + (area.width - width) / 2,
    y: area.y + (area.height - height) / 2,
    width,
    height,
  };
};

const drawNukiSticker = (
  ctx: CanvasRenderingContext2D,
  nuki: HTMLImageElement | null,
  area: Rect,
  ink: string,
) => {
  if (nuki === null) {
    return;
  }
  const rect = nukiRect(nuki, area);
  const { canvas } = rasterize(
    nuki,
    rect.width * CARD_SCALE,
    rect.height * CARD_SCALE,
  );

  rotated(ctx, rect, NUKI.rotationDeg, () => {
    ctx.shadowColor = ink;
    ctx.shadowOffsetX = NUKI.shadowPx * CARD_SCALE;
    ctx.shadowOffsetY = NUKI.shadowPx * CARD_SCALE;
    ctx.shadowBlur = 0;
    ctx.drawImage(canvas, rect.x, rect.y, rect.width, rect.height);
  });
};

const drawContent = (
  ctx: CanvasRenderingContext2D,
  content: CardContent,
  images: CardImages,
  style: CardStyle,
) => {
  const headerRight = drawHeader(ctx, style);
  const stats = drawStats(ctx, content.stats, style);
  const statsBottom = stats.y + stats.height;
  const nukiLeft = Math.max(headerRight, stats.x + stats.width) + NUKI.gapPx;
  const nukiArea = {
    x: nukiLeft,
    y: NUKI.topPx,
    width: NUKI.rightPx - nukiLeft,
    height: statsBottom - NUKI.topPx,
  };
  drawNukiSticker(ctx, images.nuki, nukiArea, style.ink);
  const artistTop = statsBottom + SECTION_GAP_PX;
  const artistBottom = drawTopArtist(
    ctx,
    content.topArtist,
    images.artistArtwork,
    artistTop,
    style,
  );
  return drawTrackList(
    ctx,
    content.topTracks,
    images.trackCovers,
    artistBottom + SECTION_GAP_PX,
    style,
  );
};

const resizeCanvas = (ctx: CanvasRenderingContext2D, cardHeight: number) => {
  ctx.canvas.width = CARD_WIDTH * CARD_SCALE;
  ctx.canvas.height = Math.ceil(cardHeight * CARD_SCALE);
  ctx.scale(CARD_SCALE, CARD_SCALE);
};

export const drawCard = (
  ctx: CanvasRenderingContext2D,
  content: CardContent,
  images: CardImages,
  style: CardStyle,
) => {
  resizeCanvas(ctx, MIN_CARD_HEIGHT);
  const contentBottom = drawContent(ctx, content, images, style);
  const cardHeight = Math.max(
    MIN_CARD_HEIGHT,
    contentBottom + FOOTER.topGapPx + FOOTER.heightPx + FOOTER.bottomPx,
  );

  resizeCanvas(ctx, cardHeight);
  drawBackground(ctx, cardHeight, style);
  drawContent(ctx, content, images, style);
  drawFooter(
    ctx,
    images.logo,
    cardHeight - FOOTER.bottomPx - FOOTER.heightPx,
    style,
  );
};
