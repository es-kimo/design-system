import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { CheckIcon, MinusIcon } from '../../icons';
import { cx } from '../../utils/class-name';
import './checkbox.css';

export interface RootProps extends BaseCheckbox.Root.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Root({ size = 'md', className, ...props }: RootProps) {
  return <BaseCheckbox.Root data-size={size} {...props} className={cx('ds-checkbox', className)} />;
}

export type IndicatorProps = BaseCheckbox.Indicator.Props;

/** Draws the check or the indeterminate dash on its own; pass children to replace both. */
export function Indicator({ className, children, ...props }: IndicatorProps) {
  return (
    <BaseCheckbox.Indicator {...props} className={cx('ds-checkbox-indicator', className)}>
      {children ?? (
        <>
          <CheckIcon className="ds-checkbox-check" />
          <MinusIcon className="ds-checkbox-minus" />
        </>
      )}
    </BaseCheckbox.Indicator>
  );
}
