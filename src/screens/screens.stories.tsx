import { Fieldset } from '@base-ui/react/fieldset';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ReactNode, useId, useRef, useState } from 'react';
import { Badge } from '../components/badge';
import { Button } from '../components/button';
import { Checkbox } from '../components/checkbox';
import { Dialog } from '../components/dialog';
import { Drawer } from '../components/drawer';
import { EmptyState } from '../components/empty-state';
import { Field } from '../components/field';
import { Input } from '../components/input';
import { NumberField } from '../components/number-field';
import { PasswordField } from '../components/password-field';
import { Progress } from '../components/progress';
import { Radio, RadioGroup } from '../components/radio';
import { Select } from '../components/select';
import { Slider } from '../components/slider';
import { Switch } from '../components/switch';
import { Tabs } from '../components/tabs';
import { Textarea } from '../components/textarea';
import { Toast } from '../components/toast';
import {
  BellIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EllipsisIcon,
  LinkIcon,
  ListFilterIcon,
  MinusIcon,
  PlusIcon,
  ReceiptTextIcon,
  SearchIcon,
  SendIcon,
  UsersIcon,
  XIcon,
} from '../icons';
import { BottomNav, IconButton, Nudge, Toasts } from './parts';
import './screens.css';

/**
 * Whole screens built from the components, at phone size. They are the reference for how
 * screens are composed, and their screenshots are the regression test for that grammar.
 */
const meta = {
  title: 'Screens',
  parameters: { screenshot: { width: 390, height: 844 } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const settlements = [
  { name: '주말 등산 모임', meta: '4명 · 12월 28일 · 2명 남음', amount: '+24,000원', kind: 'in' },
  { name: '12월 독서 모임', meta: '6명 · 12월 21일 · 1명 남음', amount: '+18,000원', kind: 'in' },
  { name: '팀 점심', meta: '5명 · 12월 30일 · 3명 보냄', amount: '-9,500원', kind: 'out' },
  { name: '집들이 선물', meta: '3명 · 12월 14일 · 모두 보냄', amount: '36,000원', kind: 'done' },
] as const;
const status = { in: '받을 돈', out: '보낼 돈', done: '받은 돈' } as const;
const filters = [
  { value: 'all', label: '전체 4' },
  { value: 'in', label: '받을 돈 2' },
  { value: 'out', label: '보낼 돈 1' },
  { value: 'done', label: '끝난 정산 1' },
] as const;

function SettlementRow({ name, meta, amount, kind }: (typeof settlements)[number]) {
  return (
    <a className="screen-row" href="#detail">
      <div className="screen-row-main">
        <div className="screen-row-title">
          {name}
          {kind === 'out' && <Badge.Root tone="danger">오늘 마감</Badge.Root>}
          {kind === 'done' && <Badge.Root>정산 끝</Badge.Root>}
        </div>
        <div className="screen-row-meta">{meta}</div>
      </div>
      <div className="screen-row-end">
        <div className="screen-amount" data-kind={kind}>
          {amount}
        </div>
        <div className="screen-row-meta">{status[kind]}</div>
      </div>
    </a>
  );
}

export const Home: Story = {
  render: () => (
    <Toasts>
      <div className="screen">
        <header className="screen-head" data-root>
          <h1>정산</h1>
          <div>
            <IconButton label="검색">
              <SearchIcon />
            </IconButton>
            <IconButton label="알림">
              <BellIcon />
            </IconButton>
          </div>
        </header>
        <main className="screen-body">
          <section className="screen-section">
            <p className="screen-label">이번 달 받을 돈</p>
            <p className="screen-figure">42,000원</p>
            <div className="screen-summary-foot">
              세 명이 아직 안 보냈어요
              <Nudge toast="세 명에게 알렸어요">한 번에 알려주기</Nudge>
            </div>
          </section>
          <nav aria-label="바로가기" className="screen-quick">
            <a href="#new">
              <span>
                <PlusIcon />
              </span>
              새 정산
            </a>
            <a href="#groups">
              <span>
                <UsersIcon />
              </span>
              모임
            </a>
            <a href="#sent">
              <span>
                <SendIcon />
              </span>
              보낸 요청
            </a>
            <a href="#history">
              <span>
                <ReceiptTextIcon />
              </span>
              내역
            </a>
          </nav>
          <div className="screen-band" />
          <div className="screen-section-head">
            <h2>진행 중인 정산</h2>
            <a href="#history">
              전체 보기
              <ChevronRightIcon />
            </a>
          </div>
          <Tabs.Root defaultValue="all">
            <Tabs.List className="screen-tabs">
              {filters.map(({ value, label }) => (
                <Tabs.Tab key={value} value={value}>
                  {label}
                </Tabs.Tab>
              ))}
              <Tabs.Indicator />
            </Tabs.List>
            {filters.map(({ value }) => (
              <Tabs.Panel key={value} value={value} className="screen-list">
                {settlements
                  .filter(({ kind }) => value === 'all' || value === kind)
                  .map((settlement) => (
                    <SettlementRow key={settlement.name} {...settlement} />
                  ))}
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        </main>
        <BottomNav current="홈" />
      </div>
    </Toasts>
  ),
};

const people = [
  { name: '나', note: '정산을 만든 사람', sent: true },
  { name: '박서연', note: '12월 28일', sent: true },
  { name: '최민준', note: '', sent: false },
  { name: '정하린', note: '', sent: false },
];

function DetailScreen() {
  const { add } = Toast.useToastManager();
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>주말 등산 모임</h1>
        <IconButton label="더보기">
          <EllipsisIcon className="screen-heavy" />
        </IconButton>
      </header>
      <main className="screen-body">
        <section className="screen-section">
          <Badge.Root tone="accent">받는 중</Badge.Root>
          <p className="screen-figure">96,000원</p>
          <p className="screen-label">4명 · 12월 28일 · 한 사람에 24,000원</p>
        </section>
        <div className="screen-band" />
        <div className="screen-section-head">
          <h2>보낸 사람</h2>
          <span>
            <strong>2</strong> / 4명
          </span>
        </div>
        <div className="screen-list">
          <Progress.Root className="screen-progress" value={2} max={4} aria-label="보낸 사람">
            <Progress.Track>
              <Progress.Indicator />
            </Progress.Track>
          </Progress.Root>
          {people.map(({ name, note, sent }) => (
            <div key={name} className="screen-row">
              <div className="screen-row-main">
                <span className="screen-row-title">
                  {name}
                  <span className="screen-row-meta">{note}</span>
                </span>
              </div>
              {sent ? (
                <span className="screen-sent">
                  <CheckIcon />
                  보냄
                </span>
              ) : (
                <Nudge toast={`${name} 님에게 알렸어요`} />
              )}
            </div>
          ))}
        </div>
        <div className="screen-band" />
        <div className="screen-section-head">
          <h2>정산 내용</h2>
        </div>
        <section className="screen-section">
          <dl className="screen-receipt">
            <dt>저녁 식사</dt>
            <dd>62,000원</dd>
            <dt>카페</dt>
            <dd>18,000원</dd>
            <dt>주차</dt>
            <dd>16,000원</dd>
            <dt data-total>합계</dt>
            <dd data-total>96,000원</dd>
          </dl>
        </section>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root
          variant="soft"
          tone="neutral"
          size="lg"
          onClick={() => add({ title: '링크를 복사했어요' })}
        >
          링크 복사
        </Button.Root>
        <Button.Root size="lg" onClick={() => add({ title: '아직 안 보낸 분들에게 알렸어요' })}>
          한 번에 알려주기
        </Button.Root>
      </footer>
    </div>
  );
}

export const Detail: Story = {
  render: () => (
    <Toasts>
      <DetailScreen />
    </Toasts>
  ),
};

/** Destroying something is asked once more, in the middle of the screen, in the danger tone. */
export const Delete: Story = {
  render: () => (
    <Toasts>
      <DetailScreen />
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>이 정산을 지울까요?</Dialog.Title>
            <Dialog.Description>
              이미 받은 48,000원의 기록도 함께 사라져요. 지운 뒤에는 되돌릴 수 없어요.
            </Dialog.Description>
            <div className="screen-dialog-actions">
              <Dialog.Close render={<Button.Root variant="soft" tone="neutral" />}>
                취소
              </Dialog.Close>
              <Dialog.Close render={<Button.Root tone="danger" />}>지우기</Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </Toasts>
  ),
};

const deadlines = [
  { value: '1231', label: '12월 31일 수요일' },
  { value: '0107', label: '1월 7일 수요일' },
];
const methods = ['똑같이 나누기', '사람마다 금액 정하기'];
const required = (
  <span className="screen-required" aria-hidden>
    {' *'}
  </span>
);

const counts = ['', '', '두', '세', '네', '다섯', '여섯'];
const friends = ['박서연', '최민준', '정하린', '한지우', '이도윤'];

function FormScreen() {
  const [people, setPeople] = useState(friends.slice(0, 3));
  const rest = friends.filter((name) => !people.includes(name));
  const share = Math.round(96000 / (people.length + 1)).toLocaleString('ko-KR');
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="닫기">
          <XIcon />
        </IconButton>
        <h1>새 정산</h1>
      </header>
      <main className="screen-body">
        <form className="screen-form">
          <Field.Root>
            <Field.Label>모임 이름{required}</Field.Label>
            <Input.Root required defaultValue="주말 등산 모임" />
          </Field.Root>
          <Field.Root>
            <Field.Label>전체 금액{required}</Field.Label>
            <div className="screen-affix">
              <Input.Root required inputMode="numeric" defaultValue="96,000" />
              <span className="screen-affix-unit" aria-hidden>
                원
              </span>
            </div>
            {people.length > 0 && (
              <Field.Description className="screen-hint">
                {counts[people.length + 1]} 명이 나누면 한 사람에 {share}원이에요.
              </Field.Description>
            )}
          </Field.Root>
          <Fieldset.Root className="screen-people">
            <Fieldset.Legend className="screen-legend">
              나눌 사람{required}{' '}
              <span className="screen-legend-note">나 포함 {people.length + 1}명</span>
            </Fieldset.Legend>
            <ul>
              {people.map((name) => (
                <li key={name} className="screen-chip">
                  {name}
                  <button
                    type="button"
                    aria-label={`${name} 빼기`}
                    onClick={() => setPeople(people.filter((other) => other !== name))}
                  >
                    <XIcon />
                  </button>
                </li>
              ))}
              {rest.length > 0 && (
                <li>
                  <Button.Root
                    variant="soft"
                    size="sm"
                    onClick={() => setPeople([...people, rest[0]])}
                  >
                    <PlusIcon />
                    추가
                  </Button.Root>
                </li>
              )}
            </ul>
          </Fieldset.Root>
          <Field.Root name="method">
            <Fieldset.Root
              className="screen-options"
              render={<RadioGroup.Root defaultValue={methods[0]} />}
            >
              <Fieldset.Legend className="screen-legend">나누는 방법</Fieldset.Legend>
              {methods.map((method) => (
                <Field.Item key={method}>
                  <Field.Label className="screen-option">
                    <Radio.Root value={method}>
                      <Radio.Indicator />
                    </Radio.Root>
                    {method}
                  </Field.Label>
                </Field.Item>
              ))}
            </Fieldset.Root>
          </Field.Root>
          <Field.Root>
            <Field.Label>마감일</Field.Label>
            <Select.Root items={deadlines} defaultValue="1231">
              <Select.Trigger>
                <Select.Value />
                <Select.Icon>
                  <ChevronDownIcon />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
                  <Select.Popup>
                    <Select.List>
                      {deadlines.map(({ value, label }) => (
                        <Select.Item key={value} value={value}>
                          <Select.ItemText>{label}</Select.ItemText>
                          <Select.ItemIndicator>
                            <CheckIcon />
                          </Select.ItemIndicator>
                        </Select.Item>
                      ))}
                    </Select.List>
                  </Select.Popup>
                </Select.Positioner>
              </Select.Portal>
            </Select.Root>
          </Field.Root>
        </form>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg">다음</Button.Root>
      </footer>
    </div>
  );
}

export const Form: Story = { render: () => <FormScreen /> };

/**
 * The entry controls together: each keeps the left edge and the height of a plain input, and
 * what a field cannot say in its box (a count, a unit, the ends of a scale) sits beside it as text.
 */
function GroupFormScreen() {
  const [intro, setIntro] = useState('매주 토요일 아침에 가까운 산을 올라요.');
  const limit = 100;
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="닫기">
          <XIcon />
        </IconButton>
        <h1>모임 만들기</h1>
      </header>
      <main className="screen-body">
        <form className="screen-form">
          <Field.Root>
            <Field.Label>모임 이름{required}</Field.Label>
            <Input.Root required defaultValue="주말 등산 모임" />
          </Field.Root>
          <Field.Root invalid={intro.length > limit}>
            <Field.Label>소개</Field.Label>
            <Textarea.Root
              value={intro}
              onValueChange={setIntro}
              placeholder="어떤 모임인지 알려 주세요"
            />
            <div className="screen-help">
              <Field.Description>모임 화면 맨 위에 보여요.</Field.Description>
              <span className="screen-count" data-over={intro.length > limit ? '' : undefined}>
                <span className="screen-hidden">글자 수 </span>
                {intro.length}/{limit}
              </span>
            </div>
          </Field.Root>
          <Field.Root>
            <div className="screen-setting">
              <div className="screen-row-main">
                <Field.Label className="screen-row-label">인원</Field.Label>
                <span className="screen-row-meta">나 포함</span>
              </div>
              <NumberField.Root className="screen-people-count" defaultValue={4} min={2} max={30}>
                <NumberField.Group>
                  <NumberField.Decrement aria-label="한 명 빼기">
                    <MinusIcon />
                  </NumberField.Decrement>
                  <NumberField.Input />
                  <span className="screen-unit" aria-hidden>
                    명
                  </span>
                  <NumberField.Increment aria-label="한 명 더하기">
                    <PlusIcon />
                  </NumberField.Increment>
                </NumberField.Group>
              </NumberField.Root>
            </div>
            <Field.Description>2명부터 30명까지 만들 수 있어요.</Field.Description>
          </Field.Root>
          <Field.Root>
            <Field.Label>입장 암호</Field.Label>
            <PasswordField.Root>
              <PasswordField.Group>
                <PasswordField.Input autoComplete="new-password" defaultValue="moim2026" />
                <PasswordField.Toggle
                  render={(props, state) => (
                    <button {...props} aria-label={state.revealed ? '암호 가리기' : '암호 보기'} />
                  )}
                >
                  <PasswordField.ToggleIndicator match="on" />
                  <PasswordField.ToggleIndicator match="off" />
                </PasswordField.Toggle>
              </PasswordField.Group>
            </PasswordField.Root>
            <Field.Description>초대받은 사람만 들어올 수 있어요.</Field.Description>
          </Field.Root>
          <Field.Root>
            <Slider.Root defaultValue={3} min={1} max={7}>
              <Field.Label>마감 알림</Field.Label>
              <Slider.Value>{(_, [days]) => `${days}일 전`}</Slider.Value>
              <Slider.Control>
                <Slider.Track>
                  <Slider.Indicator />
                  <Slider.Thumb />
                </Slider.Track>
              </Slider.Control>
              <div className="screen-scale">
                <span>1일 전</span>
                <span>7일 전</span>
              </div>
            </Slider.Root>
          </Field.Root>
        </form>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg">모임 만들기</Button.Root>
      </footer>
    </div>
  );
}

export const GroupForm: Story = { render: () => <GroupFormScreen /> };

/**
 * Before anything is sent, a sheet comes up from the bottom with what will be sent. The main
 * button says why it cannot be pressed yet.
 */
function ConfirmSheet() {
  const [agreed, setAgreed] = useState(false);
  // Agreeing is the first thing to do here, so that is where the sheet opens.
  const agree = useRef<HTMLElement>(null);
  return (
    <Drawer.Root defaultOpen>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup initialFocus={agree}>
            <Drawer.Content>
              <Drawer.Title>이대로 보낼까요?</Drawer.Title>
              <Drawer.Description>보낸 뒤에도 마감 전까지는 고칠 수 있어요.</Drawer.Description>
              <dl className="screen-receipt screen-sheet-receipt">
                <dt>모임</dt>
                <dd>주말 등산 모임</dd>
                <dt>전체 금액</dt>
                <dd>96,000원</dd>
                <dt>나눌 사람</dt>
                <dd>나 포함 4명</dd>
                <dt>마감일</dt>
                <dd>12월 31일 수요일</dd>
                <dt data-total data-lead>
                  한 사람에
                </dt>
                <dd data-total data-lead data-strong>
                  24,000원
                </dd>
              </dl>
              {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox.Root is the control. */}
              <label className="screen-agree">
                <Checkbox.Root ref={agree} checked={agreed} onCheckedChange={setAgreed}>
                  <Checkbox.Indicator />
                </Checkbox.Root>
                <span>
                  받는 분에게 내 이름과 받을 계좌가 보여요. <strong>동의해요</strong>
                </span>
              </label>
              <div className="screen-actions">
                <Drawer.Close render={<Button.Root variant="soft" tone="neutral" size="lg" />}>
                  고치기
                </Drawer.Close>
                <Drawer.Close render={<Button.Root size="lg" disabled={!agreed} />}>
                  {agreed ? '보내기' : '동의하면 보낼 수 있어요'}
                </Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export const Confirm: Story = {
  render: () => (
    <>
      <FormScreen />
      <ConfirmSheet />
    </>
  ),
};

/** The result takes the whole screen, and the next places to go are right under it. */
function DoneScreen() {
  const { add } = Toast.useToastManager();
  return (
    <div className="screen">
      <main className="screen-body screen-result">
        <span className="screen-mark">
          <CheckIcon />
        </span>
        <h1 className="screen-result-title">정산 요청을 보냈어요</h1>
        <p className="screen-result-note">세 명이 모두 보내면 알려드릴게요.</p>
        <dl className="screen-receipt">
          <dt>모임</dt>
          <dd>주말 등산 모임</dd>
          <dt>한 사람에</dt>
          <dd>
            <strong>24,000원</strong>
          </dd>
          <dt>받을 돈</dt>
          <dd data-strong>72,000원</dd>
          <dt>마감일</dt>
          <dd>12월 31일 수요일</dd>
        </dl>
        <a className="screen-link" href="#detail">
          정산 자세히 보기
        </a>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root variant="soft" size="lg" onClick={() => add({ title: '링크를 복사했어요' })}>
          <LinkIcon />
          링크 공유
        </Button.Root>
        <Button.Root size="lg">홈으로</Button.Root>
      </footer>
    </div>
  );
}

export const Done: Story = {
  render: () => (
    <Toasts>
      <DoneScreen />
    </Toasts>
  ),
};

const months = [
  {
    date: '12월 30일 화요일',
    rows: [{ name: '팀 점심', meta: '이도윤에게 보냄', amount: '-9,500원', kind: 'out' }],
  },
  {
    date: '12월 28일 일요일',
    rows: [
      { name: '주말 등산 모임', meta: '박서연이 보냄', amount: '+24,000원', kind: 'in' },
      { name: '주말 등산 모임', meta: '최민준이 보냄', amount: '+24,000원', kind: 'in' },
    ],
  },
  {
    date: '12월 21일 일요일',
    rows: [
      { name: '12월 독서 모임', meta: '정하린이 보냄', amount: '+18,000원', kind: 'in' },
      { name: '연말 선물', meta: '김하늘에게 보냄', amount: '-24,000원', kind: 'out' },
    ],
  },
  {
    date: '12월 14일 일요일',
    rows: [{ name: '집들이 선물', meta: '한지우가 보냄', amount: '+12,000원', kind: 'in' }],
  },
] as const;
const directions = [
  { value: 'all', label: '전체' },
  { value: 'in', label: '받은 돈' },
  { value: 'out', label: '보낸 돈' },
] as const;

/** A long list is read by date: the day is the title of its rows, and the month sums up on top. */
export const History: Story = {
  render: () => (
    <div className="screen">
      <header className="screen-head">
        <h1>내역</h1>
        <IconButton label="조건 걸러 보기">
          <ListFilterIcon />
        </IconButton>
      </header>
      <main className="screen-body">
        <div className="screen-month">
          <IconButton label="이전 달">
            <ChevronLeftIcon />
          </IconButton>
          2026년 12월
          <IconButton label="다음 달">
            <ChevronRightIcon />
          </IconButton>
        </div>
        <div className="screen-totals">
          <div>
            <p className="screen-label">받은 돈</p>
            <p className="screen-amount" data-kind="in">
              +78,000원
            </p>
          </div>
          <div>
            <p className="screen-label">보낸 돈</p>
            <p className="screen-amount">-33,500원</p>
          </div>
        </div>
        <Tabs.Root defaultValue="all">
          <Tabs.List className="screen-tabs">
            {directions.map(({ value, label }) => (
              <Tabs.Tab key={value} value={value}>
                {label}
              </Tabs.Tab>
            ))}
            <Tabs.Indicator />
          </Tabs.List>
          {directions.map(({ value }) => (
            <Tabs.Panel key={value} value={value}>
              {months.map(({ date, rows }) => {
                const shown = rows.filter(({ kind }) => value === 'all' || value === kind);
                if (shown.length === 0) return null;
                return (
                  <section key={date}>
                    <h2 className="screen-group">{date}</h2>
                    <div className="screen-list">
                      {shown.map(({ name, meta, amount, kind }) => (
                        <div key={name + meta} className="screen-row">
                          <div className="screen-row-main">
                            <div className="screen-row-title">{name}</div>
                            <div className="screen-row-meta">{meta}</div>
                          </div>
                          <div className="screen-amount" data-kind={kind}>
                            {amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </main>
      <BottomNav current="내역" />
    </div>
  ),
};

/** Nothing yet is not an error: say what this place is for and offer the first step, softly. */
export const Empty: Story = {
  render: () => (
    <div className="screen">
      <header className="screen-head">
        <h1>모임</h1>
        <IconButton label="모임 만들기">
          <PlusIcon />
        </IconButton>
      </header>
      <main className="screen-body screen-center">
        <EmptyState.Root>
          <EmptyState.Icon>
            <UsersIcon />
          </EmptyState.Icon>
          <EmptyState.Title>아직 모임이 없어요</EmptyState.Title>
          <EmptyState.Description>
            자주 정산하는 사람들을 모임으로 묶어 두면 다음부터 한 번에 나눌 수 있어요.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button.Root variant="soft">모임 만들기</Button.Root>
          </EmptyState.Actions>
        </EmptyState.Root>
      </main>
      <BottomNav current="모임" />
    </div>
  ),
};

function SwitchRow({ title, note, on }: { title: string; note: string; on?: boolean }) {
  const id = useId();
  return (
    <div className="screen-row" data-setting>
      <div className="screen-row-main">
        <label className="screen-row-label" htmlFor={id}>
          {title}
        </label>
        <div className="screen-row-meta" id={`${id}-note`}>
          {note}
        </div>
      </div>
      <Switch.Root id={id} aria-describedby={`${id}-note`} defaultChecked={on}>
        <Switch.Thumb />
      </Switch.Root>
    </div>
  );
}

function LinkRow({ title, value, href }: { title: string; value?: ReactNode; href: string }) {
  return (
    <a className="screen-row" href={href}>
      <div className="screen-row-main">
        <div className="screen-row-label">{title}</div>
      </div>
      <span className="screen-chevron">
        {value}
        <ChevronRightIcon />
      </span>
    </a>
  );
}

/** Settings change the moment they are touched, so this screen has no foot and no save button. */
export const Settings: Story = {
  render: () => (
    <div className="screen">
      <header className="screen-head">
        <h1>내 정보</h1>
      </header>
      <main className="screen-body">
        <div className="screen-profile">
          <div>
            <h2>김하늘</h2>
            <p className="screen-row-meta">받을 계좌가 등록되어 있어요</p>
          </div>
          <Button.Root variant="soft" tone="neutral" size="sm">
            프로필 고치기
          </Button.Root>
        </div>
        <div className="screen-band" />
        <h2 className="screen-overline">알림</h2>
        <div className="screen-list">
          <SwitchRow title="정산 알림" note="누가 돈을 보내면 알려드려요" on />
          <SwitchRow title="마감 하루 전 알림" note="아직 안 보낸 정산을 알려드려요" on />
          <SwitchRow title="밤에는 조용히" note="밤 10시부터 아침 8시까지" />
        </div>
        <div className="screen-band" />
        <h2 className="screen-overline">계정</h2>
        <div className="screen-list">
          <LinkRow title="받을 계좌 관리" href="#account" />
          <LinkRow title="언어" value="한국어" href="#language" />
          <LinkRow title="약관과 정책" href="#terms" />
        </div>
        <div className="screen-band" />
        <div className="screen-list">
          <LinkRow title="로그아웃" href="#logout" />
        </div>
        <div className="screen-rest">
          <a className="screen-link" href="#leave">
            탈퇴하기
          </a>
        </div>
      </main>
      <BottomNav current="내 정보" />
    </div>
  ),
};
