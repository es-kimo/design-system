import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Calendar } from '.';

function December(props: Calendar.RootProps) {
  return (
    <Calendar.Root today="2026-12-17" defaultValue="2026-12-24" {...props}>
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.PrevButton>‹</Calendar.PrevButton>
        <Calendar.NextButton>›</Calendar.NextButton>
      </Calendar.Header>
      <Calendar.Grid />
    </Calendar.Root>
  );
}

const day = (name: string) => page.getByRole('gridcell', { name, exact: true });

test('names a day by its whole date and the day of the week, and says which one is today', async () => {
  await render(<December />);

  await expect.element(page.getByRole('grid', { name: '2026년 12월' })).toBeVisible();
  await expect.element(day('2026년 12월 24 일 목요일')).toHaveAttribute('aria-selected', 'true');
  await expect
    .element(day('2026년 12월 17 일 목요일, 오늘'))
    .toHaveAttribute('aria-current', 'date');
});

test('arrow keys move by day and week, PageDown turns the month and keeps the day', async () => {
  await render(<December />);

  day('2026년 12월 24 일 목요일').element().focus();
  await userEvent.keyboard('{ArrowRight}{ArrowDown}');
  await expect.element(day('2027년 1월 1 일 금요일')).toHaveFocus();

  await userEvent.keyboard('{End}{PageDown}');
  await expect.element(page.getByRole('grid', { name: '2027년 2월' })).toBeVisible();
  await expect.element(day('2027년 2월 2 일 화요일')).toHaveFocus();
});

test('days outside min and max cannot be chosen or reached', async () => {
  const chosen: string[] = [];
  await render(
    <December min="2026-12-17" max="2026-12-31" onValueChange={(v) => chosen.push(v)} />,
  );

  await expect.element(day('2026년 12월 16 일 수요일')).toBeDisabled();
  await expect.element(page.getByRole('button', { name: '이전 달' })).toBeDisabled();
  await expect.element(page.getByRole('button', { name: '다음 달' })).toBeDisabled();

  day('2026년 12월 24 일 목요일').element().focus();
  await userEvent.keyboard('{PageUp}');
  await expect.element(day('2026년 12월 17 일 목요일, 오늘')).toHaveFocus();
  await userEvent.keyboard('{ArrowLeft}{Enter}');
  expect(chosen).toEqual(['2026-12-17']);
});
