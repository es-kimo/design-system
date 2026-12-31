import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { Input } from '.';

test('pressing the unit focuses the input, which reads the unit as its description, not its name', async () => {
  await render(
    <Field.Root>
      <Field.Label>Amount</Field.Label>
      <Input.Group>
        <Input.Root defaultValue="24,000" />
        <Input.Suffix>won</Input.Suffix>
        <Input.Action aria-label="Clear">x</Input.Action>
      </Input.Group>
      <Field.Description>Filled in for you next time.</Field.Description>
    </Field.Root>,
  );
  const input = page.getByRole('textbox', { name: 'Amount', exact: true });

  await page.getByText('won').click();
  await expect.element(input).toHaveFocus();
  await expect.element(input).toHaveAccessibleDescription('won Filled in for you next time.');

  await page.getByRole('button', { name: 'Clear' }).click();
  await expect.element(input).not.toHaveFocus();
});
