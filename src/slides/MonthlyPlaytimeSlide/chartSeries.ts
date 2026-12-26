import { ARTIST_COLORS } from '../../design/colors';
import type { NamedArtist } from '../../stats/types';

export type ChartSeries = {
  key: string;
  artistKey: string | null;
  name: string;
  color: string;
};

const mixedWith = (variable: string) =>
  ARTIST_COLORS.map(
    (color) =>
      `color-mix(in oklch, var(${color.fillVar}) 65%, var(${variable}))`,
  );

const ARTIST_SHADES = [
  ...mixedWith('--background'),
  ...mixedWith('--foreground'),
];

export const OTHER_SERIES: ChartSeries = {
  key: 'other',
  artistKey: null,
  name: 'Other',
  color: 'var(--muted)',
};

export const artistSeries = (namedArtists: NamedArtist[]) =>
  namedArtists.map((artist, position): ChartSeries => ({
    key: `artist-${position}`,
    artistKey: artist.key,
    name: artist.name,
    color: ARTIST_SHADES[position],
  }));
