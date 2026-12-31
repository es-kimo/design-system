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
    title: '기본 설정을 적용했어요',
    description: '새 정산은 모임 설정을 그대로 따라가요.',
  },
  {
    tone: 'accent',
    icon: <InfoIcon />,
    title: '정산 요청을 보냈어요',
    description: '세 명이 모두 보내면 알려드릴게요.',
  },
  {
    // Appears in response to a failed action, so it is announced: the consumer picks the role.
    tone: 'danger',
    icon: <CircleAlertIcon />,
    title: '금액을 다시 확인해 주세요',
    description: '나눈 금액을 더하면 전체 금액과 달라요.',
    role: 'alert',
  },
  {
    tone: 'success',
    icon: <CircleCheckIcon />,
    title: '모두 보냈어요',
    description: '받은 돈 96,000원을 내역에 정리해 뒀어요.',
  },
  {
    tone: 'warning',
    icon: <TriangleAlertIcon />,
    title: '마감이 하루 남았어요',
    description: '아직 두 명이 보내지 않았어요.',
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
