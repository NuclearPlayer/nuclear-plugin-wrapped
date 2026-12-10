import type { CustomViewComponent } from '@nuclearplayer/plugin-sdk';

import { TitleSlide } from './slides/TitleSlide/TitleSlide';

export const WrappedView: CustomViewComponent = ({ api }) => (
  <TitleSlide
    year={new Date().getFullYear()}
    onError={(error) => api.Logger.error(`Wrapped background failed: ${error.message}`)}
  />
);
