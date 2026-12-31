import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { AlertDialog } from '.';

test('is an alertdialog named and described by its parts, and stays open on an outside press', async () => {
  await render(
    <AlertDialog.Root>
      <AlertDialog.Trigger>Delete</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop data-testid="backdrop" />
        <AlertDialog.Popup>
          <AlertDialog.Title>Delete this?</AlertDialog.Title>
          <AlertDialog.Description>It cannot be undone.</AlertDialog.Description>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>,
  );
  const dialog = page.getByRole('alertdialog', { name: 'Delete this?' });

  await page.getByRole('button', { name: 'Delete' }).click();
  await expect.element(dialog).toBeVisible();
  await expect.element(dialog).toHaveAccessibleDescription('It cannot be undone.');
  await expect.element(dialog).toHaveClass('ds-alert-dialog-popup');

  await page.getByTestId('backdrop').click({ position: { x: 5, y: 5 } });
  await expect.element(dialog).toBeVisible();

  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect.element(dialog).not.toBeInTheDocument();
});
