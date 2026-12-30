import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../input';
import { Field } from '.';

const meta = { title: 'Field', component: Field.Root } satisfies Meta<typeof Field.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, width: 320, padding: 12 }}>
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Input.Root placeholder="you@example.com" />
        <Field.Description>We only use this to sign you in.</Field.Description>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>Email</Field.Label>
        <Input.Root defaultValue="you@example" />
        <Field.Error match>Enter a valid email address.</Field.Error>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>Email</Field.Label>
        <Input.Root defaultValue="you@example.com" />
      </Field.Root>
    </div>
  ),
};
