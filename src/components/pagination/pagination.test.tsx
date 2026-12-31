import { expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Pagination } from '.';

test('marks the current page, and a disabled step stays focusable but does not move', async () => {
  const onClick = vi.fn((event: { preventDefault(): void }) => event.preventDefault());
  await render(
    <Pagination.Root aria-label="Pages">
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Previous href="#0" aria-label="Previous page" disabled onClick={onClick}>
            ‹
          </Pagination.Previous>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Link href="#1" current>
            1
          </Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Next href="#2" aria-label="Next page" onClick={onClick}>
            ›
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>,
  );
  const previous = page.getByRole('link', { name: 'Previous page' });

  await expect
    .element(page.getByRole('link', { name: '1' }))
    .toHaveAttribute('aria-current', 'page');
  await expect.element(previous).toHaveAttribute('aria-disabled', 'true');
  await expect.element(previous).toHaveAttribute('data-disabled');

  await previous.click({ force: true });
  expect(onClick).not.toHaveBeenCalled();
  expect(location.hash).not.toBe('#0');
  previous.element().focus();
  await expect.element(previous).toHaveFocus();

  await page.getByRole('link', { name: 'Next page' }).click();
  expect(onClick).toHaveBeenCalledOnce();
});
