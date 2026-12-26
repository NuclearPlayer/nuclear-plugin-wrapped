import { maxBy } from 'es-toolkit';

import type { HistoryEntry } from '@nuclearplayer/plugin-sdk';

import { LISTENING_HISTORY_RELEASE_DATE } from '../config';
import { totalMsPlayed } from './plays';
import type {
  CalendarStats,
  DayLevel,
  HourlyListening,
  ListeningTime,
  Streak,
} from './types';

const LEVEL_QUANTILES = [0.25, 0.5, 0.75];
const ACTIVE_LEVELS: DayLevel[] = [1, 2, 3, 4];

const NEW_YEAR = new Date(2026, 0, 1);
const NEXT_NEW_YEAR = new Date(2027, 0, 1);

const dayIndexOf = (date: Date) => {
  const midnight = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  return Math.round((midnight.getTime() - NEW_YEAR.getTime()) / 86_400_000);
};

export const dateOf = (dayIndex: number) => new Date(2026, 0, 1 + dayIndex);

const DAY_COUNT = dayIndexOf(NEXT_NEW_YEAR);
export const HISTORY_START_DAY = dayIndexOf(LISTENING_HISTORY_RELEASE_DATE);

export const lastWrappedMoment = () =>
  new Date(Math.min(Date.now(), NEXT_NEW_YEAR.getTime() - 1));

export const getListeningTime = (plays: HistoryEntry[]): ListeningTime => {
  const totalMs = totalMsPlayed(plays);
  return {
    minutes: totalMs / 60_000,
    hours: totalMs / 3_600_000,
    days: totalMs / 86_400_000,
  };
};

export const getHourlyListening = (plays: HistoryEntry[]): HourlyListening => {
  const msPerHour = new Array<number>(24).fill(0);
  for (const play of plays) {
    msPerHour[new Date(play.startedAt).getHours()] += play.msPlayed;
  }

  const peakMs = Math.max(...msPerHour);
  return {
    shareOfPeak: msPerHour.map((ms) => ms / peakMs),
    peakHour: msPerHour.indexOf(peakMs),
  };
};

const msPerDay = (plays: HistoryEntry[]) => {
  const totals = new Array<number>(DAY_COUNT).fill(0);
  for (const play of plays) {
    totals[dayIndexOf(new Date(play.startedAt))] += play.msPlayed;
  }
  return totals;
};

const createLevelScale = (activeTotals: number[]) => {
  const sorted = [...activeTotals].sort((left, right) => left - right);
  const thresholds = LEVEL_QUANTILES.map(
    (quantile) => sorted[Math.floor(quantile * (sorted.length - 1))],
  );

  return (totalMs: number): DayLevel => {
    if (totalMs === 0) {
      return 0;
    }
    return ACTIVE_LEVELS[
      thresholds.filter((threshold) => totalMs > threshold).length
    ];
  };
};

const findLongestStreak = (dayTotals: number[]): Streak => {
  let longest = { firstDayIndex: 0, length: 0 };
  let length = 0;

  dayTotals.forEach((totalMs, dayIndex) => {
    if (totalMs === 0) {
      length = 0;
      return;
    }
    length += 1;
    if (length > longest.length) {
      longest = { firstDayIndex: dayIndex - length + 1, length };
    }
  });

  return {
    ...longest,
    firstDate: dateOf(longest.firstDayIndex),
    lastDate: dateOf(longest.firstDayIndex + longest.length - 1),
  };
};

export const getCalendarStats = (plays: HistoryEntry[]): CalendarStats => {
  const dayTotals = msPerDay(plays);
  const activeTotals = dayTotals.filter((totalMs) => totalMs > 0);
  const levelOf = createLevelScale(activeTotals);
  const days = dayTotals.map((totalMs, dayIndex) => ({
    dayIndex,
    totalMs,
    level: levelOf(totalMs),
  }));
  const { dayIndex, totalMs } = maxBy(days, (day) => day.totalMs)!;

  return {
    days,
    activeDays: activeTotals.length,
    totalDays: dayIndexOf(lastWrappedMoment()) - HISTORY_START_DAY + 1,
    longestStreak: findLongestStreak(dayTotals),
    biggestDay: { dayIndex, totalMs, date: dateOf(dayIndex) },
  };
};
