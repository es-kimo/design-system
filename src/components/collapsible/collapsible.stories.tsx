import type { Meta, StoryObj } from '@storybook/react-vite';
import { type CSSProperties, useId, useState } from 'react';
import { ChevronDownIcon } from '../../icons';
import { Switch } from '../switch';
import { Collapsible } from '.';

const meta = {
  title: 'Collapsible',
  component: Collapsible.Root,
} satisfies Meta<typeof Collapsible.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  ['입장료', '12,000원'],
  ['점심', '48,000원'],
  ['간식', '9,000원'],
  ['주차', '6,000원'],
  ['기름값', '15,000원'],
  ['커피', '6,000원'],
] as const;

const column: CSSProperties = { width: 224, fontSize: 15, lineHeight: 1.5 };
const line: CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  margin: 0,
  padding: '6px 0',
};
const name: CSSProperties = { color: 'var(--ds-color-fg-muted)' };
const amount: CSSProperties = { margin: 0, fontWeight: 500, fontVariantNumeric: 'tabular-nums' };
const total: CSSProperties = {
  ...line,
  marginTop: 6,
  paddingTop: 12,
  borderTop: '1px solid var(--ds-color-border-default)',
};
/** The text of the trigger starts where the rows start. */
const pulled = {
  '--ds-collapsible-trigger-offset': 'var(--ds-collapsible-trigger-padding)',
} as CSSProperties;

function Lines({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return rows.map(([label, value]) => (
    <div key={label} style={line}>
      <dt style={name}>{label}</dt>
      <dd style={amount}>{value}</dd>
    </div>
  ));
}

/** The trigger counts what is hidden, and says "접기" once it is all there. The sum never folds. */
function Receipt({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={column}>
      <dl style={{ margin: 0 }}>
        <Lines rows={items.slice(0, 3)} />
      </dl>
      <Collapsible.Root open={open} onOpenChange={setOpen} style={pulled}>
        <Collapsible.Panel render={<dl style={{ margin: 0 }} />}>
          <Lines rows={items.slice(3)} />
        </Collapsible.Panel>
        <Collapsible.Trigger>
          {open ? '접기' : '내역 3건 더 보기'}
          <ChevronDownIcon />
        </Collapsible.Trigger>
      </Collapsible.Root>
      <dl style={{ margin: 0 }}>
        <div style={total}>
          <dt style={name}>합계</dt>
          <dd style={{ ...amount, fontWeight: 700 }}>96,000원</dd>
        </div>
      </dl>
    </div>
  );
}

function Setting({ title, on }: { title: string; on?: boolean }) {
  const id = useId();
  return (
    <div style={{ ...line, alignItems: 'center', padding: '8px 0' }}>
      <label htmlFor={id}>{title}</label>
      <Switch.Root id={id} defaultChecked={on}>
        <Switch.Thumb />
      </Switch.Root>
    </div>
  );
}

export const ClosedOpenAndSettings: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 40, padding: 16 }}>
      <Receipt />
      <Receipt defaultOpen />
      <div style={column}>
        <Setting title="정산 알림" on />
        <Collapsible.Root defaultOpen style={pulled}>
          <Collapsible.Trigger>
            자세한 설정
            <ChevronDownIcon />
          </Collapsible.Trigger>
          <Collapsible.Panel>
            <Setting title="마감 하루 전 알림" on />
            <Setting title="밤에는 조용히" />
          </Collapsible.Panel>
        </Collapsible.Root>
      </div>
    </div>
  ),
};
