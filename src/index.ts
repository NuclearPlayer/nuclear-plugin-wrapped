import type { NuclearPlugin } from '@nuclearplayer/plugin-sdk';

import { WrappedView } from './WrappedView';

const VIEW_ID = 'wrapped';

const plugin: NuclearPlugin = {
  onEnable(api) {
    api.Views.register({
      id: VIEW_ID,
      title: 'Wrapped',
      icon: 'Gift',
      routes: [{ path: '/', component: WrappedView }],
    });
  },
  onDisable(api) {
    api.Views.unregister(VIEW_ID);
  },
};

export default plugin;
