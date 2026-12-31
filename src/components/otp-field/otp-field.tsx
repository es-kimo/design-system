import { OTPField as BaseOTPField } from '@base-ui/react/otp-field';
import { styled } from '../../utils/styled';
import '../../styles/text-control.css';
import './otp-field.css';

/**
 * A code sent by text message, one box for each character. The first box takes the name of the
 * field (`Field.Label`); give the others an `aria-label` that says which one they are.
 * `onValueComplete` fires once every box is filled, so checking can start without a press.
 */
export const Root = styled(BaseOTPField.Root, 'ds-otp-field');
export const Input = styled(BaseOTPField.Input, 'ds-otp-field-input');
/** Re-exported as it is. The six boxes of a code stand together without one. */
export const { Separator } = BaseOTPField;
