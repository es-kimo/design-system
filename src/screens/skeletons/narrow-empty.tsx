import { Button } from '../../components/button';
import { EmptyState } from '../../components/empty-state';
import { Nav } from '../../components/nav';
import { HouseIcon, ReceiptTextIcon, UserIcon, UsersIcon } from '../../icons';
import '../layout.css';

const tabs = [
  { href: '/', label: '홈', Icon: HouseIcon },
  { href: '/groups', label: '모임', Icon: UsersIcon },
  { href: '/history', label: '내역', Icon: ReceiptTextIcon },
  { href: '/me', label: '내 정보', Icon: UserIcon },
];

export function NarrowEmpty() {
  return (
    <div className="screen">
      <header className="screen-head">
        <h1>모임</h1>
      </header>
      <main className="screen-body screen-center">
        <EmptyState.Root>
          <EmptyState.Icon>
            <UsersIcon />
          </EmptyState.Icon>
          <EmptyState.Title>아직 모임이 없어요</EmptyState.Title>
          <EmptyState.Description>
            자주 정산하는 사람들을 모임으로 묶어 두면 다음부터 한 번에 나눌 수 있어요.
          </EmptyState.Description>
          <EmptyState.Actions>
            <Button.Root variant="soft">모임 만들기</Button.Root>
          </EmptyState.Actions>
        </EmptyState.Root>
      </main>
      <Nav.Root aria-label="주 메뉴" className="screen-nav">
        <Nav.List>
          {tabs.map(({ href, label, Icon }) => (
            <Nav.Item key={href}>
              <Nav.Link href={href} current={label === '모임'}>
                <Icon />
                {label}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav.List>
      </Nav.Root>
    </div>
  );
}
