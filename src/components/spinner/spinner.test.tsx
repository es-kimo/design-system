import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Spinner } from '.';

test('announces its name as a status when labelled', async () => {
  await render(<Spinner.Root aria-label="Saving" />);

  await expect.element(page.getByRole('status', { name: 'Saving' })).toBeInTheDocument();
});

test('is hidden from assistive technology when unlabelled', async () => {
  const { container } = await render(<Spinner.Root />);

  expect(container.querySelector('.ds-spinner')).toHaveAttribute('aria-hidden', 'true');
  expect(container.querySelector('[role]')).toBeNull();
});
