import { type FC, type ReactNode, useLayoutEffect, useRef } from 'react';

import type { WipeDirection } from './useSlideNavigation';

const WIPE_TIMING: KeyframeAnimationOptions = {
  duration: 750,
  easing: 'cubic-bezier(.7,0,.2,1)',
  fill: 'both',
};

const WIPE_CENTERS: Record<WipeDirection, string> = {
  forward: '85% 50%',
  back: '15% 50%',
};

const wipeKeyframes = (direction: WipeDirection): Keyframe[] => [
  { clipPath: `circle(0% at ${WIPE_CENTERS[direction]})` },
  { clipPath: `circle(150% at ${WIPE_CENTERS[direction]})` },
];

type WipeLayerProps = {
  direction: WipeDirection;
  wipesIn: boolean;
  onWipedIn: () => void;
  children: ReactNode;
};

export const WipeLayer: FC<WipeLayerProps> = ({
  direction,
  wipesIn,
  onWipedIn,
  children,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!wipesIn) {
      return;
    }
    const animation = ref.current!.animate(
      wipeKeyframes(direction),
      WIPE_TIMING,
    );
    animation.onfinish = onWipedIn;
    return () => animation.cancel();
  }, [wipesIn, direction, onWipedIn]);

  return (
    <div
      ref={ref}
      className="bg-background isolate col-start-1 row-start-1 min-h-0 overflow-hidden"
    >
      {children}
    </div>
  );
};
