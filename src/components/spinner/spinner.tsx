import type * as React from 'react';
import './spinner.css';

export type RootProps = React.ComponentProps<'span'>;

/**
 * Sizes with the surrounding text (1em) and takes its color. Announced as a status
 * when given an accessible name, decorative otherwise.
 */
export function Root({ className, ...props }: RootProps) {
  const named = props['aria-label'] != null || props['aria-labelledby'] != null;
  return (
    <span
      role={named ? 'status' : undefined}
      aria-hidden={named ? undefined : true}
      {...props}
      className={className ? `ds-spinner ${className}` : 'ds-spinner'}
    />
  );
}
