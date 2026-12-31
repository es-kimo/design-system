import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { Skeleton } from '.';

const meta = { title: 'Skeleton', component: Skeleton.Root } satisfies Meta<typeof Skeleton.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const vars = (style: Record<`--ds-skeleton-${string}`, string>) => style as React.CSSProperties;

/* No card around it: on the canvas a loading block is told apart by its own grey, not by a box. */
const block: React.CSSProperties = {
  display: 'grid',
  gap: 'var(--ds-space-4)',
  width: 320,
  fontSize: 'var(--ds-font-size-sm)',
  lineHeight: 'var(--ds-font-leading-normal)',
  wordBreak: 'keep-all',
};
const header: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--ds-space-3)',
};
const avatar = {
  flex: 'none',
  ...vars({
    '--ds-skeleton-width': 'var(--ds-space-10)',
    '--ds-skeleton-height': 'var(--ds-space-10)',
    '--ds-skeleton-radius': 'var(--ds-radius-full)',
  }),
};

/** The region announces that it is loading; the skeletons inside stay silent. */
export const Composition: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 48, padding: 24 }}>
      <section aria-label="모임" aria-busy="true" style={block}>
        <div style={header}>
          <Skeleton.Root style={avatar} />
          <div style={{ flex: 1 }}>
            <Skeleton.Root variant="text" style={vars({ '--ds-skeleton-width': '50%' })} />
            <Skeleton.Root variant="text" style={vars({ '--ds-skeleton-width': '30%' })} />
          </div>
        </div>
        <Skeleton.Root style={vars({ '--ds-skeleton-height': '8rem' })} />
        <div>
          <Skeleton.Root variant="text" />
          <Skeleton.Root variant="text" />
          <Skeleton.Root variant="text" style={vars({ '--ds-skeleton-width': '60%' })} />
        </div>
      </section>
      <section aria-label="모임, 불러온 뒤" style={block}>
        <div style={header}>
          <span
            style={{
              flex: 'none',
              width: 'var(--ds-space-10)',
              height: 'var(--ds-space-10)',
              borderRadius: 'var(--ds-radius-full)',
              background: 'var(--ds-color-bg-muted)',
            }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 'var(--ds-font-weight-semibold)' }}>주말 등산 모임</div>
            <div style={{ color: 'var(--ds-color-fg-muted)' }}>4명 · 12월 28일</div>
          </div>
        </div>
        <div
          style={{
            height: '8rem',
            borderRadius: 'var(--ds-radius-md)',
            background: 'var(--ds-color-bg-subtle)',
          }}
        />
        <div>
          글자 자리는 둘레 글의 한 줄과 높이가 같아요. 그래서 불러온 내용으로 바뀌어도 아래에 있는
          것들이 밀리지 않고 제자리를 지켜요.
        </div>
      </section>
    </div>
  ),
};
