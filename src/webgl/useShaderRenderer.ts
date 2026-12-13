import { type RefObject, useEffect, useState } from 'react';

import { ShaderRenderer } from './ShaderRenderer';

export const useShaderRenderer = (
  canvasRef: RefObject<HTMLCanvasElement | null>,
  shader: string,
  onError: (error: Error) => void,
) => {
  const [renderer, setRenderer] = useState<ShaderRenderer | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    let created: ShaderRenderer;
    try {
      created = new ShaderRenderer(canvas, shader);
    } catch (error) {
      onError(error as Error);
      return;
    }

    setRenderer(created);
    return () => {
      created.dispose();
      setRenderer(null);
    };
  }, [canvasRef, shader, onError]);

  return renderer;
};
