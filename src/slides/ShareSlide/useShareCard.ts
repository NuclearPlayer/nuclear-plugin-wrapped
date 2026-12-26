import { useQuery } from '@tanstack/react-query';
import { type RefObject, useEffect, useMemo } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';

import { queryClient } from '../../queryClient';
import type { WrappedStats } from '../../stats/types';
import { useThemeVersion } from '../../theme';
import { cardContent, loadCardImages } from './card/content';
import { drawCard } from './card/drawCard';
import { readCardStyle } from './card/style';

export const useShareCard = (
  api: NuclearPluginAPI,
  canvasRef: RefObject<HTMLCanvasElement>,
  stats: WrappedStats,
) => {
  const themeVersion = useThemeVersion();
  const content = useMemo(() => cardContent(stats), [stats]);
  const { data: images, isSuccess } = useQuery(
    {
      queryKey: [
        'card-images',
        content.topArtist.artworkUrl,
        ...content.topTracks.map((track) => track.artworkUrl),
      ],
      queryFn: () => loadCardImages(api, content),
      staleTime: Infinity,
    },
    queryClient,
  );

  useEffect(() => {
    const context = canvasRef.current?.getContext('2d');
    if (context && images) {
      drawCard(context, content, images, readCardStyle());
    }
  }, [canvasRef, content, images, themeVersion]);

  return isSuccess;
};
