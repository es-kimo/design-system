import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Toggle, ToggleGroup } from '.';

test('the group hands its size to the toggles, and a toggle may still set its own', async () => {
  await render(
    <ToggleGroup.Root size="sm" aria-label="Period" defaultValue={['1']}>
      <Toggle.Root value="1">1 month</Toggle.Root>
      <Toggle.Root value="3" size="lg">
        3 months
      </Toggle.Root>
    </ToggleGroup.Root>,
  );
  const one = page.getByRole('button', { name: '1 month' });
  const three = page.getByRole('button', { name: '3 months' });

  await expect.element(page.getByRole('group')).toHaveAttribute('data-size', 'sm');
  await expect.element(one).toHaveAttribute('data-size', 'sm');
  await expect.element(three).toHaveAttribute('data-size', 'lg');

  await expect.element(one).toHaveAttribute('aria-pressed', 'true');
  await userEvent.click(three);
  await expect.element(three).toHaveAttribute('aria-pressed', 'true');
  await expect.element(one).toHaveAttribute('aria-pressed', 'false');
});
