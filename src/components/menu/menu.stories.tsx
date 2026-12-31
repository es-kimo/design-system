import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  BellIcon,
  CheckIcon,
  ChevronDownIcon,
  EllipsisIcon,
  LinkIcon,
  Trash2Icon,
  UsersIcon,
} from '../../icons';
import { Button } from '../button';
import { Menu } from '.';

const meta = { title: 'Menu', component: Menu.Root } satisfies Meta<typeof Menu.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The ⋯ in the head of a screen: as large as a finger. */
const iconButton = {
  width: 44,
  '--ds-button-height': '44px',
  '--ds-button-padding': 0,
  '--ds-button-icon-size': 'var(--ds-size-icon-lg)',
} as React.CSSProperties;

const head = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: 52,
  paddingInline: '12px 4px',
  borderBottom: '1px solid var(--ds-color-border-subtle)',
  fontSize: 'var(--ds-font-size-lg)',
  fontWeight: 'var(--ds-font-weight-semibold)',
} as const;

const reason = {
  display: 'block',
  color: 'var(--ds-color-fg-subtle)',
  fontSize: 'var(--ds-font-size-xs)',
} as const;

const orders = ['최신순', '금액 큰 순', '이름순'];

export const Open: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 48, padding: 12 }}>
      <div style={{ ...head, width: 320 }}>
        주말 등산 모임
        {/* Not modal, so that both menus stay open side by side. */}
        <Menu.Root defaultOpen modal={false}>
          <Menu.Trigger
            render={<Button.Root variant="ghost" tone="neutral" style={iconButton} />}
            aria-label="모임 메뉴"
          >
            <EllipsisIcon />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner align="end" sideOffset={4}>
              <Menu.Popup>
                <Menu.Item>
                  <UsersIcon />
                  멤버 초대
                </Menu.Item>
                <Menu.Item>
                  <LinkIcon />
                  링크 복사
                </Menu.Item>
                <Menu.CheckboxItem defaultChecked>
                  <BellIcon />
                  알림 받기
                  <Menu.CheckboxItemIndicator>
                    <CheckIcon />
                  </Menu.CheckboxItemIndicator>
                </Menu.CheckboxItem>
                {/* A row that cannot be pressed stays, and says when it can. */}
                <Menu.Item disabled>
                  <BellIcon />
                  <span>
                    다시 알리기
                    <span style={reason}>내일 다시 보낼 수 있어요.</span>
                  </span>
                </Menu.Item>
                <Menu.Separator />
                <Menu.Item tone="danger">
                  <Trash2Icon />
                  모임 지우기
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
      <Menu.Root defaultOpen modal={false}>
        <Menu.Trigger render={<Button.Root variant="soft" tone="neutral" size="sm" />}>
          최신순
          <ChevronDownIcon />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="start" sideOffset={4}>
            <Menu.Popup>
              <Menu.Group>
                <Menu.GroupLabel>정렬</Menu.GroupLabel>
                <Menu.RadioGroup defaultValue={orders[0]}>
                  {orders.map((order) => (
                    <Menu.RadioItem key={order} value={order}>
                      {order}
                      <Menu.RadioItemIndicator>
                        <CheckIcon />
                      </Menu.RadioItemIndicator>
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioGroup>
              </Menu.Group>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  ),
};
