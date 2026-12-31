import { useRender } from '@base-ui/react/use-render';
import type * as React from 'react';
import { EllipsisIcon } from '../../icons';
import './pagination.css';

function withClass(base: string, className: string | undefined) {
  return className ? `${base} ${className}` : base;
}

export interface RootProps extends useRender.ComponentProps<'nav'> {
  /** Names the landmark, e.g. "쪽 이동": a page usually has more than one `nav`. */
  'aria-label': string;
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Root({ render, size = 'md', className, ...props }: RootProps) {
  return useRender({
    render,
    defaultTagName: 'nav',
    props: { 'data-size': size, ...props, className: withClass('ds-pagination', className) },
  });
}

export type ListProps = useRender.ComponentProps<'ul'>;

export function List({ render, className, ...props }: ListProps) {
  return useRender({
    render,
    defaultTagName: 'ul',
    props: { ...props, className: withClass('ds-pagination-list', className) },
  });
}

export type ItemProps = useRender.ComponentProps<'li'>;

export function Item({ render, className, ...props }: ItemProps) {
  return useRender({
    render,
    defaultTagName: 'li',
    props: { ...props, className: withClass('ds-pagination-item', className) },
  });
}

export interface LinkProps extends useRender.ComponentProps<'a'> {
  /** Marks the page being shown: `aria-current="page"` and `data-current`. */
  current?: boolean;
}

export function Link({ render, current = false, className, ...props }: LinkProps) {
  return useRender({
    render,
    defaultTagName: 'a',
    props: {
      'aria-current': current ? 'page' : undefined,
      'data-current': current ? '' : undefined,
      ...props,
      className: withClass('ds-pagination-link', className),
    },
  });
}

export interface StepProps extends useRender.ComponentProps<'a'> {
  /** Names the step, e.g. "이전 쪽": the arrow inside says nothing to a screen reader. */
  'aria-label': string;
  /**
   * There is no page that way. The step keeps its place and its focus so the row does not shift,
   * but it stops answering: `aria-disabled` and `data-disabled`.
   */
  disabled?: boolean;
}

function useStep(part: string, props: StepProps) {
  const { render, disabled = false, className, onClick, ...rest } = props;
  return useRender({
    render,
    defaultTagName: 'a',
    props: {
      'aria-disabled': disabled || undefined,
      'data-disabled': disabled ? '' : undefined,
      ...rest,
      className: withClass(`ds-pagination-link ${part}`, className),
      onClick(event: React.MouseEvent<HTMLAnchorElement>) {
        if (disabled) event.preventDefault();
        else onClick?.(event);
      },
    },
  });
}

export type PreviousProps = StepProps;

/** Pass the arrow as its child (`ChevronLeftIcon`). */
export function Previous(props: PreviousProps) {
  return useStep('ds-pagination-previous', props);
}

export type NextProps = StepProps;

/** Pass the arrow as its child (`ChevronRightIcon`). */
export function Next(props: NextProps) {
  return useStep('ds-pagination-next', props);
}

export type EllipsisProps = useRender.ComponentProps<'span'>;

/** Stands for the pages left out. Draws three dots on its own; pass children to replace them. */
export function Ellipsis({ render, className, children, ...props }: EllipsisProps) {
  return useRender({
    render,
    defaultTagName: 'span',
    props: {
      'aria-hidden': true,
      ...props,
      className: withClass('ds-pagination-ellipsis', className),
      children: children ?? <EllipsisIcon />,
    },
  });
}
