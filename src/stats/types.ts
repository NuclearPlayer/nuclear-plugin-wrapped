import type { Track } from '@nuclearplayer/plugin-sdk';

export type ListeningTime = {
  minutes: number;
  hours: number;
  days: number;
};

export type DayLevel = 0 | 1 | 2 | 3 | 4;

type CalendarDay = {
  dayIndex: number;
  totalMs: number;
  level: DayLevel;
};

export type Streak = {
  firstDayIndex: number;
  length: number;
  firstDate: Date;
  lastDate: Date;
};

type BiggestDay = {
  dayIndex: number;
  date: Date;
  totalMs: number;
};

export type CalendarStats = {
  days: CalendarDay[];
  activeDays: number;
  totalDays: number;
  longestStreak: Streak;
  biggestDay: BiggestDay;
};

export type HourlyListening = {
  shareOfPeak: number[];
  peakHour: number;
};

export type RankedArtist = {
  name: string;
  artworkUrl: string | null;
  msPlayed: number;
  plays: number;
  playableTracks: Track[];
};

export type PlaytimeSegment = {
  msPlayed: number;
  yearShare: number;
  monthShare: number;
};

export type ArtistSegment = PlaytimeSegment & {
  artistKey: string;
};

export type MonthPlaytime = {
  month: number;
  msPlayed: number;
  artists: ArtistSegment[];
  other: PlaytimeSegment;
};

export type NamedArtist = {
  key: string;
  name: string;
};

export type MonthlyPlaytime = {
  months: MonthPlaytime[];
  namedArtists: NamedArtist[];
};

export type RankedTrack = {
  key: string;
  title: string;
  artists: string[];
  artworkUrl: string | null;
  msPlayed: number;
  plays: number;
};

export type TopTracks = {
  byPlaytime: RankedTrack[];
  byPlays: RankedTrack[];
};

export type SkipWave = {
  bins: number[];
  peak: number;
  cutoffMs: number;
  medianMs: number;
};

export type SkippedTrack = {
  title: string;
  artists: string[];
  artworkUrl: string | null;
  skips: number;
};

export type SkipStats = {
  wave: SkipWave;
  mostSkipped: SkippedTrack;
};

export type WrappedStats = {
  listeningTime: ListeningTime;
  calendar: CalendarStats;
  hourly: HourlyListening;
  topArtists: RankedArtist[];
  monthlyPlaytime: MonthlyPlaytime;
  topTracks: TopTracks;
  skips: SkipStats | null;
};
