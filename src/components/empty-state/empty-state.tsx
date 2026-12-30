import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import './empty-state.css';

export interface RootProps extends useRender.ComponentProps<'div'> {
  /**
   * Colors the icon and nothing else: an error is the same structure with `tone="danger"`.
   * @default 'neutral'
   */
  tone?: 'neutral' | 'accent' | 'danger' | 'success' | 'warning';
}

/** What a list, a search result or a first-run screen shows when there is nothing in it. */
export function Root({ render, ref, tone = 'neutral', ...props }: RootProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-empty-state', 'data-tone': tone } as object, props),
  });
}

export type IconProps = useRender.ComponentProps<'span'>;

/** Slot for an icon (`<InboxIcon />`). Decorative: the title carries the meaning. */
export function Icon({ render, ref, ...props }: IconProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-empty-state-icon' }, props, { 'aria-hidden': true }),
  });
}

export type TitleProps = useRender.ComponentProps<'p'>;

/** A paragraph by default; pick the heading level that fits the page with `render`. */
export function Title({ render, ref, ...props }: TitleProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'p',
    props: mergeProps<'p'>({ className: 'ds-empty-state-title' }, props),
  });
}

export type DescriptionProps = useRender.ComponentProps<'p'>;

export function Description({ render, ref, ...props }: DescriptionProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'p',
    props: mergeProps<'p'>({ className: 'ds-empty-state-description' }, props),
  });
}

export type ActionsProps = useRender.ComponentProps<'div'>;

/** Slot for the buttons that get the user out of the empty state. */
export function Actions({ render, ref, ...props }: ActionsProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-empty-state-actions' }, props),
  });
}
