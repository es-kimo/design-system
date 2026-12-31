import type { Meta, StoryObj } from '@storybook/react-vite';
import { CopyIcon, Trash2Icon } from '../../icons';
import { Button } from '../button';
import { Tooltip } from '.';

const meta = { title: 'Tooltip', component: Tooltip.Root } satisfies Meta<typeof Tooltip.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const iconButton = { aspectRatio: 1, '--ds-button-padding': 0 } as React.CSSProperties;

interface ExampleProps {
  /** Names the button. The tooltip only repeats it for people who hover or focus: touch never shows it. */
  label: string;
  side: 'top' | 'bottom';
  children: React.ReactNode;
}

function Example({ label, side, children }: ExampleProps) {
  return (
    // One `Provider` each: tooltips that share a provider close each other, and both stay open here.
    <Tooltip.Provider>
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger
          render={<Button.Root variant="outline" tone="neutral" style={iconButton} />}
          aria-label={label}
        >
          {children}
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner side={side} sideOffset={8}>
            <Tooltip.Popup>
              <Tooltip.Arrow />
              {label}
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}

export const Open: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 48, padding: '64px 48px' }}>
      <Example label="Copy link" side="top">
        <CopyIcon />
      </Example>
      <Example label="Delete" side="bottom">
        <Trash2Icon />
      </Example>
    </div>
  ),
};
