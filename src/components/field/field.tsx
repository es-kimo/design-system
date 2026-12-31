import { Field as BaseField } from '@base-ui/react/field';
import * as React from 'react';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import { ValidationModeContext } from '../form/context';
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

/** Tells the root whether the field shows an error, from inside Base UI's field state. */
function Report({ invalid, onChange }: { invalid: boolean; onChange(invalid: boolean): void }) {
  React.useEffect(() => onChange(invalid), [invalid, onChange]);
  return null;
}

export function Root({
  orientation = 'vertical',
  className,
  validationMode,
  children,
  ...props
}: RootProps) {
  // In a `Form` that checks a field when it is left, a field that shows an error is checked on
  // every change instead, until it is right: the error goes away the moment it is fixed.
  const eager = React.use(ValidationModeContext) === 'onBlur' && validationMode === undefined;
  const [invalid, setInvalid] = React.useState(false);
  return (
    <BaseField.Root
      data-orientation={orientation}
      validationMode={eager && invalid ? 'onChange' : validationMode}
      {...props}
      className={cx('ds-field', className)}
    >
      {children}
      {eager && (
        <BaseField.Validity>
          {({ validity }) => <Report invalid={validity.valid === false} onChange={setInvalid} />}
        </BaseField.Validity>
      )}
    </BaseField.Root>
  );
}
export const Label = styled(BaseField.Label, 'ds-field-label');
export const Description = styled(BaseField.Description, 'ds-field-description');
const FieldError = styled(BaseField.Error, 'ds-field-error');

export { FieldError as Error };
