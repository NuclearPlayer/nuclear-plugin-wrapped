import type { FC, ReactNode } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';
import { ScrollableArea } from '@nuclearplayer/ui';

import { type Shader, SlideBackground } from '../backgrounds/SlideBackground';

type SlideFrameProps = {
  api: NuclearPluginAPI;
  shader: Shader;
  hasChart?: boolean;
  children: ReactNode;
};

const heightClasses = (hasChart: boolean) => {
  if (hasChart) {
    return 'h-full min-h-[600px]';
  }
  return 'flex min-h-full flex-col';
};

export const SlideFrame: FC<SlideFrameProps> = ({
  api,
  shader,
  hasChart = false,
  children,
}) => (
  <section className="relative h-full overflow-hidden">
    <SlideBackground api={api} shader={shader} />
    <ScrollableArea viewportClassName="overflow-x-hidden">
      <div className={`shrink-0 px-6 pt-14 pb-20 ${heightClasses(hasChart)}`}>
        {children}
      </div>
    </ScrollableArea>
  </section>
);
