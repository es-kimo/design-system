import { Field as BaseField } from '@base-ui/react/field';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './field.css';

/** `Control` is the unstyled escape hatch; styled controls (`Input`, ...) register with the field on their own. */
export const { Control, Validity, Item } = BaseField;

export interface RootProps extends BaseField.Root.Props {
  /**
   * `horizontal` puts the label in a column of its own beside the control, for the editing forms
   * of a wide screen. The field never switches by itself: the place that uses it decides.
   * @default 'vertical'
   */
  orientation?: 'vertical' | 'horizontal';
}

export function Root({ orientation = 'vertical', className, ...props }: RootProps) {
  return (
    <BaseField.Root
      data-orientation={orientation}
      {...props}
      className={cx('ds-field', className)}
    />
  );
}
export const Label = styled(BaseField.Label, 'ds-field-label');
export const Description = styled(BaseField.Description, 'ds-field-description');
const FieldError = styled(BaseField.Error, 'ds-field-error');

export { FieldError as Error };
