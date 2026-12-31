import type { Meta, StoryObj } from '@storybook/react-vite';
import { Spinner } from '.';

const meta = { title: 'Spinner', component: Spinner.Root } satisfies Meta<typeof Spinner.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const sizes = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl'] as const;
const tones = ['neutral', 'accent', 'danger', 'success', 'warning'] as const;
const row = { display: 'flex', alignItems: 'center', gap: 24, padding: 12 };

export const SizesAndTones: Story = {
  render: () => (
    <>
      <div style={row}>
        {sizes.map((size) => (
          <span key={size} style={{ fontSize: `var(--ds-font-size-${size})` }}>
            <Spinner.Root /> {size}
          </span>
        ))}
      </div>
      <div style={row}>
        {tones.map((tone) => (
          <span key={tone} style={{ color: `var(--ds-color-${tone}-fg)` }}>
            <Spinner.Root /> {tone}
          </span>
        ))}
        <span style={{ color: 'var(--ds-color-fg-muted)' }}>
          <Spinner.Root aria-label="불러오는 중" /> labelled
        </span>
      </div>
    </>
  ),
};
