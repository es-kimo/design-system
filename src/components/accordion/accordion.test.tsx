import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Accordion } from '.';

test('the trigger opens the panel it controls', async () => {
  await render(
    <Accordion.Root>
      <Accordion.Item>
        <Accordion.Header>
          <Accordion.Trigger>Is there a fee?</Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Panel>Receiving is free.</Accordion.Panel>
      </Accordion.Item>
    </Accordion.Root>,
  );
  const trigger = page.getByRole('button', { name: 'Is there a fee?' });

  await expect.element(trigger).toHaveAttribute('aria-expanded', 'false');
  await userEvent.click(trigger);

  const panel = page.getByRole('region');
  await expect.element(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect.element(panel).toHaveTextContent('Receiving is free.');
  await expect.element(panel).toHaveClass('ds-accordion-panel');
  expect(trigger.element().getAttribute('aria-controls')).toBe(panel.element().id);
});
