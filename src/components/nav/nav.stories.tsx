import type { Meta, StoryObj } from '@storybook/react-vite';
import { HouseIcon, InfoIcon, ReceiptTextIcon, SendIcon, UserIcon, UsersIcon } from '../../icons';
import { Badge } from '../badge';
import { Nav } from '.';

const meta = { title: 'Nav', component: Nav.Root } satisfies Meta<typeof Nav.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { href: '#home', label: '홈', Icon: HouseIcon },
  { href: '#groups', label: '모임', Icon: UsersIcon },
  { href: '#history', label: '내역', Icon: ReceiptTextIcon },
  { href: '#me', label: '내 정보', Icon: UserIcon },
];

/** The left of a wide screen: the product, the screens, then a named group. */
export const Vertical: Story = {
  args: { 'aria-label': '주 메뉴' },
  render: () => (
    <div style={{ height: '100dvh' }}>
      <Nav.Root aria-label="주 메뉴" orientation="vertical">
        <Nav.Title>정산</Nav.Title>
        <Nav.List>
          {items.map(({ href, label, Icon }) => (
            <Nav.Item key={href}>
              <Nav.Link href={href} current={label === '홈'}>
                <Icon />
                {label}
                {label === '내역' && (
                  <Badge.Root variant="solid" tone="accent" size="sm">
                    3
                  </Badge.Root>
                )}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav.List>
        <Nav.Label id="nav-more">더 보기</Nav.Label>
        <Nav.List aria-labelledby="nav-more">
          <Nav.Item>
            <Nav.Link href="#sent">
              <SendIcon />
              보낸 요청
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="#help">
              <InfoIcon />
              도움말
            </Nav.Link>
          </Nav.Item>
        </Nav.List>
      </Nav.Root>
    </div>
  ),
};

/** The foot of a narrow screen: the same items in the same order. */
export const Horizontal: Story = {
  args: { 'aria-label': '주 메뉴' },
  parameters: { screenshot: { width: 390, height: 120 } },
  render: () => (
    <Nav.Root aria-label="주 메뉴">
      <Nav.List>
        {items.map(({ href, label, Icon }) => (
          <Nav.Item key={href}>
            <Nav.Link href={href} current={label === '홈'}>
              <Icon />
              {label}
            </Nav.Link>
          </Nav.Item>
        ))}
      </Nav.List>
    </Nav.Root>
  ),
};
