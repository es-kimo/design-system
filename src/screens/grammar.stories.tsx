import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useId, useState } from 'react';
import { Breadcrumb } from '../components/breadcrumb';
import { Button } from '../components/button';
import { Calendar } from '../components/calendar';
import { Checkbox } from '../components/checkbox';
import { Field } from '../components/field';
import { Form } from '../components/form';
import { Input } from '../components/input';
import { Select } from '../components/select';
import { Separator } from '../components/separator';
import { Sheet } from '../components/sheet';
import { Table } from '../components/table';
import { Toast } from '../components/toast';
import { Toggle, ToggleGroup } from '../components/toggle';
import { Toolbar } from '../components/toolbar';
import {
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  EllipsisIcon,
  PlusIcon,
  SearchIcon,
  XIcon,
} from '../icons';
import { narrow, wide } from './grammar';
import {
  Frame,
  GrammarPage,
  MappingAndSizes,
  Others,
  Spread,
  usePointing,
  useStage,
  zone,
} from './grammar-parts';
import { IconButton, SideNav, wholeDate } from './parts';
import { NarrowForm } from './skeletons/narrow-form';
import './layout.css';

/**
 * The grammar of a screen, for a person to read: example screens built from the components,
 * numbers on them, and beside each number the promise it stands for. The words are not written
 * here: they come from `grammar.ts`, the same source `SCREENS.md` is generated from.
 */
const meta = { title: 'Grammar' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

const phone = { width: 390, height: 680, pins: 'edge' } as const;
const desktop = { width: 1280, height: 800, fit: true, pins: 'margin' } as const;

function ListScreen() {
  return (
    <div className="screen">
      <div className="screen-head" {...zone('narrow.head')}>
        <IconButton label="뒤로">
          <ChevronLeftIcon />
        </IconButton>
        <h1>주말 등산 모임</h1>
        <IconButton label="더 보기">
          <EllipsisIcon className="screen-heavy" />
        </IconButton>
      </div>
      <div className="screen-body">
        <section className="screen-section" {...zone('summary')}>
          <p className="screen-label">받을 돈</p>
          <p className="screen-figure">48,000원</p>
          <div className="screen-summary-foot">4명 중 2명이 보냈어요</div>
        </section>
        <div className="screen-band" {...zone('band')} />
        <div className="screen-section-head" {...zone('band')}>
          <h2>아직 안 보낸 사람</h2>
        </div>
        <div className="screen-list">
          {[
            { name: '박서연', note: '12월 28일에 알림' },
            { name: '최민준', note: '아직 알리지 않음' },
          ].map(({ name, note }, index) => (
            <div key={name} className="screen-row" {...(index === 0 && zone('row'))}>
              <div className="screen-row-main">
                <div className="screen-row-title">{name}</div>
                <div className="screen-row-meta">{note}</div>
              </div>
              <div className="screen-amount">24,000원</div>
              <Button.Root variant="soft" size="sm">
                알려주기
              </Button.Root>
            </div>
          ))}
        </div>
      </div>
      <div className="screen-foot screen-actions" {...zone('narrow.foot')}>
        <Button.Root size="lg">정산 마감하기</Button.Root>
      </div>
    </div>
  );
}

/** The sheet is the component itself, held open inside the frame: it never covers the page. */
function ConfirmScreen() {
  const stage = useStage();
  const [agreed, setAgreed] = useState(true);
  return (
    <>
      <div className="grammar-behind" inert>
        <NarrowForm />
      </div>
      <Sheet.Root open modal={false} disablePointerDismissal>
        <Sheet.Portal container={stage}>
          <Sheet.Backdrop />
          <Sheet.Viewport>
            <Sheet.Popup initialFocus={false} finalFocus={false}>
              <Sheet.Content>
                <Sheet.Title {...zone('confirm.title')}>이대로 보낼까요?</Sheet.Title>
                <Sheet.Description {...zone('confirm.title')}>
                  보낸 뒤에도 마감 전까지는 고칠 수 있어요.
                </Sheet.Description>
                <dl className="screen-receipt screen-sheet-receipt" {...zone('receipt')}>
                  <dt>모임</dt>
                  <dd>주말 등산 모임</dd>
                  <dt>전체 금액</dt>
                  <dd>96,000원</dd>
                  <dt>나눌 사람</dt>
                  <dd>나 포함 4명</dd>
                  <dt>마감일</dt>
                  <dd>12월 31일 (목)</dd>
                  <dt data-total data-lead>
                    한 사람에
                  </dt>
                  <dd data-total data-lead data-strong>
                    24,000원
                  </dd>
                </dl>
                {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox.Root is the control. */}
                <label className="screen-agree" {...zone('confirm.consent')}>
                  <Checkbox.Root checked={agreed} onCheckedChange={setAgreed}>
                    <Checkbox.Indicator />
                  </Checkbox.Root>
                  <span>
                    받는 분에게 내 이름과 받을 계좌가 보여요. <strong>동의해요</strong>
                  </span>
                </label>
                <div className="screen-actions" {...zone('foot.pair')}>
                  <Button.Root variant="soft" tone="neutral" size="lg">
                    고치기
                  </Button.Root>
                  <Button.Root size="lg" disabled={!agreed} focusableWhenDisabled>
                    {agreed ? '보내기' : '동의하면 보낼 수 있어요'}
                  </Button.Root>
                </div>
              </Sheet.Content>
            </Sheet.Popup>
          </Sheet.Viewport>
        </Sheet.Portal>
      </Sheet.Root>
    </>
  );
}

/** A toast that stays: the example shows the moment right after the press. */
function StandingToast({ title }: { title: string }) {
  const { add, close, toasts } = Toast.useToastManager();
  useEffect(() => {
    const id = add({ title, timeout: 0 });
    return () => close(id);
  }, [add, close, title]);
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast} {...zone('toast')}>
      <Toast.Content>
        <CheckIcon />
        <Toast.Title />
      </Toast.Content>
    </Toast.Root>
  ));
}

function ResultScreen() {
  const stage = useStage();
  return (
    <Toast.Provider limit={1}>
      <div className="screen">
        <div className="screen-body screen-result">
          <span className="screen-mark" {...zone('result.title')}>
            <CheckIcon />
          </span>
          <h1 className="screen-result-title" {...zone('result.title')}>
            정산 요청을 보냈어요
          </h1>
          <p className="screen-result-note" {...zone('result.title')}>
            세 명에게 24,000원씩 알렸어요.
          </p>
          <dl className="screen-receipt">
            <dt>모임</dt>
            <dd>주말 등산 모임</dd>
            <dt>받을 돈</dt>
            <dd data-strong>72,000원</dd>
            <dt>마감일</dt>
            <dd>12월 31일 (목)</dd>
          </dl>
        </div>
        <div className="screen-foot screen-actions" {...zone('result.next')}>
          <Button.Root variant="soft" tone="neutral" size="lg">
            링크 복사
          </Button.Root>
          <Button.Root size="lg">홈으로</Button.Root>
        </div>
      </div>
      <Toast.Portal container={stage}>
        <Toast.Viewport className="screen-toasts">
          <StandingToast title="링크를 복사했어요." />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

export const Narrow: Story = {
  name: '좁은 화면',
  parameters: { screenshot: { width: 1280, height: 3014 } },
  render: () => (
    <GrammarPage page={narrow}>
      <Spread index={0}>
        <Frame {...phone} label={narrow.spreads[0].title}>
          <ListScreen />
        </Frame>
      </Spread>
      <Spread index={1}>
        <Frame {...phone} label={narrow.spreads[1].title}>
          <ConfirmScreen />
        </Frame>
      </Spread>
      <Spread index={2}>
        <Frame {...phone} label={narrow.spreads[2].title}>
          <ResultScreen />
        </Frame>
      </Spread>
      <Others />
    </GrammarPage>
  ),
};

const history = [
  { date: '12월 30일', name: '팀 점심', who: '이도윤에게', kind: '보냄', amount: '-9,500원' },
  { date: '12월 28일', name: '주말 등산 모임', who: '박서연', kind: '받음', amount: '+24,000원' },
  { date: '12월 28일', name: '주말 등산 모임', who: '최민준', kind: '받음', amount: '+24,000원' },
  { date: '12월 21일', name: '12월 독서 모임', who: '정하린', kind: '받음', amount: '+18,000원' },
  { date: '12월 21일', name: '연말 선물', who: '서유진에게', kind: '보냄', amount: '-24,000원' },
  { date: '12월 14일', name: '집들이 선물', who: '한지우', kind: '받음', amount: '+12,000원' },
] as const;
const orders = ['최근 순', '금액 큰 순'];

/** What the second row leads to. It opens when its promise is pointed at, and closes like any sheet. */
function DetailSheet() {
  const stage = useStage();
  const { active, point } = usePointing();
  return (
    <Sheet.Root
      open={active === 'wide.sheet'}
      onOpenChange={(open) => !open && point('wide.table')}
      swipeDirection="right"
      modal={false}
      disablePointerDismissal
    >
      <Sheet.Portal container={stage}>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup initialFocus={false} finalFocus={false}>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title>주말 등산 모임</Sheet.Title>
                <Sheet.Close
                  render={<Button.Root variant="ghost" tone="neutral" size="sm" />}
                  aria-label="닫기"
                >
                  <XIcon />
                </Sheet.Close>
              </Sheet.Header>
              <Sheet.Body className="pc-sheet">
                <p className="screen-label">받을 돈</p>
                <p className="screen-figure">48,000원</p>
                <p className="screen-label">4명 중 2명이 보냈어요</p>
                <section className="pc-sheet-section">
                  <dl className="screen-receipt screen-sheet-receipt">
                    <dt>전체 금액</dt>
                    <dd>96,000원</dd>
                    <dt>한 사람에</dt>
                    <dd>24,000원</dd>
                    <dt>마감일</dt>
                    <dd>12월 31일 (목)</dd>
                  </dl>
                </section>
              </Sheet.Body>
              <Sheet.Footer>
                <Button.Root variant="soft" tone="neutral">
                  링크 복사
                </Button.Root>
                <Button.Root>알려주기</Button.Root>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
  );
}

function HistoryScreen() {
  const { point } = usePointing();
  const [kind, setKind] = useState(['전체']);
  return (
    <>
      <div className="screen pc">
        <SideNav current="내역" {...zone('wide.nav')} />
        <div className="pc-main">
          <div className="pc-content">
            <div className="pc-head" {...zone('wide.head')}>
              <h1>내역</h1>
              <div className="pc-head-actions">
                <Button.Root variant="soft" tone="neutral" size="sm">
                  내려받기
                </Button.Root>
                <Button.Root size="sm">
                  <PlusIcon />새 정산
                </Button.Root>
              </div>
            </div>
            <div className="pc-summary" {...zone('wide.summary')}>
              <div>
                <p className="screen-label">이번 달 받을 돈</p>
                <p className="screen-figure">42,000원</p>
                <div className="screen-summary-foot">세 명이 아직 안 보냈어요</div>
              </div>
              <Separator.Root orientation="vertical" />
              <div>
                <p className="screen-label">보낼 돈</p>
                <p className="screen-figure">9,500원</p>
                <div className="screen-summary-foot">오늘 마감 1건</div>
              </div>
              <Separator.Root orientation="vertical" />
              <div>
                <p className="screen-label">끝난 정산</p>
                <p className="screen-figure">36,000원</p>
                <div className="screen-summary-foot">이번 달 1건</div>
              </div>
            </div>
            <section className="pc-section">
              <Toolbar.Root aria-label="내역 도구" className="pc-tools" {...zone('wide.toolbar')}>
                <Input.Group size="sm" className="pc-history-search">
                  <Input.Prefix>
                    <SearchIcon />
                  </Input.Prefix>
                  <Toolbar.Input
                    type="search"
                    aria-label="찾기"
                    placeholder="모임이나 이름으로 찾기"
                  />
                </Input.Group>
                <Toolbar.Separator />
                <ToggleGroup.Root size="sm" aria-label="구분" value={kind} onValueChange={setKind}>
                  <Toolbar.Button render={<Toggle.Root value="전체" />}>전체</Toolbar.Button>
                  <Toolbar.Button render={<Toggle.Root value="받음" />}>받음</Toolbar.Button>
                  <Toolbar.Button render={<Toggle.Root value="보냄" />}>보냄</Toolbar.Button>
                </ToggleGroup.Root>
                <Select.Root defaultValue={orders[0]}>
                  <Toolbar.Button
                    render={<Select.Trigger size="sm" />}
                    aria-label="정렬"
                    data-align="end"
                  >
                    <Select.Value />
                    <Select.Icon>
                      <ChevronDownIcon />
                    </Select.Icon>
                  </Toolbar.Button>
                  <Select.Portal>
                    <Select.Positioner sideOffset={4} align="end" alignItemWithTrigger={false}>
                      <Select.Popup>
                        <Select.List>
                          {orders.map((order) => (
                            <Select.Item key={order} value={order}>
                              <Select.ItemText>{order}</Select.ItemText>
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
              </Toolbar.Root>
              <Table.Root aria-label="이번 달 내역" {...zone('wide.table')}>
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
                  {history
                    .filter((row) => kind.includes('전체') || kind.includes(row.kind))
                    .map(({ date, name, who, kind, amount }) => (
                      <Table.Row key={name + who} {...(who === '박서연' && zone('wide.sheet'))}>
                        <Table.Cell>{date}</Table.Cell>
                        <Table.RowHeader>
                          <Table.RowTrigger onClick={() => point('wide.sheet')}>
                            {name}
                          </Table.RowTrigger>
                        </Table.RowHeader>
                        <Table.Cell>{who}</Table.Cell>
                        <Table.Cell>{kind}</Table.Cell>
                        <Table.Cell numeric tone={kind === '받음' ? 'accent' : 'neutral'}>
                          {amount}
                        </Table.Cell>
                      </Table.Row>
                    ))}
                </Table.Body>
              </Table.Root>
            </section>
          </div>
        </div>
      </div>
      <DetailSheet />
    </>
  );
}

function NewSettlementScreen() {
  const [agreed, setAgreed] = useState(true);
  const form = useId();
  const deadline = useId();
  const trigger = useId();
  return (
    <div className="screen pc">
      <SideNav current="모임" />
      <div className="pc-main">
        <div className="pc-content">
          <Breadcrumb.Root aria-label="현재 위치" {...zone('wide.breadcrumb')}>
            <Breadcrumb.List>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#groups">모임</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Link href="#group">주말 등산 모임</Breadcrumb.Link>
              </Breadcrumb.Item>
              <Breadcrumb.Item>
                <Breadcrumb.Page>새 정산</Breadcrumb.Page>
              </Breadcrumb.Item>
            </Breadcrumb.List>
          </Breadcrumb.Root>
          <div className="pc-head">
            <h1 {...zone('wide.breadcrumb')}>새 정산</h1>
          </div>
          <div className="pc-columns">
            <Form.Root id={form} className="pc-form" onFormSubmit={() => {}} {...zone('wide.form')}>
              <Field.Root name="name" orientation="horizontal">
                <Field.Label>모임 이름*</Field.Label>
                <Input.Root defaultValue="주말 등산 모임" />
              </Field.Root>
              <Field.Root name="total" orientation="horizontal">
                <Field.Label>전체 금액*</Field.Label>
                <Input.Group>
                  <Input.Root inputMode="numeric" defaultValue="96,000" />
                  <Input.Suffix>원</Input.Suffix>
                </Input.Group>
              </Field.Root>
              <Field.Root name="people" orientation="horizontal">
                <Field.Label>나눌 사람*</Field.Label>
                <Input.Group>
                  <Input.Root inputMode="numeric" defaultValue="4" />
                  <Input.Suffix>명</Input.Suffix>
                </Input.Group>
              </Field.Root>
              <Field.Root orientation="horizontal">
                <Field.Label id={deadline} nativeLabel={false} render={<div />}>
                  마감일
                </Field.Label>
                <Calendar.Trigger id={trigger} aria-labelledby={`${deadline} ${trigger}`}>
                  {wholeDate('2026-12-31')}
                  <CalendarIcon />
                </Calendar.Trigger>
              </Field.Root>
            </Form.Root>
            <aside>
              <div {...zone('wide.receipt')}>
                <div className="pc-section-head">
                  <h2>보내기 전 확인</h2>
                </div>
                <dl className="screen-receipt screen-sheet-receipt">
                  <dt>모임</dt>
                  <dd>주말 등산 모임</dd>
                  <dt>전체 금액</dt>
                  <dd>96,000원</dd>
                  <dt>나눌 사람</dt>
                  <dd>나 포함 4명</dd>
                  <dt>마감일</dt>
                  <dd>12월 31일 (목)</dd>
                  <dt data-total data-lead>
                    한 사람에
                  </dt>
                  <dd data-total data-lead data-strong>
                    24,000원
                  </dd>
                </dl>
              </div>
              <div {...zone('wide.action')}>
                {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox.Root is the control. */}
                <label className="screen-agree">
                  <Checkbox.Root checked={agreed} onCheckedChange={setAgreed}>
                    <Checkbox.Indicator />
                  </Checkbox.Root>
                  <span>
                    받는 분에게 내 이름과 받을 계좌가 보여요. <strong>동의해요</strong>
                  </span>
                </label>
                <Form.Actions>
                  <Button.Root variant="soft" tone="neutral">
                    취소
                  </Button.Root>
                  <Button.Root type="submit" form={form} disabled={!agreed} focusableWhenDisabled>
                    {agreed ? '보내기' : '동의하면 보낼 수 있어요'}
                  </Button.Root>
                </Form.Actions>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Wide: Story = {
  name: '넓은 화면',
  parameters: { screenshot: { width: 1280, height: 3633 } },
  render: () => (
    <GrammarPage page={wide}>
      <Spread index={0}>
        <Frame {...desktop} marks="under" label={wide.spreads[0].title}>
          <HistoryScreen />
        </Frame>
      </Spread>
      <Spread index={1}>
        <Frame {...desktop} label={wide.spreads[1].title}>
          <NewSettlementScreen />
        </Frame>
      </Spread>
      <MappingAndSizes />
    </GrammarPage>
  ),
};
