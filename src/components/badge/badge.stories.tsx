import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '.';

const meta = { title: 'Badge', component: Badge.Root } satisfies Meta<typeof Badge.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const variants = ['soft', 'solid'] as const;
const sizes = ['sm', 'md', 'lg'] as const;
const labels = {
  neutral: '정산 끝',
  accent: '받는 중',
  danger: '오늘 마감',
  success: '모두 보냄',
  warning: '하루 남음',
} as const;
const row = { display: 'flex', alignItems: 'center', gap: 8, padding: 12 };

export const TonesAndSizes: Story = {
  render: () => (
    <>
      {variants.map((variant) => (
        <div key={variant} style={row}>
          {Object.entries(labels).map(([tone, label]) => (
            <Badge.Root key={tone} variant={variant} tone={tone as keyof typeof labels}>
              {label}
            </Badge.Root>
          ))}
        </div>
      ))}
      <div style={row}>
        {sizes.map((size) => (
          <Badge.Root key={size} size={size} tone="accent">
            받는 중
          </Badge.Root>
        ))}
      </div>
    </>
  ),
};
