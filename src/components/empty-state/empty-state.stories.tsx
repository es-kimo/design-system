import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircleAlertIcon, InboxIcon, PlusIcon } from '../../icons';
import { Button } from '../button';
import { EmptyState } from '.';

const meta = { title: 'EmptyState', component: EmptyState.Root } satisfies Meta<
  typeof EmptyState.Root
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <EmptyState.Root>
      <EmptyState.Icon>
        <InboxIcon />
      </EmptyState.Icon>
      <EmptyState.Title render={(props) => <h2 {...props} />}>아직 모임이 없어요</EmptyState.Title>
      <EmptyState.Description>
        자주 정산하는 사람들을 모임으로 묶어 두면 다음부터 한 번에 나눌 수 있어요.
      </EmptyState.Description>
      <EmptyState.Actions>
        <Button.Root variant="soft">
          <PlusIcon />
          모임 만들기
        </Button.Root>
      </EmptyState.Actions>
    </EmptyState.Root>
  ),
};

export const ErrorTone: Story = {
  render: () => (
    <EmptyState.Root tone="danger">
      <EmptyState.Icon>
        <CircleAlertIcon />
      </EmptyState.Icon>
      <EmptyState.Title render={(props) => <h2 {...props} />}>
        모임을 불러오지 못했어요
      </EmptyState.Title>
      <EmptyState.Description>연결 상태를 확인하고 다시 시도해 주세요.</EmptyState.Description>
      <EmptyState.Actions>
        <Button.Root variant="soft" tone="neutral">
          다시 시도
        </Button.Root>
      </EmptyState.Actions>
    </EmptyState.Root>
  ),
};
