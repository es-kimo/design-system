import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './switch.css';

export interface RootProps extends BaseSwitch.Root.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Root({ size = 'md', className, ...props }: RootProps) {
  return <BaseSwitch.Root data-size={size} {...props} className={cx('ds-switch', className)} />;
}

export const Thumb = styled(BaseSwitch.Thumb, 'ds-switch-thumb');
