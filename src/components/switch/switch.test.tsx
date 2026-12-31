import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { Switch } from '.';

test('is named by its field label and toggles with Space', async () => {
  await render(
    <Field.Root>
      <Field.Label>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
        Notifications
      </Field.Label>
    </Field.Root>,
  );
  const control = page.getByRole('switch', { name: 'Notifications' });

  await expect.element(control).not.toBeChecked();

  await userEvent.tab();
  await expect.element(control).toHaveFocus();
  await userEvent.keyboard(' ');
  await expect.element(control).toBeChecked();
});
