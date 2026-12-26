import { useEffect, useState } from 'react';

export const useTimelineFlag = (delayMs: number) => {
  const [isReached, setIsReached] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setIsReached(true), delayMs);
    return () => clearTimeout(timeout);
  }, [delayMs]);

  return isReached;
};
