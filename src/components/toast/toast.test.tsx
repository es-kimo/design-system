import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Toast } from '.';

function List() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast} data-testid="toast">
      <Toast.Content>
        <Toast.Title />
        <Toast.Close aria-label="Close">x</Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}

test('a toast added through the manager is shown styled and can be closed', async () => {
  const manager = Toast.createToastManager();
  await render(
    <Toast.Provider toastManager={manager}>
      <Toast.Portal>
        <Toast.Viewport>
          <List />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>,
  );

  manager.add({ title: 'Link copied', timeout: 0 });
  await expect.element(page.getByText('Link copied')).toHaveClass('ds-toast-title');
  await expect.element(page.getByTestId('toast')).toHaveClass('ds-toast');

  // Base UI keeps a toast's buttons out of the accessibility tree until the viewport is hovered or focused.
  await userEvent.hover(page.getByTestId('toast'));
  await page.getByRole('button', { name: 'Close' }).click();
  await expect.element(page.getByText('Link copied')).not.toBeInTheDocument();
});
