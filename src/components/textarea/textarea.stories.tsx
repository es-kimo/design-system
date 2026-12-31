import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../field';
import { Textarea } from '.';

const meta = { title: 'Textarea', component: Textarea.Root } satisfies Meta<typeof Textarea.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, width: 320, padding: 12 }}>
      <Textarea.Root aria-label="Default" placeholder="Default" />
      <Field.Root invalid>
        <Textarea.Root aria-label="Invalid" defaultValue="Invalid" />
      </Field.Root>
      <Textarea.Root disabled aria-label="Disabled" defaultValue="Disabled" />
      <Textarea.Root
        autoSize
        aria-label="Auto size"
        defaultValue={'Auto size\ngrows with its content\ninstead of scrolling,\nline by line.'}
      />
    </div>
  ),
};
