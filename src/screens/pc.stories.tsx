import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ReactNode, useId, useRef, useState } from 'react';
import { screen } from 'storybook/test';
import { AlertDialog } from '../components/alert-dialog';
import { Avatar } from '../components/avatar';
import { Badge } from '../components/badge';
import { Breadcrumb } from '../components/breadcrumb';
import { Button } from '../components/button';
import { Calendar } from '../components/calendar';
import { Collapsible } from '../components/collapsible';
import { ContextMenu } from '../components/context-menu';
import { Field } from '../components/field';
import { Input } from '../components/input';
import { Menu } from '../components/menu';
import { Meter } from '../components/meter';
import { Popover } from '../components/popover';
import { ScrollArea } from '../components/scroll-area';
import { Select } from '../components/select';
import { Separator } from '../components/separator';
import { Sheet } from '../components/sheet';
import { Switch } from '../components/switch';
import { Table } from '../components/table';
import { Textarea } from '../components/textarea';
import { Toast } from '../components/toast';
import { Toggle, ToggleGroup } from '../components/toggle';
import { Toolbar } from '../components/toolbar';
import { Tooltip } from '../components/tooltip';
import {
  BellIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  CopyIcon,
  DownloadIcon,
  EllipsisIcon,
  LinkIcon,
  PlusIcon,
  ReceiptTextIcon,
  SearchIcon,
  Trash2Icon,
  XIcon,
} from '../icons';
import {
  chosenDay,
  Month,
  Nudge,
  SideNav,
  shortDate,
  Tell,
  Toasts,
  useTelling,
  wholeDate,
} from './parts';
import './screens.css';
import './pc.css';

/**
 * The same screens on a wide one: the navigation at the left, a large name with the main action
 * beside it, lists as tables, and what a row leads to in a sheet from the right. No foot.
 */
const meta = {
  title: 'Screens',
  parameters: { screenshot: { width: 1280, height: 800 } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const settlements = [
  {
    name: '주말 등산 모임',
    people: '4명',
    date: '12월 28일',
    progress: '2명 남음',
    kind: '받을 돈',
    amount: '+24,000원',
  },
  {
    name: '12월 독서 모임',
    people: '6명',
    date: '12월 21일',
    progress: '1명 남음',
    kind: '받을 돈',
    amount: '+18,000원',
  },
  {
    name: '팀 점심',
    tag: { tone: 'danger', label: '오늘 마감' },
    people: '5명',
    date: '12월 30일',
    progress: '3명 보냄',
    kind: '보낼 돈',
    amount: '-9,500원',
  },
  {
    name: '집들이 선물',
    tag: { tone: 'neutral', label: '정산 끝' },
    people: '3명',
    date: '12월 14일',
    progress: '모두 보냄',
    kind: '받은 돈',
    amount: '36,000원',
  },
] as const;

const people = [
  { name: '나', short: '하늘', note: '정산을 만든 사람', sent: true },
  { name: '박서연', short: '서연', note: '12월 28일', sent: true },
  { name: '최민준', short: '민준', note: '아직 보내지 않았어요', sent: false },
  { name: '정하린', short: '하린', note: '아직 보내지 않았어요', sent: false },
];
const waiting = people.filter(({ sent }) => !sent).map(({ name }) => name);

function CloseButton() {
  return (
    <Sheet.Close
      render={<Button.Root variant="ghost" tone="neutral" size="sm" />}
      aria-label="닫기"
    >
      <XIcon />
    </Sheet.Close>
  );
}

/** What a row leads to opens beside the list instead of replacing it. */
function DetailSheet({ open, onOpenChange }: { open: boolean; onOpenChange(open: boolean): void }) {
  const { add } = Toast.useToastManager();
  const { all, step, everyone, tell, tellAll } = useTelling(waiting, () =>
    add({ title: '두 명에게 알렸어요.' }),
  );
  return (
    <Sheet.Root open={open} onOpenChange={onOpenChange} swipeDirection="right">
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title>주말 등산 모임</Sheet.Title>
                <Badge.Root tone="accent">받는 중</Badge.Root>
                <CloseButton />
              </Sheet.Header>
              <Sheet.Body className="pc-sheet">
                <p className="screen-figure">96,000원</p>
                <p className="screen-label">4명 · 12월 28일 · 한 사람에 24,000원</p>
                <section className="pc-sheet-section">
                  <div className="pc-section-head">
                    <h3>보낸 사람</h3>
                    <span>
                      <strong>2</strong> / 4명
                    </span>
                  </div>
                  {people.map(({ name, short, note, sent }) => (
                    <div key={name} className="screen-row">
                      <Avatar.Root>
                        <Avatar.Fallback aria-hidden>{short}</Avatar.Fallback>
                      </Avatar.Root>
                      <div className="screen-row-main">
                        <div className="screen-row-title">{name}</div>
                        <div className="screen-row-meta">{note}</div>
                      </div>
                      {sent ? (
                        <span className="screen-sent">
                          <CheckIcon />
                          보냄
                        </span>
                      ) : (
                        <Tell step={step(name)} onTell={() => tell(name)} />
                      )}
                    </div>
                  ))}
                </section>
                <section className="pc-sheet-section">
                  <div className="pc-section-head">
                    <h3>정산 내용</h3>
                  </div>
                  <dl className="screen-receipt screen-sheet-receipt">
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
              </Sheet.Body>
              <Sheet.Footer>
                <Button.Root
                  variant="soft"
                  tone="neutral"
                  onClick={() => add({ title: '링크를 복사했어요' })}
                >
                  링크 복사
                </Button.Root>
                <Button.Root
                  loading={all === 'busy'}
                  disabled={everyone}
                  focusableWhenDisabled
                  onClick={tellAll}
                >
                  {everyone ? '모두에게 알렸어요' : '한 번에 알려주기'}
                </Button.Root>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
  );
}

function HomeScreen({ detail = false }: { detail?: boolean }) {
  const [open, setOpen] = useState(detail);
  return (
    <div className="screen pc">
      <SideNav current="홈" />
      <main className="pc-main">
        <div className="pc-content">
          <header className="pc-head">
            <h1>홈</h1>
            <Button.Root size="sm">
              <PlusIcon />새 정산
            </Button.Root>
          </header>
          <div className="pc-summary">
            <div>
              <p className="screen-label">이번 달 받을 돈</p>
              <p className="screen-figure">42,000원</p>
              <div className="screen-summary-foot">
                세 명이 아직 안 보냈어요.
                <Nudge toast="세 명에게 알렸어요">한 번에 알려주기</Nudge>
              </div>
            </div>
            <Separator.Root orientation="vertical" />
            <div>
              <p className="screen-label">이번 달 보낼 돈</p>
              <p className="screen-figure">9,500원</p>
              <div className="screen-summary-foot">팀 점심이 오늘 마감이에요.</div>
            </div>
            <Separator.Root orientation="vertical" />
            <div>
              <p className="screen-label">이번 달 받은 돈</p>
              <p className="screen-figure">36,000원</p>
              <div className="screen-summary-foot">정산 한 건이 끝났어요.</div>
            </div>
          </div>
          <section className="pc-section">
            <div className="pc-section-head">
              <h2>진행 중인 정산</h2>
              <Button.Root variant="ghost" tone="neutral" size="sm" render={<a href="#history" />}>
                전체 보기
                <ChevronRightIcon />
              </Button.Root>
            </div>
            <Table.Root aria-label="진행 중인 정산">
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader>모임</Table.ColumnHeader>
                  <Table.ColumnHeader>인원</Table.ColumnHeader>
                  <Table.ColumnHeader sort="none">
                    <Table.SortTrigger>
                      만든 날
                      <ChevronsUpDownIcon />
                    </Table.SortTrigger>
                  </Table.ColumnHeader>
                  <Table.ColumnHeader>진행</Table.ColumnHeader>
                  <Table.ColumnHeader>구분</Table.ColumnHeader>
                  <Table.ColumnHeader sort="none" align="end">
                    <Table.SortTrigger>
                      금액
                      <ChevronsUpDownIcon />
                    </Table.SortTrigger>
                  </Table.ColumnHeader>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {settlements.map(
                  ({ name, people, date, progress, kind, amount, ...row }, index) => (
                    <Table.Row key={name}>
                      <Table.RowHeader>
                        {/* The first row has its detail here; the others stand for links to theirs. */}
                        {index === 0 ? (
                          <Table.RowTrigger onClick={() => setOpen(true)}>{name}</Table.RowTrigger>
                        ) : (
                          <Table.RowTrigger render={<a href="#detail" />}>{name}</Table.RowTrigger>
                        )}
                        {'tag' in row && (
                          <Badge.Root tone={row.tag.tone}>{row.tag.label}</Badge.Root>
                        )}
                      </Table.RowHeader>
                      <Table.Cell>{people}</Table.Cell>
                      <Table.Cell>{date}</Table.Cell>
                      <Table.Cell>{progress}</Table.Cell>
                      <Table.Cell>{kind}</Table.Cell>
                      <Table.Cell numeric tone={kind === '받을 돈' ? 'accent' : 'neutral'}>
                        {amount}
                      </Table.Cell>
                    </Table.Row>
                  ),
                )}
              </Table.Body>
            </Table.Root>
          </section>
        </div>
      </main>
      <DetailSheet open={open} onOpenChange={setOpen} />
    </div>
  );
}

export const PcHome: Story = {
  render: () => (
    <Toasts className="pc-toasts">
      <HomeScreen />
    </Toasts>
  ),
};

/** Pressing a row: the list stays where it was and its detail comes in from the right. */
export const PcDetail: Story = {
  render: () => (
    <Toasts className="pc-toasts">
      <HomeScreen detail />
    </Toasts>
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

function Options({ items }: { items: readonly string[] }) {
  return (
    <Select.Portal>
      <Select.Positioner sideOffset={4} alignItemWithTrigger={false}>
        <Select.Popup>
          <Select.List>
            {items.map((item) => (
              <Select.Item key={item} value={item}>
                <Select.ItemText>{item}</Select.ItemText>
                <Select.ItemIndicator>
                  <CheckIcon />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.List>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}

function Chevron({ children }: { children?: ReactNode }) {
  return (
    <span className="screen-chevron">
      {children}
      <ChevronRightIcon />
    </span>
  );
}

const banks = ['카카오뱅크', '토스뱅크', '국민은행', '신한은행', '우리은행'];
const languages = ['한국어', 'English'];

/** A form in a sheet: the fields scroll, and the two answers stay at the foot. */
function AccountSheet({ onSaved }: { onSaved(): void }) {
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      onSaved();
    }, 900);
  };
  return (
    <Sheet.Portal>
      <Sheet.Backdrop />
      <Sheet.Viewport>
        <Sheet.Popup>
          <Sheet.Content>
            <Sheet.Header>
              <Sheet.Title>받을 계좌</Sheet.Title>
              <CloseButton />
            </Sheet.Header>
            <Sheet.Body className="pc-sheet">
              <Sheet.Description>
                정산을 받을 계좌예요. 바꾸면 다음 정산부터 새 계좌로 받아요.
              </Sheet.Description>
              <form className="pc-sheet-form">
                <Field.Root>
                  <Field.Label>은행</Field.Label>
                  <Select.Root defaultValue={banks[0]}>
                    <Select.Trigger>
                      <Select.Value />
                      <Select.Icon>
                        <ChevronDownIcon />
                      </Select.Icon>
                    </Select.Trigger>
                    <Options items={banks} />
                  </Select.Root>
                </Field.Root>
                <Field.Root>
                  <Field.Label>계좌 번호</Field.Label>
                  <Input.Root
                    className="screen-digits"
                    inputMode="numeric"
                    defaultValue="3333-01-2345678"
                  />
                  <Field.Description>숫자만 적어도 돼요.</Field.Description>
                </Field.Root>
                <Field.Root>
                  <Field.Label>예금주</Field.Label>
                  <Input.Root defaultValue="김하늘" />
                  <Field.Description>받는 분에게 이 이름이 보여요.</Field.Description>
                </Field.Root>
              </form>
            </Sheet.Body>
            <Sheet.Footer>
              <Sheet.Close render={<Button.Root variant="soft" tone="neutral" />}>취소</Sheet.Close>
              <Button.Root loading={saving} onClick={save}>
                저장하기
              </Button.Root>
            </Sheet.Footer>
          </Sheet.Content>
        </Sheet.Popup>
      </Sheet.Viewport>
    </Sheet.Portal>
  );
}

function SettingsScreen() {
  const { add } = Toast.useToastManager();
  const [open, setOpen] = useState(true);
  const language = useId();
  return (
    <div className="screen pc">
      <SideNav current="내 정보" />
      <main className="pc-main">
        <div className="pc-content">
          <header className="pc-head">
            <h1>내 정보</h1>
          </header>
          <section className="pc-settings-section">
            <h2>프로필</h2>
            <div className="pc-profile">
              <Avatar.Root>
                <Avatar.Fallback aria-hidden>하늘</Avatar.Fallback>
              </Avatar.Root>
              <div className="screen-row-main">
                <strong>김하늘</strong>
                <p className="screen-row-meta">받을 계좌가 등록되어 있어요</p>
              </div>
              <Button.Root variant="soft" tone="neutral" size="sm">
                프로필 고치기
              </Button.Root>
            </div>
          </section>
          <section className="pc-settings-section">
            <h2>알림</h2>
            <div>
              <SwitchRow title="정산 알림" note="누가 돈을 보내면 알려드려요" on />
              <SwitchRow title="마감 하루 전 알림" note="아직 안 보낸 정산을 알려드려요" on />
              <SwitchRow title="밤에는 조용히" note="밤 10시부터 아침 8시까지" />
            </div>
          </section>
          <section className="pc-settings-section">
            <h2>계정</h2>
            <div>
              <Sheet.Root open={open} onOpenChange={setOpen} swipeDirection="right">
                <Sheet.Trigger className="screen-row pc-row-button">
                  <span className="screen-row-main">받을 계좌 관리</span>
                  <Chevron>
                    카카오뱅크 <span className="screen-digits">3333-01-2345678</span>
                  </Chevron>
                </Sheet.Trigger>
                <AccountSheet
                  onSaved={() => {
                    setOpen(false);
                    add({ title: '받을 계좌를 바꿨어요.' });
                  }}
                />
              </Sheet.Root>
              <div className="screen-row" data-setting>
                <div className="screen-row-main" id={language}>
                  언어
                </div>
                <Select.Root defaultValue={languages[0]}>
                  <Select.Trigger size="sm" aria-labelledby={language}>
                    <Select.Value />
                    <Select.Icon>
                      <ChevronDownIcon />
                    </Select.Icon>
                  </Select.Trigger>
                  <Options items={languages} />
                </Select.Root>
              </div>
              <a className="screen-row" href="#terms">
                <span className="screen-row-main">약관과 정책</span>
                <Chevron />
              </a>
            </div>
          </section>
          <div className="pc-rest screen-links">
            <a className="screen-link" href="#logout">
              로그아웃
            </a>
            <Separator.Root orientation="vertical" />
            <a className="screen-link" href="#leave">
              탈퇴하기
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

/** A form on a wide screen opens in a sheet too: the screen it changes stays in view behind it. */
export const PcSettings: Story = {
  render: () => (
    <Toasts className="pc-toasts">
      <SettingsScreen />
    </Toasts>
  ),
};

const reminders = ['알리지 않기', '하루 전에 알려 주기', '사흘 전에 알려 주기'];

/**
 * A button that is only an icon says its name when pointed at or focused, in the words of its
 * `aria-label`. In the head the name hangs below the button.
 */
function HeadTip({
  label,
  open,
  children,
}: {
  label: string;
  open?: boolean;
  children: React.ReactElement;
}) {
  return (
    <Tooltip.Root defaultOpen={open}>
      <Tooltip.Trigger render={children} aria-label={label} />
      <Tooltip.Portal>
        <Tooltip.Positioner side="bottom" sideOffset={8}>
          <Tooltip.Popup>
            <Tooltip.Arrow />
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

function GroupEditScreen() {
  const { add } = Toast.useToastManager();
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      add({ title: '바꾼 내용을 저장했어요.' });
    }, 900);
  };
  return (
    <div className="screen pc">
      <SideNav current="모임" />
      <main className="pc-main">
        <div className="pc-content">
          <Breadcrumb.Root aria-label="현재 위치">
            <Breadcrumb.List>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#groups">모임</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#group">주말 등산 모임</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Page>정보 고치기</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>
          <header className="pc-head">
            <h1>정보 고치기</h1>
            <div className="pc-head-actions">
              <HeadTip label="링크 복사" open>
                <Button.Root
                  variant="ghost"
                  tone="neutral"
                  size="sm"
                  onClick={() => add({ title: '링크를 복사했어요.' })}
                >
                  <LinkIcon />
                </Button.Root>
              </HeadTip>
              <Menu.Root>
                <HeadTip label="더 보기">
                  <Menu.Trigger render={<Button.Root variant="ghost" tone="neutral" size="sm" />}>
                    <EllipsisIcon />
                  </Menu.Trigger>
                </HeadTip>
                <Menu.Portal>
                  <Menu.Positioner align="end" sideOffset={4}>
                    <Menu.Popup>
                      <Menu.Item>멤버 초대</Menu.Item>
                      <Menu.Item>정산 내역 보기</Menu.Item>
                    </Menu.Popup>
                  </Menu.Positioner>
                </Menu.Portal>
              </Menu.Root>
            </div>
          </header>
          <form
            className="pc-form"
            onSubmit={(event) => {
              event.preventDefault();
              save();
            }}
          >
            <Field.Root orientation="horizontal">
              <Field.Label>모임 이름*</Field.Label>
              <Input.Root required defaultValue="주말 등산 모임" />
              <Field.Description>정산을 받는 사람에게 보여요.</Field.Description>
            </Field.Root>
            <Field.Root orientation="horizontal">
              <Field.Label>기본 금액</Field.Label>
              <Input.Group>
                <Input.Root inputMode="numeric" defaultValue="24,000" />
                <Input.Suffix>원</Input.Suffix>
              </Input.Group>
              <Field.Description>새 정산을 만들 때 미리 채워져요.</Field.Description>
            </Field.Root>
            <Field.Root orientation="horizontal">
              <Field.Label>마감 알림</Field.Label>
              <Select.Root defaultValue={reminders[1]}>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Icon>
                    <ChevronDownIcon />
                  </Select.Icon>
                </Select.Trigger>
                <Options items={reminders} />
              </Select.Root>
            </Field.Root>
            <Field.Root orientation="horizontal">
              <Field.Label>소개(선택)</Field.Label>
              <Textarea.Root defaultValue="토요일 아침마다 산에 가요." />
            </Field.Root>
            <div className="screen-actions pc-form-actions">
              <Button.Root variant="soft" tone="neutral" render={<a href="#group" />}>
                취소
              </Button.Root>
              <Button.Root type="submit" loading={saving}>
                저장하기
              </Button.Root>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

/**
 * A screen two steps down says where it is, right above its name. The form to edit it stands
 * open on the screen, labels in a column of their own, and the toast centers on the content.
 */
export const PcGroupEdit: Story = {
  render: () => (
    <Toasts className="pc-toasts">
      <GroupEditScreen />
    </Toasts>
  ),
};

const spent = [
  ['입장료', '12,000원'],
  ['점심', '48,000원'],
  ['간식', '9,000원'],
  ['주차', '6,000원'],
  ['기름값', '15,000원'],
  ['커피', '6,000원'],
] as const;

function Lines({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return rows.map(([name, amount]) => (
    <div key={name}>
      <dt>{name}</dt>
      <dd>{amount}</dd>
    </div>
  ));
}

/** There is room for every line here, so the receipt starts open. The sum is never folded. */
function Spending() {
  const [open, setOpen] = useState(true);
  return (
    <section className="pc-receipt">
      <div className="pc-section-head">
        <h2>내역</h2>
      </div>
      <dl>
        <Lines rows={spent.slice(0, 3)} />
      </dl>
      <Collapsible.Root open={open} onOpenChange={setOpen}>
        <Collapsible.Panel render={<dl />}>
          <Lines rows={spent.slice(3)} />
        </Collapsible.Panel>
        <Collapsible.Trigger>
          {open ? '접기' : `내역 ${spent.length - 3}건 더 보기`}
          <ChevronDownIcon />
        </Collapsible.Trigger>
      </Collapsible.Root>
      <dl data-total>
        <div>
          <dt>합계</dt>
          <dd>96,000원</dd>
        </div>
      </dl>
    </section>
  );
}

/** On a wide screen the calendar hangs under its trigger, and pressing a day is the answer. */
function DeadlineField() {
  const { add } = Toast.useToastManager();
  const [deadline, setDeadline] = useState('2026-12-24');
  const [open, setOpen] = useState(true);
  const calendar = useRef<HTMLDivElement>(null);
  const label = useId();
  const trigger = useId();
  return (
    <Field.Root orientation="horizontal">
      <Field.Label id={label} nativeLabel={false} render={<div />}>
        마감일
      </Field.Label>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger
          id={trigger}
          aria-labelledby={`${label} ${trigger}`}
          render={<Calendar.Trigger />}
        >
          {wholeDate(deadline)}
          <CalendarIcon />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner align="start" sideOffset={4}>
            <Popover.Popup
              className="pc-calendar"
              aria-label="마감일 고르기"
              initialFocus={chosenDay(calendar)}
            >
              <Month
                ref={calendar}
                value={deadline}
                onValueChange={(day) => {
                  setOpen(false);
                  if (day === deadline) return;
                  setDeadline(day);
                  add({ title: `마감일을 ${shortDate(day)}로 바꿨어요.` });
                }}
              />
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </Field.Root>
  );
}

function SettlementScreen() {
  const { add } = Toast.useToastManager();
  return (
    <div className="screen pc">
      <SideNav current="모임" />
      <main className="pc-main">
        <div className="pc-content">
          <Breadcrumb.Root aria-label="현재 위치">
            <Breadcrumb.List>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#groups">모임</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#group">주말 등산 모임</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Page>12월 정산</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>
          <header className="pc-head">
            <h1>12월 정산</h1>
            <Button.Root
              variant="soft"
              tone="neutral"
              size="sm"
              onClick={() => add({ title: '링크를 복사했어요.' })}
            >
              <LinkIcon />
              링크 복사
            </Button.Root>
          </header>
          <div className="pc-columns">
            <div>
              <p className="screen-label">모인 돈</p>
              <p className="screen-figure">72,000원</p>
              <p className="pc-note">4명 중 3명이 보냈어요. 24,000원 남았어요.</p>
              <Meter.Root
                className="pc-meter"
                value={72000}
                max={96000}
                aria-label="모인 돈"
                aria-valuetext="96,000원 중 72,000원"
              >
                <Meter.Track>
                  <Meter.Indicator />
                </Meter.Track>
              </Meter.Root>
              <section className="pc-section">
                <div className="pc-section-head">
                  <h2>정산 정보</h2>
                </div>
                <div className="pc-form">
                  <DeadlineField />
                </div>
              </section>
            </div>
            <Spending />
          </div>
        </div>
      </main>
    </div>
  );
}

/**
 * The new parts on a wide screen: how much has come in as a meter, the deadline as a calendar
 * under its trigger, and the receipt open at the side with a way to fold it.
 */
export const PcSettlement: Story = {
  render: () => (
    <Toasts className="pc-toasts">
      <SettlementScreen />
    </Toasts>
  ),
};

const history = [
  { id: 1, date: '12월 30일', group: '팀 점심', who: '이도윤', kind: '보냄', amount: 9500 },
  { id: 2, date: '12월 28일', group: '주말 등산 모임', who: '박서연', kind: '받음', amount: 24000 },
  { id: 3, date: '12월 28일', group: '주말 등산 모임', who: '최민준', kind: '받음', amount: 24000 },
  { id: 4, date: '12월 21일', group: '12월 독서 모임', who: '정하린', kind: '받음', amount: 18000 },
  { id: 5, date: '12월 21일', group: '연말 선물', who: '서유진', kind: '보냄', amount: 24000 },
  { id: 6, date: '12월 14일', group: '집들이 선물', who: '한지우', kind: '받음', amount: 12000 },
  { id: 7, date: '12월 9일', group: '팀 점심', who: '이도윤', kind: '보냄', amount: 8000 },
  { id: 8, date: '12월 5일', group: '주말 풋살', who: '김태윤', kind: '받음', amount: 15000 },
  { id: 9, date: '12월 2일', group: '11월 독서 모임', who: '정하린', kind: '받음', amount: 18000 },
] as const;
type Entry = (typeof history)[number];

const historyKinds = ['전체', '받음', '보냄'] as const;
const historyOrders = ['최근 순', '금액 큰 순', '금액 작은 순'] as const;

interface EntryActionsProps {
  onCopy(): void;
  onRemove(): void;
}

/** One list of things to do with a row, in one order: the right click and the ⋯ button share it. */
function EntryActions({ onCopy, onRemove }: EntryActionsProps) {
  return (
    <>
      <Menu.Item>
        <ReceiptTextIcon />
        자세히 보기
      </Menu.Item>
      <Menu.Item onClick={onCopy}>
        <CopyIcon />
        링크 복사
        <Menu.Shortcut>⌘C</Menu.Shortcut>
      </Menu.Item>
      <Menu.Item>
        <BellIcon />
        알려주기
      </Menu.Item>
      <Menu.Separator />
      <Menu.Item tone="danger" onClick={onRemove}>
        <Trash2Icon />
        지우기
        <Menu.Shortcut>⌫</Menu.Shortcut>
      </Menu.Item>
    </>
  );
}

/**
 * A long list on a wide screen: one line of tools above the table, and the table scrolling under
 * its own head. Finding, filtering and sorting change the list at once. A row answers a right
 * click with the same menu its ⋯ button opens.
 */
function HistoryScreen() {
  const { add } = Toast.useToastManager();
  const [entries, setEntries] = useState<readonly Entry[]>(history);
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<(typeof historyKinds)[number]>('전체');
  const [order, setOrder] = useState<(typeof historyOrders)[number]>('최근 순');
  const [removing, setRemoving] = useState<Entry | null>(null);
  const cancel = useRef<HTMLButtonElement>(null);

  const word = query.trim();
  const shown = entries
    .filter((entry) => kind === '전체' || entry.kind === kind)
    .filter((entry) => entry.group.includes(word) || entry.who.includes(word))
    .toSorted((a, b) =>
      order === '최근 순' ? a.id - b.id : (a.amount - b.amount) * (order === '금액 큰 순' ? -1 : 1),
    );
  const copy = () => add({ title: '링크를 복사했어요.' });

  return (
    <div className="screen pc">
      <SideNav current="내역" />
      <main className="pc-main">
        <div className="pc-content pc-history">
          <header className="pc-head">
            <h1>내역</h1>
            <Button.Root variant="soft" tone="neutral" size="sm">
              <DownloadIcon />
              내려받기
            </Button.Root>
          </header>
          <Toolbar.Root aria-label="내역 도구">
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
              {historyKinds.map((name) => (
                <Toolbar.Button key={name} render={<Toggle.Root value={name} />}>
                  {name}
                </Toolbar.Button>
              ))}
            </ToggleGroup.Root>
            <span className="pc-history-count" data-align="end" aria-live="polite">
              {shown.length}건
            </span>
            <Select.Root value={order} onValueChange={(next) => next && setOrder(next)}>
              <Toolbar.Button render={<Select.Trigger size="sm" />} aria-label="정렬">
                <Select.Value />
                <Select.Icon>
                  <ChevronDownIcon />
                </Select.Icon>
              </Toolbar.Button>
              <Select.Portal>
                <Select.Positioner sideOffset={4} align="end" alignItemWithTrigger={false}>
                  <Select.Popup>
                    {historyOrders.map((name) => (
                      <Select.Item key={name} value={name}>
                        <Select.ItemText>{name}</Select.ItemText>
                        <Select.ItemIndicator>
                          <CheckIcon />
                        </Select.ItemIndicator>
                      </Select.Item>
                    ))}
                  </Select.Popup>
                </Select.Positioner>
              </Select.Portal>
            </Select.Root>
          </Toolbar.Root>
          <ScrollArea.Root className="pc-history-list">
            <ScrollArea.Viewport aria-label="내역 목록">
              <Table.Root aria-label="내역">
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader>날짜</Table.ColumnHeader>
                    <Table.ColumnHeader>모임</Table.ColumnHeader>
                    <Table.ColumnHeader>누구</Table.ColumnHeader>
                    <Table.ColumnHeader>구분</Table.ColumnHeader>
                    <Table.ColumnHeader align="end">금액</Table.ColumnHeader>
                    <Table.ColumnHeader>
                      <span className="pc-hidden">할 일</span>
                    </Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {shown.map((entry) => {
                    const received = entry.kind === '받음';
                    const actions = (
                      <EntryActions onCopy={copy} onRemove={() => setRemoving(entry)} />
                    );
                    return (
                      <ContextMenu.Root key={entry.id}>
                        <ContextMenu.Trigger render={<Table.Row />}>
                          <Table.Cell>{entry.date}</Table.Cell>
                          <Table.RowHeader>{entry.group}</Table.RowHeader>
                          <Table.Cell>{received ? entry.who : `${entry.who}에게`}</Table.Cell>
                          <Table.Cell>{entry.kind}</Table.Cell>
                          <Table.Cell numeric tone={received ? 'accent' : 'neutral'}>
                            {received ? '+' : '-'}
                            {entry.amount.toLocaleString('ko-KR')}원
                          </Table.Cell>
                          <Table.Cell>
                            <Menu.Root>
                              <Menu.Trigger
                                render={<Button.Root variant="ghost" tone="neutral" size="sm" />}
                                aria-label={`${entry.date} ${entry.group} ${entry.who} 메뉴`}
                              >
                                <EllipsisIcon />
                              </Menu.Trigger>
                              <Menu.Portal>
                                <Menu.Positioner align="end" sideOffset={4}>
                                  <Menu.Popup>{actions}</Menu.Popup>
                                </Menu.Positioner>
                              </Menu.Portal>
                            </Menu.Root>
                          </Table.Cell>
                        </ContextMenu.Trigger>
                        <ContextMenu.Portal>
                          <ContextMenu.Positioner>
                            <ContextMenu.Popup>{actions}</ContextMenu.Popup>
                          </ContextMenu.Positioner>
                        </ContextMenu.Portal>
                      </ContextMenu.Root>
                    );
                  })}
                </Table.Body>
              </Table.Root>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar>
              <ScrollArea.Thumb />
            </ScrollArea.Scrollbar>
          </ScrollArea.Root>
        </div>
      </main>
      <AlertDialog.Root
        open={removing !== null}
        onOpenChange={(open) => !open && setRemoving(null)}
      >
        <AlertDialog.Portal>
          <AlertDialog.Backdrop />
          <AlertDialog.Popup className="screen-confirm" initialFocus={cancel}>
            <AlertDialog.Title>이 내역을 지울까요?</AlertDialog.Title>
            <AlertDialog.Description>지운 뒤에는 되돌릴 수 없어요.</AlertDialog.Description>
            <div className="screen-dialog-actions">
              <AlertDialog.Close
                ref={cancel}
                render={<Button.Root variant="soft" tone="neutral" />}
              >
                취소
              </AlertDialog.Close>
              <AlertDialog.Close
                render={<Button.Root tone="danger" />}
                onClick={() => setEntries((now) => now.filter((entry) => entry !== removing))}
              >
                지우기
              </AlertDialog.Close>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </div>
  );
}

/** The third row has been right-clicked: it keeps a face while its menu is open. */
export const PcHistory: Story = {
  render: () => (
    <Toasts className="pc-toasts">
      <HistoryScreen />
    </Toasts>
  ),
  play: async ({ canvas }) => {
    const row = canvas.getByRole('row', { name: /최민준/ });
    row.dispatchEvent(
      new MouseEvent('contextmenu', {
        bubbles: true,
        cancelable: true,
        clientX: 640,
        clientY: 320,
      }),
    );
    await screen.findByRole('menu');
  },
};
