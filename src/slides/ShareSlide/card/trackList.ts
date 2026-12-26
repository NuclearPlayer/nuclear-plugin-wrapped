import { sumBy } from 'es-toolkit';

import {
  artworkFallbackColor,
  CYAN,
  PANEL_COLOR,
} from '../../../design/colors';
import type { RankedTrack } from '../../../stats/types';
import { drawArtwork } from './artwork';
import {
  BORDER_PX,
  LABEL_STICKER_HEIGHT_PX,
  RADIUS_PX,
  RANK_STICKER,
  SHADOW_PX,
  TRACKS,
} from './layout';
import { drawLabelSticker, drawPlate, drawRankSticker } from './shapes';
import type { CardStyle } from './style';
import {
  drawWrappedText,
  textHeight,
  type WrappedText,
  wrapText,
} from './text';

type TrackRow = {
  track: RankedTrack;
  text: WrappedText[];
  heightPx: number;
};

const LIST_INSET_PX = BORDER_PX + TRACKS.listPaddingPx;
const ROW_X = TRACKS.listX + LIST_INSET_PX;
const ROW_WIDTH = TRACKS.listWidth - 2 * LIST_INSET_PX;
const COVER_X = ROW_X + RANK_STICKER.overhangPx;
const TEXT_X = COVER_X + TRACKS.coverSizePx + TRACKS.coverTextGapPx;
const TEXT_WIDTH = ROW_X + ROW_WIDTH - TRACKS.rowPaddingPx - TEXT_X;

const layoutRow = (
  ctx: CanvasRenderingContext2D,
  track: RankedTrack,
  style: CardStyle,
): TrackRow => {
  const color = style.swatch(PANEL_COLOR).text;
  const { titlePx, artistsPx } = TRACKS;
  const text = [
    wrapText(
      ctx,
      track.title,
      {
        fontFamily: style.fontFamily,
        sizePx: titlePx,
        lineHeight: TRACKS.titleLineHeight,
        color,
      },
      TEXT_WIDTH,
    ),
    wrapText(
      ctx,
      track.artists.join(', '),
      {
        fontFamily: style.fontFamily,
        sizePx: artistsPx,
        lineHeight: TRACKS.artistsLineHeight,
        color,
      },
      TEXT_WIDTH,
    ),
  ];
  return {
    track,
    text,
    heightPx:
      Math.max(TRACKS.coverSizePx, textHeight(text)) + 2 * TRACKS.rowPaddingPx,
  };
};

const rowsHeight = (rows: TrackRow[]) => sumBy(rows, (row) => row.heightPx);

const drawDivider = (
  ctx: CanvasRenderingContext2D,
  y: number,
  style: CardStyle,
) => {
  ctx.fillStyle = style.ink;
  ctx.fillRect(
    TRACKS.listX + BORDER_PX,
    y - TRACKS.dividerPx / 2,
    TRACKS.listWidth - 2 * BORDER_PX,
    TRACKS.dividerPx,
  );
};

const drawTrackRow = (
  ctx: CanvasRenderingContext2D,
  row: TrackRow,
  cover: HTMLImageElement | null,
  rank: number,
  top: number,
  style: CardStyle,
) => {
  const centerY = top + row.heightPx / 2;
  const coverRect = {
    x: COVER_X,
    y: centerY - TRACKS.coverSizePx / 2,
    width: TRACKS.coverSizePx,
    height: TRACKS.coverSizePx,
  };

  if (rank > 1) {
    drawDivider(ctx, top, style);
  }
  drawArtwork(
    ctx,
    cover,
    coverRect,
    {
      fill: style.swatch(PANEL_COLOR).fill,
      ink: style.ink,
      borderPx: BORDER_PX / 2,
      shadowPx: 0,
      radiusPx: TRACKS.coverRadiusPx,
    },
    {
      name: row.track.title,
      swatch: style.swatch(artworkFallbackColor(rank)),
      fontFamily: style.fontFamily,
    },
  );
  drawWrappedText(ctx, row.text, TEXT_X, centerY - textHeight(row.text) / 2);
  drawRankSticker(
    ctx,
    rank,
    ROW_X,
    coverRect.y - RANK_STICKER.overhangPx,
    style,
  );
};

export const drawTrackList = (
  ctx: CanvasRenderingContext2D,
  tracks: RankedTrack[],
  covers: (HTMLImageElement | null)[],
  top: number,
  style: CardStyle,
) => {
  const listTop = top + LABEL_STICKER_HEIGHT_PX - TRACKS.labelOverlapPx;
  const rows = tracks.map((track) => layoutRow(ctx, track, style));
  const listHeight = rowsHeight(rows) + 2 * LIST_INSET_PX;

  drawPlate(
    ctx,
    {
      x: TRACKS.listX,
      y: listTop,
      width: TRACKS.listWidth,
      height: listHeight,
    },
    {
      fill: style.swatch(PANEL_COLOR).fill,
      ink: style.ink,
      borderPx: BORDER_PX,
      shadowPx: SHADOW_PX,
      radiusPx: RADIUS_PX,
    },
  );

  let rowTop = listTop + LIST_INSET_PX;
  rows.forEach((row, index) => {
    drawTrackRow(ctx, row, covers[index], index + 1, rowTop, style);
    rowTop += row.heightPx;
  });
  drawLabelSticker(ctx, 'Top tracks', TEXT_X, top, style.swatch(CYAN), style);
  return listTop + listHeight + SHADOW_PX;
};
