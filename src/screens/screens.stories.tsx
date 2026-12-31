import { Fieldset } from '@base-ui/react/fieldset';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ReactNode, useState } from 'react';
import { Badge } from '../components/badge';
import { Button } from '../components/button';
import { Field } from '../components/field';
import { Input } from '../components/input';
import { Radio, RadioGroup } from '../components/radio';
import { Select } from '../components/select';
import { Tabs } from '../components/tabs';
import {
  ArrowLeftIcon,
  BellIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  EllipsisIcon,
  HouseIcon,
  PlusIcon,
  ReceiptTextIcon,
  SearchIcon,
  SendIcon,
  UserIcon,
  UsersIcon,
  XIcon,
} from '../icons';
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

function IconButton({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Button.Root aria-label={label} variant="ghost" tone="neutral" className="screen-icon-button">
      {children}
    </Button.Root>
  );
}

/** A secondary action that answers in place: once pressed, it becomes its own result. */
function Nudge({ children = '알려주기' }: { children?: ReactNode }) {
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
    <Button.Root variant="soft" size="sm" onClick={() => setDone(true)}>
      {children}
    </Button.Root>
  );
}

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
          {kind === 'out' && (
            <Badge.Root tone="danger" size="sm">
              오늘 마감
            </Badge.Root>
          )}
          {kind === 'done' && <Badge.Root size="sm">정산 끝</Badge.Root>}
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
            <Nudge>한 번에 알려주기</Nudge>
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
          <a href="#history">전체 보기</a>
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
      <nav aria-label="주 메뉴" className="screen-nav">
        <a href="#home" aria-current="page">
          <HouseIcon />홈
        </a>
        <a href="#groups">
          <UsersIcon />
          모임
        </a>
        <a href="#history">
          <ReceiptTextIcon />
          내역
        </a>
        <a href="#me">
          <UserIcon />내 정보
        </a>
      </nav>
    </div>
  ),
};

const people = [
  { name: '나', note: '정산을 만든 사람', sent: true },
  { name: '박서연', note: '12월 28일', sent: true },
  { name: '최민준', note: '', sent: false },
  { name: '정하린', note: '', sent: false },
];

export const Detail: Story = {
  render: () => (
    <div className="screen">
      <header className="screen-head">
        <IconButton label="뒤로">
          <ArrowLeftIcon />
        </IconButton>
        <h1>주말 등산 모임</h1>
        <IconButton label="더보기">
          <EllipsisIcon />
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
          <span>2 / 4명</span>
        </div>
        <div className="screen-list">
          <div
            className="screen-progress"
            role="progressbar"
            aria-label="보낸 사람"
            aria-valuemin={0}
            aria-valuemax={4}
            aria-valuenow={2}
          >
            <div style={{ width: '50%' }} />
          </div>
          {people.map(({ name, note, sent }) => (
            <div key={name} className="screen-row">
              <div className="screen-row-main">
                <span className="screen-row-title">
                  {name}
                  <span className="screen-row-meta">{note}</span>
                </span>
              </div>
              {sent ? <span className="screen-row-meta">보냄</span> : <Nudge />}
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
      <footer className="screen-foot">
        <Button.Root variant="soft" tone="neutral" size="lg">
          링크 복사
        </Button.Root>
        <Button.Root size="lg">한 번에 알려주기</Button.Root>
      </footer>
    </div>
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

export const Form: Story = {
  render: () => (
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
            <Field.Label>전체 금액(원){required}</Field.Label>
            <Input.Root required inputMode="numeric" defaultValue="96,000" />
            <Field.Description>네 명이 나누면 한 사람에 24,000원이에요.</Field.Description>
          </Field.Root>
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
      <footer className="screen-foot">
        <Button.Root size="lg">
          다음
          <ChevronRightIcon />
        </Button.Root>
      </footer>
    </div>
  ),
};
