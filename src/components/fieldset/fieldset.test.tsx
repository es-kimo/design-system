import { expect, test } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Radio, RadioGroup } from '../radio';
import { Fieldset } from '.';

test('a radio group rendered as the fieldset is named by the legend', async () => {
  await render(
    <Fieldset.Root render={<RadioGroup.Root defaultValue="even" />}>
      <Fieldset.Legend>Split</Fieldset.Legend>
      <Radio.Root value="even" aria-label="Evenly">
        <Radio.Indicator />
      </Radio.Root>
    </Fieldset.Root>,
  );
  const group = page.getByRole('radiogroup', { name: 'Split' });

  await expect.element(group).toHaveClass('ds-fieldset', 'ds-radio-group');
  await expect.element(page.getByText('Split')).toHaveClass('ds-fieldset-legend');
});
