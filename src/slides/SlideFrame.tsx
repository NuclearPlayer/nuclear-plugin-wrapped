import type { FC, ReactNode } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import { type Shader, SlideBackground } from '../backgrounds/SlideBackground';

type SlideFrameProps = {
  api: NuclearPluginAPI;
  shader: Shader;
  children: ReactNode;
};

export const SlideFrame: FC<SlideFrameProps> = ({ api, shader, children }) => (
  <section className="relative h-full overflow-hidden">
    <SlideBackground api={api} shader={shader} />
    <div className="relative h-full px-6 pt-14 pb-20">{children}</div>
  </section>
);
