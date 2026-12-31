import type { Meta, StoryObj } from '@storybook/react-vite';
import { Progress } from '.';

const meta = { title: 'Progress', component: Progress.Root } satisfies Meta<typeof Progress.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const sizes = ['sm', 'md', 'lg'] as const;
const people = { style: 'unit', unit: 'percent' } as const;

export const SizesAndStates: Story = {
  args: { value: 50 },
  render: () => (
    <div style={{ display: 'grid', gap: 24, width: 320, padding: 16 }}>
      {sizes.map((size, index) => (
        <Progress.Root key={size} size={size} value={(index + 1) * 25} format={people}>
          <Progress.Label>보낸 사람 {size}</Progress.Label>
          <Progress.Value />
          <Progress.Track>
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
      ))}
      <Progress.Root value={100} format={people}>
        <Progress.Label>모두 보냈어요</Progress.Label>
        <Progress.Value />
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
      <Progress.Root value={2} max={4} aria-label="보낸 사람">
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>
    </div>
  ),
};
