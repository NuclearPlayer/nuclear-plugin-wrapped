import { useCallback } from 'react';

import type { CustomViewComponent } from '@nuclearplayer/plugin-sdk';

import { SlideDeck } from './deck/SlideDeck';
import { useSlideNavigation } from './deck/useSlideNavigation';
import { CONTENT_SLIDES } from './slides/contentSlides';
import { TitleSlide } from './slides/TitleSlide/TitleSlide';

const TITLE_SLIDE_INDEX = 0;
const FIRST_CONTENT_SLIDE_INDEX = 1;

export const WrappedView: CustomViewComponent = ({ api }) => {
  const navigation = useSlideNavigation(FIRST_CONTENT_SLIDE_INDEX + CONTENT_SLIDES.length);

  const logBackgroundError = useCallback(
    (error: Error) => api.Logger.error(`Wrapped background failed: ${error.message}`),
    [api],
  );

  if (navigation.index === TITLE_SLIDE_INDEX) {
    return (
      <TitleSlide year={new Date().getFullYear()} onStart={navigation.next} onError={logBackgroundError} />
    );
  }

  const contentIndex = navigation.index - FIRST_CONTENT_SLIDE_INDEX;
  const { id, Component } = CONTENT_SLIDES[contentIndex];

  return (
    <SlideDeck
      slideCount={CONTENT_SLIDES.length}
      current={contentIndex}
      hasNext={navigation.hasNext}
      onSelect={(index) => navigation.goTo(FIRST_CONTENT_SLIDE_INDEX + index)}
      onBack={navigation.previous}
      onNext={navigation.next}
    >
      <Component key={id} />
    </SlideDeck>
  );
};
