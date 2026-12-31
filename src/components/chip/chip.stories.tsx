import type { Meta, StoryObj } from '@storybook/react-vite';
import type * as React from 'react';
import { useState } from 'react';
import { XIcon } from '../../icons';
import { Avatar } from '../avatar';
import { Chip } from '.';

const meta = { title: 'Chip', component: Chip.Root } satisfies Meta<typeof Chip.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const name = { color: 'var(--ds-color-fg-muted)', fontSize: 12, fontWeight: 600 };
const grid = {
  display: 'grid',
  gridTemplateColumns: '88px 1fr',
  alignItems: 'center',
  gap: '12px 16px',
  padding: 16,
};
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 } as const;
/** A text link after the chips: never a filled button. */
const clear = {
  padding: 0,
  border: 0,
  background: 'none',
  color: 'var(--ds-color-fg-muted)',
  font: 'inherit',
  fontSize: 14,
  cursor: 'pointer',
  whiteSpace: 'nowrap',
} as const;

function Removable({
  children,
  action = '지우기',
  ...props
}: Chip.RootProps & { children: string; action?: string }) {
  return (
    <Chip.Root {...props}>
      <Chip.Label>{children}</Chip.Label>
      <Chip.Remove aria-label={`${children} ${action}`}>
        <XIcon />
      </Chip.Remove>
    </Chip.Root>
  );
}

function Person({ name: person }: { name: string }) {
  return (
    <Chip.Root>
      <Avatar.Root>
        <Avatar.Fallback>{person.slice(-2)}</Avatar.Fallback>
      </Avatar.Root>
      <Chip.Label>{person}</Chip.Label>
      <Chip.Remove aria-label={`${person} 빼기`}>
        <XIcon />
      </Chip.Remove>
    </Chip.Root>
  );
}

const kinds = ['전체', '받음', '보냄', '끝남'] as const;

export const States: Story = {
  render: () => (
    <div style={grid}>
      <span style={name}>default</span>
      <div style={row}>
        <Removable>받음</Removable>
        <Removable>12월</Removable>
        <Removable>주말 등산 모임</Removable>
        <button type="button" style={clear}>
          모두 지우기
        </button>
      </div>
      <span style={name}>avatar</span>
      <div style={row}>
        <Person name="김민지" />
        <Person name="박서연" />
      </div>
      <span style={name}>md · sm</span>
      <div style={row}>
        <Removable>받음</Removable>
        <Removable size="sm">받음</Removable>
      </div>
      <span style={name}>disabled</span>
      <div style={row}>
        <Chip.Root disabled>
          <Chip.Label>받음</Chip.Label>
        </Chip.Root>
        <Chip.Root disabled>
          <Chip.Label>12월</Chip.Label>
        </Chip.Root>
        <Chip.Toggle disabled>보냄</Chip.Toggle>
      </div>
      <span style={name}>toggle</span>
      <div style={row}>
        {kinds.map((kind) => (
          <Chip.Toggle key={kind} defaultPressed={kind === '받음'}>
            {kind}
          </Chip.Toggle>
        ))}
        <Chip.Toggle size="sm">보냄</Chip.Toggle>
        <Chip.Toggle size="sm" defaultPressed>
          받음
        </Chip.Toggle>
      </div>
      <span style={name}>long</span>
      <div style={row}>
        <Removable>2026년 겨울 주말 등산 모임 뒤풀이 정산</Removable>
      </div>
    </div>
  ),
};

const people = ['김민지', '박서연', '최민준', '정하린', '이도윤'];
const frame = {
  boxSizing: 'border-box',
  padding: 16,
  border: '1px solid var(--ds-color-border-subtle)',
} as const;
/** One line that is pushed sideways, and an X as tall as the chip: a thumb needs the room. */
const narrow = {
  display: 'flex',
  gap: 8,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  '--ds-chip-remove-size': 'var(--ds-space-8)',
} as React.CSSProperties;

function Picked({ style }: { style: React.CSSProperties }) {
  const [picked, setPicked] = useState(people);
  return (
    <div style={style}>
      {picked.map((person) => (
        <Chip.Root key={person}>
          <Chip.Label>{person}</Chip.Label>
          <Chip.Remove
            aria-label={`${person} 빼기`}
            onClick={() => setPicked(picked.filter((other) => other !== person))}
          >
            <XIcon />
          </Chip.Remove>
        </Chip.Root>
      ))}
      {picked.length > 1 && (
        <button type="button" style={clear} onClick={() => setPicked([])}>
          모두 지우기
        </button>
      )}
    </div>
  );
}

/** The chip is the same; whoever uses it decides between one line and several. */
export const NarrowAndWide: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start', padding: 16 }}>
      <span style={name}>narrow</span>
      <div style={{ ...frame, width: 320 }}>
        <Picked style={narrow} />
      </div>
      <span style={name}>wide</span>
      <div style={{ ...frame, width: 440 }}>
        <Picked style={row} />
      </div>
    </div>
  ),
};
