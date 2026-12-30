import { Button as BaseButton } from '@base-ui/react/button';
import { cx } from '../../utils/class-name';
import '../spinner/spinner.css';
import './button.css';

export interface RootProps extends BaseButton.Props {
  /** @default 'solid' */
  variant?: 'solid' | 'soft' | 'outline' | 'ghost';
  /** @default 'accent' */
  tone?: 'neutral' | 'accent' | 'danger' | 'success' | 'warning';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Shows a spinner in place of the content and blocks activation.
   * The button keeps its width and stays focusable so focus is not lost mid-action.
   */
  loading?: boolean;
}

export function Root({
  variant = 'solid',
  tone = 'accent',
  size = 'md',
  loading = false,
  disabled,
  className,
  ...props
}: RootProps) {
  return (
    <BaseButton
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      data-loading={loading ? '' : undefined}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      {...props}
      className={cx('ds-button', className)}
    />
  );
}
