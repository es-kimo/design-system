import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Drawer } from '.';

test('opens from the trigger, is named by its title, and returns focus on Escape', async () => {
  await render(
    <Drawer.Root>
      <Drawer.Trigger>Open</Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Viewport>
          <Drawer.Popup>
            <Drawer.Content>
              <Drawer.Title>Confirm</Drawer.Title>
              <Drawer.Close>Close</Drawer.Close>
            </Drawer.Content>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>,
  );
  const trigger = page.getByRole('button', { name: 'Open' });
  const sheet = page.getByRole('dialog', { name: 'Confirm' });

  await trigger.click();
  await expect.element(sheet).toBeVisible();
  await expect.element(sheet).toHaveClass('ds-drawer-popup');

  await userEvent.keyboard('{Escape}');
  await expect.element(sheet).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});
