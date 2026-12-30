import { Radio as BaseRadio } from '@base-ui/react/radio';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './radio.css';

export interface RootProps<Value = unknown> extends BaseRadio.Root.Props<Value> {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Root<Value>({ size = 'md', className, ...props }: RootProps<Value>) {
  return <BaseRadio.Root data-size={size} {...props} className={cx('ds-radio', className)} />;
}

export const Indicator = styled(BaseRadio.Indicator, 'ds-radio-indicator');
