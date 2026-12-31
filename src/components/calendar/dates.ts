/**
 * Dates without a time or a time zone, as ISO strings: a day is `2026-12-24`, a month `2026-12`.
 * They compare as text, and the arithmetic is done in UTC so no clock change can move a day.
 */
const DAY = 86_400_000;

function pad(value: number, length = 2) {
  return String(value).padStart(length, '0');
}

export function toDate(day: string) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, date ?? 1));
}

export function toDay(date: Date) {
  return `${pad(date.getUTCFullYear(), 4)}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
}

/** Today where the user is, not in UTC. */
export function localToday() {
  const now = new Date();
  return `${pad(now.getFullYear(), 4)}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function monthOf(day: string) {
  return day.slice(0, 7);
}

export function weekdayOf(day: string) {
  return toDate(day).getUTCDay();
}

export function addDays(day: string, count: number) {
  return toDay(new Date(toDate(day).getTime() + count * DAY));
}

function daysIn(month: string) {
  const [year, index] = month.split('-').map(Number);
  return new Date(Date.UTC(year, index, 0)).getUTCDate();
}

export function addMonths(month: string, count: number) {
  const [year, index] = month.split('-').map(Number);
  return toDay(new Date(Date.UTC(year, index - 1 + count, 1))).slice(0, 7);
}

/** The same day of another month, or its last day when that month is shorter. */
export function sameDayIn(month: string, day: string) {
  return `${month}-${pad(Math.min(Number(day.slice(8)), daysIn(month)))}`;
}

export function clamp(day: string, min?: string, max?: string) {
  if (min && day < min) return min;
  if (max && day > max) return max;
  return day;
}

/** The days of a month in weeks that start on Sunday. Days of the months around it are left out. */
export function weeksOf(month: string) {
  const weeks: string[][] = [];
  for (let date = 1; date <= daysIn(month); date++) {
    const day = `${month}-${pad(date)}`;
    if (weeks.length === 0 || weekdayOf(day) === 0) weeks.push([]);
    weeks[weeks.length - 1].push(day);
  }
  return weeks;
}
