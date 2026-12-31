import type { Meta, StoryObj } from '@storybook/react-vite';
import { PlusIcon } from '../../icons';
import { Button } from '.';

const meta = { title: 'Button', component: Button.Root } satisfies Meta<typeof Button.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const variants = ['solid', 'soft', 'outline', 'ghost'] as const;
const tones = ['accent', 'neutral', 'danger', 'success', 'warning'] as const;
const row = { display: 'flex', alignItems: 'center', gap: 12, padding: 12 };

export const Variants: Story = {
  render: () => (
    <>
      {variants.map((variant) => (
        <div key={variant} style={row}>
          {tones.map((tone) => (
            <Button.Root key={tone} variant={variant} tone={tone}>
              {tone}
            </Button.Root>
          ))}
        </div>
      ))}
    </>
  ),
};

export const SizesAndStates: Story = {
  render: () => (
    <>
      <div style={row}>
        <Button.Root size="sm">Small</Button.Root>
        <Button.Root size="md">Medium</Button.Root>
        <Button.Root size="lg">Large</Button.Root>
        <Button.Root>
          <PlusIcon />
          모임 만들기
        </Button.Root>
        <Button.Root aria-label="모임 만들기" variant="soft" tone="neutral">
          <PlusIcon />
        </Button.Root>
      </div>
      <div style={row}>
        <Button.Root disabled>Disabled</Button.Root>
        <Button.Root disabled variant="soft" tone="neutral">
          Disabled
        </Button.Root>
        <Button.Root disabled variant="outline" tone="neutral">
          Disabled
        </Button.Root>
        <Button.Root loading>Loading</Button.Root>
        <Button.Root loading variant="soft" tone="neutral">
          Loading
        </Button.Root>
      </div>
    </>
  ),
};
