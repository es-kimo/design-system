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

/** A stretch of days. Either end may still be missing while it is being chosen. */
export interface DateRange {
  start: string | null;
  end: string | null;
}

/** How many days a range covers, both ends counted: Dec 8 to Dec 14 is 7. */
export function countDays({ start, end }: DateRange) {
  if (!start || !end) return 0;
  return Math.round((toDate(end).getTime() - toDate(start).getTime()) / DAY) + 1;
}

export interface FormatRangeOptions {
  /** Write the year ("2026년 12월 1일 ~ 12월 24일"). @default true */
  year?: boolean;
  /** Leave out what the end shares with the start, the month too ("12월 1일 ~ 24일"). @default false */
  compact?: boolean;
  /** @default 'ko-KR' */
  locale?: string;
}

/**
 * A range as text for a trigger or a button. The end drops the year when it is the start's;
 * a range across two years names both. `null` while either end is missing.
 */
export function formatRange(
  { start, end }: DateRange,
  { year = true, compact = false, locale = 'ko-KR' }: FormatRangeOptions = {},
) {
  if (!start || !end) return null;
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  const sameMonth = monthOf(start) === monthOf(end);
  const format = (day: string, withYear: boolean, withMonth = true) =>
    new Intl.DateTimeFormat(locale, {
      year: withYear ? 'numeric' : undefined,
      month: withMonth ? 'long' : undefined,
      day: 'numeric',
      timeZone: 'UTC',
    }).format(toDate(day));
  const from = format(start, year || !sameYear);
  if (start === end) return from;
  return `${from} ~ ${format(end, !sameYear, !(compact && sameMonth))}`;
}

/** What was typed into a date input, read: the day if there is one, or what is wrong with it. */
export interface TypedDate {
  /** The day as `YYYY-MM-DD`, or `null` when the digits are not a whole, real date. */
  value: string | null;
  /** `incomplete`: fewer than eight digits. `invalid`: eight digits that are no day (13월, 2월 30일). */
  error: 'incomplete' | 'invalid' | null;
  /** Only the digits, at most eight. */
  digits: string;
}

/** Reads text typed as a date ("2026. 12. 24.", with or without the dots and the day of the week). */
export function parseTyped(text: string): TypedDate {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  if (digits.length === 0) return { value: null, error: null, digits };
  if (digits.length < 8) return { value: null, error: 'incomplete', digits };
  const day = `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`;
  const real = Number(digits.slice(0, 4)) >= 100 && toDay(toDate(day)) === day;
  return real ? { value: day, error: null, digits } : { value: null, error: 'invalid', digits };
}

/** Eight digits with their dots, as far as they have been typed: "2026. 12. 24.". */
export function formatTyped(digits: string) {
  if (digits.length <= 4) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 4)}. ${digits.slice(4)}`;
  const text = `${digits.slice(0, 4)}. ${digits.slice(4, 6)}. ${digits.slice(6)}`;
  return digits.length === 8 ? `${text}.` : text;
}
