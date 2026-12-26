import { type FC, useRef } from 'react';

import { HALFTONE_SHADER } from '../../backgrounds/halftoneShader';
import { SlideHeading } from '../shared/SlideHeading';
import { animationTiming } from '../shared/timing';
import { SlideFrame } from '../SlideFrame';
import type { ContentSlideProps } from '../types';
import { CopyImageButton } from './CopyImageButton';
import { ShareCardCanvas } from './ShareCardCanvas';
import { SHARE_TIMELINE } from './timeline';
import { useShareCard } from './useShareCard';

export const ShareSlide: FC<ContentSlideProps> = ({ api, stats }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawn = useShareCard(api, canvasRef, stats);

  return (
    <SlideFrame api={api} shader={HALFTONE_SHADER} fillsHeight>
      <div className="flex h-full flex-col items-center gap-6">
        <SlideHeading
          text="Share your year"
          delayMs={SHARE_TIMELINE.headingDelayMs}
          durationMs={SHARE_TIMELINE.headingDurationMs}
        />
        <ShareCardCanvas canvasRef={canvasRef} />
        <div
          className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both ease-out"
          style={animationTiming(
            SHARE_TIMELINE.actionsDelayMs,
            SHARE_TIMELINE.actionsDurationMs,
          )}
        >
          <CopyImageButton
            api={api}
            canvasRef={canvasRef}
            disabled={!isDrawn}
          />
        </div>
      </div>
    </SlideFrame>
  );
};
