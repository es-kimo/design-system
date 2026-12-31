import type { Meta, StoryObj } from '@storybook/react-vite';
import { EllipsisIcon } from '../../icons';
import { Menu } from '../menu';
import { Breadcrumb } from '.';

const meta = { title: 'Breadcrumb' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/** Steps above the screen are links; the last one is the screen itself. */
function Trail({ steps }: { steps: string[] }) {
  return (
    <Breadcrumb.Root aria-label="현재 위치">
      <Breadcrumb.List>
        {steps.map((step, index) => (
          <Breadcrumb.Item key={step}>
            {index < steps.length - 1 ? (
              <Breadcrumb.Link href="#up">{step}</Breadcrumb.Link>
            ) : (
              <Breadcrumb.Page>{step}</Breadcrumb.Page>
            )}
          </Breadcrumb.Item>
        ))}
      </Breadcrumb.List>
    </Breadcrumb.Root>
  );
}

const title = {
  margin: '8px 0 0',
  fontFamily: 'var(--ds-font-family-sans)',
  fontSize: 'var(--ds-font-size-3xl)',
  fontWeight: 'var(--ds-font-weight-bold)',
  lineHeight: 'var(--ds-font-leading-snug)',
  letterSpacing: 'var(--ds-font-tracking-tight)',
} as const;

export const Trails: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 28, padding: 16 }}>
      <Trail steps={['모임', '주말 등산 모임', '정보 고치기']} />
      <Trail steps={['내역', '2026년 12월']} />
      <Breadcrumb.Root aria-label="현재 위치">
        <Breadcrumb.List>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="#up">모임</Breadcrumb.Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Menu.Root>
              <Menu.Trigger aria-label="접힌 단계 보기">
                <EllipsisIcon />
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner align="start" sideOffset={4}>
                  <Menu.Popup>
                    <Menu.Item>주말 등산 모임</Menu.Item>
                    <Menu.Item>정산</Menu.Item>
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Breadcrumb.Link href="#up">12월 정산</Breadcrumb.Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Breadcrumb.Page>멤버</Breadcrumb.Page>
          </Breadcrumb.Item>
        </Breadcrumb.List>
      </Breadcrumb.Root>
      <Trail steps={['모임', '2026년 봄 제주도 여행 경비 정산 모임', '정보 고치기']} />
      <div>
        <Trail steps={['모임', '주말 등산 모임', '정보 고치기']} />
        <h1 style={title}>정보 고치기</h1>
      </div>
    </div>
  ),
};
