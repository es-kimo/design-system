import type { Meta, StoryObj } from '@storybook/react-vite';
import { XIcon } from '../../icons';
import { Button } from '../button';
import { Field } from '../field';
import { Input } from '../input';
import { Sheet } from '.';

const meta = {
  title: 'Sheet',
  component: Sheet.Root,
  parameters: { screenshot: { width: 390, height: 844 } },
} satisfies Meta<typeof Sheet.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Bottom: Story = {
  render: () => (
    <Sheet.Root defaultOpen>
      <Sheet.Trigger render={<Button.Root variant="soft" tone="neutral" />}>보내기</Sheet.Trigger>
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup>
            <Sheet.Content>
              <Sheet.Title>이대로 보낼까요?</Sheet.Title>
              <Sheet.Description>보낸 뒤에도 마감 전까지는 고칠 수 있어요.</Sheet.Description>
              <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
                <Sheet.Close
                  render={<Button.Root variant="soft" tone="neutral" size="lg" />}
                  style={{ flex: 1 }}
                >
                  고치기
                </Sheet.Close>
                <Sheet.Close render={<Button.Root size="lg" />} style={{ flex: 2 }}>
                  보내기
                </Sheet.Close>
              </div>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
  ),
};

/** From the side on a wide screen: the head and the foot stay, and only the body scrolls. */
export const Right: Story = {
  parameters: { screenshot: { width: 1280, height: 800 } },
  render: () => (
    <Sheet.Root defaultOpen swipeDirection="right">
      <Sheet.Trigger render={<Button.Root variant="soft" tone="neutral" />}>
        멤버 초대
      </Sheet.Trigger>
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup>
            <Sheet.Content>
              <Sheet.Header>
                <Sheet.Title>멤버 초대</Sheet.Title>
                <Sheet.Close
                  render={<Button.Root variant="ghost" tone="neutral" size="sm" />}
                  aria-label="닫기"
                >
                  <XIcon />
                </Sheet.Close>
              </Sheet.Header>
              <Sheet.Body>
                <Sheet.Description>
                  초대받은 분은 링크를 누르면 바로 모임에 들어와요.
                </Sheet.Description>
                <Field.Root style={{ marginTop: 24 }}>
                  <Field.Label>이메일</Field.Label>
                  <Input.Root type="email" placeholder="name@example.com" />
                  <Field.Description>한 번에 한 명씩 초대할 수 있어요.</Field.Description>
                </Field.Root>
              </Sheet.Body>
              <Sheet.Footer>
                <Sheet.Close render={<Button.Root variant="soft" tone="neutral" />}>
                  취소
                </Sheet.Close>
                <Sheet.Close render={<Button.Root />}>초대 보내기</Sheet.Close>
              </Sheet.Footer>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>
  ),
};
