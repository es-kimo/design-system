import { Meter as BaseMeter } from '@base-ui/react/meter';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import '../../styles/bar.css';
import './meter.css';

export interface RootProps extends BaseMeter.Root.Props {
  /**
   * The color of the bar. Anything but `accent` means something, and the line of text beside
   * the meter says what.
   * @default 'accent'
   */
  tone?: 'accent' | 'success' | 'warning' | 'danger';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

/** How much there is of something. Work that is under way is a `Progress`. */
export function Root({ tone = 'accent', size = 'md', className, ...props }: RootProps) {
  return (
    <BaseMeter.Root
      data-tone={tone}
      data-size={size}
      {...props}
      className={cx('ds-meter', className)}
    />
  );
}

export const Label = styled(BaseMeter.Label, 'ds-meter-label');
export const Value = styled(BaseMeter.Value, 'ds-meter-value');
export const Track = styled(BaseMeter.Track, 'ds-meter-track');
export const Indicator = styled(BaseMeter.Indicator, 'ds-meter-indicator');
