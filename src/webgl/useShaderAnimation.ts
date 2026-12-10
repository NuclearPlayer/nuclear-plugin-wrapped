import { useEffect, useRef } from 'react';

import { ShaderRenderer, type Uniforms } from './ShaderRenderer';

type ShaderAnimationOptions = {
  fragmentSource: string;
  uniformsAt: (elapsedMs: number) => Uniforms;
  onError: (error: Error) => void;
};

export const useShaderAnimation = ({
  fragmentSource,
  uniformsAt,
  onError,
}: ShaderAnimationOptions) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const uniformsAtRef = useRef(uniformsAt);
  const onErrorRef = useRef(onError);

  useEffect(() => {
    uniformsAtRef.current = uniformsAt;
    onErrorRef.current = onError;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let renderer: ShaderRenderer;
    try {
      renderer = new ShaderRenderer(canvas, fragmentSource);
    } catch (error) {
      onErrorRef.current(error as Error);
      return;
    }

    const startedAt = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      renderer.draw(uniformsAtRef.current(now - startedAt));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      renderer.dispose();
    };
  }, [fragmentSource]);

  return canvasRef;
};
