import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Popover } from '.';

test('opens from the trigger, is named by its title, and returns focus on Escape', async () => {
  await render(
    <Popover.Root>
      <Popover.Trigger>About the fee</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner>
          <Popover.Popup>
            <Popover.Title>Fee</Popover.Title>
            <Popover.Description>Free between the same bank.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>,
  );
  const trigger = page.getByRole('button', { name: 'About the fee' });
  const popover = page.getByRole('dialog', { name: 'Fee' });

  await trigger.click();
  await expect.element(popover).toBeVisible();
  await expect.element(popover).toHaveAccessibleDescription('Free between the same bank.');

  await userEvent.keyboard('{Escape}');
  await expect.element(popover).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});
