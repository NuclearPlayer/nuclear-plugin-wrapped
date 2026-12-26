import { sumBy } from 'es-toolkit';

import type { HistoryEntry } from '@nuclearplayer/plugin-sdk';

export const totalMsPlayed = (plays: HistoryEntry[]) =>
  sumBy(plays, (play) => play.msPlayed);

export const trackKey = (play: HistoryEntry) =>
  JSON.stringify([play.title, play.artists]);
