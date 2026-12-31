import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useId, useRef, useState } from 'react';
import { fireEvent } from 'storybook/test';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '../../icons';
import { Button } from '../button';
import { Field } from '../field';
import { Input } from '../input';
import { Popover } from '../popover';
import { Sheet } from '../sheet';
import { Calendar } from '.';

const meta = { title: 'Calendar', component: Calendar.Root } satisfies Meta<typeof Calendar.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Today is fixed, so the screenshots do not change with the day they are taken. */
const today = '2026-12-17';

/** A chosen day is written with its day of the week: "2026년 12월 24일 (목)". */
const date = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long', timeZone: 'UTC' });
const weekday = new Intl.DateTimeFormat('ko-KR', { weekday: 'short', timeZone: 'UTC' });
const short = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', timeZone: 'UTC' });

function whole(day: string) {
  return `${date.format(new Date(day))} (${weekday.format(new Date(day))})`;
}

function Month(props: Calendar.RootProps) {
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

const caption: CSSProperties = {
  margin: '0 0 8px',
  color: 'var(--ds-color-fg-muted)',
  fontSize: 13,
};

export const MonthAndTrigger: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 32, padding: 16 }}>
      <div>
        <p style={caption}>Selected, today, min</p>
        <Month defaultValue="2026-12-24" aria-label="마감일" />
      </div>
      <div>
        <p style={caption}>Empty</p>
        <Month defaultMonth="2027-02" aria-label="시작일" />
      </div>
      <div style={{ display: 'grid', gap: 12, width: 168 }}>
        <p style={{ ...caption, margin: 0 }}>Trigger</p>
        <Calendar.Trigger size="sm">
          12월 24일 (목)
          <CalendarIcon />
        </Calendar.Trigger>
        <Calendar.Trigger>
          12월 24일 (목)
          <CalendarIcon />
        </Calendar.Trigger>
        <Calendar.Trigger size="lg">
          12월 24일 (목)
          <CalendarIcon />
        </Calendar.Trigger>
        <Calendar.Trigger placeholder>
          날짜 고르기
          <CalendarIcon />
        </Calendar.Trigger>
        <Calendar.Trigger invalid>
          12월 16일 (수)
          <CalendarIcon />
        </Calendar.Trigger>
        <Calendar.Trigger disabled>
          12월 24일 (목)
          <CalendarIcon />
        </Calendar.Trigger>
      </div>
    </div>
  ),
};

/** The popup is only as large as the month, with less room around it than a note has. */
const month = {
  '--ds-popover-max-width': 'none',
  '--ds-popover-padding': 'var(--ds-space-3)',
} as CSSProperties;

/** Focus goes to the chosen day, not to the button that turns the page. */
function useChosenDay() {
  const ref = useRef<HTMLDivElement>(null);
  const find = () => ref.current?.querySelector<HTMLElement>('[data-day][tabindex="0"]') ?? true;
  return [ref, find] as const;
}

/** On a wide screen the calendar hangs under its trigger, and a press on a day is the answer. */
function PopoverPicker() {
  const [value, setValue] = useState<string | null>('2026-12-24');
  const [open, setOpen] = useState(true);
  const [calendar, chosenDay] = useChosenDay();
  const label = useId();
  const trigger = useId();
  return (
    <Field.Root style={{ width: 320 }}>
      <Field.Label id={label} nativeLabel={false} render={<div />}>
        마감일
      </Field.Label>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger
          id={trigger}
          aria-labelledby={`${label} ${trigger}`}
          render={<Calendar.Trigger placeholder={!value} />}
        >
          {value ? whole(value) : '날짜 고르기'}
          <CalendarIcon />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner align="start" sideOffset={4}>
            <Popover.Popup aria-label="마감일 고르기" style={month} initialFocus={chosenDay}>
              <Month
                ref={calendar}
                value={value}
                onValueChange={(day) => {
                  setValue(day);
                  setOpen(false);
                }}
              />
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </Field.Root>
  );
}

export const InPopover: Story = {
  render: () => (
    <div style={{ padding: 16 }}>
      <PopoverPicker />
    </div>
  ),
};

/** In a sheet a day is taller and the seven columns share the width. */
const roomy = { '--ds-calendar-cell-size': '2.75rem', marginTop: 16 } as CSSProperties;

/**
 * On a narrow screen the same calendar comes up in a sheet. A press only moves the choice and
 * rewrites the button; the button is what decides.
 */
function SheetPicker() {
  const [value, setValue] = useState('2026-12-24');
  const [draft, setDraft] = useState(value);
  const [open, setOpen] = useState(true);
  const [calendar, chosenDay] = useChosenDay();
  const label = useId();
  const trigger = useId();
  return (
    <Field.Root style={{ padding: 16 }}>
      <Field.Label id={label} nativeLabel={false} render={<div />}>
        마감일
      </Field.Label>
      <Sheet.Root
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          // Opening again starts from the day that was decided, not from an abandoned press.
          if (next) setDraft(value);
        }}
      >
        <Sheet.Trigger
          id={trigger}
          aria-labelledby={`${label} ${trigger}`}
          render={<Calendar.Trigger />}
        >
          {whole(value)}
          <CalendarIcon />
        </Sheet.Trigger>
        <Sheet.Portal>
          <Sheet.Backdrop />
          <Sheet.Viewport>
            <Sheet.Popup initialFocus={chosenDay}>
              <Sheet.Content>
                <Sheet.Title>마감일</Sheet.Title>
                <Month ref={calendar} fill style={roomy} value={draft} onValueChange={setDraft} />
                <Button.Root
                  size="lg"
                  style={{ width: '100%', marginTop: 16 }}
                  onClick={() => {
                    setValue(draft);
                    setOpen(false);
                  }}
                >
                  {short.format(new Date(draft))}로 정하기
                </Button.Root>
              </Sheet.Content>
            </Sheet.Popup>
          </Sheet.Viewport>
        </Sheet.Portal>
      </Sheet.Root>
    </Field.Root>
  );
}

export const InSheet: Story = {
  parameters: { screenshot: { width: 390, height: 844 } },
  render: () => <SheetPicker />,
};

function Period({
  months = 1,
  ...props
}: Partial<Calendar.RootProps<'range'>> & { months?: 1 | 2 }) {
  return (
    <Calendar.Root mode="range" today={today} months={months} {...props}>
      {months === 1 ? (
        <Calendar.Header>
          <Calendar.Heading />
          <Calendar.PrevButton>
            <ChevronLeftIcon />
          </Calendar.PrevButton>
          <Calendar.NextButton>
            <ChevronRightIcon />
          </Calendar.NextButton>
        </Calendar.Header>
      ) : (
        <>
          <Calendar.Header>
            <Calendar.PrevButton>
              <ChevronLeftIcon />
            </Calendar.PrevButton>
            <Calendar.Heading />
          </Calendar.Header>
          <Calendar.Header>
            <Calendar.Heading offset={1} />
            <Calendar.NextButton>
              <ChevronRightIcon />
            </Calendar.NextButton>
          </Calendar.Header>
        </>
      )}
      <Calendar.Grid />
      {months === 2 && <Calendar.Grid offset={1} />}
    </Calendar.Root>
  );
}

const picked = { start: '2026-11-24', end: '2026-12-24' };

/**
 * Color is only at the two ends. With the start alone, the day pointed at (here the 14th, by a
 * mouse that the story moves) previews the band in grey.
 */
export const Range: Story = {
  parameters: { screenshot: { width: 960, height: 680 } },
  render: () => (
    <div style={{ display: 'grid', gap: 24, padding: 16 }}>
      <div style={{ display: 'flex', alignItems: 'start', gap: 32 }}>
        <div>
          <p style={caption}>Start, preview</p>
          <Period
            aria-label="기간, 시작만"
            defaultMonth="2026-12"
            defaultValue={{ start: '2026-12-08', end: null }}
          />
        </div>
        <div>
          <p style={caption}>Start and end</p>
          <Period aria-label="기간" defaultValue={{ start: '2026-12-08', end: '2026-12-24' }} />
        </div>
        <div style={{ display: 'grid', gap: 12, width: 288 }}>
          <p style={{ ...caption, margin: 0 }}>Trigger</p>
          <Calendar.Trigger>
            {Calendar.formatRange({ start: '2026-12-01', end: '2026-12-24' })}
            <CalendarIcon />
          </Calendar.Trigger>
          <Calendar.Trigger>
            {Calendar.formatRange({ start: '2026-12-24', end: '2027-01-05' })}
            <CalendarIcon />
          </Calendar.Trigger>
          <Calendar.Trigger placeholder>
            기간 고르기
            <CalendarIcon />
          </Calendar.Trigger>
        </div>
      </div>
      <div>
        <p style={caption}>Two months · {Calendar.countDays(picked)}일</p>
        <Period months={2} aria-label="기간, 두 달" defaultValue={picked} />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    canvasElement
      .querySelector('[aria-label="기간, 시작만"] [data-day="2026-12-14"]')
      ?.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }));
    // The band is drawn on the next render.
    await new Promise((resolve) => requestAnimationFrame(resolve));
  },
};

const typedBox = { display: 'grid', gap: 20, width: 240, alignContent: 'start' };

function Typed({
  label,
  help = '숫자 여덟 자리로 적어 주세요.',
  error,
  ...props
}: Calendar.InputProps & { label: string; help?: string; error?: string }) {
  return (
    <Field.Root invalid={Boolean(error)}>
      <Field.Label>{label}</Field.Label>
      <Input.Group>
        <Calendar.Input placeholder="2026. 12. 24." {...props} />
        <Input.Action aria-label="달력에서 고르기">
          <CalendarIcon />
        </Input.Action>
      </Input.Group>
      {error ? (
        <Field.Error match>{error}</Field.Error>
      ) : (
        <Field.Description>{help}</Field.Description>
      )}
    </Field.Root>
  );
}

/**
 * A day too far to page to is typed. The errors are written by the place that uses the input;
 * here they are fixed so the screenshot shows them.
 */
export const TypedInput: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 32, padding: 16 }}>
      <div style={typedBox}>
        <p style={{ ...caption, margin: 0 }}>Empty, typing, complete</p>
        <Typed label="생년월일" />
        {/* Six digits so far: the story types them, a value cannot hold half a date. */}
        <Typed label="생년월일" data-typing="199403" />
        <Typed label="마감일" defaultValue="2026-12-24" />
      </div>
      <div style={typedBox}>
        <p style={{ ...caption, margin: 0 }}>Invalid</p>
        <Typed label="마감일" data-typing="20261301" error="없는 날짜예요." />
        <Typed
          label="마감일"
          defaultValue="2026-12-01"
          error="오늘(12월 17일)부터 고를 수 있어요."
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const input of canvasElement.querySelectorAll<HTMLInputElement>('[data-typing]')) {
      fireEvent.change(input, { target: { value: input.dataset.typing } });
    }
  },
};
