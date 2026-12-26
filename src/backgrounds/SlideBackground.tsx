import { mapValues } from 'es-toolkit';
import { type FC, useCallback, useMemo } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import { readThemeColor, useThemeVersion } from '../theme';
import { ShaderCanvas } from '../webgl/ShaderCanvas';

export type Shader = {
  source: string;
  colors: Record<string, string>;
};

type SlideBackgroundProps = {
  api: NuclearPluginAPI;
  shader: Shader;
};

export const SlideBackground: FC<SlideBackgroundProps> = ({ api, shader }) => {
  const themeVersion = useThemeVersion();
  const uniforms = useMemo(
    () => mapValues(shader.colors, (variable) => readThemeColor(variable)),
    [shader, themeVersion],
  );

  const logError = useCallback(
    (error: Error) =>
      api.Logger.error(`Wrapped slide background failed: ${error}`),
    [api],
  );

  return (
    <ShaderCanvas
      shader={shader.source}
      uniforms={uniforms}
      onError={logError}
    />
  );
};
