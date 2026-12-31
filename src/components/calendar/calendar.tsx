import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';
import '../../styles/text-control.css';
import {
  addDays,
  addMonths,
  clamp,
  type DateRange,
  localToday,
  monthOf,
  sameDayIn,
  toDate,
  weekdayOf,
  weeksOf,
} from './dates';
import './calendar.css';

export { Input, type InputProps, type InputValueDetails } from './calendar-input';
export {
  countDays,
  type DateRange,
  type FormatRangeOptions,
  formatRange,
  parseTyped,
  type TypedDate,
} from './dates';

interface CalendarContext {
  value: string | null;
  /** Set in range mode: the two ends, either of which may still be missing. */
  range: DateRange | null;
  /** While only the start is chosen: the day pointed at, up to which the range is previewed. */
  preview: string | null;
  setPreview(day: string | null): void;
  select(day: string): void;
  /** The first month on screen. */
  month: string;
  /** How many months are on screen, side by side. */
  months: number;
  disabled(day: string): boolean;
  /** Shows another month. With `focus`, that day also takes the keyboard. */
  show(month: string, focus?: string): void;
  /** The one day that Tab reaches; the arrow keys move from it. */
  active: string;
  setActive(day: string): void;
  today: string;
  min?: string;
  max?: string;
  locale: string;
  headingId: string;
  /** Set when a key moved to a day that is not on screen yet: it takes focus once it is. */
  pendingFocus: React.RefObject<string | null>;
}

const Context = React.createContext<CalendarContext | null>(null);

function useCalendar(part: string) {
  const context = React.use(Context);
  if (!context) throw new Error(`<Calendar.${part}> must be used within <Calendar.Root>.`);
  return context;
}

function useControlled<T>(controlled: T | undefined, initial: T, onChange?: (value: T) => void) {
  const [inner, setInner] = React.useState(initial);
  const value = controlled === undefined ? inner : controlled;
  const set = (next: T) => {
    setInner(next);
    onChange?.(next);
  };
  return [value, set] as const;
}

interface SharedRootProps extends Omit<useRender.ComponentProps<'div'>, 'defaultValue'> {
  /** The first and the last day that can be chosen, as `YYYY-MM-DD`. */
  min?: string;
  max?: string;
  /** The month on screen, as `YYYY-MM`. It starts at the chosen day's month, or at today's. */
  month?: string;
  defaultMonth?: string;
  onMonthChange?: (month: string) => void;
  /**
   * How many months are on screen: `month` is the first, and each `Header`, `Heading` and `Grid`
   * says which one it draws with `offset`. Two stand side by side.
   * @default 1
   */
  months?: number;
  /** The day marked as today, as `YYYY-MM-DD`. Set it where the clock must not decide (tests). */
  today?: string;
  /**
   * `true` lets the seven columns share the width of the place the calendar is in (a sheet);
   * otherwise every cell is a square of `--ds-calendar-cell-size`.
   * @default false
   */
  fill?: boolean;
  /** For the names of months and days. @default 'ko-KR' */
  locale?: string;
}

export interface SingleRootProps extends SharedRootProps {
  /** One day. @default 'single' */
  mode?: 'single';
  /** The chosen day as `YYYY-MM-DD`, or `null` for none. */
  value?: string | null;
  defaultValue?: string | null;
  /** Called on every press of a day, the chosen one included: a picker closes on it. */
  onValueChange?: (value: string) => void;
}

export interface RangeRootProps extends SharedRootProps {
  /**
   * Two days: the first press is the start and the second the end. A press before the start is
   * a new start, and so is a press once both are chosen.
   */
  mode: 'range';
  value?: DateRange;
  defaultValue?: DateRange;
  /** Called on every press. `end` is `null` until the second one: a picker closes when it is not. */
  onValueChange?: (value: DateRange) => void;
  /**
   * The most days a range may cover. Once the start is chosen, the days past it cannot be
   * chosen; say why beside the calendar ("한 번에 1년까지 볼 수 있어요.").
   */
  maxDays?: number;
}

export type Mode = 'single' | 'range';

/** `RootProps` is one day's; `RootProps<'range'>` is a range's. */
export type RootProps<M extends Mode = 'single'> = M extends 'range'
  ? RangeRootProps
  : SingleRootProps;

/** Both shapes at once, for the inside of `Root` only. */
interface AnyRootProps extends SharedRootProps {
  mode?: Mode;
  value?: string | DateRange | null;
  defaultValue?: string | DateRange | null;
  onValueChange?: (value: never) => void;
  maxDays?: number;
}

const noRange: DateRange = { start: null, end: null };

/**
 * One month to choose a day from, or two days for a range. The calendar is the same wherever it
 * is put: in a `Popover` a press chooses, in a `Sheet` the place that uses it keeps the press
 * until a button confirms.
 */
export function Root(allProps: SingleRootProps | RangeRootProps) {
  const {
    render,
    ref,
    mode = 'single',
    value: valueProp,
    defaultValue,
    onValueChange,
    min,
    max,
    month: monthProp,
    defaultMonth,
    onMonthChange,
    months = 1,
    today: todayProp,
    fill = false,
    locale = 'ko-KR',
    maxDays,
    ...props
  } = allProps as AnyRootProps;
  const ranged = mode === 'range';
  const [today] = React.useState(localToday);
  const [single, setSingle] = useControlled<string | null>(
    ranged ? undefined : (valueProp as string | null | undefined),
    ranged ? null : ((defaultValue as string | null | undefined) ?? null),
    (next) => {
      if (next !== null) (onValueChange as SingleRootProps['onValueChange'])?.(next);
    },
  );
  const [rangeValue, setRange] = useControlled<DateRange>(
    ranged ? (valueProp as DateRange | undefined) : undefined,
    ranged ? ((defaultValue as DateRange | undefined) ?? noRange) : noRange,
    onValueChange as RangeRootProps['onValueChange'],
  );
  const value = ranged ? null : single;
  const range = ranged ? rangeValue : null;
  const [preview, setPreview] = React.useState<string | null>(null);

  const start = clamp(value ?? range?.start ?? todayProp ?? today, min, max);
  const [month, setMonth] = useControlled(monthProp, defaultMonth ?? monthOf(start), onMonthChange);
  const last = addMonths(month, months - 1);
  const [activeDay, setActive] = React.useState(start);
  // Tab always finds a day of a month on screen, whoever turned the page.
  const active =
    monthOf(activeDay) >= month && monthOf(activeDay) <= last
      ? activeDay
      : clamp(sameDayIn(month, activeDay), min, max);
  const pendingFocus = React.useRef<string | null>(null);
  const headingId = React.useId();
  // While the end is being chosen, the days past the longest range allowed are out of reach.
  const limit =
    range?.start && !range.end && maxDays ? addDays(range.start, maxDays - 1) : undefined;

  const context: CalendarContext = {
    value,
    range,
    preview: range?.start && !range.end ? preview : null,
    setPreview,
    select(day) {
      setActive(day);
      if (!range) setSingle(day);
      else if (!range.start || range.end || day < range.start) setRange({ start: day, end: null });
      else setRange({ start: range.start, end: day });
    },
    month,
    months,
    disabled: (day) => Boolean((min && day < min) || (max && day > max) || (limit && day > limit)),
    show(next, focus) {
      if (focus) {
        pendingFocus.current = focus;
        setActive(focus);
      }
      if (next !== month) setMonth(next);
    },
    active,
    setActive,
    today: todayProp ?? today,
    min,
    max,
    locale,
    headingId,
    pendingFocus,
  };

  const element = useRender({
    render,
    ref,
    props: mergeProps<'div'>(
      {
        className: 'ds-calendar',
        'data-fill': fill ? '' : undefined,
        'data-mode': mode,
        'data-months': months > 1 ? months : undefined,
      } as object,
      props,
    ),
  });
  return <Context value={context}>{element}</Context>;
}

export type HeaderProps = useRender.ComponentProps<'div'>;

/**
 * The name of the month at the start, the two buttons that turn the page at the end. With two
 * months each has a header of its own: "이전 달" before the first name, "다음 달" after the last.
 */
export function Header({ render, ref, ...props }: HeaderProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-calendar-header' }, props),
  });
}

export interface HeadingProps extends useRender.ComponentProps<'div'> {
  /** Which of the months on screen this names: 0 is the first. @default 0 */
  offset?: number;
}

/** "2026년 12월". It names the grid, and says the new month aloud when the page turns. */
export function Heading({ render, ref, offset = 0, children, ...props }: HeadingProps) {
  const { month: first, locale, headingId } = useCalendar('Heading');
  const month = addMonths(first, offset);
  const text = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', timeZone: 'UTC' }).format(
        toDate(month),
      ),
    [locale, month],
  );
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>(
      {
        id: `${headingId}-${offset}`,
        className: 'ds-calendar-heading',
        'aria-live': 'polite',
        'aria-atomic': true,
        children: children ?? text,
      },
      props,
    ),
  });
}

export type NavButtonProps = useRender.ComponentProps<'button'>;

function useNavButton(
  part: string,
  step: 1 | -1,
  label: string,
  { render, ref, ...props }: NavButtonProps,
) {
  const { month, months, show, min, max } = useCalendar(part);
  const target = addMonths(month, step);
  // Nothing to choose on the other side of the limit, so there is nowhere to turn to.
  const disabled =
    step < 0
      ? Boolean(min && target < monthOf(min))
      : Boolean(max && addMonths(target, months - 1) > monthOf(max));
  return useRender({
    render,
    ref,
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        type: 'button',
        className: 'ds-calendar-nav-button',
        'aria-label': label,
        disabled,
        'data-disabled': disabled ? '' : undefined,
        onClick: () => show(target),
      } as object,
      props,
    ),
  });
}

/** Pass the icon (`<ChevronLeftIcon />`) as its child. Named "이전 달" unless `aria-label` says otherwise. */
export function PrevButton(props: NavButtonProps) {
  return useNavButton('PrevButton', -1, '이전 달', props);
}

/** Pass the icon (`<ChevronRightIcon />`) as its child. Named "다음 달" unless `aria-label` says otherwise. */
export function NextButton(props: NavButtonProps) {
  return useNavButton('NextButton', 1, '다음 달', props);
}

/** 2023-01-01 was a Sunday: the seven days from it give the names of the days in any language. */
const sunday = '2023-01-01';
const weekdays = Array.from({ length: 7 }, (_, index) => index);

export interface GridProps extends Omit<useRender.ComponentProps<'div'>, 'children'> {
  /** Which of the months on screen this draws: 0 is the first. @default 0 */
  offset?: number;
  /**
   * The weeks of the month on screen, each a list of days as `YYYY-MM-DD`. Without it the grid
   * draws itself: a `Row` of `Weekday`s, then a `Row` of `Day`s for every week.
   */
  children?: (weeks: string[][]) => React.ReactNode;
}

/**
 * The days, moved through with the keys of a date grid: arrows by day and by week, Home and End
 * to the ends of the week, PageUp and PageDown by month (with Shift, by year).
 */
export function Grid({ render, ref, offset = 0, children, ...props }: GridProps) {
  const {
    month: first,
    months,
    show,
    setActive,
    setPreview,
    min,
    max,
    headingId,
    pendingFocus,
  } = useCalendar('Grid');
  const month = addMonths(first, offset);
  const last = addMonths(first, months - 1);
  const weeks = React.useMemo(() => weeksOf(month), [month]);
  const gridRef = React.useRef<HTMLDivElement>(null);

  // The day may be in the month beside this one.
  const focusDay = (day: string) =>
    (gridRef.current?.closest('.ds-calendar') ?? gridRef.current)
      ?.querySelector<HTMLElement>(`[data-day="${day}"]`)
      ?.focus();

  // A key that turned the page: the day it was going to is on screen only now.
  React.useEffect(() => {
    if (pendingFocus.current && monthOf(pendingFocus.current) === month) {
      focusDay(pendingFocus.current);
      pendingFocus.current = null;
    }
  });

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const from = (event.target as HTMLElement).dataset?.day;
    if (!from || event.altKey || event.ctrlKey || event.metaKey) return;
    const turn = (count: number) => sameDayIn(addMonths(monthOf(from), count), from);
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(from, -1),
      ArrowRight: () => addDays(from, 1),
      ArrowUp: () => addDays(from, -7),
      ArrowDown: () => addDays(from, 7),
      Home: () => addDays(from, -weekdayOf(from)),
      End: () => addDays(from, 6 - weekdayOf(from)),
      PageUp: () => turn(event.shiftKey ? -12 : -1),
      PageDown: () => turn(event.shiftKey ? 12 : 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    // Focus never leaves the days that can be chosen.
    const to = clamp(move(), min, max);
    if (monthOf(to) >= first && monthOf(to) <= last) {
      setActive(to);
      focusDay(to);
    } else {
      // Past the last month the page turns just far enough to bring the day in at the end.
      show(monthOf(to) > last ? addMonths(monthOf(to), 1 - months) : monthOf(to), to);
    }
  }

  return useRender({
    render,
    ref: ref ? [ref, gridRef] : gridRef,
    props: mergeProps<'div'>(
      {
        role: 'grid',
        className: 'ds-calendar-grid',
        'aria-labelledby': `${headingId}-${offset}`,
        onKeyDown,
        // The preview of a range ends where the pointer or the keyboard left the days.
        onPointerLeave: () => setPreview(null),
        onBlur: (event: React.FocusEvent<HTMLDivElement>) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPreview(null);
        },
        children: children ? (
          children(weeks)
        ) : (
          <>
            <Row>
              {weekdays.map((weekday) => (
                <Weekday key={weekday} weekday={weekday} />
              ))}
            </Row>
            {weeks.map((week) => (
              <Row key={week[0]}>
                {week.map((day) => (
                  <Day key={day} date={day} />
                ))}
              </Row>
            ))}
          </>
        ),
      },
      props,
    ),
  });
}

export type RowProps = useRender.ComponentProps<'div'>;

/** One week, or the line of day names above the weeks. */
export function Row({ render, ref, ...props }: RowProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ role: 'row', className: 'ds-calendar-row' }, props),
  });
}

export interface WeekdayProps extends useRender.ComponentProps<'span'> {
  /** 0 is Sunday, 6 is Saturday. */
  weekday: number;
}

/** "일": one letter to look at, the whole name ("일요일") to be read aloud. */
export function Weekday({ render, ref, weekday, children, ...props }: WeekdayProps) {
  const { locale } = useCalendar('Weekday');
  const date = toDate(addDays(sunday, weekday));
  const name = (width: 'narrow' | 'long') =>
    new Intl.DateTimeFormat(locale, { weekday: width, timeZone: 'UTC' }).format(date);
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        role: 'columnheader',
        className: 'ds-calendar-weekday',
        'aria-label': name('long'),
        children: children ?? name('narrow'),
      },
      props,
    ),
  });
}

/**
 * "2026년 12월 24 일 목요일". The number stands apart from its counter ("24 일", which reads the
 * same aloud as "24일"), so the name holds the number on the button as a word of its own: what
 * is seen can be said to press it (WCAG 2.5.3).
 */
function dayName(locale: string, day: string) {
  const parts = new Intl.DateTimeFormat(locale, {
    dateStyle: 'full',
    timeZone: 'UTC',
  }).formatToParts(toDate(day));
  return parts
    .map(({ type, value }, index) =>
      type === 'day' && /^\p{L}/u.test(parts[index + 1]?.value ?? '') ? `${value} ` : value,
    )
    .join('');
}

export interface DayProps extends useRender.ComponentProps<'button'> {
  /** The day as `YYYY-MM-DD`. */
  date: string;
}

/**
 * A day to press. Its name is the whole date with the day of the week, and ", 오늘" on today.
 * In a range the two ends say so too (", 시작", ", 끝").
 */
export function Day({ render, ref, date, children, ...props }: DayProps) {
  const {
    value,
    range,
    preview,
    setPreview,
    select,
    active,
    setActive,
    today,
    disabled: isDisabled,
    locale,
  } = useCalendar('Day');
  const isStart = date === range?.start;
  const isEnd = date === range?.end;
  const between = Boolean(
    range?.start &&
      range.end &&
      range.start !== range.end &&
      date >= range.start &&
      date <= range.end,
  );
  const previewed = Boolean(
    range?.start && preview && preview > range.start && date >= range.start && date <= preview,
  );
  const selected = date === value || isStart || isEnd;
  const isToday = date === today;
  const disabled = isDisabled(date);
  const label = React.useMemo(() => dayName(locale, date), [locale, date]);
  const name = [label, isToday && '오늘', isStart && '시작', isEnd && '끝'].filter(Boolean);
  return useRender({
    render,
    ref,
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        type: 'button',
        role: 'gridcell',
        className: 'ds-calendar-day',
        'aria-label': name.join(', '),
        'aria-selected': selected || between,
        'aria-current': isToday ? 'date' : undefined,
        tabIndex: date === active ? 0 : -1,
        disabled,
        'data-day': date,
        'data-weekday': weekdayOf(date),
        'data-selected': selected ? '' : undefined,
        'data-range-start': isStart ? '' : undefined,
        'data-range-end': isEnd ? '' : undefined,
        'data-in-range': between ? '' : undefined,
        'data-range-preview': previewed ? (date === preview ? 'end' : '') : undefined,
        'data-today': isToday ? '' : undefined,
        'data-disabled': disabled ? '' : undefined,
        onClick: () => select(date),
        onFocus: () => {
          setActive(date);
          if (range) setPreview(date);
        },
        // A finger has nothing to point with before it presses, so only a mouse previews.
        onPointerEnter: (event: React.PointerEvent) => {
          if (range && event.pointerType === 'mouse') setPreview(date);
        },
        children: children ?? Number(date.slice(8)),
      } as object,
      props,
    ),
  });
}

export interface TriggerProps extends useRender.ComponentProps<'button'> {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** Nothing is chosen yet: the text inside is a hint ("날짜 고르기", "기간 고르기"), not a value. */
  placeholder?: boolean;
  /** The chosen day is wrong; say why in the text under the control. */
  invalid?: boolean;
}

/**
 * The control that opens a calendar, drawn like a `Select.Trigger`: the chosen day as text, then
 * the calendar icon. A range is written with `formatRange` ("2026년 12월 1일 ~ 12월 24일"). It
 * opens nothing itself: hand it to the thing that does
 * (`<Popover.Trigger render={<Calendar.Trigger />}>`, or a `Sheet.Trigger`).
 */
export function Trigger({
  render,
  ref,
  size = 'md',
  placeholder = false,
  invalid = false,
  disabled,
  ...props
}: TriggerProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        type: 'button',
        className: 'ds-calendar-trigger',
        disabled,
        'aria-invalid': invalid || undefined,
        'data-size': size,
        'data-placeholder': placeholder ? '' : undefined,
        'data-invalid': invalid ? '' : undefined,
        'data-disabled': disabled ? '' : undefined,
      } as object,
      props,
    ),
  });
}
