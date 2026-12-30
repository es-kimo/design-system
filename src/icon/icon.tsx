import type * as React from 'react';
import './icon.css';

export type IconProps = React.SVGProps<SVGSVGElement>;

/**
 * Base of every icon. Sizes with the surrounding text (1em), takes its color,
 * and is decorative unless given an accessible name.
 */
export function Icon({ className, ...props }: IconProps) {
  const named = props['aria-label'] != null || props['aria-labelledby'] != null;
  return (
    <svg
      width="1em"
      height="1em"
      role={named ? 'img' : undefined}
      aria-hidden={named ? undefined : true}
      {...props}
      className={className ? `ds-icon ${className}` : 'ds-icon'}
    />
  );
}
