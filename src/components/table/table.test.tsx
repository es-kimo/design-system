import { expect, test, vi } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { Table } from '.';

test('says how a column is sorted, and leaves a column that cannot be sorted alone', async () => {
  await render(
    <Table.Root aria-label="Settlements">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader sort="none">Date</Table.ColumnHeader>
          <Table.ColumnHeader sort="descending" align="end">
            Amount
          </Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
    </Table.Root>,
  );
  await expect
    .element(page.getByRole('columnheader', { name: 'Name' }))
    .not.toHaveAttribute('aria-sort');
  await expect
    .element(page.getByRole('columnheader', { name: 'Date' }))
    .toHaveAttribute('aria-sort', 'none');
  await expect
    .element(page.getByRole('columnheader', { name: 'Amount' }))
    .toHaveAttribute('aria-sort', 'descending');
});

test('the row trigger names its row and is pressed from anywhere in it', async () => {
  const onOpen = vi.fn();
  const onTell = vi.fn();
  await render(
    <Table.Root aria-label="Settlements">
      <Table.Body>
        <Table.Row>
          <Table.RowHeader>
            <Table.RowTrigger onClick={onOpen}>Hiking</Table.RowTrigger>
          </Table.RowHeader>
          <Table.Cell>4 people</Table.Cell>
          <Table.Cell>
            <button type="button" onClick={onTell}>
              Tell
            </button>
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table.Root>,
  );
  await expect.element(page.getByRole('row', { name: /^Hiking/ })).toBeVisible();
  await expect.element(page.getByRole('rowheader', { name: 'Hiking' })).toBeVisible();

  // A plain cell is covered by the trigger; a button in the row stays its own target.
  await page.getByRole('cell', { name: '4 people' }).click({ force: true });
  expect(onOpen).toHaveBeenCalledTimes(1);
  await page.getByRole('button', { name: 'Tell' }).click();
  expect(onTell).toHaveBeenCalledTimes(1);
  expect(onOpen).toHaveBeenCalledTimes(1);
});
