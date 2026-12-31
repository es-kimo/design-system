import type * as React from 'react';
import { type ReactNode, useState } from 'react';
import { Badge } from '../components/badge';
import { Button } from '../components/button';
import { Calendar } from '../components/calendar';
import { Nav } from '../components/nav';
import { Toast } from '../components/toast';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HouseIcon,
  ReceiptTextIcon,
  UserIcon,
  UsersIcon,
} from '../icons';

/** A flat drawing stands in for a photograph: nothing is fetched and nobody real is shown. */
export function photo(back: string, figure: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${back}"/><circle cx="32" cy="26" r="11" fill="${figure}"/><ellipse cx="32" cy="64" rx="21" ry="19" fill="${figure}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function IconButton({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Button.Root aria-label={label} variant="ghost" tone="neutral" className="screen-icon-button">
      {children}
    </Button.Root>
  );
}

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <CheckIcon />
        <Toast.Title />
      </Toast.Content>
    </Toast.Root>
  ));
}

/** Wraps a screen so anything in it can say what just happened. One toast at a time is enough. */
export function Toasts({
  children,
  className = 'screen-toasts',
}: {
  children: ReactNode;
  /** A screen without a foot passes `''` so the toast keeps its own distance from the edge. */
  className?: string;
}) {
  return (
    <Toast.Provider timeout={2400} limit={1}>
      {children}
      <Toast.Portal>
        <Toast.Viewport className={className}>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

/**
 * A secondary action that answers twice: the button becomes its own result, and a toast says
 * who was told.
 */
export function Nudge({ children = '알려주기', toast }: { children?: ReactNode; toast: string }) {
  const { add } = Toast.useToastManager();
  const [done, setDone] = useState(false);
  if (done) {
    return (
      <span className="screen-done" role="status">
        <CheckIcon />
        알렸어요
      </span>
    );
  }
  return (
    <Button.Root
      variant="soft"
      size="sm"
      onClick={() => {
        setDone(true);
        add({ title: toast });
      }}
    >
      {children}
    </Button.Root>
  );
}

const tabs = [
  { href: '#home', label: '홈', Icon: HouseIcon },
  { href: '#groups', label: '모임', Icon: UsersIcon },
  { href: '#history', label: '내역', Icon: ReceiptTextIcon },
  { href: '#me', label: '내 정보', Icon: UserIcon },
] as const;

/** Screens reached by tab keep the tab bar where the foot would be. */
export function BottomNav({ current }: { current: (typeof tabs)[number]['label'] }) {
  return (
    <Nav.Root aria-label="주 메뉴" className="screen-nav">
      <Nav.List>
        {tabs.map(({ href, label, Icon }) => (
          <Nav.Item key={href}>
            <Nav.Link href={href} current={label === current}>
              <Icon />
              {label}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav.List>
    </Nav.Root>
  );
}

/** On a wide screen the same tabs stand at the left, under the name of the product. */
export function SideNav({
  current,
  ...props
}: Omit<Nav.RootProps, 'aria-label'> & { current: (typeof tabs)[number]['label'] }) {
  return (
    <Nav.Root aria-label="주 메뉴" orientation="vertical" {...props}>
      <Nav.Title>정산</Nav.Title>
      <Nav.List>
        {tabs.map(({ href, label, Icon }) => (
          <Nav.Item key={href}>
            <Nav.Link href={href} current={label === current}>
              <Icon />
              {label}
              {label === '내역' && (
                <Badge.Root variant="solid" tone="accent" size="sm">
                  3
                </Badge.Root>
              )}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav.List>
    </Nav.Root>
  );
}

export type Step = 'idle' | 'busy' | 'done';

/** Telling one person: the button waits, then becomes its own answer. */
export function Tell({ step, onTell }: { step: Step; onTell: () => void }) {
  if (step === 'done') {
    return (
      <span className="screen-done" role="status">
        <CheckIcon />
        알렸어요
      </span>
    );
  }
  return (
    <Button.Root variant="soft" size="sm" loading={step === 'busy'} onClick={onTell}>
      알려주기
    </Button.Root>
  );
}

/** Who has been told so far, one by one or all at once. Telling takes a moment. */
export function useTelling(names: readonly string[], onAll: () => void) {
  const [told, setTold] = useState<Record<string, Step>>({});
  const [all, setAll] = useState<Step>('idle');
  const step = (name: string) => (all === 'idle' ? (told[name] ?? 'idle') : all);
  return {
    all,
    step,
    everyone: names.every((name) => step(name) === 'done'),
    tell(name: string) {
      setTold((now) => ({ ...now, [name]: 'busy' }));
      setTimeout(() => setTold((now) => ({ ...now, [name]: 'done' })), 900);
    },
    tellAll() {
      setAll('busy');
      setTimeout(() => {
        setAll('done');
        onAll();
      }, 900);
    },
  };
}

const longDate = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long', timeZone: 'UTC' });
const dayOfWeek = new Intl.DateTimeFormat('ko-KR', { weekday: 'short', timeZone: 'UTC' });
const monthAndDay = new Intl.DateTimeFormat('ko-KR', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

/** A chosen day is written with its day of the week: "2026년 12월 24일 (목)". */
export function wholeDate(day: string) {
  return `${longDate.format(new Date(day))} (${dayOfWeek.format(new Date(day))})`;
}

/** In a sentence the year is left out: "12월 24일". */
export function shortDate(day: string) {
  return monthAndDay.format(new Date(day));
}

/** The examples are drawn on this day, so their screenshots do not change with the calendar. */
export const today = '2026-12-17';

/** One calendar for every screen: a deadline is today or later. Only what holds it differs. */
export function Month(props: Calendar.RootProps) {
  return (
    <Calendar.Root today={today} min={today} {...props}>
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.PrevButton>
          <ChevronLeftIcon />
        </Calendar.PrevButton>
        <Calendar.NextButton>
          <ChevronRightIcon />
        </Calendar.NextButton>
      </Calendar.Header>
      <Calendar.Grid />
    </Calendar.Root>
  );
}

/** Focus goes to the chosen day when the calendar opens, not to the button that turns the page. */
export function chosenDay(calendar: React.RefObject<HTMLElement | null>) {
  return () => calendar.current?.querySelector<HTMLElement>('[data-day][tabindex="0"]') ?? true;
}

/** Shows which letters of a suggestion matched what was typed: only those are bold. */
export function matched(text: string, query: string) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (at < 0) return text;
  return (
    <span>
      {text.slice(0, at)}
      <strong>{text.slice(at, at + query.length)}</strong>
      {text.slice(at + query.length)}
    </span>
  );
}

/**
 * Takes a chip away without losing the keyboard's place: focus moves to the X of the next chip,
 * or of the one before when this was the last, and only then is the chip removed.
 */
export function removeChip(event: React.MouseEvent<HTMLElement>, remove: () => void) {
  const button = event.currentTarget;
  const all = [
    ...(button.parentElement?.parentElement?.querySelectorAll<HTMLElement>('.ds-chip-remove') ??
      []),
  ];
  const at = all.indexOf(button);
  (all[at + 1] ?? all[at - 1])?.focus();
  remove();
}
