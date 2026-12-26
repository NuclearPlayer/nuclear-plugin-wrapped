import type { FC, ReactNode } from 'react';

import { CircleWipe } from './CircleWipe';
import { DeckControls } from './DeckControls';
import { ProgressSegments } from './ProgressSegments';
import type { WipeDirection } from './useSlideNavigation';

type SlideDeckProps = {
  slideCount: number;
  current: number;
  direction: WipeDirection;
  hasNext: boolean;
  onSelect: (index: number) => void;
  onBack: () => void;
  onNext: () => void;
  renderSlide: (index: number) => ReactNode;
};

export const SlideDeck: FC<SlideDeckProps> = ({
  slideCount,
  current,
  direction,
  hasNext,
  onSelect,
  onBack,
  onNext,
  renderSlide,
}) => (
  <div className="bg-background relative h-full">
    <CircleWipe
      className="h-full"
      layerKey={current}
      direction={direction}
      renderLayer={renderSlide}
    />
    <div className="absolute inset-x-6 top-6">
      <ProgressSegments
        count={slideCount}
        current={current}
        onSelect={onSelect}
      />
    </div>
    <div className="pointer-events-none absolute inset-x-6 bottom-6">
      <DeckControls hasNext={hasNext} onBack={onBack} onNext={onNext} />
    </div>
  </div>
);
