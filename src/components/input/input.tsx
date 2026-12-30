import { Input as BaseInput } from '@base-ui/react/input';
import { cx } from '../../utils/class-name';
import './input.css';

export interface RootProps extends Omit<BaseInput.Props, 'size'> {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Root({ size = 'md', className, ...props }: RootProps) {
  return <BaseInput data-size={size} {...props} className={cx('ds-input', className)} />;
}
