import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { Skeleton } from '.';

const meta = { title: 'Skeleton', component: Skeleton.Root } satisfies Meta<typeof Skeleton.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const vars = (style: Record<`--ds-skeleton-${string}`, string>) => style as React.CSSProperties;

const card: React.CSSProperties = {
  display: 'grid',
  gap: 'var(--ds-space-4)',
  width: 320,
  padding: 'var(--ds-space-4)',
  border: '1px solid var(--ds-color-border-default)',
  borderRadius: 'var(--ds-radius-lg)',
  background: 'var(--ds-color-bg-surface)',
  fontSize: 'var(--ds-font-size-sm)',
  lineHeight: 'var(--ds-font-leading-normal)',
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
    <div style={{ display: 'flex', alignItems: 'start', gap: 24, padding: 24 }}>
      <section aria-label="Profile" aria-busy="true" style={card}>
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
      <section aria-label="Profile, loaded" style={card}>
        <div style={header}>
          <span
            style={{
              flex: 'none',
              width: 'var(--ds-space-10)',
              height: 'var(--ds-space-10)',
              borderRadius: 'var(--ds-radius-full)',
              background: 'var(--ds-color-accent-subtle)',
            }}
          />
          <div style={{ flex: 1 }}>
            <div>Ada Lovelace</div>
            <div style={{ color: 'var(--ds-color-fg-muted)' }}>Mathematician</div>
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
          The text variant takes up exactly one line of the surrounding text, so nothing moves when
          the real content replaces it.
        </div>
      </section>
    </div>
  ),
};
