import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { Avatar } from '../avatar';
import { Skeleton } from '.';

const meta = { title: 'Skeleton', component: Skeleton.Root } satisfies Meta<typeof Skeleton.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const vars = (style: Record<`--ds-skeleton-${string}`, string>) => style as React.CSSProperties;
const width = (value: string) => vars({ '--ds-skeleton-width': value });

/* No card around it: on the canvas a loading block is told apart by its own grey, not by a box. */
const block: React.CSSProperties = {
  width: 320,
  fontSize: 'var(--ds-font-size-md)',
  lineHeight: 'var(--ds-font-leading-normal)',
  wordBreak: 'keep-all',
};
const label = { color: 'var(--ds-color-fg-muted)', fontSize: 'var(--ds-font-size-sm)' };
const figure: React.CSSProperties = {
  fontSize: 'var(--ds-font-size-4xl)',
  fontWeight: 'var(--ds-font-weight-bold)',
  fontVariantNumeric: 'tabular-nums',
  letterSpacing: 'var(--ds-font-tracking-tight)',
  lineHeight: 'var(--ds-font-leading-snug)',
};
const band = {
  height: 'var(--ds-space-2)',
  marginBlock: 'var(--ds-space-4) var(--ds-space-1)',
  background: 'var(--ds-color-bg-subtle)',
};
const row: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--ds-space-3)',
  paddingBlock: 'var(--ds-space-3)',
};
const line = { borderBottom: '1px solid var(--ds-color-border-subtle)' };
const title = {
  fontSize: 'var(--ds-font-size-lg)',
  fontWeight: 'var(--ds-font-weight-semibold)',
};
const note = { color: 'var(--ds-color-fg-subtle)', fontSize: 'var(--ds-font-size-xs)' };
const amount: React.CSSProperties = {
  color: 'var(--ds-color-accent-fg)',
  fontSize: 'var(--ds-font-size-lg)',
  fontWeight: 'var(--ds-font-weight-bold)',
  fontVariantNumeric: 'tabular-nums',
};
const face = {
  flex: 'none',
  ...vars({
    '--ds-skeleton-width': 'var(--ds-space-10)',
    '--ds-skeleton-height': 'var(--ds-space-10)',
    '--ds-skeleton-radius': 'var(--ds-radius-full)',
  }),
};

const rows = [
  { name: '박서연', short: '서연', date: '12월 28일', widths: ['40%', '25%'] },
  { name: '최하준', short: '하준', date: '12월 29일', widths: ['34%', '28%'] },
  { name: '정유나', short: '유나', date: '12월 29일', widths: ['44%', '22%'] },
];

/**
 * The frame (the label, the band, the lines) is drawn for real and only the content waits. A text
 * skeleton is one line of the text it stands for, so nothing below moves when the content arrives.
 * The region announces that it is loading; the skeletons inside stay silent.
 */
export const Composition: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 48, padding: 24 }}>
      <section aria-label="보낸 사람" aria-busy="true" style={block}>
        <div style={label}>보낸 사람</div>
        <div style={figure}>
          <Skeleton.Root variant="text" style={width('calc(var(--ds-space-10) * 4)')} />
        </div>
        <div style={label}>
          <Skeleton.Root variant="text" style={width('62%')} />
        </div>
        <div style={band} />
        {rows.map(({ name, widths }, index) => (
          <div key={name} style={{ ...row, ...(index < rows.length - 1 && line) }}>
            <Skeleton.Root style={face} />
            <div style={{ flex: 1 }}>
              <div style={title}>
                <Skeleton.Root variant="text" style={width(widths[0] as string)} />
              </div>
              <div style={note}>
                <Skeleton.Root variant="text" style={width(widths[1] as string)} />
              </div>
            </div>
            <div style={amount}>
              <Skeleton.Root
                variant="text"
                style={width('calc(var(--ds-space-16) + var(--ds-space-2))')}
              />
            </div>
          </div>
        ))}
      </section>
      <section aria-label="보낸 사람, 불러온 뒤" style={block}>
        <div style={label}>보낸 사람</div>
        <div style={figure}>
          3<span style={{ color: 'var(--ds-color-fg-subtle)' }}> / 5명</span>
        </div>
        <div style={label}>두 명이 아직 보내지 않았어요.</div>
        <div style={band} />
        {rows.map(({ name, short, date }, index) => (
          <div key={name} style={{ ...row, ...(index < rows.length - 1 && line) }}>
            <Avatar.Root>
              <Avatar.Fallback aria-hidden>{short}</Avatar.Fallback>
            </Avatar.Root>
            <div style={{ flex: 1 }}>
              <div style={title}>{name}</div>
              <div style={note}>{date}</div>
            </div>
            <div style={amount}>+24,000원</div>
          </div>
        ))}
      </section>
    </div>
  ),
};
