import type { NuclearPlugin } from '@nuclearplayer/plugin-sdk';

import { VIEW_ICON, VIEW_ID, VIEW_TITLE } from './config';
import { WrappedView } from './WrappedView';

const plugin: NuclearPlugin = {
  onEnable(api) {
    api.Views.register({
      id: VIEW_ID,
      title: VIEW_TITLE,
      icon: VIEW_ICON,
      routes: [{ path: '/', component: WrappedView }],
    });
  },
  onDisable(api) {
    api.Views.unregister(VIEW_ID);
  },
};

export default plugin;
