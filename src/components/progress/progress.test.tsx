import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Progress } from '.';

test('is named by its label and reports its size to CSS', async () => {
  await render(
    <Progress.Root value={2} max={4} size="lg">
      <Progress.Label>Sent</Progress.Label>
      <Progress.Track>
        <Progress.Indicator data-testid="bar" />
      </Progress.Track>
    </Progress.Root>,
  );
  const bar = page.getByRole('progressbar', { name: 'Sent' });

  await expect.element(bar).toHaveClass('ds-progress');
  await expect.element(bar).toHaveAttribute('data-size', 'lg');
  await expect.element(page.getByTestId('bar')).toHaveClass('ds-progress-indicator');
});
