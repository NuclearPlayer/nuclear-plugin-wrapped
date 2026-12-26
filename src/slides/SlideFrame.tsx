import type { FC, ReactNode } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';
import { ScrollableArea } from '@nuclearplayer/ui';

import { type Shader, SlideBackground } from '../backgrounds/SlideBackground';

type SlideFrameProps = {
  api: NuclearPluginAPI;
  shader: Shader;
  fillsHeight?: boolean;
  children: ReactNode;
};

const heightClasses = (fillsHeight: boolean) => {
  if (fillsHeight) {
    return 'h-full min-h-150';
  }
  return 'flex min-h-full flex-col';
};

export const SlideFrame: FC<SlideFrameProps> = ({
  api,
  shader,
  fillsHeight = false,
  children,
}) => (
  <section className="@container relative h-full overflow-hidden">
    <SlideBackground api={api} shader={shader} />
    <ScrollableArea viewportClassName="overflow-x-hidden">
      <div
        className={`shrink-0 px-6 pt-14 pb-20 ${heightClasses(fillsHeight)}`}
      >
        {children}
      </div>
    </ScrollableArea>
  </section>
);
