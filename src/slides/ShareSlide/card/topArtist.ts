import {
  PURPLE,
  artworkFallbackColor,
  PAGE,
  PRIMARY,
  YELLOW,
} from '../../../design/colors';
import type { RankedArtist } from '../../../stats/types';
import { formatPlaysInTime } from '../../shared/format';
import { drawArtwork } from './artwork';
import { ARTIST, BORDER_PX, RADIUS_PX, type Rect, SHADOW_PX } from './layout';
import { drawLabelSticker, drawPlate, rotated } from './shapes';
import type { CardStyle } from './style';
import { drawWrappedText, font, textHeight, wrapText } from './text';

const LISTENING_HEIGHT_PX = ARTIST.listeningPx * ARTIST.listeningLineHeight;

const artworkRect = (top: number): Rect => ({
  x: ARTIST.artwork.x,
  y: top + ARTIST.artwork.offsetY,
  width: ARTIST.artwork.sizePx,
  height: ARTIST.artwork.sizePx,
});

const drawArtistArtwork = (
  ctx: CanvasRenderingContext2D,
  name: string,
  artwork: HTMLImageElement | null,
  rect: Rect,
  style: CardStyle,
) => {
  const plate = {
    fill: style.swatch(PURPLE).fill,
    ink: style.ink,
    borderPx: BORDER_PX,
    shadowPx: 0,
    radiusPx: RADIUS_PX,
  };

  rotated(ctx, rect, ARTIST.backdropRotationDeg, () => {
    drawPlate(ctx, rect, plate);
  });
  rotated(ctx, rect, ARTIST.artworkRotationDeg, () => {
    drawArtwork(
      ctx,
      artwork,
      rect,
      { ...plate, fill: style.swatch(PAGE).fill, shadowPx: SHADOW_PX },
      {
        name,
        swatch: style.swatch(artworkFallbackColor(1)),
        fontFamily: style.fontFamily,
      },
    );
  });
};

const drawArtistName = (
  ctx: CanvasRenderingContext2D,
  name: string,
  top: number,
  style: CardStyle,
) => {
  const textStyle = {
    fontFamily: style.fontFamily,
    sizePx: ARTIST.namePx,
    lineHeight: ARTIST.nameLineHeight,
    color: style.swatch(PAGE).text,
  };
  const text = wrapText(ctx, name, textStyle, ARTIST.name.width);
  const shadow = {
    ...text,
    style: { ...textStyle, color: style.swatch(PRIMARY).fill },
  };
  const heightPx = Math.max(ARTIST.name.height, textHeight([text]));
  const textTop = top + (heightPx - textHeight([text])) / 2;

  drawWrappedText(
    ctx,
    [shadow],
    ARTIST.name.x + ARTIST.nameShadowPx,
    textTop + ARTIST.nameShadowPx,
  );
  drawWrappedText(ctx, [text], ARTIST.name.x, textTop);
  return top + heightPx;
};

const drawArtistListening = (
  ctx: CanvasRenderingContext2D,
  artist: RankedArtist,
  y: number,
  style: CardStyle,
) => {
  ctx.font = font(style.fontFamily, ARTIST.listeningPx);
  ctx.fillStyle = style.swatch(PAGE).text;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(
    formatPlaysInTime(artist.plays, artist.msPlayed),
    ARTIST.name.x,
    y,
  );
  return y + LISTENING_HEIGHT_PX;
};

export const drawTopArtist = (
  ctx: CanvasRenderingContext2D,
  artist: RankedArtist,
  artwork: HTMLImageElement | null,
  top: number,
  style: CardStyle,
) => {
  const nameTop = top + ARTIST.name.offsetY;
  drawLabelSticker(
    ctx,
    'Top artist',
    ARTIST.labelX,
    top,
    style.swatch(YELLOW),
    style,
  );
  const rect = artworkRect(top);
  drawArtistArtwork(ctx, artist.name, artwork, rect, style);
  const nameBottom = drawArtistName(ctx, artist.name, nameTop, style);
  const listeningBottom = drawArtistListening(
    ctx,
    artist,
    nameBottom + ARTIST.listeningGapPx,
    style,
  );
  return Math.max(
    rect.y + rect.height + ARTIST.artworkOverhangPx,
    listeningBottom,
  );
};
