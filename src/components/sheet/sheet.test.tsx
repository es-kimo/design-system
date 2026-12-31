import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Sheet } from '.';

test('opens from the trigger, is named by its title, and returns focus on Escape', async () => {
  await render(
    <Sheet.Root>
      <Sheet.Trigger>Open</Sheet.Trigger>
      <Sheet.Portal>
        <Sheet.Backdrop />
        <Sheet.Viewport>
          <Sheet.Popup>
            <Sheet.Content>
              <Sheet.Title>Confirm</Sheet.Title>
              <Sheet.Close>Close</Sheet.Close>
            </Sheet.Content>
          </Sheet.Popup>
        </Sheet.Viewport>
      </Sheet.Portal>
    </Sheet.Root>,
  );
  const trigger = page.getByRole('button', { name: 'Open' });
  const sheet = page.getByRole('dialog', { name: 'Confirm' });

  await trigger.click();
  await expect.element(sheet).toBeVisible();
  await expect.element(sheet).toHaveClass('ds-sheet-popup');

  await userEvent.keyboard('{Escape}');
  await expect.element(sheet).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});
