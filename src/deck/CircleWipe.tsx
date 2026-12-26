import type { ReactNode } from 'react';

import type { WipeDirection } from './useSlideNavigation';
import { useWipeLayers } from './useWipeLayers';
import { WipeLayer } from './WipeLayer';

type CircleWipeProps<Key> = {
  layerKey: Key;
  direction: WipeDirection;
  className: string;
  renderLayer: (layerKey: Key) => ReactNode;
};

export const CircleWipe = <Key extends string | number>({
  layerKey,
  direction,
  className,
  renderLayer,
}: CircleWipeProps<Key>) => {
  const { current, previous, clearPrevious } = useWipeLayers(
    layerKey,
    direction,
  );

  return (
    <div className={`grid grid-cols-1 grid-rows-1 ${className}`}>
      {previous && (
        <WipeLayer
          key={previous.id}
          direction={previous.direction}
          wipesIn={false}
          onWipedIn={clearPrevious}
        >
          {renderLayer(previous.key)}
        </WipeLayer>
      )}
      <WipeLayer
        key={current.id}
        direction={current.direction}
        wipesIn={previous !== null}
        onWipedIn={clearPrevious}
      >
        {renderLayer(current.key)}
      </WipeLayer>
    </div>
  );
};
