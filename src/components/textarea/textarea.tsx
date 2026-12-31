import { Field as BaseField } from '@base-ui/react/field';
import type * as React from 'react';
import { cx } from '../../utils/class-name';
import '../../styles/text-control.css';
import './textarea.css';

type ControlProps = BaseField.Control.Props;
type SharedProps = 'className' | 'style' | 'render' | 'defaultValue' | 'onValueChange';

export interface RootProps
  extends Omit<React.ComponentProps<'textarea'>, SharedProps>,
    Pick<ControlProps, SharedProps> {
  /**
   * Grows with the content instead of scrolling, in browsers that support `field-sizing`.
   * @default false
   */
  autoSize?: boolean;
}

/** Base UI has no textarea primitive: `Field.Control` rendered as a `<textarea>` keeps the Field wiring. */
export function Root({ autoSize = false, className, ...props }: RootProps) {
  return (
    <BaseField.Control
      render={<textarea />}
      data-auto-size={autoSize ? '' : undefined}
      {...(props as ControlProps)}
      className={cx('ds-textarea', className)}
    />
  );
}
