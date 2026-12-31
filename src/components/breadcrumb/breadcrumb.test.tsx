import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Breadcrumb } from '.';

test('names the landmark and marks the current page, which is not a link', async () => {
  await render(
    <Breadcrumb.Root aria-label="You are here">
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link href="#groups">Groups</Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Item>
          <Breadcrumb.Page>Edit</Breadcrumb.Page>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb.Root>,
  );
  const nav = page.getByRole('navigation', { name: 'You are here' });
  await expect.element(nav).toBeInTheDocument();
  await expect.element(page.getByRole('link')).toHaveTextContent('Groups');
  expect(nav.getByRole('link').elements()).toHaveLength(1);
  await expect.element(page.getByText('Edit')).toHaveAttribute('aria-current', 'page');
});
