import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import * as DsButton from '../button/button';
import * as DsInput from '../input/input';
import './toolbar.css';

/**
 * One line of tools above a list or a table: finding and filtering at the left, views and small
 * actions at the right. Name it (`aria-label`). The first tool of the right-hand side takes
 * `data-align="end"`, which pushes it and everything after it to the end of the line.
 */
export const Root = styled(BaseToolbar.Root, 'ds-toolbar');
export const Group = styled(BaseToolbar.Group, 'ds-toolbar-group');
export const Link = styled(BaseToolbar.Link, 'ds-toolbar-link');
export const Separator = styled(BaseToolbar.Separator, 'ds-toolbar-separator');

export interface ButtonProps
  extends BaseToolbar.Button.Props,
    Pick<DsButton.RootProps, 'variant' | 'tone' | 'size'> {}

/**
 * A `Button` of the toolbar's height: `ghost` `neutral` `sm` unless told otherwise, never
 * `solid`. With `render` it is whatever is rendered (a `Select.Trigger`, a `Menu.Trigger`).
 */
export function Button({
  variant = 'ghost',
  tone = 'neutral',
  size = 'sm',
  render,
  className,
  ...props
}: ButtonProps) {
  return (
    <BaseToolbar.Button
      render={render ?? <DsButton.Root variant={variant} tone={tone} size={size} />}
      {...props}
      className={cx('ds-toolbar-button', className)}
    />
  );
}

export interface InputProps extends Omit<BaseToolbar.Input.Props, 'size'> {
  /** @default 'sm' */
  size?: DsInput.RootProps['size'];
}

/** An `Input` of the toolbar's height. It goes inside an `Input.Group` like any other. */
export function Input({ size = 'sm', render, className, ...props }: InputProps) {
  return (
    <BaseToolbar.Input
      render={render ?? <DsInput.Root size={size} />}
      {...props}
      className={cx('ds-toolbar-input', className)}
    />
  );
}
