import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Tooltip } from '.';

test('appears on keyboard focus and closes on Escape', async () => {
  await render(
    <Tooltip.Root>
      <Tooltip.Trigger aria-label="Copy">c</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>Copy link</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>,
  );
  const tooltip = page.getByText('Copy link');

  await userEvent.tab();
  await expect.element(page.getByRole('button', { name: 'Copy' })).toHaveFocus();
  await expect.element(tooltip).toBeVisible();
  await expect.element(tooltip).toHaveClass('ds-tooltip-popup');

  await userEvent.keyboard('{Escape}');
  await expect.element(tooltip).not.toBeInTheDocument();
});
