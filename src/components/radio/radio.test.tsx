import { Fieldset } from '@base-ui/react/fieldset';
import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { Radio, RadioGroup } from '.';

test('moves the selection with arrow keys and takes its name from the fieldset legend', async () => {
  await render(
    <Field.Root name="plan">
      <Fieldset.Root render={<RadioGroup.Root defaultValue="free" />}>
        <Fieldset.Legend>Plan</Fieldset.Legend>
        {['Free', 'Pro', 'Team'].map((plan) => (
          <Field.Item key={plan}>
            <Field.Label>
              <Radio.Root value={plan.toLowerCase()}>
                <Radio.Indicator />
              </Radio.Root>
              {plan}
            </Field.Label>
          </Field.Item>
        ))}
      </Fieldset.Root>
    </Field.Root>,
  );

  await expect.element(page.getByRole('radiogroup', { name: 'Plan' })).toBeVisible();
  const free = page.getByRole('radio', { name: 'Free' });
  const pro = page.getByRole('radio', { name: 'Pro' });
  await expect.element(free).toBeChecked();

  (free.element() as HTMLElement).focus();
  await userEvent.keyboard('{ArrowDown}');

  await expect.element(pro).toBeChecked();
  await expect.element(pro).toHaveFocus();
  await expect.element(free).not.toBeChecked();
});
