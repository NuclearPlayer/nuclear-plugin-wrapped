import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import type { WrappedStats } from '../stats/types';

export type ContentSlideProps = {
  api: NuclearPluginAPI;
  stats: WrappedStats;
};
