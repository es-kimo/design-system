import type * as React from 'react';
import { type ClassName, cx } from './class-name';

/**
 * Attaches a design system class to a Base UI part and nothing else:
 * every prop (`render`, `className`, `ref`, ...) is passed through untouched.
 */
export function styled<Part extends React.ElementType>(Base: Part, className: string) {
  const Component = Base as React.ElementType;
  function Styled(props: React.ComponentProps<Part>) {
    return (
      <Component {...props} className={cx(className, props.className as ClassName<unknown>)} />
    );
  }
  Styled.displayName = className;
  return Styled;
}
