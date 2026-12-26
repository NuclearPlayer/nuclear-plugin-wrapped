import type { FC } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';
import { Button } from '@nuclearplayer/ui';

import type { RankedArtist } from '../../stats/types';

type PlayTopTracksButtonProps = {
  api: NuclearPluginAPI;
  artist: RankedArtist;
};

export const PlayTopTracksButton: FC<PlayTopTracksButtonProps> = ({
  api,
  artist,
}) => {
  const playTopTracks = async () => {
    try {
      await api.Queue.clearQueue();
      await api.Queue.addToQueue(artist.playableTracks);
      await api.Playback.play();
    } catch (error) {
      api.Logger.error(
        `Wrapped failed to play the top tracks of ${artist.name}: ${error}`,
      );
    }
  };

  return (
    <Button size="lg" onClick={playTopTracks}>
      Play top tracks
    </Button>
  );
};
