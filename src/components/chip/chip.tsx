import { mergeProps } from '@base-ui/react/merge-props';
import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { useRender } from '@base-ui/react/use-render';
import { cx } from '../../utils/class-name';
import '../../styles/chip.css';
import '../../styles/inset-button.css';
import './chip.css';

export type Size = 'sm' | 'md';

export interface RootProps extends useRender.ComponentProps<'span'> {
  /** 32px, or 28px inside a table or a row. @default 'md' */
  size?: Size;
  /** It can no longer be taken away: leave `Remove` out as well. */
  disabled?: boolean;
}

/**
 * Something the user picked (a filter, a person), shown so it can be taken away again. A state
 * is a `Badge` and an action is a `Button`. An `Avatar` may come first, then `Label`, then `Remove`.
 */
export function Root({ render, ref, size = 'md', disabled = false, ...props }: RootProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: 'ds-chip',
        'data-size': size,
        'aria-disabled': disabled || undefined,
        'data-disabled': disabled ? '' : undefined,
      } as object,
      props,
    ),
  });
}

export type LabelProps = useRender.ComponentProps<'span'>;

/** The words of the chip. They are cut with an ellipsis where the chip reaches its widest. */
export function Label({ render, ref, ...props }: LabelProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-chip-label' }, props),
  });
}

export type RemoveProps = useRender.ComponentProps<'button'>;

/**
 * The X of a chip, a button of its own. Pass the icon (`<XIcon />`) as its child and say what
 * goes away in `aria-label` ("받음 지우기").
 */
export function Remove({ render, ref, ...props }: RemoveProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'button',
    props: mergeProps<'button'>({ type: 'button', className: 'ds-chip-remove' }, props),
  });
}

export interface ToggleProps<Value extends string = string> extends BaseToggle.Props<Value> {
  /** @default 'md' */
  size?: Size;
}

/**
 * A chip that is pressed on and off: the same pill, as a Base UI `Toggle`. For up to four
 * choices in one line a `ToggleGroup` reads better; these may be many and may wrap.
 */
export function Toggle<Value extends string>({
  size = 'md',
  className,
  ...props
}: ToggleProps<Value>) {
  return <BaseToggle data-size={size} {...props} className={cx('ds-chip-toggle', className)} />;
}
