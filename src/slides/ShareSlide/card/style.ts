import { type ColorToken, INK_VAR } from '../../../design/colors';
import { readThemeValue } from '../../../theme';

export type Swatch = {
  fill: string;
  text: string;
};

export type CardStyle = {
  ink: string;
  fontFamily: string;
  swatch: (color: ColorToken) => Swatch;
};

export const readCardStyle = (): CardStyle => ({
  ink: readThemeValue(INK_VAR),
  fontFamily: readThemeValue('--font-family'),
  swatch: (color) => ({
    fill: readThemeValue(color.fillVar),
    text: readThemeValue(color.textVar),
  }),
});
