import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import { useContext } from 'react';
import { cx } from '../../utils/class-name';
import { type Size, SizeContext } from './size-context';
import './toggle.css';

export interface RootProps<Value extends string = string> extends BaseToggle.Props<Value> {
  /**
   * Inside a `ToggleGroup` the group's size is used unless this is set.
   * @default 'md'
   */
  size?: Size;
}

export function Root<Value extends string>({ size, className, ...props }: RootProps<Value>) {
  const groupSize = useContext(SizeContext);
  return (
    <BaseToggle
      data-size={size ?? groupSize ?? 'md'}
      {...props}
      className={cx('ds-toggle', className)}
    />
  );
}
