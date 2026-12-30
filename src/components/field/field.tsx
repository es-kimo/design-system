import { Field as BaseField } from '@base-ui/react/field';
import { styled } from '../../utils/styled';
import './field.css';

/** `Control` is the unstyled escape hatch; styled controls (`Input`, ...) register with the field on their own. */
export const { Control, Validity, Item } = BaseField;

export const Root = styled(BaseField.Root, 'ds-field');
export const Label = styled(BaseField.Label, 'ds-field-label');
export const Description = styled(BaseField.Description, 'ds-field-description');
const FieldError = styled(BaseField.Error, 'ds-field-error');

export { FieldError as Error };
