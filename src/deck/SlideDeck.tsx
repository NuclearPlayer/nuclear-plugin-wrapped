import type { FC, ReactNode } from 'react';

import { DeckControls } from './DeckControls';
import { ProgressSegments } from './ProgressSegments';

type SlideDeckProps = {
  slideCount: number;
  current: number;
  hasNext: boolean;
  onSelect: (index: number) => void;
  onBack: () => void;
  onNext: () => void;
  children: ReactNode;
};

export const SlideDeck: FC<SlideDeckProps> = ({
  slideCount,
  current,
  hasNext,
  onSelect,
  onBack,
  onNext,
  children,
}) => (
  <div className="bg-background flex h-full min-h-[600px] flex-col gap-6 p-6">
    <ProgressSegments count={slideCount} current={current} onSelect={onSelect} />
    <div className="flex-1">{children}</div>
    <DeckControls hasNext={hasNext} onBack={onBack} onNext={onNext} />
  </div>
);
