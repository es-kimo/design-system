import type { Meta, StoryObj } from '@storybook/react-vite';
import { type ReactNode, useState } from 'react';
import { CircleAlertIcon } from '../../icons';
import { Alert } from '../alert';
import { Button } from '../button';
import { Field } from '../field';
import { Input } from '../input';
import { Form } from '.';

const meta = {
  title: 'Form',
  // Six forms side by side need a taller frame than the default.
  parameters: { screenshot: { width: 800, height: 760 } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Every message is ours, in our words: the fields say they are required (`aria-required`) and
 * `validate` does the checking, so the browser's own sentence never shows.
 */
function checkName(value: unknown) {
  const name = String(value).trim();
  if (name === '') return '모임 이름을 적어 주세요.';
  return name.length < 2 ? '두 글자 이상 적어 주세요.' : null;
}

function checkAmount(value: unknown) {
  return String(value).trim() === '' ? '금액을 적어 주세요.' : null;
}

interface SampleProps {
  state: string;
  name?: string;
  amount?: string;
  /** What the server said about each field. */
  errors?: Record<string, string>;
  sending?: boolean;
  children?: ReactNode;
}

/**
 * A working form: a field is checked when it is left, every field when the form is sent, and
 * sending twice is not possible while the first is on its way. The states below start from what
 * the server would answer (`errors`), so each one is a real state of the same form.
 */
function Sample({ state, name, amount, errors, sending = false, children }: SampleProps) {
  const [busy, setBusy] = useState(sending);
  return (
    <Form.Root
      aria-label={`모임 만들기 ${state}`}
      errors={errors}
      onFormSubmit={() => {
        if (busy) return;
        setBusy(true);
        setTimeout(() => setBusy(false), 900);
      }}
    >
      {children}
      <Field.Root name="name" validate={checkName}>
        <Field.Label>모임 이름*</Field.Label>
        <Input.Root aria-required defaultValue={name} />
        <Field.Error />
      </Field.Root>
      <Field.Root name="amount" validate={checkAmount}>
        <Field.Label>기본 금액*</Field.Label>
        <Input.Group>
          <Input.Root aria-required inputMode="numeric" defaultValue={amount} />
          <Input.Suffix>원</Input.Suffix>
        </Input.Group>
        <Field.Error />
      </Field.Root>
      <Form.Actions>
        <Button.Root type="submit" loading={busy}>
          만들기
        </Button.Root>
      </Form.Actions>
    </Form.Root>
  );
}

const filled = { name: '주말 등산 모임', amount: '24,000' };

export const States: Story = {
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
        gap: '40px 24px',
        alignItems: 'start',
        padding: 16,
      }}
    >
      <Sample state="Initial" />
      <Sample state="Left one field" name="산" errors={{ name: '두 글자 이상 적어 주세요.' }} />
      <Sample
        state="Sent empty"
        errors={{ name: '모임 이름을 적어 주세요.', amount: '금액을 적어 주세요.' }}
      />
      <Sample state="Sending" {...filled} sending />
      <Sample
        state="Server error"
        {...filled}
        errors={{ name: '이미 있는 이름이에요. 다른 이름으로 정해 주세요.' }}
      />
      {/* Nobody's field is wrong: the form says so on top and keeps what was written. */}
      <Sample state="Not sent" {...filled}>
        <Alert.Root tone="danger" role="alert">
          <Alert.Icon>
            <CircleAlertIcon />
          </Alert.Icon>
          <Alert.Title>만들지 못했어요. 잠시 뒤에 다시 해 주세요.</Alert.Title>
        </Alert.Root>
      </Sample>
    </div>
  ),
};
