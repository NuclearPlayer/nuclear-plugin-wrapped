import type { HistoryEntry } from '@nuclearplayer/plugin-sdk';

import {
  getCalendarStats,
  getHourlyListening,
  getListeningTime,
} from './listening';
import { getMonthlyPlaytime, getTopArtists, getTopTracks } from './rankings';
import { getSkipStats } from './skips';
import type { WrappedStats } from './types';

export const computeWrappedStats = (plays: HistoryEntry[]): WrappedStats => ({
  listeningTime: getListeningTime(plays),
  calendar: getCalendarStats(plays),
  hourly: getHourlyListening(plays),
  topArtists: getTopArtists(plays),
  monthlyPlaytime: getMonthlyPlaytime(plays),
  topTracks: getTopTracks(plays),
  skips: getSkipStats(plays),
});
