import type { FC } from 'react';

import { LIQUID_STRIPES_SHADER } from '../../backgrounds/liquidStripesShader';
import { SlideHeading } from '../shared/SlideHeading';
import { SlideFrame } from '../SlideFrame';
import type { ContentSlideProps } from '../types';
import { CalendarBlurb } from './CalendarBlurb';
import { CalendarPanel } from './CalendarPanel';
import { ContributionChart } from './ContributionChart';
import { LongestStreak } from './LongestStreak';
import { PunchFrame } from './PunchFrame';
import { CALENDAR_TIMELINE, calendarTimeline } from './timeline';
import { buildYearCalendar } from './yearCalendar';

export const CalendarSlide: FC<ContentSlideProps> = ({ api, stats }) => {
  const calendar = buildYearCalendar(stats.calendar);
  const timeline = calendarTimeline(calendar.streak);

  return (
    <SlideFrame api={api} shader={LIQUID_STRIPES_SHADER}>
      <PunchFrame punchDelayMs={timeline.punchDelayMs}>
        <SlideHeading
          text="Your listening calendar"
          delayMs={CALENDAR_TIMELINE.headingDelayMs}
          durationMs={CALENDAR_TIMELINE.headingDurationMs}
          className="self-start"
        />
        <CalendarPanel>
          <ContributionChart calendar={calendar} timeline={timeline} />
          <LongestStreak
            dayCount={calendar.streak.length}
            timeline={timeline}
          />
        </CalendarPanel>
        <CalendarBlurb stats={stats.calendar} delayMs={timeline.blurbDelayMs} />
      </PunchFrame>
    </SlideFrame>
  );
};
