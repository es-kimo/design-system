import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { MinusIcon, PlusIcon } from '../../icons';
import { Field } from '../field';
import { NumberField } from '.';

test('is named by the field label, steps by button and arrow key, and stops at the maximum', async () => {
  await render(
    <Field.Root>
      <Field.Label>People</Field.Label>
      <NumberField.Root defaultValue={2} min={2} max={4}>
        <NumberField.Group>
          <NumberField.Decrement aria-label="One fewer">
            <MinusIcon />
          </NumberField.Decrement>
          <NumberField.Input />
          <NumberField.Increment aria-label="One more">
            <PlusIcon />
          </NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>
    </Field.Root>,
  );
  const input = page.getByRole('textbox', { name: 'People' });
  const more = page.getByRole('button', { name: 'One more' });

  await expect.element(page.getByRole('button', { name: 'One fewer' })).toBeDisabled();

  await more.click();
  await expect.element(input).toHaveValue('3');

  await input.click();
  await userEvent.keyboard('{ArrowUp}');
  await expect.element(input).toHaveValue('4');
  await expect.element(more).toBeDisabled();
});
