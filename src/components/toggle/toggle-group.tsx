import { ToggleGroup as BaseToggleGroup } from '@base-ui/react/toggle-group';
import { cx } from '../../utils/class-name';
import { type Size, SizeContext } from './size-context';
import './toggle.css';

export interface RootProps<Value extends string = string> extends BaseToggleGroup.Props<Value> {
  /**
   * The height of the band; the toggles inside take it too.
   * @default 'md'
   */
  size?: Size;
}

export function Root<Value extends string>({ size = 'md', className, ...props }: RootProps<Value>) {
  return (
    <SizeContext value={size}>
      <BaseToggleGroup data-size={size} {...props} className={cx('ds-toggle-group', className)} />
    </SizeContext>
  );
}
