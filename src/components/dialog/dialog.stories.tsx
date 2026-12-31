import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { Dialog } from '.';

const meta = { title: 'Dialog', component: Dialog.Root } satisfies Meta<typeof Dialog.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  render: () => (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger render={<Button.Root variant="soft" tone="neutral" />}>
        정산 지우기
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>이 정산을 지울까요?</Dialog.Title>
          <Dialog.Description>
            이미 받은 48,000원의 기록도 함께 사라져요. 지운 뒤에는 되돌릴 수 없어요.
          </Dialog.Description>
          <div
            style={{
              display: 'grid',
              gridAutoFlow: 'column',
              gridAutoColumns: '1fr',
              gap: 8,
              marginTop: 24,
            }}
          >
            <Dialog.Close render={<Button.Root variant="soft" tone="neutral" size="lg" />}>
              취소
            </Dialog.Close>
            <Dialog.Close render={<Button.Root tone="danger" size="lg" />}>지우기</Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  ),
};
