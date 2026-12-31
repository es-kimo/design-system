import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import './table.css';

export type RootProps = useRender.ComponentProps<'table'>;

/**
 * Rows split into columns, for a wide screen. A native table: name it with `aria-label` or a
 * `<caption>`. How wide the screen has to be before a list becomes a table is the usage's call.
 */
export function Root({ render, ref, ...props }: RootProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'table',
    props: mergeProps<'table'>({ className: 'ds-table' }, props),
  });
}

export type HeaderProps = useRender.ComponentProps<'thead'>;

export function Header({ render, ref, ...props }: HeaderProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'thead',
    props: mergeProps<'thead'>({ className: 'ds-table-header' }, props),
  });
}

export type BodyProps = useRender.ComponentProps<'tbody'>;

export function Body({ render, ref, ...props }: BodyProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'tbody',
    props: mergeProps<'tbody'>({ className: 'ds-table-body' }, props),
  });
}

export type RowProps = useRender.ComponentProps<'tr'>;

/** A row answers hover and press only when it holds a `RowTrigger`. */
export function Row({ render, ref, ...props }: RowProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'tr',
    props: mergeProps<'tr'>({ className: 'ds-table-row' }, props),
  });
}

type Align = 'start' | 'end';

export interface ColumnHeaderProps extends Omit<useRender.ComponentProps<'th'>, 'align'> {
  /** @default 'start' */
  align?: Align;
  /**
   * How the table is sorted by this column: `aria-sort`. Leave it out for a column that cannot be
   * sorted, and pass `'none'` for one that can but is not the sorted one right now.
   */
  sort?: 'ascending' | 'descending' | 'none';
}

export function ColumnHeader({ render, ref, align = 'start', sort, ...props }: ColumnHeaderProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'th',
    props: mergeProps<'th'>(
      {
        className: 'ds-table-column-header',
        scope: 'col',
        'aria-sort': sort,
        'data-align': align,
      } as object,
      props,
    ),
  });
}

export type RowHeaderProps = useRender.ComponentProps<'th'>;

/** The cell that names the row. It takes the width the other columns leave and cuts a long name. */
export function RowHeader({ render, ref, ...props }: RowHeaderProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'th',
    props: mergeProps<'th'>({ className: 'ds-table-row-header', scope: 'row' }, props),
  });
}

export interface CellProps extends Omit<useRender.ComponentProps<'td'>, 'align'> {
  /** @default 'end' when `numeric`, otherwise 'start' */
  align?: Align;
  /** A number to compare down the column: larger, bold, tabular, at the end of the cell. */
  numeric?: boolean;
  /**
   * `accent` is for the number the user receives.
   * @default 'neutral'
   */
  tone?: 'neutral' | 'accent';
}

export function Cell({
  render,
  ref,
  numeric = false,
  align = numeric ? 'end' : 'start',
  tone = 'neutral',
  ...props
}: CellProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'td',
    props: mergeProps<'td'>(
      {
        className: 'ds-table-cell',
        'data-align': align,
        'data-numeric': numeric ? '' : undefined,
        'data-tone': tone,
      } as object,
      props,
    ),
  });
}

export type SortTriggerProps = useRender.ComponentProps<'button'>;

/**
 * The button inside a sortable `ColumnHeader`. Pass the arrow as its last child:
 * `ChevronsUpDownIcon` while unsorted, `ChevronDownIcon` descending, `ChevronUpIcon` ascending.
 */
export function SortTrigger({ render, ref, ...props }: SortTriggerProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'button',
    props: mergeProps<'button'>({ className: 'ds-table-sort-trigger', type: 'button' }, props),
  });
}

export type RowTriggerProps = useRender.ComponentProps<'button'>;

/**
 * Makes the whole row one target: put it in the `RowHeader` around the name. A button by default;
 * `render={<a href />}` for a row that is a link. Other buttons in the row stay on top of it.
 */
export function RowTrigger({ render, ref, ...props }: RowTriggerProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      { className: 'ds-table-row-trigger', type: render ? undefined : 'button' },
      props,
    ),
  });
}
