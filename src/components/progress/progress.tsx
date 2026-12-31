import { Progress as BaseProgress } from '@base-ui/react/progress';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import '../../styles/bar.css';
import './progress.css';

export interface RootProps extends BaseProgress.Root.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Root({ size = 'md', className, ...props }: RootProps) {
  return <BaseProgress.Root data-size={size} {...props} className={cx('ds-progress', className)} />;
}

export const Label = styled(BaseProgress.Label, 'ds-progress-label');
export const Value = styled(BaseProgress.Value, 'ds-progress-value');
export const Track = styled(BaseProgress.Track, 'ds-progress-track');
export const Indicator = styled(BaseProgress.Indicator, 'ds-progress-indicator');
