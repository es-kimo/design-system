import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { OTPField } from '.';

function Boxes() {
  return Array.from({ length: 6 }, (_, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: the boxes never change places.
    <OTPField.Input key={index} aria-label={index ? `Digit ${index + 1}` : undefined} />
  ));
}

test('takes its name, help and error from the field around it', async () => {
  await render(
    <Field.Root invalid>
      <Field.Label>Code</Field.Label>
      <OTPField.Root length={6}>
        <Boxes />
      </OTPField.Root>
      <Field.Description>Six digits</Field.Description>
      <Field.Error match>Wrong code</Field.Error>
    </Field.Root>,
  );
  const first = page.getByRole('textbox', { name: 'Code' });

  await expect.element(first).toHaveClass('ds-otp-field-input');
  await expect
    .element(page.getByRole('group', { name: 'Code' }))
    .toHaveAccessibleDescription('Six digits Wrong code');
  await expect.element(first).toHaveAttribute('data-invalid');
  await expect.element(first).toHaveAttribute('autocomplete', 'one-time-code');
  await expect.element(first).toHaveAttribute('inputmode', 'numeric');
});
