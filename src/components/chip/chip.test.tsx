import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Chip } from '.';

test('the X is a button of its own, named by whoever uses it', async () => {
  const removed: string[] = [];
  await render(
    <Chip.Root size="sm">
      <Chip.Label>받음</Chip.Label>
      <Chip.Remove aria-label="받음 지우기" onClick={() => removed.push('받음')}>
        ×
      </Chip.Remove>
    </Chip.Root>,
  );
  const remove = page.getByRole('button', { name: '받음 지우기' });

  await expect.element(remove).toHaveAttribute('type', 'button');
  await userEvent.click(remove);
  expect(removed).toEqual(['받음']);
  expect(document.querySelector('.ds-chip')?.getAttribute('data-size')).toBe('sm');
});

test('a chip to press is a toggle: it says whether it is on, and keeps its size and class', async () => {
  await render(
    <Chip.Toggle className="mine" defaultPressed>
      받음
    </Chip.Toggle>,
  );
  const toggle = page.getByRole('button', { name: '받음' });

  await expect.element(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect.element(toggle).toHaveClass('ds-chip-toggle', 'mine');
  await expect.element(toggle).toHaveAttribute('data-size', 'md');
  await userEvent.click(toggle);
  await expect.element(toggle).toHaveAttribute('aria-pressed', 'false');
});
