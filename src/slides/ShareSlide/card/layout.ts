export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export const CARD_SCALE = 2;
export const CARD_WIDTH = 540;
export const MIN_CARD_HEIGHT = 720;

const CONTENT_X = 32;
const CONTENT_RIGHT = CARD_WIDTH - CONTENT_X;
const NAME_COLUMN_X = 140;

export const FRAME_BORDER_PX = 7;
export const BORDER_PX = 3;
export const SHADOW_PX = 6;
export const RADIUS_PX = 7;

export const DOT_PATTERN = {
  spacingPx: 28,
  radiusPx: 1.25,
  opacity: 0.35,
};

const TOP_PX = 16;

export const SECTION_GAP_PX = 14;

export const NUKI = {
  topPx: TOP_PX,
  rightPx: CONTENT_RIGHT,
  gapPx: 16,
  maxWidthPx: 160,
  rotationDeg: 8,
  shadowPx: 3,
};

export const HEADER = {
  x: CONTENT_X,
  kickerY: TOP_PX,
  kickerPx: 24,
  yearPx: 44,
  yearY: 40,
  yearShadowPx: 4,
};

export const STATS = {
  x: CONTENT_X,
  y: 102,
  rotationDeg: -1.5,
  paddingXPx: 16,
  paddingYPx: 6,
  columnGapPx: 12,
  labelPx: 18,
  valuePx: 24,
  lineHeight: 1.2,
  highlightPaddingPx: 4,
  highlightHeightRatio: 1.15,
};

export const ARTIST = {
  labelX: NAME_COLUMN_X,
  artwork: { x: 40, offsetY: 4, sizePx: 80 },
  artworkOverhangPx: 6,
  artworkRotationDeg: -3,
  backdropRotationDeg: 9,
  name: {
    x: NAME_COLUMN_X,
    offsetY: 33,
    width: CONTENT_RIGHT - NAME_COLUMN_X,
    height: 40,
  },
  namePx: 24,
  nameLineHeight: 1.05,
  nameShadowPx: 3,
  listeningPx: 18,
  listeningGapPx: 1,
  listeningLineHeight: 1.15,
};

export const FOOTER = {
  x: CONTENT_X,
  rightPx: CONTENT_RIGHT,
  topGapPx: 5,
  heightPx: 18,
  bottomPx: FRAME_BORDER_PX + 8,
  textPx: 16,
  website: 'nuclearplayer.com',
};

export const TRACKS = {
  labelOverlapPx: 10,
  listX: CONTENT_X,
  listWidth: CONTENT_RIGHT - SHADOW_PX - CONTENT_X,
  listPaddingPx: 9,
  rowPaddingPx: 5,
  coverSizePx: 50,
  coverTextGapPx: 8,
  dividerPx: 2,
  coverRadiusPx: 3,
  titlePx: 14,
  titleLineHeight: 1.1,
  artistsPx: 12,
  artistsLineHeight: 1.15,
};

export const LABEL_STICKER = {
  textPx: 20,
  paddingXPx: 8,
  paddingYPx: 4,
  borderPx: 2,
  shadowPx: 3,
  rotationDeg: -2,
};

export const LABEL_STICKER_HEIGHT_PX =
  LABEL_STICKER.textPx + 2 * LABEL_STICKER.paddingYPx;

export const RANK_STICKER = {
  sizePx: 22,
  textPx: 16,
  overhangPx: 7,
  borderPx: 2,
  shadowPx: 2,
  radiusPx: 4,
  rotationDeg: -6,
};
