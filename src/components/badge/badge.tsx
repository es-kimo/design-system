import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import './badge.css';

export interface RootProps extends useRender.ComponentProps<'span'> {
  /** @default 'soft' */
  variant?: 'soft' | 'solid';
  /** @default 'neutral' */
  tone?: 'neutral' | 'accent' | 'danger' | 'success' | 'warning';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * A short label for the state of the thing it sits next to ("오늘 마감", "정산 끝").
 * Static text: it is read in place, so it needs no role.
 */
export function Root({
  render,
  ref,
  variant = 'soft',
  tone = 'neutral',
  size = 'md',
  ...props
}: RootProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: 'ds-badge',
        'data-variant': variant,
        'data-tone': tone,
        'data-size': size,
      } as object,
      props,
    ),
  });
}
