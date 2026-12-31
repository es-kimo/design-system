import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Avatar } from '.';

test('shows the fallback when the picture cannot be loaded', async () => {
  const { container } = await render(
    <Avatar.Root size="lg" className="mine">
      <Avatar.Image src="data:image/png;base64,broken" alt="Minji Kim" />
      <Avatar.Fallback>MK</Avatar.Fallback>
    </Avatar.Root>,
  );

  await expect.element(page.getByText('MK')).toBeVisible();
  expect(container.querySelector('img')).toBeNull();
  expect(container.querySelector('.ds-avatar.mine')).toHaveAttribute('data-size', 'lg');
});
