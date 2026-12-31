import { Fieldset } from '@base-ui/react/fieldset';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { type ReactNode, useId, useRef, useState } from 'react';
import { Accordion } from '../components/accordion';
import { AlertDialog } from '../components/alert-dialog';
import { Autocomplete } from '../components/autocomplete';
import { Avatar } from '../components/avatar';
import { Badge } from '../components/badge';
import { Button } from '../components/button';
import { Calendar } from '../components/calendar';
import { Checkbox, CheckboxGroup } from '../components/checkbox';
import { Combobox } from '../components/combobox';
import { EmptyState } from '../components/empty-state';
import { Field } from '../components/field';
import { Fieldset as FieldGroup } from '../components/fieldset';
import { FileUpload } from '../components/file-upload';
import { Input } from '../components/input';
import { Menu } from '../components/menu';
import { NumberField } from '../components/number-field';
import { OTPField } from '../components/otp-field';
import { Pagination } from '../components/pagination';
import { pageCells } from '../components/pagination/page-cells';
import { PasswordField } from '../components/password-field';
import { Popover } from '../components/popover';
import { Progress } from '../components/progress';
import { Radio, RadioGroup } from '../components/radio';
import { Select } from '../components/select';
import { Separator } from '../components/separator';
import { Sheet } from '../components/sheet';
import { Skeleton } from '../components/skeleton';
import { Slider } from '../components/slider';
import { Switch } from '../components/switch';
import { Tabs } from '../components/tabs';
import { Textarea } from '../components/textarea';
import { Toast } from '../components/toast';
import { Toggle, ToggleGroup } from '../components/toggle';
import {
  BellIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  EllipsisIcon,
  InfoIcon,
  LinkIcon,
  ListFilterIcon,
  MinusIcon,
  PlusIcon,
  ReceiptTextIcon,
  SearchIcon,
  SendIcon,
  Trash2Icon,
  UploadIcon,
  UsersIcon,
  XIcon,
} from '../icons';
import {
  BottomNav,
  chosenDay,
  IconButton,
  Month,
  matched,
  Nudge,
  photo,
  shortDate,
  Tell,
  Toasts,
  useTelling,
  wholeDate,
} from './parts';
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

/** What the question says, and which button it starts on, are the same wherever it is asked. */
function DeleteDialog({
  title,
  children,
  ...props
}: React.ComponentProps<typeof AlertDialog.Root> & { title: string; children: ReactNode }) {
  const cancel = useRef<HTMLButtonElement>(null);
  return (
    <AlertDialog.Root {...props}>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup className="screen-confirm" initialFocus={cancel}>
          <AlertDialog.Title>{title}</AlertDialog.Title>
          <AlertDialog.Description>{children}</AlertDialog.Description>
          <div className="screen-dialog-actions">
            <AlertDialog.Close ref={cancel} render={<Button.Root variant="soft" tone="neutral" />}>
              취소
            </AlertDialog.Close>
            <AlertDialog.Close render={<Button.Root tone="danger" />}>지우기</AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

/**
 * Destroying something is asked once more, in the middle of the screen, in the danger tone.
 * The title asks and the buttons answer; nothing else closes it.
 */
export const Delete: Story = {
  render: () => (
    <Toasts>
      <DetailScreen />
      <DeleteDialog title="이 정산을 지울까요?" defaultOpen>
        받은 48,000원의 기록도 함께 사라져요. 지운 뒤에는 되돌릴 수 없어요.
      </DeleteDialog>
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

const splits = [
  { value: 'even', label: '똑같이 나누기' },
  { value: 'amount', label: '금액 직접 정하기' },
  { value: 'ratio', label: '비율로 나누기' },
];
const banks = [
  '국민은행',
  '신한은행',
  '우리은행',
  '하나은행',
  '농협은행',
  '기업은행',
  '카카오뱅크',
  '토스뱅크',
  '케이뱅크',
];

/** "이" after a final consonant, "가" after a vowel. */
function subject(word: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  return code >= 0 && code <= 11171 && code % 28 === 0 ? '가' : '이';
}

/**
 * The layers that open from a trigger, on one screen: rare actions behind the ⋯ of the head, a
 * short list in a Select, a long one in a Combobox, an explanation behind an ⓘ. The dangerous
 * action sits last in the menu, under a line, and asks once more before it does anything.
 */
function GroupEditScreen() {
  const { add } = Toast.useToastManager();
  const [bank, setBank] = useState('카카오뱅크');
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>모임 편집</h1>
        <Menu.Root defaultOpen>
          <Menu.Trigger
            render={<Button.Root variant="ghost" tone="neutral" className="screen-icon-button" />}
            aria-label="모임 메뉴"
          >
            <EllipsisIcon className="screen-heavy" />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner align="end" sideOffset={4}>
              <Menu.Popup>
                <Menu.Item>
                  <UsersIcon />
                  멤버 초대
                </Menu.Item>
                <Menu.Item onClick={() => add({ title: '링크를 복사했어요' })}>
                  <LinkIcon />
                  링크 복사
                </Menu.Item>
                <Menu.CheckboxItem defaultChecked>
                  <BellIcon />
                  알림 받기
                  <Menu.CheckboxItemIndicator>
                    <CheckIcon />
                  </Menu.CheckboxItemIndicator>
                </Menu.CheckboxItem>
                <Menu.Separator />
                <Menu.Item tone="danger" onClick={() => setConfirm(true)}>
                  <Trash2Icon />
                  모임 지우기
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </header>
      <main className="screen-body">
        <form className="screen-form">
          <Field.Root>
            <Field.Label>모임 이름</Field.Label>
            <Input.Root defaultValue="주말 등산 모임" />
          </Field.Root>
          <Field.Root>
            <Field.Label>정산 방식</Field.Label>
            <Select.Root items={splits} defaultValue="even">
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
                      {splits.map(({ value, label }) => (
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
          <Field.Root>
            <Field.Label>받을 은행</Field.Label>
            <Combobox.Root
              items={banks}
              defaultValue="카카오뱅크"
              inputValue={bank}
              onInputValueChange={setBank}
              autoHighlight
            >
              <Combobox.InputGroup>
                <Combobox.Input placeholder="은행 이름" />
                <Combobox.Clear aria-label="지우기">
                  <XIcon />
                </Combobox.Clear>
                <Combobox.Trigger aria-label="목록 열기">
                  <ChevronDownIcon />
                </Combobox.Trigger>
              </Combobox.InputGroup>
              <Combobox.Portal>
                <Combobox.Positioner sideOffset={4}>
                  <Combobox.Popup>
                    <Combobox.Empty>
                      '{bank}'{subject(bank)} 들어간 은행이 없어요.
                    </Combobox.Empty>
                    <Combobox.List>
                      {(item: string) => (
                        <Combobox.Item key={item} value={item}>
                          {item}
                          <Combobox.ItemIndicator>
                            <CheckIcon />
                          </Combobox.ItemIndicator>
                        </Combobox.Item>
                      )}
                    </Combobox.List>
                  </Combobox.Popup>
                </Combobox.Positioner>
              </Combobox.Portal>
            </Combobox.Root>
          </Field.Root>
          <Field.Root>
            <Field.Label>계좌 번호</Field.Label>
            <Input.Root
              className="screen-digits"
              inputMode="numeric"
              defaultValue="3333-01-2345678"
            />
          </Field.Root>
          <div className="screen-fee">
            <span className="screen-fee-name">
              보내는 수수료
              <Popover.Root>
                <Popover.Trigger
                  render={
                    <Button.Root variant="ghost" tone="neutral" className="screen-info-button" />
                  }
                  aria-label="보내는 수수료 설명"
                >
                  <InfoIcon />
                </Popover.Trigger>
                <Popover.Portal>
                  <Popover.Positioner sideOffset={10} collisionPadding={16}>
                    <Popover.Popup>
                      <Popover.Arrow />
                      <Popover.Title>보내는 수수료</Popover.Title>
                      <Popover.Description>
                        같은 은행끼리는 무료예요. 다른 은행으로 보낼 때는 한 번에 500원이 들어요.
                      </Popover.Description>
                    </Popover.Popup>
                  </Popover.Positioner>
                </Popover.Portal>
              </Popover.Root>
            </span>
            <strong>무료</strong>
          </div>
        </form>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg" onClick={() => add({ title: '바꾼 내용을 저장했어요' })}>
          저장하기
        </Button.Root>
      </footer>
      <DeleteDialog title="이 모임을 지울까요?" open={confirm} onOpenChange={setConfirm}>
        모임의 정산과 받은 기록이 함께 사라져요. 지운 뒤에는 되돌릴 수 없어요.
      </DeleteDialog>
    </div>
  );
}

export const GroupEdit: Story = {
  render: () => (
    <Toasts>
      <GroupEditScreen />
    </Toasts>
  ),
};

/**
 * Before anything is sent, a sheet comes up from the bottom with what will be sent. The main
 * button says why it cannot be pressed yet.
 */
function ConfirmSheet() {
  const [agreed, setAgreed] = useState(false);
  // Agreeing is the first thing to do here, so that is where the sheet opens.
  const agree = useRef<HTMLElement>(null);
  return (
    <Sheet.Root defaultOpen>
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup initialFocus={agree}>
            <Sheet.Content>
              <Sheet.Title>이대로 보낼까요?</Sheet.Title>
              <Sheet.Description>보낸 뒤에도 마감 전까지는 고칠 수 있어요.</Sheet.Description>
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
                <Sheet.Close render={<Button.Root variant="soft" tone="neutral" size="lg" />}>
                  고치기
                </Sheet.Close>
                <Sheet.Close render={<Button.Root size="lg" disabled={!agreed} />}>
                  {agreed ? '보내기' : '동의하면 보낼 수 있어요'}
                </Sheet.Close>
              </div>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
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

const topics = ['전체', '정산', '모임', '계정'] as const;
const answers = [
  {
    topic: '정산',
    question: '받을 때 수수료가 있나요?',
    answer: '받는 쪽은 언제나 무료예요. 보내는 쪽만 다른 은행으로 보낼 때 한 번에 500원이 들어요.',
  },
  {
    topic: '정산',
    question: '정산을 잘못 보냈어요',
    answer:
      '아직 아무도 보내지 않았다면 정산 상세에서 지우고 다시 만들 수 있어요. 누가 이미 보냈다면 금액만 고칠 수 있어요.',
  },
  {
    topic: '모임',
    question: '모임을 지우면 어떻게 되나요?',
    answer: '모임의 정산과 받은 기록이 함께 사라져요. 지운 뒤에는 되돌릴 수 없어요.',
  },
  {
    topic: '모임',
    question: '멤버를 내보낼 수 있나요?',
    answer: '모임장은 멤버 목록에서 내보낼 수 있어요. 이미 보낸 정산은 그대로 남아요.',
  },
  {
    topic: '계정',
    question: '받을 계좌를 바꾸고 싶어요',
    answer: '내 정보의 받을 계좌에서 바꿀 수 있어요. 이미 보낸 요청에는 예전 계좌가 그대로 보여요.',
  },
  {
    topic: '계정',
    question: '알림이 오지 않아요',
    answer:
      '내 정보에서 알림 받기가 켜져 있는지 봐 주세요. 꺼져 있다면 휴대폰 설정에서도 허용해야 해요.',
  },
  {
    topic: '정산',
    question: '정산 금액을 고칠 수 있나요?',
    answer: '정산 상세에서 고칠 수 있어요. 이미 보낸 사람에게는 차액만 다시 요청돼요.',
  },
  {
    topic: '정산',
    question: '마감이 지나면 어떻게 되나요?',
    answer: '아직 보내지 않은 멤버에게 알림이 한 번 더 가요. 정산은 닫히지 않아요.',
  },
  {
    topic: '정산',
    question: '보낸 돈을 돌려받을 수 있나요?',
    answer: '받은 사람이 돌려보내기를 눌러야 해요. 정산 상세에서 요청할 수 있어요.',
  },
  {
    topic: '모임',
    question: '모임장을 바꿀 수 있나요?',
    answer: '멤버 목록에서 다른 멤버를 모임장으로 정할 수 있어요. 모임장은 한 명이에요.',
  },
  {
    topic: '모임',
    question: '모임에는 몇 명까지 들어오나요?',
    answer: '2명부터 30명까지예요.',
  },
  {
    topic: '계정',
    question: '탈퇴하면 기록이 남나요?',
    answer: '내가 보낸 정산은 다른 멤버의 내역에 남아요. 내 정보와 계좌는 바로 지워져요.',
  },
];
const perPage = 5;

/**
 * Answers that are looked up, not read through: a band of toggles narrows the same list, each
 * answer stays folded until it is asked for, and the pages are numbered because a question has
 * a place to come back to.
 */
function HelpScreen() {
  const [topic, setTopic] = useState<string>(topics[0]);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<string[]>([answers[0].question]);
  const found = answers.filter((answer) => topic === topics[0] || answer.topic === topic);
  const last = Math.max(1, Math.ceil(found.length / perPage));
  const turn = (next: number) => {
    setPage(next);
    setOpen([]);
  };
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>도움말</h1>
      </header>
      <main className="screen-body">
        <div className="screen-filter">
          <ToggleGroup.Root
            aria-label="질문 종류"
            value={[topic]}
            onValueChange={([next]) => {
              // One of them is always chosen: pressing the chosen one again changes nothing.
              if (!next) return;
              setTopic(next);
              turn(1);
            }}
          >
            {topics.map((name) => (
              <Toggle.Root key={name} value={name}>
                {name}
              </Toggle.Root>
            ))}
          </ToggleGroup.Root>
        </div>
        <Accordion.Root
          className="screen-list"
          value={open}
          onValueChange={(value) => setOpen(value as string[])}
        >
          {found.slice((page - 1) * perPage, page * perPage).map(({ question, answer }) => (
            <Accordion.Item key={question} value={question}>
              <Accordion.Header>
                <Accordion.Trigger>
                  {question}
                  <ChevronDownIcon />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel>{answer}</Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion.Root>
        {last > 1 && (
          <Pagination.Root aria-label="쪽 이동" size="sm" className="screen-pages">
            <Pagination.List>
              <Pagination.Item>
                <Pagination.Previous
                  render={<button type="button" />}
                  aria-label="이전 쪽"
                  disabled={page === 1}
                  onClick={() => turn(page - 1)}
                >
                  <ChevronLeftIcon />
                </Pagination.Previous>
              </Pagination.Item>
              {pageCells(page, last).map((cell) => (
                <Pagination.Item key={cell}>
                  {typeof cell === 'number' ? (
                    <Pagination.Link
                      render={<button type="button" />}
                      current={cell === page}
                      onClick={() => turn(cell)}
                    >
                      {cell}
                    </Pagination.Link>
                  ) : (
                    <Pagination.Ellipsis />
                  )}
                </Pagination.Item>
              ))}
              <Pagination.Item>
                <Pagination.Next
                  render={<button type="button" />}
                  aria-label="다음 쪽"
                  disabled={page === last}
                  onClick={() => turn(page + 1)}
                >
                  <ChevronRightIcon />
                </Pagination.Next>
              </Pagination.Item>
            </Pagination.List>
          </Pagination.Root>
        )}
        <div className="screen-band" />
        <div className="screen-list">
          <a className="screen-row" href="#ask">
            <div className="screen-row-main">
              <div className="screen-row-label">찾는 답이 없나요?</div>
              <div className="screen-row-meta">1:1 문의로 물어보세요.</div>
            </div>
            <span className="screen-chevron">
              <ChevronRightIcon />
            </span>
          </a>
        </div>
      </main>
    </div>
  );
}

export const Help: Story = { render: () => <HelpScreen /> };

const accountBanks = ['카카오뱅크', '토스뱅크', '국민은행', '신한은행', '우리은행'];
const terms = [
  { value: 'service', label: '서비스 이용약관', required: true },
  { value: 'privacy', label: '개인정보 수집·이용', required: true },
  { value: 'marketing', label: '마케팅 정보 받기', required: false },
];

/**
 * Fields that belong together share one name and stand close; the sets stand apart. Terms put
 * "agree to all" on top, and the foot says what is still missing until the required ones are in.
 */
function AccountScreen() {
  const [agreed, setAgreed] = useState(['service']);
  const ready = terms.every((term) => !term.required || agreed.includes(term.value));
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>계좌 등록</h1>
      </header>
      <main className="screen-body">
        <form className="screen-form">
          <FieldGroup.Root>
            <FieldGroup.Legend>받을 계좌</FieldGroup.Legend>
            <Select.Root defaultValue={accountBanks[0]}>
              <Select.Trigger aria-label="은행">
                <Select.Value />
                <Select.Icon>
                  <ChevronDownIcon />
                </Select.Icon>
              </Select.Trigger>
              <Select.Portal>
                <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
                  <Select.Popup>
                    <Select.List>
                      {accountBanks.map((bank) => (
                        <Select.Item key={bank} value={bank}>
                          <Select.ItemText>{bank}</Select.ItemText>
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
            <Field.Root>
              <Input.Root
                className="screen-digits"
                aria-label="계좌 번호"
                inputMode="numeric"
                placeholder="계좌 번호"
              />
              <Field.Description>정산을 받을 계좌예요. 나중에 바꿀 수 있어요.</Field.Description>
            </Field.Root>
          </FieldGroup.Root>
          <Field.Root name="split">
            <FieldGroup.Root render={<RadioGroup.Root defaultValue="even" />}>
              <FieldGroup.Legend>정산 방식</FieldGroup.Legend>
              {splits.map(({ value, label }) => (
                <Field.Item key={value}>
                  <Field.Label className="screen-pick">
                    <Radio.Root value={value}>
                      <Radio.Indicator />
                    </Radio.Root>
                    {label}
                  </Field.Label>
                </Field.Item>
              ))}
            </FieldGroup.Root>
          </Field.Root>
          <FieldGroup.Root
            className="screen-terms"
            render={
              <CheckboxGroup.Root
                value={agreed}
                onValueChange={setAgreed}
                allValues={terms.map((term) => term.value)}
              />
            }
          >
            <FieldGroup.Legend>약관</FieldGroup.Legend>
            {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox.Root is the control. */}
            <label className="screen-term-check" data-all>
              <Checkbox.Root parent>
                <Checkbox.Indicator />
              </Checkbox.Root>
              전체 동의
            </label>
            <div className="screen-terms-rule" />
            {terms.map(({ value, label, required }) => (
              <div key={value} className="screen-term">
                {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox.Root is the control. */}
                <label className="screen-term-check">
                  <Checkbox.Root value={value}>
                    <Checkbox.Indicator />
                  </Checkbox.Root>
                  <span>
                    {label} <span className="screen-term-kind">{required ? '필수' : '선택'}</span>
                  </span>
                </label>
                <a
                  className="screen-term-more"
                  href={`#${value}`}
                  aria-label={`${label} 전문 보기`}
                >
                  <ChevronRightIcon />
                </a>
              </div>
            ))}
          </FieldGroup.Root>
        </form>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg" disabled={!ready}>
          {ready ? '등록하기' : '필수 항목에 동의하면 등록할 수 있어요'}
        </Button.Root>
      </footer>
    </div>
  );
}

export const Account: Story = { render: () => <AccountScreen /> };

const unsent = [
  { name: '이도윤', short: '도윤', note: '알림을 한 번 보냈어요', widths: ['24%', '42%'] },
  {
    name: '한지호',
    short: '지호',
    src: photo('#d5dcee', '#44557f'),
    note: '아직 알리지 않았어요',
    widths: ['24%', '36%'],
  },
];
const paid = [
  {
    name: '박서연',
    short: '서연',
    src: photo('#f3d9c4', '#8a5a44'),
    note: '12월 28일',
    widths: ['40%', '25%'],
  },
  {
    name: '최하준',
    short: '하준',
    src: photo('#cfe0d4', '#3f6b57'),
    note: '12월 29일',
    widths: ['34%', '28%'],
  },
  { name: '정유나', short: '유나', note: '12월 29일', widths: ['44%', '22%'] },
];
type Member = (typeof unsent)[number];
const skeletonWidth = (value: string) => ({ '--ds-skeleton-width': value }) as React.CSSProperties;

/**
 * A person: the face, the name and one line of meta, then what the row is for. While the list is
 * loading the same row is drawn with a skeleton in each place, so nothing moves when it arrives.
 */
function MemberRow({
  member: { name, short, src, note, widths },
  loading,
  children,
}: {
  member: Member;
  loading: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="screen-row">
      {loading ? (
        <Skeleton.Root className="screen-face" />
      ) : (
        // The name is written right beside it, so the face itself says nothing.
        <Avatar.Root>
          {src && <Avatar.Image src={src} alt="" />}
          <Avatar.Fallback aria-hidden>{short}</Avatar.Fallback>
        </Avatar.Root>
      )}
      <div className="screen-row-main">
        <div className="screen-row-title">
          {loading ? <Skeleton.Root variant="text" style={skeletonWidth(widths[0])} /> : name}
        </div>
        <div className="screen-row-meta">
          {loading ? <Skeleton.Root variant="text" style={skeletonWidth(widths[1])} /> : note}
        </div>
      </div>
      {children}
    </div>
  );
}

/**
 * Waiting keeps the frame: the head, the label, the section titles, the bands and the links are
 * real, and only the content is a skeleton. The main button is never one: it is disabled and says
 * why.
 */
function MembersScreen({ loading = false }: { loading?: boolean }) {
  const { add } = Toast.useToastManager();
  const { all, step, everyone, tell, tellAll } = useTelling(
    unsent.map(({ name }) => name),
    () => add({ title: '두 명에게 알렸어요.' }),
  );
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>멤버</h1>
        <IconButton label="멤버 초대">
          <PlusIcon />
        </IconButton>
      </header>
      <main className="screen-body" aria-busy={loading || undefined}>
        <section className="screen-section">
          <p className="screen-label">보낸 사람</p>
          <p className="screen-figure">
            {loading ? (
              <Skeleton.Root variant="text" className="screen-figure-wait" />
            ) : (
              <>
                3<span className="screen-figure-rest"> / 5명</span>
              </>
            )}
          </p>
          <p className="screen-label">
            {loading ? (
              <Skeleton.Root variant="text" style={skeletonWidth('62%')} />
            ) : (
              '두 명이 아직 보내지 않았어요.'
            )}
          </p>
        </section>
        <div className="screen-band" />
        <div className="screen-section-head">
          <h2>아직 안 보낸 사람</h2>
        </div>
        <div className="screen-list">
          {unsent.map((member) => (
            <MemberRow key={member.name} member={member} loading={loading}>
              {loading ? null : <Tell step={step(member.name)} onTell={() => tell(member.name)} />}
            </MemberRow>
          ))}
        </div>
        <div className="screen-band" />
        <div className="screen-section-head">
          <h2>보낸 사람</h2>
        </div>
        <div className="screen-list">
          {paid.map((member) => (
            <MemberRow key={member.name} member={member} loading={loading}>
              <div className="screen-amount" data-kind="in">
                {loading ? (
                  <Skeleton.Root variant="text" className="screen-amount-wait" />
                ) : (
                  '+24,000원'
                )}
              </div>
            </MemberRow>
          ))}
        </div>
        <div className="screen-rest screen-links">
          <button
            type="button"
            className="screen-link screen-link-action"
            onClick={() => add({ title: '초대 링크를 복사했어요' })}
          >
            초대 링크 복사
          </button>
          <Separator.Root orientation="vertical" />
          <a className="screen-link" href="#leave">
            모임 나가기
          </a>
        </div>
      </main>
      <footer className="screen-foot screen-actions">
        {loading ? (
          <Button.Root size="lg" disabled>
            멤버를 불러오고 있어요
          </Button.Root>
        ) : (
          <Button.Root
            size="lg"
            loading={all === 'busy'}
            disabled={everyone}
            focusableWhenDisabled
            onClick={tellAll}
          >
            {everyone ? '모두에게 알렸어요' : '한 번에 알려주기'}
          </Button.Root>
        )}
      </footer>
    </div>
  );
}

/** The pictures arrive a moment after the first paint: the screenshot waits for them. */
async function pictures({ canvasElement }: { canvasElement: HTMLElement }) {
  const expected = [...unsent, ...paid].filter(({ src }) => src).length;
  for (let tries = 0; tries < 200; tries += 1) {
    const images = [...canvasElement.querySelectorAll('img')];
    if (images.length === expected && images.every((image) => image.complete)) return;
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new Error('The pictures did not load');
}

export const Members: Story = {
  play: pictures,
  render: () => (
    <Toasts>
      <MembersScreen />
    </Toasts>
  ),
};

export const MembersLoading: Story = {
  render: () => (
    <Toasts>
      <MembersScreen loading />
    </Toasts>
  ),
};

const digits = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째'];
type Check = 'idle' | 'checking' | 'wrong' | 'done';

/**
 * A code from a text message. The sixth digit starts the check by itself, and the button in the
 * foot stays for whoever wants to press it. A wrong code is kept so only the wrong digit is
 * fixed. ("000000" is the wrong code here.)
 */
function VerifyScreen() {
  const { add } = Toast.useToastManager();
  const [code, setCode] = useState('482');
  const [check, setCheck] = useState<Check>('idle');
  const complete = code.length === 6;
  const verify = (value: string) => {
    setCheck('checking');
    setTimeout(() => setCheck(value === '000000' ? 'wrong' : 'done'), 900);
  };
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>본인 확인</h1>
      </header>
      <main className="screen-body">
        <div className="screen-form">
          <Field.Root invalid={check === 'wrong'}>
            <Field.Label>인증번호</Field.Label>
            <OTPField.Root
              length={6}
              value={code}
              readOnly={check === 'checking' || check === 'done'}
              onValueChange={(value) => {
                setCode(value);
                setCheck('idle');
              }}
              onValueComplete={verify}
            >
              {digits.map((nth, index) => (
                <OTPField.Input key={nth} aria-label={index ? `${nth} 숫자` : undefined} />
              ))}
            </OTPField.Root>
            {check === 'wrong' ? (
              <Field.Error match>번호가 맞지 않아요. 다시 적어 주세요.</Field.Error>
            ) : (
              <Field.Description>010-1234-5678로 보낸 숫자 여섯 자리예요.</Field.Description>
            )}
            {check === 'done' ? (
              <span className="screen-done" role="status">
                <CheckIcon />
                확인했어요
              </span>
            ) : (
              <div className="screen-code-foot">
                <span>
                  남은 시간 <strong>2:48</strong>
                </span>
                <button
                  type="button"
                  className="screen-link screen-link-action"
                  onClick={() => add({ title: '인증번호를 다시 보냈어요.' })}
                >
                  다시 받기
                </button>
              </div>
            )}
          </Field.Root>
        </div>
      </main>
      <footer className="screen-foot screen-actions">
        {check === 'done' ? (
          <Button.Root size="lg">다음</Button.Root>
        ) : (
          <Button.Root
            size="lg"
            loading={check === 'checking'}
            disabled={!complete}
            focusableWhenDisabled
            onClick={() => verify(code)}
          >
            {complete ? '확인하기' : '여섯 자리를 다 적으면 확인할 수 있어요'}
          </Button.Root>
        )}
      </footer>
    </div>
  );
}

export const Verify: Story = {
  render: () => (
    <Toasts>
      <VerifyScreen />
    </Toasts>
  ),
};

/**
 * On a narrow screen the calendar comes up in a sheet. Pressing a day only rewrites the button;
 * the button is what sets the deadline.
 */
function DeadlineScreen() {
  const [deadline, setDeadline] = useState('2026-12-24');
  const [draft, setDraft] = useState(deadline);
  const [open, setOpen] = useState(true);
  const calendar = useRef<HTMLDivElement>(null);
  const label = useId();
  const trigger = useId();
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
            <Input.Group>
              <Input.Root
                className="screen-digits"
                required
                inputMode="numeric"
                defaultValue="96,000"
              />
              <Input.Suffix>원</Input.Suffix>
            </Input.Group>
          </Field.Root>
          <Field.Root>
            <Field.Label id={label} nativeLabel={false} render={<div />}>
              마감일
            </Field.Label>
            <Sheet.Root
              open={open}
              onOpenChange={(next) => {
                setOpen(next);
                // Opening again starts from the deadline that was set, not from an abandoned press.
                if (next) setDraft(deadline);
              }}
            >
              <Sheet.Trigger
                id={trigger}
                aria-labelledby={`${label} ${trigger}`}
                render={<Calendar.Trigger />}
              >
                {wholeDate(deadline)}
                <CalendarIcon />
              </Sheet.Trigger>
              <Sheet.Portal>
                <Sheet.Backdrop />
                <Sheet.Viewport>
                  <Sheet.Popup initialFocus={chosenDay(calendar)}>
                    <Sheet.Content>
                      <Sheet.Title>마감일</Sheet.Title>
                      <Month
                        ref={calendar}
                        className="screen-sheet-calendar"
                        fill
                        value={draft}
                        onValueChange={setDraft}
                      />
                      <div className="screen-actions">
                        <Button.Root
                          size="lg"
                          onClick={() => {
                            setDeadline(draft);
                            setOpen(false);
                          }}
                        >
                          {shortDate(draft)}로 정하기
                        </Button.Root>
                      </div>
                    </Sheet.Content>
                  </Sheet.Popup>
                </Sheet.Viewport>
              </Sheet.Portal>
            </Sheet.Root>
          </Field.Root>
        </form>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg">다음</Button.Root>
      </footer>
    </div>
  );
}

export const Deadline: Story = { render: () => <DeadlineScreen /> };

const groupNames = [
  '주말 등산 모임',
  '주말 풋살',
  '주말 독서 모임',
  '12월 독서 모임',
  '팀 점심',
  '집들이 선물',
];

/**
 * A name is written, not picked: the list only offers what was used before, and closes without
 * a word when nothing matches. On a narrow screen it shows four rows, above the keyboard.
 */
function GroupNameScreen() {
  const [name, setName] = useState('');
  const label = useId();
  const trigger = useId();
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
            <Autocomplete.Root items={groupNames} value={name} onValueChange={setName}>
              <Autocomplete.InputGroup>
                <Autocomplete.Input aria-required placeholder="예: 주말 등산 모임" />
                <Autocomplete.Clear aria-label="지우기">
                  <XIcon />
                </Autocomplete.Clear>
              </Autocomplete.InputGroup>
              <Autocomplete.Portal>
                <Autocomplete.Positioner sideOffset={4}>
                  <Autocomplete.Popup className="screen-suggestions">
                    <Autocomplete.List>
                      {(item: string) => (
                        <Autocomplete.Item key={item} value={item}>
                          {matched(item, name.trim())}
                        </Autocomplete.Item>
                      )}
                    </Autocomplete.List>
                  </Autocomplete.Popup>
                </Autocomplete.Positioner>
              </Autocomplete.Portal>
            </Autocomplete.Root>
            <Field.Description>정산을 받는 사람에게 보여요.</Field.Description>
          </Field.Root>
          <Field.Root>
            <Field.Label>전체 금액{required}</Field.Label>
            <Input.Group>
              <Input.Root
                className="screen-digits"
                aria-required
                inputMode="numeric"
                placeholder="0"
              />
              <Input.Suffix>원</Input.Suffix>
            </Input.Group>
          </Field.Root>
          <Field.Root>
            <Field.Label id={label} nativeLabel={false} render={<div />}>
              마감일
            </Field.Label>
            <Calendar.Trigger id={trigger} aria-labelledby={`${label} ${trigger}`} placeholder>
              날짜 고르기
              <CalendarIcon />
            </Calendar.Trigger>
          </Field.Root>
        </form>
      </main>
      <footer className="screen-foot screen-actions">
        <Button.Root size="lg">다음</Button.Root>
      </footer>
    </div>
  );
}

export const GroupName: Story = {
  render: () => <GroupNameScreen />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('combobox', { name: /모임 이름/ }), '주말');
  },
};

interface Receipt {
  name: string;
  status: 'uploading' | 'done' | 'error';
  size: string;
  percent: number;
}

const receipts: Receipt[] = [
  { name: '등산 입장권.jpg', status: 'done', size: '1.2MB', percent: 100 },
  { name: '점심 영수증.jpg', status: 'uploading', size: '2.4MB', percent: 60 },
  { name: '주차 영수증.png', status: 'error', size: '0.8MB', percent: 0 },
];
const receiptLimit = 3;

/**
 * A narrow screen has one button in place of the box. Every row says where its own file is; a
 * failed one is sent again from its row, and the screen moves on once nothing is on its way.
 */
function ReceiptsScreen() {
  const [files, setFiles] = useState(receipts);
  const change = (name: string, next: Partial<Receipt>) =>
    setFiles((now) => now.map((file) => (file.name === name ? { ...file, ...next } : file)));
  // Sending is the usage's job; here a timer stands in for the network.
  const send = (name: string) => {
    change(name, { status: 'uploading', percent: 0 });
    for (const percent of [30, 60, 90]) setTimeout(() => change(name, { percent }), percent * 10);
    setTimeout(() => change(name, { status: 'done', percent: 100 }), 1200);
  };
  const full = files.length >= receiptLimit;
  const sending = files.some(({ status }) => status === 'uploading');
  return (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>영수증</h1>
      </header>
      <main className="screen-body">
        <div className="screen-form">
          <Field.Root>
            <Field.Label>영수증 사진 (선택)</Field.Label>
            <FileUpload.Root
              accept="image/jpeg,image/png"
              multiple
              maxFiles={receiptLimit}
              count={files.length}
              maxSize={5e6}
              disabled={full}
              onFilesAccepted={(accepted) => {
                const added = accepted.map((file) => ({
                  name: file.name,
                  status: 'uploading' as const,
                  size: `${(file.size / 1e6).toFixed(1)}MB`,
                  percent: 0,
                }));
                setFiles((now) => [...now, ...added]);
                for (const { name } of added) send(name);
              }}
            >
              <FileUpload.Trigger render={<Button.Root variant="soft" tone="neutral" />}>
                {full ? (
                  `${receiptLimit}장까지 올릴 수 있어요`
                ) : (
                  <>
                    <UploadIcon />
                    영수증 사진 고르기
                  </>
                )}
              </FileUpload.Trigger>
            </FileUpload.Root>
            <Field.Description>JPG, PNG · 한 장에 5MB까지 · {receiptLimit}장까지</Field.Description>
          </Field.Root>
          <FileUpload.List aria-label="올린 사진" className="screen-files">
            {files.map((file) => (
              <FileUpload.Item key={file.name} status={file.status}>
                <FileUpload.ItemMedia>
                  <ReceiptTextIcon />
                </FileUpload.ItemMedia>
                <FileUpload.ItemName>{file.name}</FileUpload.ItemName>
                <FileUpload.ItemMeta>
                  {file.status === 'done' && file.size}
                  {file.status === 'uploading' && (
                    <>
                      <Progress.Root
                        size="sm"
                        value={file.percent}
                        aria-label={`${file.name} 올리는 중`}
                      >
                        <Progress.Track>
                          <Progress.Indicator />
                        </Progress.Track>
                      </Progress.Root>
                      {file.percent}%
                    </>
                  )}
                  {file.status === 'error' && '올리지 못했어요.'}
                </FileUpload.ItemMeta>
                {file.status === 'error' && (
                  <Button.Root
                    variant="soft"
                    tone="neutral"
                    size="sm"
                    onClick={() => send(file.name)}
                  >
                    다시 올리기
                  </Button.Root>
                )}
                <FileUpload.ItemRemove
                  aria-label={`${file.name} 지우기`}
                  onClick={() => setFiles((now) => now.filter((other) => other !== file))}
                >
                  <XIcon />
                </FileUpload.ItemRemove>
              </FileUpload.Item>
            ))}
          </FileUpload.List>
        </div>
      </main>
      <footer className="screen-foot screen-actions">
        {/* A button that cannot be pressed says why. */}
        <Button.Root size="lg" disabled={sending}>
          {sending ? '사진을 다 올리면 넘어갈 수 있어요' : '다음'}
        </Button.Root>
      </footer>
    </div>
  );
}

export const Receipts: Story = { render: () => <ReceiptsScreen /> };
