import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Input } from '../input';
import { Field } from '.';

test('labels the input and announces the error while invalid', async () => {
  await render(
    <Field.Root invalid>
      <Field.Label>Email</Field.Label>
      <Input.Root />
      <Field.Error match>Enter a valid email address.</Field.Error>
    </Field.Root>,
  );
  const input = page.getByRole('textbox', { name: 'Email' });

  await expect.element(input).toHaveAttribute('aria-invalid', 'true');
  await expect.element(input).toHaveAccessibleDescription('Enter a valid email address.');
});
