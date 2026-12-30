import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  SettingsIcon,
  TriangleAlertIcon,
} from '../../icons';
import { Alert } from '.';

const meta = { title: 'Alert', component: Alert.Root } satisfies Meta<typeof Alert.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const variants = ['soft', 'outline'] as const;
const messages = [
  {
    tone: 'neutral',
    icon: <SettingsIcon />,
    title: 'Defaults applied',
    description: 'Workspace settings are used for new projects.',
  },
  {
    tone: 'accent',
    icon: <InfoIcon />,
    title: 'A new version is available',
    description: 'Reload the page to get the latest changes.',
  },
  {
    // Appears in response to a failed action, so it is announced: the consumer picks the role.
    tone: 'danger',
    icon: <CircleAlertIcon />,
    title: 'Could not save changes',
    description: 'The server did not respond. Try again.',
    role: 'alert',
  },
  {
    tone: 'success',
    icon: <CircleCheckIcon />,
    title: 'Payment received',
    description: 'A receipt was sent to your email address.',
  },
  {
    tone: 'warning',
    icon: <TriangleAlertIcon />,
    title: 'Your trial ends in 3 days',
    description: 'Add a payment method to keep your projects.',
  },
] as const;

export const TonesAndVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: 12 }}>
      {messages.map(({ tone, icon, title, description, ...props }) =>
        variants.map((variant) => (
          <Alert.Root key={`${tone}-${variant}`} tone={tone} variant={variant} {...props}>
            <Alert.Icon>{icon}</Alert.Icon>
            <Alert.Title>{title}</Alert.Title>
            <Alert.Description>{description}</Alert.Description>
          </Alert.Root>
        )),
      )}
    </div>
  ),
};
