import { type FC, useEffect, useMemo, useRef } from 'react';

import { readThemeColor, type Rgb } from '../../theme/readThemeColor';
import { useShaderAnimation } from '../../webgl/useShaderAnimation';
import { HALFTONE_SHADER } from './halftoneShader';

type Palette = Record<string, Rgb>;

type HalftoneBackgroundProps = {
  onError: (error: Error) => void;
};

const readPalette = (element: Element): Palette => ({
  u_background: readThemeColor(element, '--background'),
  u_ink: readThemeColor(element, '--border'),
});

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const HalftoneBackground: FC<HalftoneBackgroundProps> = ({ onError }) => {
  const paletteRef = useRef<Palette>({});
  const reducedMotion = useMemo(prefersReducedMotion, []);

  const uniformsAt = (elapsedMs: number) => {
    if (reducedMotion) {
      return { ...paletteRef.current, u_time: 0 };
    }
    return { ...paletteRef.current, u_time: elapsedMs / 1000 };
  };

  const canvasRef = useShaderAnimation({ fragmentSource: HALFTONE_SHADER, uniformsAt, onError });

  useEffect(() => {
    if (canvasRef.current) {
      paletteRef.current = readPalette(canvasRef.current);
    }
  }, [canvasRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block size-full" />;
};
