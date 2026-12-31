import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { Textarea } from '.';

test('is labelled by the field and announces its error while invalid', async () => {
  await render(
    <Field.Root invalid>
      <Field.Label>Message</Field.Label>
      <Textarea.Root />
      <Field.Error match>Enter a message.</Field.Error>
    </Field.Root>,
  );
  const textarea = page.getByRole('textbox', { name: 'Message' });

  expect(textarea.element().tagName).toBe('TEXTAREA');
  await expect.element(textarea).toHaveAttribute('aria-invalid', 'true');
  await expect.element(textarea).toHaveAccessibleDescription('Enter a message.');
});
