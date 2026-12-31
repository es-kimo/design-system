import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId, useRef, useState } from 'react';
import { Avatar } from '../components/avatar';
import { Button } from '../components/button';
import { Calendar } from '../components/calendar';
import { Chip } from '../components/chip';
import { Field } from '../components/field';
import { Fieldset } from '../components/fieldset';
import { Input } from '../components/input';
import { Listbox } from '../components/listbox';
import { Popover } from '../components/popover';
import { Sheet } from '../components/sheet';
import { Stepper } from '../components/stepper';
import { Table } from '../components/table';
import { Toggle, ToggleGroup } from '../components/toggle';
import { Toolbar } from '../components/toolbar';
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  SearchIcon,
  XIcon,
} from '../icons';
import { HistoryScreen } from './history';
import { chosenDay, IconButton, removeChip, SideNav, today } from './parts';
import './screens.css';

/**
 * Screens that choose: a bank from a list in a sheet, people for a step of a longer task, and
 * the period of a list, on a narrow screen and on a wide one.
 */
const meta = {
  title: 'Screens',
  parameters: { screenshot: { width: 390, height: 844 } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const required = (
  <span className="screen-required" aria-hidden>
    {' '}
    *
  </span>
);

function Check() {
  return (
    <Listbox.ItemIndicator>
      <CheckIcon />
    </Listbox.ItemIndicator>
  );
}

const banks = [
  '국민은행',
  '신한은행',
  '우리은행',
  '하나은행',
  '농협은행',
  '카카오뱅크',
  '토스뱅크',
  '기업은행',
];

/**
 * On a narrow screen a `Select` with many rows is a trigger and a `Listbox` in a sheet. Choosing
 * one is pressing it: the press decides and closes the sheet.
 */
function BankScreen() {
  const [bank, setBank] = useState('신한은행');
  const [open, setOpen] = useState(true);
  const list = useRef<HTMLDivElement>(null);
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>받을 계좌</h1>
      </header>
      <main className="screen-body">
        <form className="screen-form">
          <Fieldset.Root>
            <Fieldset.Legend>받을 계좌{required}</Fieldset.Legend>
            <Sheet.Root open={open} onOpenChange={setOpen}>
              <Sheet.Trigger render={<Listbox.Trigger aria-label={`은행, ${bank}`} />}>
                {bank}
                <ChevronDownIcon />
              </Sheet.Trigger>
              <Sheet.Portal>
                <Sheet.Backdrop />
                <Sheet.Viewport>
                  {/* Focus opens on the bank already chosen, so the arrows start from it. */}
                  <Sheet.Popup
                    initialFocus={() =>
                      list.current?.querySelector<HTMLElement>('[aria-selected="true"]') ?? true
                    }
                  >
                    <Sheet.Content>
                      <Sheet.Header>
                        <Sheet.Title>은행 고르기</Sheet.Title>
                      </Sheet.Header>
                      <Sheet.Body>
                        <Listbox.Root value={bank} onValueChange={(next) => next && setBank(next)}>
                          <Listbox.List
                            ref={list}
                            aria-label="은행"
                            className="screen-sheet-listbox"
                          >
                            {banks.map((name) => (
                              <Listbox.Item
                                key={name}
                                value={name}
                                // The bank already chosen closes the sheet too.
                                onClick={() => setOpen(false)}
                              >
                                <Listbox.ItemText>{name}</Listbox.ItemText>
                                <Check />
                              </Listbox.Item>
                            ))}
                          </Listbox.List>
                        </Listbox.Root>
                      </Sheet.Body>
                    </Sheet.Content>
                  </Sheet.Popup>
                </Sheet.Viewport>
              </Sheet.Portal>
            </Sheet.Root>
            <Field.Root>
              <Input.Root
                className="screen-digits"
                aria-label="계좌 번호"
                inputMode="numeric"
                defaultValue="110-123-456789"
              />
              <Field.Description>정산을 보내는 사람에게 보여요.</Field.Description>
            </Field.Root>
          </Fieldset.Root>
          <Field.Root>
            <Field.Label>예금주</Field.Label>
            <Input.Root defaultValue="김민지" />
          </Field.Root>
        </form>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg">저장하기</Button.Root>
      </footer>
    </div>
  );
}

export const Bank: Story = { render: () => <BankScreen /> };

const members = ['김민지', '박서연', '최민준', '정하린', '이도윤', '서유진'];
const me = '김민지';
const total = 96000;
const steps = ['금액', '사람', '확인', '보내기'];

/**
 * The second of four steps. Choosing several changes the list at once; what was chosen is shown
 * apart, as chips above the list, and the foot's button is the only way forward.
 */
function PeopleScreen() {
  const [picked, setPicked] = useState(members.slice(0, 4));
  const heading = useId();
  const ready = picked.length >= 2;
  const step = 1;
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="이전 단계">
          <ChevronLeftIcon />
        </IconButton>
        <h1>새 정산</h1>
        <span className="screen-head-count" aria-hidden>
          {step + 1}/{steps.length}
        </span>
      </header>
      <Stepper.Root variant="bar" className="screen-steps">
        {steps.map((name, index) => (
          <Stepper.Step
            key={name}
            state={index < step ? 'done' : index === step ? 'current' : 'upcoming'}
          />
        ))}
      </Stepper.Root>
      <main className="screen-body">
        <section className="screen-section">
          <div className="screen-label-line">
            <p className="screen-label">나눌 사람</p>
            {picked.length > 0 && (
              <p>한 사람에 {Math.round(total / picked.length).toLocaleString('ko-KR')}원</p>
            )}
          </div>
          <p className="screen-figure" aria-live="polite">
            {picked.length}명
          </p>
          {/* biome-ignore lint/a11y/useSemanticElements: a fieldset would bring its own box. */}
          <div className="screen-chips" role="group" aria-label="고른 사람">
            {members
              .filter((name) => picked.includes(name))
              .map((name) => (
                <Chip.Root key={name}>
                  <Chip.Label>{name}</Chip.Label>
                  <Chip.Remove
                    aria-label={`${name} 빼기`}
                    onClick={(event) =>
                      removeChip(event, () => setPicked(picked.filter((other) => other !== name)))
                    }
                  >
                    <XIcon />
                  </Chip.Remove>
                </Chip.Root>
              ))}
          </div>
        </section>
        <div className="screen-band" />
        <div className="screen-section-head">
          <h2 id={heading}>주말 등산 모임 멤버</h2>
        </div>
        <Listbox.Root multiple value={picked} onValueChange={setPicked}>
          <Listbox.List aria-labelledby={heading} className="screen-listbox">
            {members.map((name) => (
              <Listbox.Item key={name} value={name}>
                <Avatar.Root>
                  <Avatar.Fallback>{name.slice(-2)}</Avatar.Fallback>
                </Avatar.Root>
                <Listbox.ItemText>
                  {name}
                  {name === me && <span className="screen-row-note"> 나</span>}
                </Listbox.ItemText>
                <Check />
              </Listbox.Item>
            ))}
          </Listbox.List>
        </Listbox.Root>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root variant="soft" tone="neutral" size="lg">
          이전
        </Button.Root>
        <Button.Root size="lg" disabled={!ready}>
          {ready ? '다음' : '두 명 이상 골라 주세요'}
        </Button.Root>
      </footer>
    </div>
  );
}

export const People: Story = { render: () => <PeopleScreen /> };

type Range = Calendar.DateRange;

/** The periods used most come first. The calendar is for the one that is not among them. */
const presets = [
  { name: '이번 달', short: '이번 달', start: '2026-12-01', end: '2026-12-31' },
  { name: '지난 달', short: '지난 달', start: '2026-11-01', end: '2026-11-30' },
  { name: '최근 3개월', short: '3개월', start: '2026-10-01', end: '2026-12-31' },
  { name: '올해', short: '올해', start: '2026-01-01', end: '2026-12-31' },
] as const;
const custom = { name: '직접 고르기', short: '직접' } as const;

/** Which of the usual periods a range is, or "직접 고르기" when it is none of them. */
function presetOf({ start, end }: Range) {
  return (presets.find((preset) => preset.start === start && preset.end === end) ?? custom).name;
}

const days = (range: Range) => Calendar.formatRange(range, { year: false });

/**
 * On a narrow screen the period is chosen in a sheet: the usual ones as a band of toggles, then
 * one month, then the button that decides. Nothing changes behind the sheet until it is pressed.
 */
function PeriodScreen() {
  const [period, setPeriod] = useState<Range>({ start: '2026-12-01', end: '2026-12-24' });
  const [draft, setDraft] = useState(period);
  const [month, setMonth] = useState('2026-12');
  const [open, setOpen] = useState(true);
  const calendar = useRef<HTMLDivElement>(null);
  const narrow = presets.filter(({ name }) => name !== '올해');
  return (
    <HistoryScreen
      filter={
        <Sheet.Root
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            // Opening again starts from the period in force, not from an abandoned press.
            if (next) setDraft(period);
          }}
        >
          <Sheet.Trigger
            render={
              <Button.Root
                aria-label={`기간, ${days(period)}`}
                variant="ghost"
                tone="neutral"
                className="screen-icon-button"
              />
            }
          >
            <CalendarIcon />
          </Sheet.Trigger>
          <Sheet.Portal>
            <Sheet.Backdrop />
            <Sheet.Viewport>
              <Sheet.Popup initialFocus={chosenDay(calendar)}>
                <Sheet.Content>
                  <Sheet.Title>기간</Sheet.Title>
                  <ToggleGroup.Root
                    className="screen-sheet-presets"
                    aria-label="자주 쓰는 기간"
                    value={[presetOf(draft)]}
                    onValueChange={([name]) => {
                      const preset = presets.find((item) => item.name === name);
                      if (!preset) return;
                      setDraft({ start: preset.start, end: preset.end });
                      setMonth(preset.end.slice(0, 7));
                    }}
                  >
                    {[...narrow, custom].map(({ name, short }) => (
                      <Toggle.Root key={name} value={name}>
                        {short}
                      </Toggle.Root>
                    ))}
                  </ToggleGroup.Root>
                  <Calendar.Root
                    ref={calendar}
                    className="screen-sheet-calendar"
                    mode="range"
                    fill
                    today={today}
                    value={draft}
                    onValueChange={setDraft}
                    month={month}
                    onMonthChange={setMonth}
                  >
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
                  <div className="screen-actions">
                    <Button.Root
                      size="lg"
                      disabled={!draft.end}
                      onClick={() => {
                        setPeriod(draft);
                        setOpen(false);
                      }}
                    >
                      {draft.end
                        ? `${Calendar.formatRange(draft, { year: false, compact: true })} 보기`
                        : '끝 날을 골라 주세요'}
                    </Button.Root>
                  </div>
                </Sheet.Content>
              </Sheet.Popup>
            </Sheet.Viewport>
          </Sheet.Portal>
        </Sheet.Root>
      }
    />
  );
}

export const Period: Story = { render: () => <PeriodScreen /> };

const entries = [
  { day: '2026-12-30', group: '팀 점심', who: '이도윤', kind: '보냄', amount: 9500 },
  { day: '2026-12-28', group: '주말 등산 모임', who: '최민준', kind: '받음', amount: 24000 },
  { day: '2026-12-21', group: '12월 독서 모임', who: '정하린', kind: '받음', amount: 18000 },
  { day: '2026-12-21', group: '연말 선물', who: '서유진', kind: '보냄', amount: 24000 },
  { day: '2026-12-14', group: '집들이 선물', who: '한지우', kind: '받음', amount: 12000 },
  { day: '2026-12-09', group: '팀 점심', who: '이도윤', kind: '보냄', amount: 8000 },
  { day: '2026-12-05', group: '주말 풋살', who: '김태윤', kind: '받음', amount: 15000 },
  { day: '2026-12-02', group: '11월 독서 모임', who: '정하린', kind: '보냄', amount: 6000 },
  { day: '2026-11-28', group: '주말 등산 모임', who: '박서연', kind: '받음', amount: 24000 },
  { day: '2026-11-25', group: '팀 점심', who: '이도윤', kind: '보냄', amount: 9000 },
  { day: '2026-11-20', group: '11월 독서 모임', who: '정하린', kind: '받음', amount: 18000 },
  { day: '2026-11-12', group: '주말 풋살', who: '김태윤', kind: '받음', amount: 15000 },
] as const;
const kinds = ['전체', '받음', '보냄'] as const;
const monthAndDay = new Intl.DateTimeFormat('ko-KR', {
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

/**
 * On a wide screen the period hangs under the line of tools: the usual periods as a list, two
 * months beside it, and a press decides. Every condition in force is a chip under the tools, so
 * it can be taken away where it is read.
 */
function PeriodHistoryScreen() {
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<(typeof kinds)[number]>('받음');
  const [period, setPeriod] = useState<Range | null>({ start: '2026-11-24', end: '2026-12-24' });
  const [draft, setDraft] = useState<Range>(period ?? { start: null, end: null });
  const [open, setOpen] = useState(true);
  const tools = useRef<HTMLDivElement>(null);
  const calendar = useRef<HTMLDivElement>(null);

  const word = query.trim();
  const shown = entries
    .filter((entry) => kind === '전체' || entry.kind === kind)
    .filter((entry) => !period?.end || (entry.day >= period.start! && entry.day <= period.end))
    .filter((entry) => entry.group.includes(word) || entry.who.includes(word));
  const decide = (next: Range) => {
    setDraft(next);
    if (!next.end) return;
    setPeriod(next);
    setOpen(false);
  };
  const chips = [
    kind !== '전체' && { name: kind, remove: () => setKind('전체') },
    period && { name: days(period) ?? '', remove: () => setPeriod(null) },
  ].filter((chip) => chip !== false && chip !== null);

  return (
    <div className="screen pc">
      <SideNav current="내역" />
      <main className="pc-main">
        <div className="pc-content pc-history">
          <header className="pc-head">
            <h1>내역</h1>
            <div className="pc-head-actions">
              <Button.Root variant="soft" tone="neutral" size="sm">
                <DownloadIcon />
                내려받기
              </Button.Root>
              <Button.Root size="sm">새 정산</Button.Root>
            </div>
          </header>
          <Toolbar.Root ref={tools} aria-label="내역 도구">
            <Input.Group size="sm" className="pc-history-search">
              <Input.Prefix>
                <SearchIcon />
              </Input.Prefix>
              <Toolbar.Input
                type="search"
                aria-label="내역 찾기"
                placeholder="모임이나 이름으로 찾기"
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
              />
            </Input.Group>
            <Toolbar.Separator />
            <ToggleGroup.Root
              size="sm"
              aria-label="구분"
              value={[kind]}
              onValueChange={([next]) => next && setKind(next)}
            >
              {kinds.map((name) => (
                <Toolbar.Button key={name} render={<Toggle.Root value={name} />}>
                  {name}
                </Toolbar.Button>
              ))}
            </ToggleGroup.Root>
            <Popover.Root
              open={open}
              onOpenChange={(next) => {
                setOpen(next);
                if (next) setDraft(period ?? { start: null, end: null });
              }}
            >
              <Popover.Trigger
                render={
                  <Toolbar.Button
                    render={<Calendar.Trigger size="sm" placeholder={!period} />}
                    aria-label={`기간, ${period ? days(period) : '고르기'}`}
                  />
                }
              >
                {period ? days(period) : '기간 고르기'}
                <CalendarIcon />
              </Popover.Trigger>
              <Popover.Portal>
                {/* Hung from the end of the tools, so it never reaches past the content. */}
                <Popover.Positioner anchor={tools} align="end" sideOffset={4}>
                  <Popover.Popup
                    className="pc-calendar pc-period"
                    aria-label="기간 고르기"
                    initialFocus={chosenDay(calendar)}
                  >
                    <Listbox.Root
                      value={presetOf(draft)}
                      onValueChange={(name) => {
                        const preset = presets.find((item) => item.name === name);
                        if (preset) decide({ start: preset.start, end: preset.end });
                      }}
                    >
                      <Listbox.List aria-label="자주 쓰는 기간" className="pc-period-presets">
                        {[...presets, custom].map(({ name }) => (
                          <Listbox.Item key={name} value={name}>
                            <Listbox.ItemText>{name}</Listbox.ItemText>
                            <Check />
                          </Listbox.Item>
                        ))}
                      </Listbox.List>
                    </Listbox.Root>
                    <Calendar.Root
                      ref={calendar}
                      mode="range"
                      months={2}
                      today={today}
                      defaultMonth="2026-11"
                      maxDays={366}
                      value={draft}
                      onValueChange={decide}
                    >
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
                      <Calendar.Grid />
                      <Calendar.Grid offset={1} />
                    </Calendar.Root>
                  </Popover.Popup>
                </Popover.Positioner>
              </Popover.Portal>
            </Popover.Root>
            <span className="pc-history-count" data-align="end" aria-live="polite">
              {shown.length}건
            </span>
          </Toolbar.Root>
          {chips.length > 0 && (
            // biome-ignore lint/a11y/useSemanticElements: a fieldset would bring its own box.
            <div className="pc-chips" role="group" aria-label="걸러 보는 조건">
              {chips.map(({ name, remove }) => (
                <Chip.Root key={name}>
                  <Chip.Label>{name}</Chip.Label>
                  <Chip.Remove
                    aria-label={`${name} 지우기`}
                    onClick={(event) => removeChip(event, remove)}
                  >
                    <XIcon />
                  </Chip.Remove>
                </Chip.Root>
              ))}
              {chips.length > 1 && (
                <button
                  type="button"
                  className="screen-link screen-link-action"
                  onClick={() => {
                    setKind('전체');
                    setPeriod(null);
                  }}
                >
                  모두 지우기
                </button>
              )}
            </div>
          )}
          <Table.Root aria-label="내역">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>날짜</Table.ColumnHeader>
                <Table.ColumnHeader>모임</Table.ColumnHeader>
                <Table.ColumnHeader>누구</Table.ColumnHeader>
                <Table.ColumnHeader>구분</Table.ColumnHeader>
                <Table.ColumnHeader align="end">금액</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {shown.map((entry) => {
                const received = entry.kind === '받음';
                return (
                  <Table.Row key={entry.day + entry.group + entry.who}>
                    <Table.Cell>{monthAndDay.format(new Date(entry.day))}</Table.Cell>
                    <Table.RowHeader>{entry.group}</Table.RowHeader>
                    <Table.Cell>{received ? entry.who : `${entry.who}에게`}</Table.Cell>
                    <Table.Cell>{entry.kind}</Table.Cell>
                    <Table.Cell numeric tone={received ? 'accent' : 'neutral'}>
                      {received ? '+' : '-'}
                      {entry.amount.toLocaleString('ko-KR')}원
                    </Table.Cell>
                  </Table.Row>
                );
              })}
            </Table.Body>
          </Table.Root>
        </div>
      </main>
    </div>
  );
}

export const PcPeriod: Story = {
  parameters: { screenshot: { width: 1280, height: 800 } },
  render: () => <PeriodHistoryScreen />,
};
