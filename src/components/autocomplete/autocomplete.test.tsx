import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { Autocomplete } from '.';

test('is named and described by its field, and the list goes away when nothing matches', async () => {
  await render(
    <Field.Root>
      <Field.Label>Group</Field.Label>
      <Autocomplete.Root items={['hiking', 'reading']}>
        <Autocomplete.InputGroup size="sm">
          <Autocomplete.Input />
        </Autocomplete.InputGroup>
        <Autocomplete.Portal>
          <Autocomplete.Positioner>
            <Autocomplete.Popup>
              <Autocomplete.List>
                {(name: string) => (
                  <Autocomplete.Item key={name} value={name}>
                    {name}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
      <Field.Description>Shown to everyone.</Field.Description>
    </Field.Root>,
  );
  const input = page.getByRole('combobox', { name: 'Group' });
  await expect.element(input).toHaveAccessibleDescription('Shown to everyone.');
  expect(input.element().parentElement?.dataset.size).toBe('sm');

  await input.click();
  await userEvent.keyboard('hi');
  await expect.element(page.getByRole('option', { name: 'hiking' })).toBeVisible();

  // The arrow keys move through the list without writing into the input.
  await userEvent.keyboard('{ArrowDown}');
  await expect.element(input).toHaveValue('hi');

  await userEvent.keyboard('x');
  await expect.element(page.getByRole('listbox')).not.toBeInTheDocument();
  await expect.element(input).toHaveValue('hix');
});
