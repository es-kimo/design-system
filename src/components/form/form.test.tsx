import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { Input } from '../input';
import { Form } from '.';

function short(value: unknown) {
  return String(value).length < 2 ? 'Too short' : null;
}

test('checks a field when it is left, then on every change until it is right', async () => {
  await render(
    <Form.Root>
      <Field.Root name="name" validate={short}>
        <Field.Label>Name</Field.Label>
        <Input.Root />
        <Field.Error />
      </Field.Root>
      <button type="submit">Send</button>
    </Form.Root>,
  );
  const input = page.getByRole('textbox', { name: 'Name' });

  await userEvent.type(input, 'a');
  await expect.element(input).not.toHaveAttribute('aria-invalid');
  await userEvent.tab();
  await expect.element(input).toHaveAccessibleDescription('Too short');

  await userEvent.type(input, 'b');
  await expect.element(input).not.toHaveAttribute('aria-invalid');
  // Right again: the next mistake waits for the field to be left, like the first one.
  await userEvent.keyboard('{Backspace}');
  await expect.element(input).not.toHaveAttribute('aria-invalid');
});
