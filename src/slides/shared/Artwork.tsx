import { type FC, useState } from 'react';

import type { ColorToken } from '../../design/colors';

type ArtworkProps = {
  name: string;
  artworkUrl: string | null;
  fallbackColor: ColorToken;
  letterClassName: string;
};

export const Artwork: FC<ArtworkProps> = ({
  name,
  artworkUrl,
  fallbackColor,
  letterClassName,
}) => {
  const [failed, setFailed] = useState(false);

  if (artworkUrl === null || failed) {
    return (
      <div
        className={`flex size-full items-center justify-center font-bold uppercase ${fallbackColor.className} ${letterClassName}`}
      >
        {[...name][0]}
      </div>
    );
  }

  return (
    <img
      src={artworkUrl}
      alt=""
      className="size-full object-cover"
      onError={() => setFailed(true)}
    />
  );
};
