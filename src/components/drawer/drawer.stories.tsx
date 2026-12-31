import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { Drawer } from '.';

const meta = {
  title: 'Drawer',
  component: Drawer.Root,
  parameters: { screenshot: { width: 390, height: 844 } },
} satisfies Meta<typeof Drawer.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  render: () => (
    <Drawer.Root defaultOpen>
      <Drawer.Trigger render={<Button.Root variant="soft" tone="neutral" />}>보내기</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Content>
              <Drawer.Title>이대로 보낼까요?</Drawer.Title>
              <Drawer.Description>보낸 뒤에도 마감 전까지는 고칠 수 있어요.</Drawer.Description>
              <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
                <Drawer.Close
                  render={<Button.Root variant="soft" tone="neutral" size="lg" />}
                  style={{ flex: 1 }}
                >
                  고치기
                </Drawer.Close>
                <Drawer.Close render={<Button.Root size="lg" />} style={{ flex: 2 }}>
                  보내기
                </Drawer.Close>
              </div>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  ),
};
