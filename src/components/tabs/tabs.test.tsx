import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Tabs } from '.';

test('every part carries its class and the list reports its size', async () => {
  await render(
    <Tabs.Root defaultValue="in">
      <Tabs.List size="sm">
        <Tabs.Tab value="in">In</Tabs.Tab>
        <Tabs.Tab value="out">Out</Tabs.Tab>
        <Tabs.Indicator data-testid="indicator" />
      </Tabs.List>
      <Tabs.Panel value="in">Received</Tabs.Panel>
      <Tabs.Panel value="out">Sent</Tabs.Panel>
    </Tabs.Root>,
  );

  await expect.element(page.getByRole('tablist')).toHaveClass('ds-tabs-list');
  await expect.element(page.getByRole('tablist')).toHaveAttribute('data-size', 'sm');
  await expect.element(page.getByTestId('indicator')).toHaveClass('ds-tabs-indicator');

  await userEvent.click(page.getByRole('tab', { name: 'Out' }));
  await expect.element(page.getByRole('tabpanel')).toHaveTextContent('Sent');
  await expect.element(page.getByRole('tabpanel')).toHaveClass('ds-tabs-panel');
});
