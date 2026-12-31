import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from '../field';
import { PasswordField } from '.';

const meta = {
  title: 'PasswordField',
  component: PasswordField.Root,
} satisfies Meta<typeof PasswordField.Root>;
export default meta;
type Story = StoryObj<typeof meta>;

/** The icon draws the state; the name says what pressing does. */
function Toggle() {
  return (
    <PasswordField.Toggle
      render={(props, state) => (
        <button {...props} aria-label={state.revealed ? '암호 가리기' : '암호 보기'} />
      )}
    >
      <PasswordField.ToggleIndicator match="on" />
      <PasswordField.ToggleIndicator match="off" />
    </PasswordField.Toggle>
  );
}

const sizes = ['sm', 'md', 'lg'] as const;

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'start', gap: 24, padding: 12 }}>
      <div style={{ display: 'grid', gap: 12, width: 240 }}>
        {sizes.map((size) => (
          <PasswordField.Root key={size}>
            <PasswordField.Group size={size}>
              <PasswordField.Input
                aria-label={`입장 암호 ${size}`}
                autoComplete="current-password"
                defaultValue="moim2026"
              />
              <Toggle />
            </PasswordField.Group>
          </PasswordField.Root>
        ))}
        <PasswordField.Root disabled>
          <PasswordField.Group>
            <PasswordField.Input
              aria-label="입장 암호 disabled"
              autoComplete="current-password"
              defaultValue="moim2026"
            />
            <Toggle />
          </PasswordField.Group>
        </PasswordField.Root>
      </div>
      <div style={{ display: 'grid', gap: 24, width: 320 }}>
        <Field.Root>
          <Field.Label>입장 암호</Field.Label>
          <PasswordField.Root defaultRevealed>
            <PasswordField.Group>
              <PasswordField.Input autoComplete="new-password" defaultValue="moim2026" />
              <Toggle />
            </PasswordField.Group>
          </PasswordField.Root>
          <Field.Description>영문과 숫자를 섞어 8자 이상.</Field.Description>
        </Field.Root>
        <Field.Root invalid>
          <Field.Label>입장 암호</Field.Label>
          <PasswordField.Root>
            <PasswordField.Group>
              <PasswordField.Input autoComplete="new-password" defaultValue="moim" />
              <Toggle />
            </PasswordField.Group>
          </PasswordField.Root>
          <Field.Error match>8자 이상으로 정해 주세요.</Field.Error>
        </Field.Root>
        <Field.Root>
          <Field.Label>입장 암호</Field.Label>
          <PasswordField.Root>
            <PasswordField.Group>
              <PasswordField.Input autoComplete="new-password" placeholder="암호를 정해 주세요" />
              <Toggle />
            </PasswordField.Group>
          </PasswordField.Root>
        </Field.Root>
      </div>
    </div>
  ),
};
