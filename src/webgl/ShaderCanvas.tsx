import { type FC, useRef } from 'react';

import type { Uniforms } from './ShaderRenderer';
import { useAnimationFrame } from './useAnimationFrame';
import { useShaderRenderer } from './useShaderRenderer';

type ShaderCanvasProps = {
  shader: string;
  uniforms: Uniforms;
  onError: (error: Error) => void;
};

export const ShaderCanvas: FC<ShaderCanvasProps> = ({
  shader,
  uniforms,
  onError,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderer = useShaderRenderer(canvasRef, shader, onError);

  useAnimationFrame((seconds) => {
    renderer?.draw({ ...uniforms, u_time: seconds });
  });

  return (
    <canvas ref={canvasRef} className="absolute inset-0 block size-full" />
  );
};
