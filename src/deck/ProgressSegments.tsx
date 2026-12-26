import type { FC } from 'react';

type ProgressSegmentsProps = {
  count: number;
  current: number;
  onSelect: (index: number) => void;
};

const segmentFill = (index: number, current: number) => {
  if (index <= current) {
    return 'bg-primary';
  }
  return 'bg-muted';
};

export const ProgressSegments: FC<ProgressSegmentsProps> = ({
  count,
  current,
  onSelect,
}) => (
  <div className="flex gap-2">
    {Array.from({ length: count }, (_, index) => (
      <button
        key={index}
        type="button"
        onClick={() => onSelect(index)}
        className={`border-border h-3 flex-1 cursor-pointer rounded-full border-(length:--border-width) ${segmentFill(index, current)}`}
      />
    ))}
  </div>
);
