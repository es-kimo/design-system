import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { Skeleton } from '.';

test('is always hidden from assistive technology', async () => {
  const { container } = await render(<Skeleton.Root aria-hidden={false} />);

  expect(container.querySelector('.ds-skeleton')).toHaveAttribute('aria-hidden', 'true');
});

test('exposes the variant to CSS and keeps a custom class', async () => {
  const { container } = await render(<Skeleton.Root variant="text" className="mine" />);

  const skeleton = container.querySelector('.ds-skeleton.mine');
  expect(skeleton).toHaveAttribute('data-variant', 'text');
});
