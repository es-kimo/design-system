import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { Field } from '../field';
import { OTPField } from '.';

const meta = { title: 'OTPField', component: OTPField.Root } satisfies Meta<typeof OTPField.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

const order = ['첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째'];
const help = '010-1234-5678로 보낸 숫자 여섯 자리예요.';
const under: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  color: 'var(--ds-color-fg-muted)',
  fontSize: 13,
};
const link: CSSProperties = {
  padding: 0,
  border: 0,
  background: 'none',
  color: 'inherit',
  font: 'inherit',
  letterSpacing: 'inherit',
  textDecoration: 'underline',
  textUnderlineOffset: 4,
  cursor: 'pointer',
};

function Code({
  state,
  value,
  invalid,
  disabled,
  children,
}: {
  state: string;
  value?: string;
  invalid?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <Field.Root invalid={invalid} disabled={disabled}>
      <Field.Label>인증번호 {state}</Field.Label>
      <OTPField.Root length={6} defaultValue={value}>
        {order.map((nth, index) => (
          // The first box is named by the label; the others say which one they are.
          <OTPField.Input key={nth} aria-label={index ? `${nth} 숫자` : undefined} />
        ))}
      </OTPField.Root>
      {children}
    </Field.Root>
  );
}

export const States: Story = {
  args: { length: 6 },
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 328px)',
        gap: '28px 48px',
        alignItems: 'start',
        padding: 16,
      }}
    >
      <Code state="Empty">
        <Field.Description>{help}</Field.Description>
      </Code>
      <Code state="Partial" value="482">
        <Field.Description>{help}</Field.Description>
      </Code>
      <Code state="Complete" value="482913">
        <Field.Description>{help}</Field.Description>
      </Code>
      <Code state="Invalid" value="482913" invalid>
        <Field.Error match>번호가 맞지 않아요. 다시 적어 주세요.</Field.Error>
      </Code>
      <Code state="Disabled" value="482913" disabled>
        <Field.Description>시간이 지났어요. 번호를 다시 받아 주세요.</Field.Description>
      </Code>
      {/* The time left and the way to a new code go under the boxes, not beside the label. */}
      <Code state="With timer" value="482">
        <Field.Description>{help}</Field.Description>
        <div style={under}>
          <span>
            남은 시간{' '}
            <span
              style={{
                color: 'var(--ds-color-fg-default)',
                fontWeight: 600,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              2:48
            </span>
          </span>
          <button type="button" style={link}>
            다시 받기
          </button>
        </div>
      </Code>
    </div>
  ),
};
