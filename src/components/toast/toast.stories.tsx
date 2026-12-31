import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef } from 'react';
import { CircleCheckIcon, XIcon } from '../../icons';
import { Toast } from '.';

const meta = { title: 'Toast' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

function List() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <CircleCheckIcon />
        <Toast.Title />
        {toast.actionProps && <Toast.Action />}
        <Toast.Close aria-label="닫기">
          <XIcon />
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}

/** Toasts are kept open (`timeout: 0`) so the screenshot always finds them. */
function Stack() {
  const { add } = Toast.useToastManager();
  const added = useRef(false);
  useEffect(() => {
    if (added.current) return;
    added.current = true;
    add({ title: '정산을 지웠어요', timeout: 0, actionProps: { children: '되돌리기' } });
    add({ title: '링크를 복사했어요', timeout: 0 });
  }, [add]);
  return null;
}

export const Open: Story = {
  render: () => (
    <Toast.Provider>
      <Stack />
      <Toast.Portal>
        <Toast.Viewport>
          <List />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  ),
};
