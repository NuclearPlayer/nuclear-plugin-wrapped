import { useCallback, useState } from 'react';

import type { WipeDirection } from './useSlideNavigation';

export const useWipeLayers = <Key extends string | number>(
  key: Key,
  direction: WipeDirection,
) => {
  const [current, setCurrent] = useState({ id: 0, key, direction });
  const [previous, setPrevious] = useState<typeof current | null>(null);

  if (current.key !== key) {
    setPrevious(current);
    setCurrent({ id: current.id + 1, key, direction });
  }

  const clearPrevious = useCallback(() => setPrevious(null), []);

  return { current, previous, clearPrevious };
};
