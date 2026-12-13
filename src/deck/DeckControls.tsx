import type { FC } from 'react';

import { Button } from '@nuclearplayer/ui';

type DeckControlsProps = {
  hasNext: boolean;
  onBack: () => void;
  onNext: () => void;
};

export const DeckControls: FC<DeckControlsProps> = ({ hasNext, onBack, onNext }) => (
  <div className="flex justify-between">
    <Button variant="secondary" onClick={onBack}>
      Back
    </Button>
    <Button onClick={onNext} disabled={!hasNext}>
      Next
    </Button>
  </div>
);
