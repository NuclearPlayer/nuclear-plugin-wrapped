import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import { LISTENING_HISTORY_RELEASE_DATE } from './config';

const HISTORY_START_MS = LISTENING_HISTORY_RELEASE_DATE.getTime();
const YEAR_END_MS = new Date(2027, 0, 1).getTime();

export const loadPlays = async (api: NuclearPluginAPI) => {
  const { items } = await api.History.getEntries({
    limit: Number.MAX_SAFE_INTEGER,
    offset: 0,
  });
  return items.filter(
    (play) =>
      play.msPlayed > 0 &&
      play.startedAt >= HISTORY_START_MS &&
      play.startedAt < YEAR_END_MS,
  );
};
