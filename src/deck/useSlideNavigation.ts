import { useState } from 'react';

export type WipeDirection = 'forward' | 'back';

type SlidePosition = {
  index: number;
  direction: WipeDirection;
};

const directionBetween = (from: number, to: number): WipeDirection => {
  if (to < from) {
    return 'back';
  }
  return 'forward';
};

export const useSlideNavigation = (slideCount: number) => {
  const [{ index, direction }, setPosition] = useState<SlidePosition>({
    index: 0,
    direction: 'forward',
  });

  const goTo = (target: number) => {
    setPosition({
      index: Math.max(target, 0),
      direction: directionBetween(index, target),
    });
  };

  return {
    index,
    direction,
    goTo,
    next: () => goTo(index + 1),
    previous: () => goTo(index - 1),
    hasNext: index < slideCount - 1,
  };
};
