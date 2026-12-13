import type { FC } from 'react';

import { useThemeColor } from '../../theme/useThemeColor';
import { ShaderCanvas } from '../../webgl/ShaderCanvas';
import { HALFTONE_SHADER } from './halftoneShader';

type HalftoneBackgroundProps = {
  onError: (error: Error) => void;
};

export const HalftoneBackground: FC<HalftoneBackgroundProps> = ({ onError }) => {
  const background = useThemeColor('--background');
  const dots = useThemeColor('--border');

  return (
    <ShaderCanvas
      shader={HALFTONE_SHADER}
      uniforms={{ u_background: background, u_dots: dots }}
      onError={onError}
    />
  );
};
