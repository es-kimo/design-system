export type ClassName<State> = string | ((state: State) => string | undefined) | undefined;

/** Prepends the design system class while keeping Base UI's state-callback form working. */
export function cx<State>(base: string, className: ClassName<State>) {
  if (typeof className === 'function') {
    return (state: State) => {
      const extra = className(state);
      return extra ? `${base} ${extra}` : base;
    };
  }
  return className ? `${base} ${className}` : base;
}
