import { useQuery } from '@tanstack/react-query';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import { loadPlays } from './loadPlays';
import { queryClient } from './queryClient';
import { computeWrappedStats } from './stats/computeWrappedStats';

const loadStats = async (api: NuclearPluginAPI) => {
  const plays = await loadPlays(api);
  if (!plays.some((play) => play.artists.length > 0)) {
    return null;
  }
  return computeWrappedStats(plays);
};

export const useWrappedStats = (api: NuclearPluginAPI) =>
  useQuery(
    { queryKey: ['wrapped-stats'], queryFn: () => loadStats(api) },
    queryClient,
  );
