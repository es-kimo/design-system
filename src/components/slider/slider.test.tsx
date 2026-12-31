import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
import { Slider } from '.';

test('is named by the field label and moves with the arrow keys', async () => {
  await render(
    <Field.Root>
      <Slider.Root defaultValue={3} min={1} max={7}>
        <Field.Label>Remind me</Field.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </Field.Root>,
  );
  const slider = page.getByRole('slider', { name: 'Remind me' });

  await expect.element(slider).toHaveValue('3');
  (slider.element() as HTMLElement).focus();
  await userEvent.keyboard('{ArrowRight}');
  await expect.element(slider).toHaveValue('4');
  await expect.element(page.getByText('4', { exact: true })).toBeVisible();
});

test('keeps the thumb inside the track at both ends', async () => {
  await render(
    <Slider.Root defaultValue={[0, 100]} style={{ width: 200 }}>
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb aria-label="From" />
          <Slider.Thumb aria-label="To" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>,
  );
  const box = (selector: string) =>
    [...document.querySelectorAll(selector)].map((el) => el.getBoundingClientRect());
  const [track] = box('.ds-slider-track');

  await expect.poll(() => box('.ds-slider-thumb')[0].left).toBeCloseTo(track.left, 0);
  expect(box('.ds-slider-thumb')[1].right).toBeCloseTo(track.right, 0);
});
