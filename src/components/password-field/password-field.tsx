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

export type ToggleProps = BasePasswordField.Toggle.Props;

/**
 * Base UI keeps the value and the focus across a toggle; the caret is added here. Switching an
 * input's `type` sends the caret back to the start in some browsers, so it is put back once the
 * type has changed.
 */
export function Toggle({ className, onClickCapture, ...props }: ToggleProps) {
  return (
    <BasePasswordField.Toggle
      {...props}
      onClickCapture={(event) => {
        onClickCapture?.(event);
        keepCaret(event.currentTarget);
      }}
      className={cx('ds-password-field-toggle', className)}
    />
  );
}

function keepCaret(toggle: Element) {
  const id = toggle.getAttribute('aria-controls');
  const input = id && (toggle.getRootNode() as Document | ShadowRoot).getElementById(id);
  if (!(input instanceof HTMLInputElement)) return;
  const { selectionStart, selectionEnd, selectionDirection } = input;
  const observer = new MutationObserver(() => {
    observer.disconnect();
    // The caret is lost when the input is next laid out, not when the attribute is set (Chrome 153).
    input.getBoundingClientRect();
    input.setSelectionRange(selectionStart, selectionEnd, selectionDirection ?? undefined);
  });
  observer.observe(input, { attributes: true, attributeFilter: ['type'] });
  // The change may have been cancelled (`onRevealedChange`), and then there is nothing to wait for.
  setTimeout(() => observer.disconnect());
}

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
