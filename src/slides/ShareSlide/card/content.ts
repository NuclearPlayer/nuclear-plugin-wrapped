import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import { NUCLEAR_LOGO_URL, NUKI_MID_URL } from '../../../config';
import { type ColorToken, CYAN, PURPLE, YELLOW } from '../../../design/colors';
import type {
  RankedArtist,
  RankedTrack,
  WrappedStats,
} from '../../../stats/types';
import { formatCount, formatDayCount } from '../../shared/format';
import { formatHour } from '../../shared/format';

export type StatLine = {
  label: string;
  value: string;
  highlight: ColorToken;
};

export type CardContent = {
  stats: StatLine[];
  topArtist: RankedArtist;
  topTracks: RankedTrack[];
};

export type CardImages = {
  nuki: HTMLImageElement | null;
  logo: HTMLImageElement | null;
  artistArtwork: HTMLImageElement | null;
  trackCovers: (HTMLImageElement | null)[];
};

export const cardContent = (stats: WrappedStats): CardContent => ({
  stats: [
    {
      label: 'Minutes listened',
      value: formatCount(stats.listeningTime.minutes),
      highlight: YELLOW,
    },
    {
      label: 'Top hour',
      value: formatHour(stats.hourly.peakHour),
      highlight: CYAN,
    },
    {
      label: 'Longest streak',
      value: formatDayCount(stats.calendar.longestStreak.length),
      highlight: PURPLE,
    },
  ],
  topArtist: stats.topArtists[0],
  topTracks: stats.topTracks.byPlaytime,
});

const loadImage = async (api: NuclearPluginAPI, url: string | null) => {
  if (url === null) {
    return null;
  }
  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.src = url;
  try {
    await image.decode();
    return image;
  } catch (error) {
    api.Logger.warn(
      `Wrapped could not load ${url} for the share card: ${error}`,
    );
    return null;
  }
};

export const loadCardImages = async (
  api: NuclearPluginAPI,
  content: CardContent,
): Promise<CardImages> => {
  const [nuki, logo, artistArtwork, ...trackCovers] = await Promise.all([
    loadImage(api, NUKI_MID_URL),
    loadImage(api, NUCLEAR_LOGO_URL),
    loadImage(api, content.topArtist.artworkUrl),
    ...content.topTracks.map((track) => loadImage(api, track.artworkUrl)),
  ]);
  return { nuki, logo, artistArtwork, trackCovers };
};
