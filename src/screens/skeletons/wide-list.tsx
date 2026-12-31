import { useState } from 'react';
import { Button } from '../../components/button';
import { Input } from '../../components/input';
import { Nav } from '../../components/nav';
import { Separator } from '../../components/separator';
import { Table } from '../../components/table';
import { Toggle, ToggleGroup } from '../../components/toggle';
import { Toolbar } from '../../components/toolbar';
import { HouseIcon, PlusIcon, ReceiptTextIcon, SearchIcon } from '../../icons';
import '../layout.css';
import { WideDetail } from './wide-detail';

const rows = [
  { date: '12월 30일', name: '팀 점심', who: '이도윤에게', kind: '보냄', amount: '-9,500원' },
  { date: '12월 28일', name: '주말 등산 모임', who: '박서연', kind: '받음', amount: '+24,000원' },
];

export function WideList() {
  const [filter, setFilter] = useState(['전체']);
  const [detail, setDetail] = useState(false);
  return (
    <div className="screen pc">
      <Nav.Root aria-label="주 메뉴" orientation="vertical">
        <Nav.Title>정산</Nav.Title>
        <Nav.List>
          <Nav.Item>
            <Nav.Link href="/">
              <HouseIcon />홈
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/history" current>
              <ReceiptTextIcon />
              내역
            </Nav.Link>
          </Nav.Item>
        </Nav.List>
      </Nav.Root>
      <main className="pc-main">
        <div className="pc-content">
          <header className="pc-head">
            <h1>내역</h1>
            <Button.Root size="sm">
              <PlusIcon />새 정산
            </Button.Root>
          </header>
          <div className="pc-summary">
            <div>
              <p className="screen-label">이번 달 받을 돈</p>
              <p className="screen-figure">42,000원</p>
              <div className="screen-summary-foot">세 명이 아직 안 보냈어요.</div>
            </div>
            <Separator.Root orientation="vertical" />
            <div>
              <p className="screen-label">이번 달 보낼 돈</p>
              <p className="screen-figure">9,500원</p>
              <div className="screen-summary-foot">오늘 마감이 한 건 있어요.</div>
            </div>
          </div>
          <section className="pc-section">
            <Toolbar.Root aria-label="내역 도구" className="pc-tools">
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
              <ToggleGroup.Root
                size="sm"
                aria-label="구분"
                value={filter}
                onValueChange={setFilter}
              >
                <Toolbar.Button render={<Toggle.Root value="전체" />}>전체</Toolbar.Button>
                <Toolbar.Button render={<Toggle.Root value="받음" />}>받음</Toolbar.Button>
                <Toolbar.Button render={<Toggle.Root value="보냄" />}>보냄</Toolbar.Button>
              </ToggleGroup.Root>
            </Toolbar.Root>
            <Table.Root aria-label="이번 달 내역">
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
                {rows
                  .filter(({ kind }) => filter.includes('전체') || filter.includes(kind))
                  .map(({ date, name, who, kind, amount }) => (
                    <Table.Row key={name}>
                      <Table.Cell>{date}</Table.Cell>
                      <Table.RowHeader>
                        <Table.RowTrigger onClick={() => setDetail(true)}>{name}</Table.RowTrigger>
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
      </main>
      <WideDetail open={detail} onOpenChange={setDetail} />
    </div>
  );
}
