import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { CheckIcon } from '../../icons';
import { Field } from '../field';
import { Combobox } from '.';

test('is named by the field label, narrows the list as it is typed in, and picks with Enter', async () => {
  await render(
    <Field.Root>
      <Field.Label>Fruit</Field.Label>
      <Combobox.Root items={['apple', 'banana', 'cherry']} autoHighlight>
        <Combobox.InputGroup size="lg">
          <Combobox.Input />
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.List>
                {(fruit: string) => (
                  <Combobox.Item key={fruit} value={fruit}>
                    {fruit}
                    <Combobox.ItemIndicator>
                      <CheckIcon />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </Field.Root>,
  );
  const input = page.getByRole('combobox', { name: 'Fruit' });

  await input.click();
  await expect.element(page.getByRole('option', { name: 'apple' })).toBeVisible();
  expect(input.element().parentElement?.dataset.size).toBe('lg');

  await userEvent.keyboard('an');
  await expect.element(page.getByRole('option', { name: 'banana' })).toBeVisible();
  await expect.element(page.getByRole('option', { name: 'apple' })).not.toBeInTheDocument();

  await userEvent.keyboard('{Enter}');
  await expect.element(input).toHaveValue('banana');
  await expect.element(page.getByRole('option', { name: 'banana' })).not.toBeInTheDocument();
});
