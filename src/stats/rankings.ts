import { groupBy, orderBy, sumBy } from 'es-toolkit';

import type {
  ArtworkSet,
  HistoryEntry,
  Track,
} from '@nuclearplayer/plugin-sdk';

import { lastWrappedMoment } from './listening';
import { totalMsPlayed, trackKey } from './plays';
import type {
  ArtistSegment,
  MonthlyPlaytime,
  MonthPlaytime,
  PlaytimeSegment,
  RankedArtist,
  RankedTrack,
  TopTracks,
} from './types';

const MAX_NAMED_ARTISTS = 14;
const MIN_SEGMENT_SHARE = 0.05;

type PlayGroup = {
  key: string;
  plays: HistoryEntry[];
  msPlayed: number;
};

const firstArtistKey = (play: HistoryEntry) =>
  play.artists[0].trim().toLowerCase();

const playGroups = (
  plays: HistoryEntry[],
  keyOf: (play: HistoryEntry) => string,
) =>
  Object.entries(groupBy(plays, keyOf)).map(([key, groupPlays]): PlayGroup => ({
    key,
    plays: groupPlays,
    msPlayed: totalMsPlayed(groupPlays),
  }));

const rankGroups = (
  groups: PlayGroup[],
  valueOf: (group: PlayGroup) => number,
) => orderBy(groups, [valueOf, (group) => group.key], ['desc', 'asc']);

const tracksByPlaytime = (plays: HistoryEntry[]) =>
  rankGroups(playGroups(plays, trackKey), (track) => track.msPlayed);

const artistsByPlaytime = (plays: HistoryEntry[]) => {
  const withArtist = plays.filter((play) => play.artists.length > 0);
  return rankGroups(
    playGroups(withArtist, firstArtistKey),
    (artist) => artist.msPlayed,
  );
};

const toRankedTrack = ({ key, plays, msPlayed }: PlayGroup): RankedTrack => {
  const [{ title, artists, artworkUrl }] = plays;
  return { key, title, artists, artworkUrl, msPlayed, plays: plays.length };
};

const topTracksBy = (
  tracks: PlayGroup[],
  valueOf: (track: PlayGroup) => number,
) => rankGroups(tracks, valueOf).slice(0, 5).map(toRankedTrack);

export const getTopTracks = (plays: HistoryEntry[]): TopTracks => {
  const tracks = playGroups(plays, trackKey);
  return {
    byPlaytime: topTracksBy(tracks, (track) => track.msPlayed),
    byPlays: topTracksBy(tracks, (track) => track.plays.length),
  };
};

const artworkFrom = (url: string | null): ArtworkSet | undefined => {
  if (url === null) {
    return undefined;
  }
  return { items: [{ url, purpose: 'thumbnail' }] };
};

const playToTrack = (play: HistoryEntry): Track | undefined => {
  if (play.provider === null || play.providerId === null) {
    return undefined;
  }

  return {
    title: play.title,
    artists: play.artists.map((name) => ({ name, roles: [] })),
    durationMs: play.durationMs ?? undefined,
    artwork: artworkFrom(play.artworkUrl),
    source: { provider: play.provider, id: play.providerId },
  };
};

const playableTrack = (track: PlayGroup) =>
  track.plays.map(playToTrack).find((candidate) => candidate !== undefined);

const toRankedArtist = (artist: PlayGroup): RankedArtist => {
  const tracks = tracksByPlaytime(artist.plays);
  return {
    name: artist.plays[0].artists[0],
    artworkUrl:
      tracks
        .map((track) => track.plays[0].artworkUrl)
        .find((url) => url !== null) ?? null,
    msPlayed: artist.msPlayed,
    plays: artist.plays.length,
    playableTracks: tracks
      .map(playableTrack)
      .filter((track) => track !== undefined)
      .slice(0, 10),
  };
};

export const getTopArtists = (plays: HistoryEntry[]) =>
  artistsByPlaytime(plays).slice(0, 5).map(toRankedArtist);

const playsByMonth = (plays: HistoryEntry[]) => {
  const months = Array.from(
    { length: lastWrappedMoment().getMonth() + 1 },
    (): HistoryEntry[] => [],
  );
  for (const play of plays) {
    months[new Date(play.startedAt).getMonth()].push(play);
  }
  return months;
};

const shareOf = (msPlayed: number, totalMs: number) => {
  if (totalMs === 0) {
    return 0;
  }
  return msPlayed / totalMs;
};

const segmentOf = (
  msPlayed: number,
  monthMs: number,
  yearMs: number,
): PlaytimeSegment => ({
  msPlayed,
  yearShare: shareOf(msPlayed, yearMs),
  monthShare: shareOf(msPlayed, monthMs),
});

export const getMonthlyPlaytime = (plays: HistoryEntry[]): MonthlyPlaytime => {
  const yearMs = totalMsPlayed(plays);
  const topArtists = artistsByPlaytime(plays).slice(0, MAX_NAMED_ARTISTS);
  const topKeys = new Set(topArtists.map((artist) => artist.key));

  const toMonth = (
    monthPlays: HistoryEntry[],
    month: number,
  ): MonthPlaytime => {
    const monthMs = totalMsPlayed(monthPlays);
    const artists = artistsByPlaytime(monthPlays)
      .slice(0, 3)
      .filter(
        (artist) =>
          topKeys.has(artist.key) &&
          artist.msPlayed >= monthMs * MIN_SEGMENT_SHARE,
      )
      .map((artist): ArtistSegment => ({
        artistKey: artist.key,
        ...segmentOf(artist.msPlayed, monthMs, yearMs),
      }));
    const otherMs = monthMs - sumBy(artists, (artist) => artist.msPlayed);
    return {
      month,
      msPlayed: monthMs,
      artists,
      other: segmentOf(otherMs, monthMs, yearMs),
    };
  };

  const allMonths = playsByMonth(plays).map(toMonth);
  const months = allMonths.slice(
    allMonths.findIndex((month) => month.msPlayed > 0),
  );
  const namedKeys = new Set(
    months.flatMap((month) => month.artists.map((artist) => artist.artistKey)),
  );

  return {
    months,
    namedArtists: topArtists
      .filter((artist) => namedKeys.has(artist.key))
      .map((artist) => ({ key: artist.key, name: artist.plays[0].artists[0] })),
  };
};
