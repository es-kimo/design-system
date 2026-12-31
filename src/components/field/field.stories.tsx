import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from '../input';
import { Switch } from '../switch';
import { Textarea } from '../textarea';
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

/** The editing form of a wide screen: labels in a column of their own, help under the control. */
export const Horizontal: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, width: 584, padding: 12 }}>
      <Field.Root orientation="horizontal">
        <Field.Label>모임 이름*</Field.Label>
        <Input.Root required defaultValue="주말 등산 모임" />
        <Field.Description>정산을 받는 사람에게 보여요.</Field.Description>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <Field.Label>기본 금액</Field.Label>
        <Input.Group>
          <Input.Root inputMode="numeric" defaultValue="24,000" />
          <Input.Suffix>원</Input.Suffix>
        </Input.Group>
        <Field.Description>새 정산을 만들 때 미리 채워져요.</Field.Description>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <Field.Label>소개(선택)</Field.Label>
        <Textarea.Root defaultValue="토요일 아침마다 산에 가요." />
      </Field.Root>
      <Field.Root orientation="horizontal" invalid>
        <Field.Label>모임 이름*</Field.Label>
        <Input.Root required defaultValue="산" />
        <Field.Error match>두 글자 이상 적어 주세요.</Field.Error>
      </Field.Root>
      <Field.Root orientation="horizontal">
        <Field.Label>마감 알림</Field.Label>
        <Switch.Root defaultChecked>
          <Switch.Thumb />
        </Switch.Root>
      </Field.Root>
    </div>
  ),
};
