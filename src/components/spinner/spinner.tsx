import type * as React from 'react';
import './spinner.css';

export interface RootProps extends React.ComponentProps<'span'> {
  /**
   * 16 / 18 / 24px, the sizes of an icon. Anything else is given with `--ds-spinner-size` and
   * `--ds-spinner-thickness`.
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Takes the color of the surrounding text. Announced as a status when given an accessible name,
 * decorative otherwise.
 */
export function Root({ size = 'md', className, ...props }: RootProps) {
  const named = props['aria-label'] != null || props['aria-labelledby'] != null;
  return (
    <span
      role={named ? 'status' : undefined}
      aria-hidden={named ? undefined : true}
      data-size={size}
      {...props}
      className={className ? `ds-spinner ${className}` : 'ds-spinner'}
    />
  );
}
