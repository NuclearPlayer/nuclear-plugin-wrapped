import type { FC } from 'react';

import { EmptySlide } from './EmptySlide';

export type ContentSlide = {
  id: string;
  Component: FC;
};

export const CONTENT_SLIDES: ContentSlide[] = [
  { id: 'placeholder-1', Component: EmptySlide },
  { id: 'placeholder-2', Component: EmptySlide },
];
