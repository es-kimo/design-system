import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Nav } from '.';

test('is a named landmark and marks the current screen', async () => {
  await render(
    <Nav.Root aria-label="Main" orientation="vertical">
      <Nav.List>
        <Nav.Item>
          <Nav.Link href="#home" current>
            Home
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link href="#groups">Groups</Nav.Link>
        </Nav.Item>
      </Nav.List>
    </Nav.Root>,
  );
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect.element(nav).toHaveAttribute('data-orientation', 'vertical');
  await expect
    .element(nav.getByRole('link', { name: 'Home' }))
    .toHaveAttribute('aria-current', 'page');
  await expect
    .element(nav.getByRole('link', { name: 'Groups' }))
    .not.toHaveAttribute('aria-current');
});
