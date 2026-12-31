import { NumberField as BaseNumberField } from '@base-ui/react/number-field';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import '../../styles/text-control.css';
import './number-field.css';

export interface RootProps extends BaseNumberField.Root.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Root({ size = 'md', className, ...props }: RootProps) {
  return (
    <BaseNumberField.Root
      data-size={size}
      {...props}
      className={cx('ds-number-field', className)}
    />
  );
}

export const ScrubArea = styled(BaseNumberField.ScrubArea, 'ds-number-field-scrub-area');
export const ScrubAreaCursor = styled(
  BaseNumberField.ScrubAreaCursor,
  'ds-number-field-scrub-area-cursor',
);
/** The box: it carries the border, the focus halo and the invalid state for the input inside. */
export const Group = styled(BaseNumberField.Group, 'ds-number-field-group');
export const Decrement = styled(BaseNumberField.Decrement, 'ds-number-field-button');
export const Input = styled(BaseNumberField.Input, 'ds-number-field-input');
export const Increment = styled(BaseNumberField.Increment, 'ds-number-field-button');
