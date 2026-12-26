import type { CustomViewComponent } from '@nuclearplayer/plugin-sdk';
import { Button, EmptyState } from '@nuclearplayer/ui';

import { CircleWipe } from './deck/CircleWipe';
import { SlideDeck } from './deck/SlideDeck';
import { useSlideNavigation } from './deck/useSlideNavigation';
import { CONTENT_SLIDES } from './slides/contentSlides';
import { TitleSlide } from './slides/TitleSlide/TitleSlide';
import { useWrappedStats } from './useWrappedStats';

const NO_STATS_MESSAGES = {
  pending: 'Loading your year…',
  error: 'Could not load your listening history.',
  success: 'No listening history in 2026 yet.',
};

const screenFor = (index: number) => {
  if (index === 0) {
    return 'title';
  }
  return 'deck';
};

export const WrappedView: CustomViewComponent = ({ api }) => {
  const navigation = useSlideNavigation(CONTENT_SLIDES.length + 1);
  const { data: stats, status, error } = useWrappedStats(api);

  const renderScreen = (screen: 'title' | 'deck') => {
    if (!stats) {
      return (
        <TitleSlide api={api}>
          <EmptyState
            className="items-start p-0 text-left"
            title={NO_STATS_MESSAGES[status]}
            description={error?.message}
          />
        </TitleSlide>
      );
    }
    if (screen === 'title') {
      return (
        <TitleSlide api={api}>
          <Button size="lg" onClick={() => navigation.goTo(1)}>
            Start
          </Button>
        </TitleSlide>
      );
    }
    return (
      <SlideDeck
        slideCount={CONTENT_SLIDES.length}
        current={Math.max(navigation.index - 1, 0)}
        direction={navigation.direction}
        hasNext={navigation.hasNext}
        onSelect={(index) => navigation.goTo(index + 1)}
        onBack={navigation.previous}
        onNext={navigation.next}
        renderSlide={(index) => {
          const Slide = CONTENT_SLIDES[index];
          return <Slide api={api} stats={stats} />;
        }}
      />
    );
  };

  return (
    <CircleWipe
      className="h-full"
      layerKey={screenFor(navigation.index)}
      direction={navigation.direction}
      renderLayer={renderScreen}
    />
  );
};
