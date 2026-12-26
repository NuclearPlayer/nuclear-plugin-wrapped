import { type FC, type RefObject, useState } from 'react';

import type { NuclearPluginAPI } from '@nuclearplayer/plugin-sdk';
import { Button } from '@nuclearplayer/ui';

import { type CopyStatus, CopyStatusMessage } from './CopyStatusMessage';

type CopyImageButtonProps = {
  api: NuclearPluginAPI;
  canvasRef: RefObject<HTMLCanvasElement>;
  disabled: boolean;
};

const encodePng = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob === null) {
        reject(new Error('The card could not be encoded as PNG'));
        return;
      }
      resolve(blob);
    }, 'image/png');
  });

export const CopyImageButton: FC<CopyImageButtonProps> = ({
  api,
  canvasRef,
  disabled,
}) => {
  const [status, setStatus] = useState<CopyStatus>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': encodePng(canvasRef.current!) }),
      ]);
      setStatus('copied');
    } catch (error) {
      api.Logger.error(`Wrapped could not copy the share card: ${error}`);
      setStatus('failed');
    }
  };

  return (
    <div className="flex items-center gap-4">
      <Button disabled={disabled} onClick={copy}>
        Copy image
      </Button>
      {status !== 'idle' && <CopyStatusMessage status={status} />}
    </div>
  );
};
