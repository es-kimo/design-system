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
        <Field.Label>이메일</Field.Label>
        <Input.Root placeholder="you@example.com" />
        <Field.Description>로그인할 때만 써요.</Field.Description>
      </Field.Root>
      <Field.Root invalid>
        <Field.Label>이메일</Field.Label>
        <Input.Root defaultValue="you@example" />
        <Field.Error match>이메일 주소를 다시 확인해 주세요.</Field.Error>
      </Field.Root>
      <Field.Root disabled>
        <Field.Label>이메일</Field.Label>
        <Input.Root defaultValue="you@example.com" />
      </Field.Root>
    </div>
  ),
};
