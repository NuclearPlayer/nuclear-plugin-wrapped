import { PAGE } from '../../../design/colors';
import { FOOTER } from './layout';
import { rasterize } from './rasterize';
import type { CardStyle } from './style';
import { font } from './text';

const tintedLogo = (logo: HTMLImageElement, color: string) => {
  const context = rasterize(logo, logo.naturalWidth, logo.naturalHeight);
  context.globalCompositeOperation = 'source-in';
  context.fillStyle = color;
  context.fillRect(0, 0, logo.naturalWidth, logo.naturalHeight);
  return context.canvas;
};

const drawLogo = (
  ctx: CanvasRenderingContext2D,
  logo: HTMLImageElement,
  color: string,
  top: number,
) => {
  const width = (FOOTER.heightPx * logo.naturalWidth) / logo.naturalHeight;
  ctx.drawImage(tintedLogo(logo, color), FOOTER.x, top, width, FOOTER.heightPx);
};

const drawWebsite = (
  ctx: CanvasRenderingContext2D,
  color: string,
  top: number,
  style: CardStyle,
) => {
  ctx.font = font(style.fontFamily, FOOTER.textPx);
  ctx.fillStyle = color;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(FOOTER.website, FOOTER.rightPx, top + FOOTER.heightPx / 2);
};

export const drawFooter = (
  ctx: CanvasRenderingContext2D,
  logo: HTMLImageElement | null,
  top: number,
  style: CardStyle,
) => {
  const ink = style.swatch(PAGE).text;
  if (logo !== null) {
    drawLogo(ctx, logo, ink, top);
  }
  drawWebsite(ctx, ink, top, style);
};
