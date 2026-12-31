import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { CheckIcon, ChevronDownIcon } from '../../icons';
import { Field } from '../field';
import { Select } from '.';

test('is named by the field label and changes its value from the keyboard', async () => {
  await render(
    <Field.Root>
      <Field.Label>Fruit</Field.Label>
      <Select.Root defaultValue="apple">
        <Select.Trigger size="lg">
          <Select.Value />
          <Select.Icon>
            <ChevronDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner>
            <Select.Popup>
              <Select.List>
                {['apple', 'banana', 'cherry'].map((fruit) => (
                  <Select.Item key={fruit} value={fruit}>
                    <Select.ItemText>{fruit}</Select.ItemText>
                    <Select.ItemIndicator>
                      <CheckIcon />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Field.Root>,
  );
  const trigger = page.getByRole('combobox', { name: 'Fruit' });

  await expect.element(trigger).toHaveAttribute('data-size', 'lg');
  await expect.element(trigger).toHaveTextContent('apple');

  trigger.element().focus();
  await userEvent.keyboard('{Enter}');
  await expect.element(page.getByRole('option', { name: 'banana' })).toBeVisible();

  await userEvent.keyboard('{ArrowDown}{Enter}');
  await expect.element(trigger).toHaveTextContent('banana');
  await expect.element(trigger).toHaveFocus();
});
