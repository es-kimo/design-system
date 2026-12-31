import { expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Menu } from '.';

test('opens from the keyboard and runs the item the arrow keys reach', async () => {
  const onRemove = vi.fn();
  await render(
    <Menu.Root>
      <Menu.Trigger>Group</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner>
          <Menu.Popup>
            <Menu.Item>Invite</Menu.Item>
            <Menu.Item tone="danger" onClick={onRemove}>
              Remove
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>,
  );
  const trigger = page.getByRole('button', { name: 'Group' });
  const remove = page.getByRole('menuitem', { name: 'Remove' });

  trigger.element().focus();
  await userEvent.keyboard('{Enter}');
  await expect.element(remove).toBeVisible();
  await expect.element(remove).toHaveAttribute('data-tone', 'danger');

  await userEvent.keyboard('{ArrowDown}{Enter}');
  expect(onRemove).toHaveBeenCalledOnce();
  await expect.element(remove).not.toBeInTheDocument();
  await expect.element(trigger).toHaveFocus();
});
