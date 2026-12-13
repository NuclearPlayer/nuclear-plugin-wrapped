import { useEffect, useState } from 'react';

import { readThemeColor } from './readThemeColor';

const THEME_ATTRIBUTES = ['data-theme', 'data-theme-id', 'data-transitions'];

export const useThemeColor = (variable: string) => {
  const [color, setColor] = useState(() => readThemeColor(variable));

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setColor(readThemeColor(variable));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: THEME_ATTRIBUTES,
    });
    return () => observer.disconnect();
  }, [variable]);

  return color;
};
