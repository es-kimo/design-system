import type { ReactNode } from 'react';
import { Tabs } from '../components/tabs';
import { ChevronLeftIcon, ChevronRightIcon, ListFilterIcon } from '../icons';
import { BottomNav, IconButton } from './parts';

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

const filterButton = (
  <IconButton label="조건 걸러 보기">
    <ListFilterIcon />
  </IconButton>
);

/**
 * A long list on a narrow screen, read by date. Two stories draw it: on its own, and behind the
 * sheet that chooses its period (which then puts its own trigger at the end of the head).
 */
export function HistoryScreen({
  filter = filterButton,
  children,
}: {
  filter?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="screen">
      <header className="screen-head">
        <h1>내역</h1>
        {filter}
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
      {children}
    </div>
  );
}
