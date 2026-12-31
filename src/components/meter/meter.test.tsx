import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Meter } from '.';

test('is named by its label and reports its tone and size to CSS', async () => {
  await render(
    <Meter.Root value={3} max={4} tone="warning" size="lg">
      <Meter.Label>Sent</Meter.Label>
      <Meter.Track>
        <Meter.Indicator data-testid="bar" />
      </Meter.Track>
    </Meter.Root>,
  );
  const meter = page.getByRole('meter', { name: 'Sent' });

  await expect.element(meter).toHaveClass('ds-meter');
  await expect.element(meter).toHaveAttribute('data-tone', 'warning');
  await expect.element(meter).toHaveAttribute('data-size', 'lg');
  await expect.element(page.getByTestId('bar')).toHaveClass('ds-meter-indicator');
});
