import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Tooltip } from '.';

function Example({ label }: { label: string }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>{label}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>{label} tooltip</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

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

test('opens on hover without making the pointer wait, unless a provider sets its own delay', async () => {
  await render(
    <>
      <Example label="Quick" />
      <Tooltip.Provider delay={5000}>
        <Example label="Slow" />
      </Tooltip.Provider>
    </>,
  );

  // Base UI's own default (600ms) would not make it in time.
  await userEvent.hover(page.getByRole('button', { name: 'Quick' }));
  await expect.element(page.getByText('Quick tooltip'), { timeout: 400 }).toBeVisible();

  await userEvent.hover(page.getByRole('button', { name: 'Slow' }));
  await new Promise((resolve) => setTimeout(resolve, 400));
  await expect.element(page.getByText('Slow tooltip')).not.toBeInTheDocument();
});
