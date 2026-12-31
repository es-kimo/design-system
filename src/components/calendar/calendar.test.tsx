import { expect, test } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Field } from '../field';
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

function Period(props: Partial<Calendar.RootProps<'range'>>) {
  return (
    <Calendar.Root mode="range" today="2026-12-17" defaultMonth="2026-12" {...props}>
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.PrevButton>‹</Calendar.PrevButton>
        <Calendar.NextButton>›</Calendar.NextButton>
      </Calendar.Header>
      <Calendar.Grid />
    </Calendar.Root>
  );
}

test('a range takes two presses, and a press before the start is a new start', async () => {
  const ranges: Calendar.DateRange[] = [];
  await render(<Period onValueChange={(range) => ranges.push(range)} />);

  await userEvent.click(day('2026년 12월 8 일 화요일'));
  await userEvent.click(day('2026년 12월 1 일 화요일'));
  expect(ranges.at(-1)).toEqual({ start: '2026-12-01', end: null });

  await userEvent.click(day('2026년 12월 1 일 화요일, 시작'));
  expect(ranges.at(-1)).toEqual({ start: '2026-12-01', end: '2026-12-01' });
  await userEvent.click(day('2026년 12월 8 일 화요일'));
  await userEvent.click(day('2026년 12월 24 일 목요일'));
  expect(ranges.at(-1)).toEqual({ start: '2026-12-08', end: '2026-12-24' });

  await expect.element(day('2026년 12월 8 일 화요일, 시작')).toHaveAttribute('data-range-start');
  await expect.element(day('2026년 12월 24 일 목요일, 끝')).toHaveAttribute('data-range-end');
  await expect
    .element(day('2026년 12월 17 일 목요일, 오늘'))
    .toHaveAttribute('aria-selected', 'true');
  await expect.element(day('2026년 12월 25 일 금요일')).not.toHaveAttribute('data-in-range');
});

test('two months stand side by side, and a range may not grow past maxDays', async () => {
  await render(
    <Calendar.Root
      mode="range"
      months={2}
      maxDays={31}
      today="2026-12-17"
      defaultMonth="2026-11"
      defaultValue={{ start: '2026-11-24', end: null }}
    >
      <Calendar.Header>
        <Calendar.PrevButton>‹</Calendar.PrevButton>
        <Calendar.Heading />
      </Calendar.Header>
      <Calendar.Header>
        <Calendar.Heading offset={1} />
        <Calendar.NextButton>›</Calendar.NextButton>
      </Calendar.Header>
      <Calendar.Grid />
      <Calendar.Grid offset={1} />
    </Calendar.Root>,
  );

  await expect.element(page.getByRole('grid', { name: '2026년 11월' })).toBeVisible();
  await expect.element(page.getByRole('grid', { name: '2026년 12월' })).toBeVisible();
  await expect.element(day('2026년 12월 24 일 목요일')).toBeEnabled();
  await expect.element(day('2026년 12월 25 일 금요일')).toBeDisabled();

  // The arrow keys walk from one month into the other without turning the page.
  day('2026년 11월 24 일 화요일, 시작').element().focus();
  await userEvent.keyboard('{ArrowDown}');
  await expect.element(day('2026년 12월 1 일 화요일')).toHaveFocus();
  await expect.element(day('2026년 12월 1 일 화요일')).toHaveAttribute('data-range-preview', 'end');
});

test('a range is written with its year once, or twice when it crosses into another', () => {
  expect(Calendar.formatRange({ start: '2026-12-01', end: '2026-12-24' })).toBe(
    '2026년 12월 1일 ~ 12월 24일',
  );
  expect(Calendar.formatRange({ start: '2026-12-24', end: '2027-01-05' })).toBe(
    '2026년 12월 24일 ~ 2027년 1월 5일',
  );
  expect(
    Calendar.formatRange(
      { start: '2026-12-01', end: '2026-12-24' },
      { year: false, compact: true },
    ),
  ).toBe('12월 1일 ~ 24일');
  expect(Calendar.formatRange({ start: '2026-12-01', end: null })).toBeNull();
  expect(Calendar.countDays({ start: '2026-12-08', end: '2026-12-14' })).toBe(7);
});

test('a typed date gets its dots, and its day of the week once the input is left', async () => {
  const values: (string | null)[] = [];
  const errors: (string | null)[] = [];
  await render(
    <Field.Root>
      <Field.Label>마감일</Field.Label>
      <Calendar.Input
        onValueChange={(value, { error }) => {
          values.push(value);
          errors.push(error);
        }}
      />
    </Field.Root>,
  );
  const input = page.getByRole('textbox', { name: '마감일' });

  await userEvent.type(input, '2026123');
  await expect.element(input).toHaveValue('2026. 12. 3');
  expect(errors.at(-1)).toBe('incomplete');
  await userEvent.keyboard('0');
  await expect.element(input).toHaveValue('2026. 12. 30.');
  expect(values.at(-1)).toBe('2026-12-30');

  // Backspace is never stopped by a dot.
  await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}13');
  await expect.element(input).toHaveValue('2026. 13');
  await userEvent.keyboard('01');
  expect(values.at(-1)).toBeNull();
  expect(errors.at(-1)).toBe('invalid');

  await userEvent.keyboard('{Backspace}{Backspace}{Backspace}{Backspace}1224{Tab}');
  await expect.element(input).toHaveValue('2026. 12. 24. (목)');
  expect(values.at(-1)).toBe('2026-12-24');
  input.element().focus();
  await expect.element(input).toHaveValue('2026. 12. 24.');
});
