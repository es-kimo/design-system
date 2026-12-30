import type * as React from 'react';
import './skeleton.css';

export interface RootProps extends React.ComponentProps<'span'> {
  /**
   * `block` fills whatever box the usage gives it; `text` is a bar that takes up exactly one line
   * of the surrounding text.
   * @default 'block'
   */
  variant?: 'block' | 'text';
}

/**
 * Placeholder for content that is still loading. Always hidden from assistive technology:
 * mark the region being loaded with `aria-busy` instead.
 */
export function Root({ variant = 'block', className, ...props }: RootProps) {
  return (
    <span
      data-variant={variant}
      {...props}
      aria-hidden
      className={className ? `ds-skeleton ${className}` : 'ds-skeleton'}
    />
  );
}
