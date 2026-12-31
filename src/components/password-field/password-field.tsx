import { PasswordFieldPreview as BasePasswordField } from '@base-ui/react/password-field';
import { EyeIcon, EyeOffIcon } from '../../icons';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import '../../styles/inset-button.css';
import '../../styles/text-control.css';
import './password-field.css';

export const { Root } = BasePasswordField;

export interface GroupProps extends BasePasswordField.Group.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

/** The box: it carries the border, the focus halo and the invalid state for the input inside. */
export function Group({ size = 'md', className, ...props }: GroupProps) {
  return (
    <BasePasswordField.Group
      data-size={size}
      {...props}
      className={cx('ds-password-field-group', className)}
    />
  );
}

export const Input = styled(BasePasswordField.Input, 'ds-password-field-input');
export const Toggle = styled(BasePasswordField.Toggle, 'ds-password-field-toggle');

export type ToggleIndicatorProps = BasePasswordField.ToggleIndicator.Props;

/**
 * Draws the state the password is in, not the action: an open eye while it shows (`match="on"`),
 * a struck one while it is hidden (`match="off"`). Pass children to replace the icon.
 */
export function ToggleIndicator({ className, children, ...props }: ToggleIndicatorProps) {
  return (
    <BasePasswordField.ToggleIndicator
      {...props}
      className={cx('ds-password-field-toggle-indicator', className)}
    >
      {children ??
        (props.match === 'on' ? <EyeIcon /> : props.match === 'off' ? <EyeOffIcon /> : null)}
    </BasePasswordField.ToggleIndicator>
  );
}
