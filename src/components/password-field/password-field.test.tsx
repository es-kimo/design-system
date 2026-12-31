import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { PasswordField } from '.';

test('reveals the password without losing the value, the caret or the focus, and draws the state it is in', async () => {
  await render(
    <Field.Root>
      <Field.Label>Password</Field.Label>
      <PasswordField.Root>
        <PasswordField.Group>
          <PasswordField.Input />
          <PasswordField.Toggle aria-label="Show password">
            <PasswordField.ToggleIndicator match="on" />
            <PasswordField.ToggleIndicator match="off" />
          </PasswordField.Toggle>
        </PasswordField.Group>
      </PasswordField.Root>
    </Field.Root>,
  );
  const input = page.getByLabelText('Password', { exact: true });
  const toggle = page.getByRole('button', { name: 'Show password' });
  const icons = () => [...toggle.element().querySelectorAll('svg')].map((svg) => svg.innerHTML);

  await input.fill('moim2026');
  await expect.element(input).toHaveAttribute('type', 'password');
  await expect.element(toggle).toHaveAttribute('aria-pressed', 'false');
  const [hidden, ...none] = icons();
  expect(none).toEqual([]);

  // `fill` leaves the caret wherever the browser puts it, so place it before asking that it stays.
  (input.element() as HTMLInputElement).setSelectionRange(4, 4);
  await toggle.click();
  await expect.element(input).toHaveAttribute('type', 'text');
  await expect.element(input).toHaveValue('moim2026');
  await expect.element(input).toHaveFocus();
  await expect.element(toggle).toHaveAttribute('aria-pressed', 'true');
  expect(icons()).toHaveLength(1);
  expect(icons()).not.toEqual([hidden]);

  await userEvent.keyboard('!');
  await expect.element(input).toHaveValue('moim!2026');
});
