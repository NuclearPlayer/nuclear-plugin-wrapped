import { useEffect, useState } from 'react';

export const readThemeValue = (variable: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(variable).trim();

export const readThemeColor = (variable: string) => {
  const context = document.createElement('canvas').getContext('2d')!;
  context.fillStyle = readThemeValue(variable);
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return [red / 255, green / 255, blue / 255];
};

export const useThemeVersion = () => {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setVersion((current) => current + 1),
    );
    observer.observe(document.documentElement, {
      attributeFilter: ['data-theme', 'data-transitions'],
    });
    return () => observer.disconnect();
  }, []);

  return version;
};
