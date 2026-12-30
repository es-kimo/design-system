import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button';
import { Dialog } from '.';

const meta = { title: 'Dialog', component: Dialog.Root } satisfies Meta<typeof Dialog.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  render: () => (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger render={<Button.Root variant="outline" tone="neutral" />}>
        Delete project
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Delete project?</Dialog.Title>
          <Dialog.Description>
            This removes the project and all of its data. This action cannot be undone.
          </Dialog.Description>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 24 }}>
            <Dialog.Close render={<Button.Root variant="ghost" tone="neutral" />}>
              Cancel
            </Dialog.Close>
            <Dialog.Close render={<Button.Root tone="danger" />}>Delete</Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  ),
};
