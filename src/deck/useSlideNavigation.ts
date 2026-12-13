import { useState } from 'react';

export const useSlideNavigation = (slideCount: number) => {
  const [index, setIndex] = useState(0);
  const lastIndex = slideCount - 1;

  const goTo = (target: number) => {
    setIndex(Math.min(Math.max(target, 0), lastIndex));
  };

  return {
    index,
    goTo,
    next: () => goTo(index + 1),
    previous: () => goTo(index - 1),
    hasNext: index < lastIndex,
  };
};
