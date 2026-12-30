import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import './alert.css';

export interface RootProps extends useRender.ComponentProps<'div'> {
  /** @default 'soft' */
  variant?: 'soft' | 'outline';
  /** @default 'neutral' */
  tone?: 'neutral' | 'accent' | 'danger' | 'success' | 'warning';
}

/**
 * An inline message that belongs to the page or section it sits in.
 * Static content by default: pass `role="alert"` or `role="status"` when it appears dynamically.
 */
export function Root({ render, ref, variant = 'soft', tone = 'neutral', ...props }: RootProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>(
      { className: 'ds-alert', 'data-variant': variant, 'data-tone': tone } as object,
      props,
    ),
  });
}

export type IconProps = useRender.ComponentProps<'span'>;

/** Slot for an icon (`<InfoIcon />`). Decorative: the title and description carry the meaning. */
export function Icon({ render, ref, ...props }: IconProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-alert-icon' }, props, { 'aria-hidden': true }),
  });
}

export type TitleProps = useRender.ComponentProps<'p'>;

/** A paragraph by default; pick the heading level that fits the page with `render`. */
export function Title({ render, ref, ...props }: TitleProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'p',
    props: mergeProps<'p'>({ className: 'ds-alert-title' }, props),
  });
}

export type DescriptionProps = useRender.ComponentProps<'p'>;

export function Description({ render, ref, ...props }: DescriptionProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'p',
    props: mergeProps<'p'>({ className: 'ds-alert-description' }, props),
  });
}
