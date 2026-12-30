import { expect, test, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Button } from '.';

test('loading blocks activation but keeps the button focusable', async () => {
  const onClick = vi.fn();
  await render(
    <Button.Root loading onClick={onClick}>
      Save
    </Button.Root>,
  );
  const button = page.getByRole('button', { name: 'Save' });

  await userEvent.tab();
  await userEvent.keyboard('{Enter}');
  await button.click({ force: true });

  await expect.element(button).toHaveFocus();
  await expect.element(button).toHaveAttribute('aria-busy', 'true');
  expect(onClick).not.toHaveBeenCalled();
});

test('keeps the design system class when className is a state callback', async () => {
  await render(
    <Button.Root disabled className={(state) => (state.disabled ? 'is-off' : 'is-on')}>
      Save
    </Button.Root>,
  );

  await expect.element(page.getByRole('button')).toHaveClass('ds-button', 'is-off');
});
