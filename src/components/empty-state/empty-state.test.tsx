import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';
import { InboxIcon } from '../../icons';
import { EmptyState } from '.';

test('every part keeps its class and props when rendered as another element', async () => {
  const { container } = await render(
    <EmptyState.Root tone="danger" className="mine" render={<section />}>
      <EmptyState.Title id="title" render={(props) => <h2 {...props} />}>
        Nothing here
      </EmptyState.Title>
      <EmptyState.Description render={<div />}>Try again later.</EmptyState.Description>
      <EmptyState.Actions render={<footer />} />
    </EmptyState.Root>,
  );

  const root = container.querySelector('section.ds-empty-state.mine');
  expect(root).toHaveAttribute('data-tone', 'danger');
  expect(container.querySelector('h2.ds-empty-state-title')).toHaveAttribute('id', 'title');
  expect(container.querySelector('div.ds-empty-state-description')).not.toBeNull();
  expect(container.querySelector('footer.ds-empty-state-actions')).not.toBeNull();
});

test('the icon slot is always hidden from assistive technology', async () => {
  const { container } = await render(
    <EmptyState.Icon aria-hidden={false}>
      <InboxIcon />
    </EmptyState.Icon>,
  );

  expect(container.querySelector('.ds-empty-state-icon')).toHaveAttribute('aria-hidden', 'true');
});
