import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckIcon } from '../../icons';
import { Table } from '../table';
import { ScrollArea } from '.';

const meta = {
  title: 'ScrollArea',
  component: ScrollArea.Root,
} satisfies Meta<typeof ScrollArea.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const banks = [
  '국민은행',
  '신한은행',
  '우리은행',
  '하나은행',
  '농협은행',
  '카카오뱅크',
  '토스뱅크',
  '케이뱅크',
  '기업은행',
  '새마을금고',
];

const box = {
  display: 'flex',
  flexDirection: 'column',
  width: 220,
  border: '1px solid var(--ds-color-border-default)',
  borderRadius: 'var(--ds-radius-lg)',
  overflow: 'hidden',
} as const;

const list = { margin: 0, padding: 4, listStyle: 'none' } as const;

const row = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: 44,
  paddingInline: 12,
  fontSize: 'var(--ds-font-size-lg)',
} as const;

const caption = {
  margin: '0 0 8px',
  color: 'var(--ds-color-fg-muted)',
  fontSize: 'var(--ds-font-size-xs)',
} as const;

/** The bar shows only while pointed at or scrolled; a screenshot has to hold it there. */
const shown = { opacity: 1 } as const;

interface BanksProps {
  label: string;
  /** Where the list has been scrolled to. */
  top?: number;
  bar?: boolean;
}

function Banks({ label, top = 0, bar = false }: BanksProps) {
  return (
    <ScrollArea.Root style={{ height: 184 }}>
      <ScrollArea.Viewport aria-label={label} data-top={top}>
        <ul style={list}>
          {banks.map((bank) => (
            <li
              key={bank}
              style={{ ...row, fontWeight: bank === '신한은행' ? 600 : undefined }}
              aria-current={bank === '신한은행' || undefined}
            >
              {bank}
              {bank === '신한은행' && (
                <CheckIcon
                  style={
                    {
                      color: 'var(--ds-color-accent-fg)',
                      '--ds-icon-stroke': 'var(--ds-stroke-mark)',
                    } as React.CSSProperties
                  }
                />
              )}
            </li>
          ))}
        </ul>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar style={bar ? shown : undefined}>
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}

const settlements = [
  ['주말 등산 모임', '4명', '12월 28일', '2명 남음', '+24,000원'],
  ['12월 독서 모임', '6명', '12월 21일', '1명 남음', '+18,000원'],
];

export const BarsAndEdges: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16, padding: 12 }}>
      {/* The line under a head is the usage's: the area only says that content went under it. */}
      <style>{`
        .story-scroll-head { border-bottom: 1px solid transparent; }
        .story-scroll-head:has(+ .ds-scroll-area[data-overflow-y-start]) {
          border-bottom-color: var(--ds-color-border-subtle);
        }
      `}</style>
      <div style={{ display: 'flex', alignItems: 'start', gap: 24 }}>
        <div>
          <p style={caption}>Resting</p>
          <div style={box}>
            <Banks label="은행" />
          </div>
        </div>
        <div>
          <p style={caption}>Hovering or scrolling</p>
          <div style={box}>
            <Banks label="은행, 막대가 보일 때" top={96} bar />
          </div>
        </div>
        <div>
          <p style={caption}>Under a head</p>
          <div style={box}>
            <div
              className="story-scroll-head"
              style={{
                padding: '12px 16px',
                fontSize: 'var(--ds-font-size-md)',
                fontWeight: 'var(--ds-font-weight-semibold)',
              }}
            >
              은행 고르기
            </div>
            <Banks label="은행 고르기" top={64} bar />
          </div>
        </div>
      </div>
      <div>
        <p style={caption}>Horizontal</p>
        <div style={{ ...box, width: 420 }}>
          <ScrollArea.Root>
            <ScrollArea.Viewport aria-label="정산 목록">
              <Table.Root aria-label="정산" style={{ minWidth: 640 }}>
                <Table.Header>
                  <Table.Row>
                    <Table.ColumnHeader style={{ width: '100%' }}>모임</Table.ColumnHeader>
                    <Table.ColumnHeader>인원</Table.ColumnHeader>
                    <Table.ColumnHeader>만든 날</Table.ColumnHeader>
                    <Table.ColumnHeader>진행</Table.ColumnHeader>
                    <Table.ColumnHeader align="end">금액</Table.ColumnHeader>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {settlements.map(([name, people, date, progress, amount]) => (
                    <Table.Row key={name}>
                      <Table.RowHeader>{name}</Table.RowHeader>
                      <Table.Cell>{people}</Table.Cell>
                      <Table.Cell>{date}</Table.Cell>
                      <Table.Cell>{progress}</Table.Cell>
                      <Table.Cell align="end">{amount}</Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </ScrollArea.Viewport>
            <ScrollArea.Scrollbar orientation="horizontal" style={shown}>
              <ScrollArea.Thumb />
            </ScrollArea.Scrollbar>
          </ScrollArea.Root>
        </div>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    // Once the text has its font, so that every run scrolls the same rows to the same place.
    await document.fonts.ready;
    for (const viewport of canvasElement.querySelectorAll<HTMLElement>('[data-top]')) {
      viewport.scrollTop = Number(viewport.dataset.top);
    }
  },
};
