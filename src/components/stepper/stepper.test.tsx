import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Stepper } from '.';

const names = ['금액', '사람', '확인'];
const states = ['done', 'current', 'upcoming'] as const;

test('the step the user is on says so, and only a step that is done can be pressed', async () => {
  const pressed: string[] = [];
  await render(
    <Stepper.Root aria-label="새 정산 단계">
      {names.map((name, index) => (
        <Stepper.Step key={name} state={states[index]}>
          <Stepper.Trigger onClick={() => pressed.push(name)}>{name}</Stepper.Trigger>
        </Stepper.Step>
      ))}
    </Stepper.Root>,
  );
  const items = page.getByRole('list', { name: '새 정산 단계' }).getByRole('listitem');

  await expect.element(items.nth(1)).toHaveAttribute('aria-current', 'step');
  await expect.element(items.nth(0)).not.toHaveAttribute('aria-current');
  await expect.element(page.getByRole('button', { name: '사람' })).toBeDisabled();
  await expect.element(page.getByRole('button', { name: '확인' })).toBeDisabled();

  await userEvent.keyboard('{Tab}{Enter}');
  await expect.element(page.getByRole('button', { name: '금액' })).toHaveFocus();
  expect(pressed).toEqual(['금액']);
});

test('a bar is one picture that says how far along the user is', async () => {
  await render(
    <Stepper.Root variant="bar">
      {['done', 'current', 'upcoming', 'upcoming'].map((state, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the cells never move
        <Stepper.Step key={index} state={state as Stepper.State} />
      ))}
    </Stepper.Root>,
  );

  await expect.element(page.getByRole('img', { name: '4단계 중 2단계' })).toBeVisible();
});
