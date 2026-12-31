import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Listbox } from '.';

test('a row that cannot be chosen stays in the list and its option says why', async () => {
  await render(
    <Listbox.Root defaultValue="박서연">
      <Listbox.Label>함께할 사람</Listbox.Label>
      <Listbox.List className="mine">
        <Listbox.Item value="박서연">
          <Listbox.ItemText>박서연</Listbox.ItemText>
        </Listbox.Item>
        <Listbox.Item value="정하린" disabled>
          <Listbox.ItemText>
            정하린
            <Listbox.ItemDescription>받을 계좌를 아직 안 적었어요</Listbox.ItemDescription>
          </Listbox.ItemText>
        </Listbox.Item>
      </Listbox.List>
    </Listbox.Root>,
  );

  await expect
    .element(page.getByRole('listbox', { name: '함께할 사람' }))
    .toHaveClass('ds-listbox-list', 'mine');
  await expect
    .element(page.getByRole('option', { name: '정하린 받을 계좌를 아직 안 적었어요' }))
    .toHaveAttribute('aria-disabled', 'true');
});
