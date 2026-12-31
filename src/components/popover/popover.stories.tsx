import type { Meta, StoryObj } from '@storybook/react-vite';
import { InfoIcon, XIcon } from '../../icons';
import { Button } from '../button';
import { Popover } from '.';

const meta = { title: 'Popover', component: Popover.Root } satisfies Meta<typeof Popover.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const row = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: 320,
  paddingBlock: 10,
  borderBottom: '1px solid var(--ds-color-border-subtle)',
  fontSize: 'var(--ds-font-size-md)',
} as const;

const infoButton = {
  width: 32,
  marginBlock: -4,
  '--ds-button-height': '32px',
  '--ds-button-padding': 0,
} as React.CSSProperties;

function Fee({ side, close }: { side: 'top' | 'bottom'; close?: boolean }) {
  return (
    <div style={row}>
      <span
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          color: 'var(--ds-color-fg-muted)',
        }}
      >
        보내는 수수료
        <Popover.Root defaultOpen>
          <Popover.Trigger
            render={<Button.Root variant="ghost" tone="neutral" style={infoButton} />}
            aria-label="보내는 수수료 설명"
          >
            <InfoIcon />
          </Popover.Trigger>
          <Popover.Portal>
            {/* Ten pixels from the button to the box, the arrow included. */}
            <Popover.Positioner side={side} sideOffset={10}>
              <Popover.Popup>
                <Popover.Arrow />
                <Popover.Title>보내는 수수료</Popover.Title>
                <Popover.Description>
                  같은 은행끼리는 무료예요. 다른 은행으로 보낼 때는 한 번에 500원이 들어요.
                </Popover.Description>
                {close && (
                  <Popover.Close aria-label="닫기">
                    <XIcon />
                  </Popover.Close>
                )}
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </span>
      <span style={{ fontWeight: 'var(--ds-font-weight-medium)' }}>무료</span>
    </div>
  );
}

export const Open: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 48, height: 320, padding: 12 }}>
      <Fee side="bottom" />
      <Fee side="top" close />
    </div>
  ),
};
