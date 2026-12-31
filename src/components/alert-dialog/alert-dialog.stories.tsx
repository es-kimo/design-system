import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef } from 'react';
import { Button } from '../button';
import { AlertDialog } from '.';

const meta = {
  title: 'AlertDialog',
  component: AlertDialog.Root,
} satisfies Meta<typeof AlertDialog.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

function Example() {
  const cancel = useRef<HTMLButtonElement>(null);
  return (
    <AlertDialog.Root defaultOpen>
      <AlertDialog.Trigger render={<Button.Root variant="soft" tone="neutral" />}>
        정산 지우기
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        {/* The title asks and the buttons answer. Focus starts on the one that destroys nothing. */}
        <AlertDialog.Popup initialFocus={cancel}>
          <AlertDialog.Title>이 정산을 지울까요?</AlertDialog.Title>
          <AlertDialog.Description>
            받은 48,000원의 기록도 함께 사라져요. 지운 뒤에는 되돌릴 수 없어요.
          </AlertDialog.Description>
          <div
            style={{
              display: 'grid',
              gridAutoFlow: 'column',
              gridAutoColumns: '1fr',
              gap: 8,
              marginTop: 20,
            }}
          >
            <AlertDialog.Close ref={cancel} render={<Button.Root variant="soft" tone="neutral" />}>
              취소
            </AlertDialog.Close>
            <AlertDialog.Close render={<Button.Root variant="solid" tone="danger" />}>
              지우기
            </AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

export const Open: Story = { render: () => <Example /> };
