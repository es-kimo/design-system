import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '.';

const meta = { title: 'Input', component: Input.Root } satisfies Meta<typeof Input.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, width: 320, padding: 12 }}>
      <Input.Root size="sm" aria-label="Small" placeholder="Small" />
      <Input.Root size="md" aria-label="Medium" placeholder="Medium" />
      <Input.Root size="lg" aria-label="Large" placeholder="Large" />
      <Input.Root disabled aria-label="Disabled" placeholder="Disabled" />
    </div>
  ),
};
