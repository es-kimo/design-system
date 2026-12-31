import type { Meta, StoryObj } from '@storybook/react-vite';
import { fireEvent, screen } from 'storybook/test';
import { BellIcon, CopyIcon, EllipsisIcon, PencilIcon, Trash2Icon } from '../../icons';
import { Button } from '../button';
import { Menu } from '../menu';
import { ContextMenu } from '.';

const meta = {
  title: 'ContextMenu',
  component: ContextMenu.Root,
} satisfies Meta<typeof ContextMenu.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const rows = [
  { name: '주말 등산 모임', amount: '+24,000원' },
  { name: '12월 독서 모임', amount: '+18,000원' },
  { name: '집들이 선물', amount: '+12,000원' },
];

const row = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  minHeight: 52,
  paddingInline: '12px 4px',
  borderBottom: '1px solid var(--ds-color-border-subtle)',
  fontSize: 'var(--ds-font-size-md)',
} as const;

const amount = {
  marginInlineStart: 'auto',
  color: 'var(--ds-color-accent-fg)',
  fontSize: 'var(--ds-font-size-lg)',
  fontWeight: 'var(--ds-font-weight-bold)',
  fontVariantNumeric: 'tabular-nums',
} as const;

/** One list of things to do, in one order: the right click and the ⋯ button both show it. */
function Actions() {
  return (
    <>
      <Menu.Item>
        <PencilIcon />
        정보 고치기
        <Menu.Shortcut>E</Menu.Shortcut>
      </Menu.Item>
      <Menu.Item>
        <CopyIcon />
        링크 복사
        <Menu.Shortcut>⌘C</Menu.Shortcut>
      </Menu.Item>
      <Menu.Item>
        <BellIcon />
        알려주기
      </Menu.Item>
      <Menu.Separator />
      <Menu.Item tone="danger">
        <Trash2Icon />
        지우기
        <Menu.Shortcut>⌫</Menu.Shortcut>
      </Menu.Item>
    </>
  );
}

/** Opened by a right click on the second row: the row keeps a face while its menu is open. */
export const Open: Story = {
  render: () => (
    <ul style={{ width: 400, margin: 12, padding: 0, listStyle: 'none' }}>
      {rows.map(({ name, amount: value }) => (
        <ContextMenu.Root key={name}>
          <ContextMenu.Trigger render={<li style={row} />}>
            <span style={{ fontWeight: 600 }}>{name}</span>
            <span style={amount}>{value}</span>
            <Menu.Root>
              <Menu.Trigger
                render={<Button.Root variant="ghost" tone="neutral" size="sm" />}
                aria-label={`${name} 메뉴`}
              >
                <EllipsisIcon />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner align="end" sideOffset={4}>
                  <Menu.Popup>
                    <Actions />
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </ContextMenu.Trigger>
          <ContextMenu.Portal>
            <ContextMenu.Positioner>
              <ContextMenu.Popup>
                <Actions />
              </ContextMenu.Popup>
            </ContextMenu.Positioner>
          </ContextMenu.Portal>
        </ContextMenu.Root>
      ))}
    </ul>
  ),
  play: async ({ canvas }) => {
    await fireEvent.contextMenu(canvas.getByText('12월 독서 모임'), { clientX: 150, clientY: 112 });
    await screen.findByRole('menu');
  },
};
