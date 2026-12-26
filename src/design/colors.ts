export type ColorToken = {
  className: string;
  fillVar: string;
  textVar: string;
};

const themeColor = (name: string): ColorToken => ({
  className: `surface-${name}`,
  fillVar: `--${name}`,
  textVar: `--${name}-foreground`,
});

export const PAGE: ColorToken = {
  className: 'surface-background',
  fillVar: '--background',
  textVar: '--foreground',
};
export const PANEL_COLOR = themeColor('muted');
export const INK_VAR = '--border';

export const PRIMARY = themeColor('primary');
export const YELLOW = themeColor('accent-yellow');
export const CYAN = themeColor('accent-cyan');
export const PURPLE = themeColor('accent-purple');
const ORANGE = themeColor('accent-orange');
const GREEN = themeColor('accent-green');
const BLUE = themeColor('accent-blue');

const RANK_COLORS = [PRIMARY, YELLOW, CYAN, PURPLE, ORANGE];
const ARTWORK_FALLBACK_COLORS = [YELLOW, CYAN, PURPLE, ORANGE, GREEN];

export const ARTIST_COLORS = [
  PRIMARY,
  YELLOW,
  PURPLE,
  CYAN,
  ORANGE,
  GREEN,
  BLUE,
];

export const rankColor = (rank: number) => RANK_COLORS[rank - 1];

export const artworkFallbackColor = (rank: number) =>
  ARTWORK_FALLBACK_COLORS[rank - 1];
