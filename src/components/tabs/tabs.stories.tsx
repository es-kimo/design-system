import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from '.';

const meta = { title: 'Tabs', component: Tabs.Root } satisfies Meta<typeof Tabs.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const sizes = ['sm', 'md', 'lg'] as const;

export const SizesAndStates: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, padding: 16 }}>
      {sizes.map((size) => (
        <Tabs.Root key={size} defaultValue="all">
          <Tabs.List size={size}>
            <Tabs.Tab value="all">전체 4</Tabs.Tab>
            <Tabs.Tab value="in">받을 돈 2</Tabs.Tab>
            <Tabs.Tab value="out">보낼 돈 1</Tabs.Tab>
            <Tabs.Tab value="done" disabled>
              끝난 정산 0
            </Tabs.Tab>
            <Tabs.Indicator />
          </Tabs.List>
          <Tabs.Panel value="all" style={{ paddingBlock: 12 }}>
            진행 중인 정산을 모두 보여줘요.
          </Tabs.Panel>
          <Tabs.Panel value="in" style={{ paddingBlock: 12 }}>
            받을 돈만 보여줘요.
          </Tabs.Panel>
          <Tabs.Panel value="out" style={{ paddingBlock: 12 }}>
            보낼 돈만 보여줘요.
          </Tabs.Panel>
        </Tabs.Root>
      ))}
    </div>
  ),
};

const settings = [
  ['profile', '프로필', '이름과 사진을 바꿔요.'],
  ['alerts', '알림', '정산 요청과 마감을 언제 알릴지 정해요.'],
  ['account', '계정', '로그인 방법과 계좌를 관리해요.'],
  ['groups', '모임', '들어가 있는 모임을 정리해요.'],
] as const;

const many = [
  '전체 12',
  '받을 돈 5',
  '보낼 돈 3',
  '끝난 정산 4',
  '지운 정산',
  '보관한 정산',
  '초대받은 모임',
  '나간 모임',
];

/** Vertical tabs are for a wide screen. More tabs than fit slide sideways instead of wrapping. */
export const VerticalAndOverflow: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 32, padding: 16 }}>
      <Tabs.Root orientation="vertical" defaultValue="alerts">
        <Tabs.List style={{ width: 176 }}>
          {settings.map(([value, name]) => (
            <Tabs.Tab key={value} value={value}>
              {name}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator />
        </Tabs.List>
        {settings.map(([value, , text]) => (
          <Tabs.Panel key={value} value={value} style={{ paddingBlock: 12 }}>
            {text}
          </Tabs.Panel>
        ))}
      </Tabs.Root>
      <Tabs.Root defaultValue={many[0]} style={{ width: 420 }}>
        <Tabs.List>
          {many.map((name) => (
            <Tabs.Tab key={name} value={name}>
              {name}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator />
        </Tabs.List>
        {many.map((name) => (
          <Tabs.Panel key={name} value={name} style={{ paddingBlock: 12 }}>
            {name}만 보여줘요.
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </div>
  ),
};
