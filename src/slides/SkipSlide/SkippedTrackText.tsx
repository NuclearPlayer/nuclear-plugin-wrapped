import type { FC } from 'react';

type SkippedTrackTextProps = {
  title: string;
  artists: string;
};

export const SkippedTrackText: FC<SkippedTrackTextProps> = ({
  title,
  artists,
}) => (
  <div className="flex w-88 flex-col gap-1 wrap-anywhere">
    <p className="text-sm leading-none font-bold tracking-tight uppercase">
      Most skipped
    </p>
    <h3 className="text-2xl leading-[1.1] font-bold tracking-tight">{title}</h3>
    <p className="leading-tight font-bold">{artists}</p>
  </div>
);
