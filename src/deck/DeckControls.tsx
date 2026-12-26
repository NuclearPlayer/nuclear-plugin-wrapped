import type { FC } from 'react';

import { Button } from '@nuclearplayer/ui';

type DeckControlsProps = {
  hasNext: boolean;
  onBack: () => void;
  onNext: () => void;
};

export const DeckControls: FC<DeckControlsProps> = ({
  hasNext,
  onBack,
  onNext,
}) => (
  <div className="flex justify-between">
    <Button
      className="pointer-events-auto"
      variant="secondary"
      onClick={onBack}
    >
      Back
    </Button>
    {hasNext && (
      <Button className="pointer-events-auto" onClick={onNext}>
        Next
      </Button>
    )}
  </div>
);
