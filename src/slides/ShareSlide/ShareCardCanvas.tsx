import type { FC, RefObject } from 'react';

import { hardShadow } from '../../design/depth';
import { animationTiming } from '../shared/timing';
import { CARD_SCALE, CARD_WIDTH, MIN_CARD_HEIGHT } from './card/layout';
import { SHARE_TIMELINE } from './timeline';

type ShareCardCanvasProps = {
  canvasRef: RefObject<HTMLCanvasElement>;
};

export const ShareCardCanvas: FC<ShareCardCanvasProps> = ({ canvasRef }) => (
  <div className="relative min-h-0 w-full flex-1">
    <canvas
      ref={canvasRef}
      width={CARD_WIDTH * CARD_SCALE}
      height={MIN_CARD_HEIGHT * CARD_SCALE}
      className={`animate-in fade-in zoom-in-90 fill-mode-both bg-background absolute inset-0 m-auto max-h-full max-w-full ease-[cubic-bezier(0.34,1.56,0.64,1)] ${hardShadow(6)}`}
      style={animationTiming(
        SHARE_TIMELINE.cardDelayMs,
        SHARE_TIMELINE.cardDurationMs,
      )}
    />
  </div>
);
