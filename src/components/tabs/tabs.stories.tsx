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
