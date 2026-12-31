import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  EllipsisIcon,
  InboxIcon,
  PlusIcon,
} from '../../icons';
import { Badge } from '../badge';
import { Button } from '../button';
import { EmptyState } from '../empty-state';
import { Pagination } from '../pagination';
import { pageCells } from '../pagination/page-cells';
import { Skeleton } from '../skeleton';
import { Table } from '.';

const meta = {
  title: 'Table',
  component: Table.Root,
} satisfies Meta<typeof Table.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const rows = [
  {
    name: '주말 등산 모임',
    people: '4명',
    date: '12월 28일',
    progress: '2명 남음',
    amount: '+24,000원',
  },
  {
    name: '12월 독서 모임과 송년회를 겸한 저녁 식사, 그리고 2차로 간 보드게임 카페',
    people: '6명',
    date: '12월 21일',
    progress: '1명 남음',
    amount: '+18,000원',
  },
  {
    name: '팀 점심',
    tag: '오늘 마감',
    people: '5명',
    date: '12월 30일',
    progress: '3명 보냄',
    amount: '-9,500원',
  },
];

function Head() {
  return (
    <Table.Header>
      <Table.Row>
        {/* Without rows there is no name cell to take the width, so the head says it. */}
        <Table.ColumnHeader style={{ width: '100%' }}>모임</Table.ColumnHeader>
        <Table.ColumnHeader>인원</Table.ColumnHeader>
        <Table.ColumnHeader sort="none">
          <Table.SortTrigger>
            만든 날
            <ChevronsUpDownIcon />
          </Table.SortTrigger>
        </Table.ColumnHeader>
        <Table.ColumnHeader>진행</Table.ColumnHeader>
        <Table.ColumnHeader sort="descending" align="end">
          <Table.SortTrigger>
            금액
            <ChevronDownIcon />
          </Table.SortTrigger>
        </Table.ColumnHeader>
        <Table.ColumnHeader>
          <span style={hidden}>할 일</span>
        </Table.ColumnHeader>
      </Table.Row>
    </Table.Header>
  );
}

const hidden: React.CSSProperties = {
  position: 'absolute',
  width: 1,
  height: 1,
  overflow: 'hidden',
  clipPath: 'inset(50%)',
};
const actions = { display: 'inline-flex', alignItems: 'center', gap: 4 };
const under = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: 16,
  color: 'var(--ds-color-fg-muted)',
  fontFamily: 'var(--ds-font-family-sans)',
  fontSize: 'var(--ds-font-size-xs)',
};
const skeletonWidth = (value: string) => ({ '--ds-skeleton-width': value }) as React.CSSProperties;

export const Rows: Story = {
  render: () => (
    <div style={{ padding: 24 }}>
      <Table.Root aria-label="진행 중인 정산">
        <Head />
        <Table.Body>
          {rows.map(({ name, tag, people, date, progress, amount }) => (
            <Table.Row key={name}>
              <Table.RowHeader>
                <Table.RowTrigger render={<a href="#detail" />}>{name}</Table.RowTrigger>
                {tag && <Badge.Root tone="danger">{tag}</Badge.Root>}
              </Table.RowHeader>
              <Table.Cell>{people}</Table.Cell>
              <Table.Cell>{date}</Table.Cell>
              <Table.Cell>{progress}</Table.Cell>
              <Table.Cell numeric tone={amount.startsWith('+') ? 'accent' : 'neutral'}>
                {amount}
              </Table.Cell>
              <Table.Cell align="end">
                <span style={actions}>
                  {amount.startsWith('+') && (
                    <Button.Root variant="soft" size="sm">
                      알려주기
                    </Button.Root>
                  )}
                  <Button.Root
                    variant="ghost"
                    tone="neutral"
                    size="sm"
                    aria-label={`${name} 더보기`}
                  >
                    <EllipsisIcon />
                  </Button.Root>
                </span>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      <div style={under}>
        모두 20건 가운데 1–7
        <Pagination.Root aria-label="쪽 이동" size="sm">
          <Pagination.List>
            <Pagination.Item>
              <Pagination.Previous href="#0" aria-label="이전 쪽" disabled>
                <ChevronLeftIcon />
              </Pagination.Previous>
            </Pagination.Item>
            {pageCells(1, 3).map((cell) => (
              <Pagination.Item key={cell}>
                {typeof cell === 'number' ? (
                  <Pagination.Link href={`#${cell}`} current={cell === 1}>
                    {cell}
                  </Pagination.Link>
                ) : (
                  <Pagination.Ellipsis />
                )}
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Next href="#2" aria-label="다음 쪽">
                <ChevronRightIcon />
              </Pagination.Next>
            </Pagination.Item>
          </Pagination.List>
        </Pagination.Root>
      </div>
    </div>
  ),
};

const waiting = [
  ['46%', '2em', '4.5em', '4em', '5em'],
  ['34%', '2em', '4.5em', '4em', '4.5em'],
  ['52%', '2em', '4.5em', '4em', '4em'],
];

/** While it loads and when it is empty, the head stays: only what is under it changes. */
export const LoadingAndEmpty: Story = {
  parameters: { screenshot: { width: 800, height: 640 } },
  render: () => (
    <div style={{ display: 'grid', gap: 32, padding: 24 }}>
      <Table.Root aria-label="진행 중인 정산" aria-busy>
        <Head />
        <Table.Body>
          {waiting.map(([name, people, date, progress, amount]) => (
            <Table.Row key={name}>
              <Table.RowHeader>
                <Skeleton.Root variant="text" style={skeletonWidth(name)} />
              </Table.RowHeader>
              {[people, date, progress].map((width, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: the columns never reorder.
                <Table.Cell key={index}>
                  <Skeleton.Root variant="text" style={skeletonWidth(width)} />
                </Table.Cell>
              ))}
              <Table.Cell numeric>
                <Skeleton.Root variant="text" style={skeletonWidth(amount)} />
              </Table.Cell>
              <Table.Cell />
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      <div>
        <Table.Root aria-label="끝난 정산">
          <Head />
        </Table.Root>
        <EmptyState.Root>
          <EmptyState.Icon>
            <InboxIcon />
          </EmptyState.Icon>
          <EmptyState.Title>아직 정산이 없어요</EmptyState.Title>
          <EmptyState.Description>
            함께 쓴 돈을 적으면 한 사람이 낼 돈을 나눠 드려요.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button.Root variant="soft" size="sm">
              <PlusIcon />새 정산
            </Button.Root>
          </EmptyState.Actions>
        </EmptyState.Root>
      </div>
    </div>
  ),
};
