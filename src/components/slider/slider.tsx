import { Slider as BaseSlider } from '@base-ui/react/slider';
import type * as React from 'react';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './slider.css';

type BaseRootProps = React.ComponentProps<typeof BaseSlider.Root>;

export type RootProps = BaseRootProps & {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
};

/**
 * `thumbAlignment` defaults to `'edge'`: at either end the thumb stops inside the track instead
 * of hanging half over it.
 */
export function Root({ size = 'md', thumbAlignment = 'edge', className, ...props }: RootProps) {
  return (
    <BaseSlider.Root
      data-size={size}
      thumbAlignment={thumbAlignment}
      {...props}
      className={cx('ds-slider', className)}
    />
  );
}

export const Label = styled(BaseSlider.Label, 'ds-slider-label');
export const Value = styled(BaseSlider.Value, 'ds-slider-value');
export const Control = styled(BaseSlider.Control, 'ds-slider-control');
export const Track = styled(BaseSlider.Track, 'ds-slider-track');
export const Indicator = styled(BaseSlider.Indicator, 'ds-slider-indicator');
export const Thumb = styled(BaseSlider.Thumb, 'ds-slider-thumb');
