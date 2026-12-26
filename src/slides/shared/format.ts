const wholeNumber = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
});
const wholeHours = new Intl.NumberFormat('en-US', {
  style: 'unit',
  unit: 'hour',
  unitDisplay: 'long',
  maximumFractionDigits: 0,
});
const daysWithTenths = new Intl.NumberFormat('en-US', {
  style: 'unit',
  unit: 'day',
  unitDisplay: 'long',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const shortDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
});
const longDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
});
const shortMonth = new Intl.DateTimeFormat('en-US', { month: 'short' });
const longMonth = new Intl.DateTimeFormat('en-US', { month: 'long' });

const monthDate = (month: number) => new Date(2000, month, 1);

export const formatCount = (count: number) => wholeNumber.format(count);

const plural = (count: number, singular: string) => {
  if (count === 1) {
    return `1 ${singular}`;
  }
  return `${formatCount(count)} ${singular}s`;
};

export const formatPlays = (plays: number) => plural(plays, 'play');

export const formatDayCount = (days: number) => plural(days, 'day');

export const formatHours = (hours: number) => wholeHours.format(hours);

export const formatDays = (days: number) => daysWithTenths.format(days);

export const formatDuration = (ms: number) => {
  const totalMinutes = Math.round(ms / 60_000);
  const hours = Math.floor(totalMinutes / 60);
  if (hours === 0) {
    return `${totalMinutes}m`;
  }
  return `${hours}h ${totalMinutes % 60}m`;
};

export const formatPlaysInTime = (plays: number, msPlayed: number) =>
  `${formatPlays(plays)} in ${formatDuration(msPlayed)}`;

export const padHour = (hour: number) => String(hour).padStart(2, '0');

export const formatHour = (hour: number) => `${padHour(hour)}:00`;

export const formatDateRange = (first: Date, last: Date) =>
  shortDate.formatRange(first, last);

export const formatLongDate = (date: Date) => longDate.format(date);

export const monthName = (month: number) => shortMonth.format(monthDate(month));

export const longMonthName = (month: number) =>
  longMonth.format(monthDate(month));
