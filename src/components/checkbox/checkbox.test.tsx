import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { Checkbox, CheckboxGroup } from '.';

test('toggles from its field label and receives the invalid state', async () => {
  await render(
    <Field.Root invalid>
      <Field.Label>
        <Checkbox.Root>
          <Checkbox.Indicator />
        </Checkbox.Root>
        Accept terms
      </Field.Label>
      <Field.Error match>You must accept the terms.</Field.Error>
    </Field.Root>,
  );
  const checkbox = page.getByRole('checkbox', { name: 'Accept terms' });

  await expect.element(checkbox).toHaveAttribute('aria-invalid', 'true');
  await expect.element(checkbox).toHaveAttribute('data-invalid');
  await expect.element(checkbox).toHaveAccessibleDescription('You must accept the terms.');

  await page.getByText('Accept terms').click();
  await expect.element(checkbox).toBeChecked();
});

test('shows the dash instead of the check while indeterminate', async () => {
  await render(
    <Checkbox.Root indeterminate aria-label="Select all">
      <Checkbox.Indicator />
    </Checkbox.Root>,
  );
  const checkbox = page.getByRole('checkbox', { name: 'Select all' });

  await expect.element(checkbox).toHaveAttribute('aria-checked', 'mixed');
  const icon = (name: string) =>
    checkbox.element().querySelector<SVGElement>(`.ds-checkbox-${name}`);
  await expect.element(icon('minus')).toBeVisible();
  await expect.element(icon('check')).not.toBeVisible();
});

test('the parent checks every child, and is mixed while only some are checked', async () => {
  await render(
    <CheckboxGroup.Root aria-label="Terms" allValues={['service', 'privacy']}>
      <Checkbox.Root parent aria-label="All">
        <Checkbox.Indicator />
      </Checkbox.Root>
      <Checkbox.Root value="service" aria-label="Service">
        <Checkbox.Indicator />
      </Checkbox.Root>
      <Checkbox.Root value="privacy" aria-label="Privacy">
        <Checkbox.Indicator />
      </Checkbox.Root>
    </CheckboxGroup.Root>,
  );
  const all = page.getByRole('checkbox', { name: 'All' });
  const service = page.getByRole('checkbox', { name: 'Service' });

  await all.click();
  await expect.element(service).toBeChecked();
  await expect.element(page.getByRole('checkbox', { name: 'Privacy' })).toBeChecked();

  await service.click();
  await expect.element(all).toHaveAttribute('aria-checked', 'mixed');
  await expect.element(page.getByRole('group')).toHaveClass('ds-checkbox-group');
});
