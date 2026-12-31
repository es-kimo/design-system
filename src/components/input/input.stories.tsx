import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '.';

const meta = { title: 'Input', component: Input.Root } satisfies Meta<typeof Input.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, width: 320, padding: 12 }}>
      <Input.Root size="sm" aria-label="모임 이름 sm" placeholder="모임 이름 sm" />
      <Input.Root size="md" aria-label="모임 이름 md" placeholder="모임 이름 md" />
      <Input.Root size="lg" aria-label="모임 이름 lg" defaultValue="주말 등산 모임 lg" />
      <Input.Root disabled aria-label="모임 이름 disabled" defaultValue="주말 등산 모임 disabled" />
    </div>
  ),
};
