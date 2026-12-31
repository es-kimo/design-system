import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';
import './stepper.css';

export type State = 'done' | 'current' | 'upcoming';
export type Variant = 'steps' | 'bar';

const VariantContext = React.createContext<Variant>('steps');
const StateContext = React.createContext<State>('upcoming');

export interface RootProps extends useRender.ComponentProps<'ol'> {
  /**
   * `steps`: a numbered circle and a name for every step, for a wide screen. `bar`: a thin bar
   * of cells under the head of a narrow screen. Whoever uses it chooses; it never changes itself.
   * @default 'steps'
   */
  variant?: Variant;
  /** `vertical` when every step needs a line of description. @default 'horizontal' */
  orientation?: 'horizontal' | 'vertical';
}

/** "4단계 중 2단계", counted from the steps handed to a bar. */
function position(children: React.ReactNode) {
  const steps = React.Children.toArray(children).filter(React.isValidElement);
  const current = steps.findIndex((step) => (step.props as StepProps).state === 'current');
  return current < 0 ? undefined : `${steps.length}단계 중 ${current + 1}단계`;
}

/**
 * Where the user is in a task of two to five screens. With steps it is an ordered list: name
 * it ("새 정산 단계"). A bar is a picture with one sentence for a name ("4단계 중 2단계"), worked
 * out from its `Step`s unless `aria-label` says it.
 */
export function Root({
  render,
  ref,
  variant = 'steps',
  orientation = 'horizontal',
  ...props
}: RootProps) {
  const bar = variant === 'bar';
  const element = useRender({
    render,
    ref,
    defaultTagName: bar ? 'div' : 'ol',
    props: mergeProps<'ol'>(
      {
        className: 'ds-stepper',
        role: bar ? 'img' : undefined,
        'aria-label': bar ? position(props.children) : undefined,
        'data-variant': variant,
        'data-orientation': bar ? undefined : orientation,
      } as object,
      props,
    ),
  });
  return <VariantContext value={variant}>{element}</VariantContext>;
}

export interface StepProps extends useRender.ComponentProps<'li'> {
  /** Behind the user, where the user is, or still ahead. */
  state: State;
}

/**
 * One step. Its number, the check that replaces it once done and the line to the next step are
 * drawn by CSS. The step the user is on says so (`aria-current="step"`).
 */
export function Step({ render, ref, state, ...props }: StepProps) {
  const bar = React.use(VariantContext) === 'bar';
  const element = useRender({
    render,
    ref,
    defaultTagName: bar ? 'span' : 'li',
    props: mergeProps<'li'>(
      {
        className: 'ds-stepper-step',
        'aria-current': state === 'current' && !bar ? 'step' : undefined,
        'data-state': state,
      } as object,
      props,
    ),
  });
  return <StateContext value={state}>{element}</StateContext>;
}

export type TriggerProps = useRender.ComponentProps<'button'>;

/**
 * The name of a step, as the button that goes back to it. Only a step that is done can be
 * pressed: on the others it is disabled and reads as plain text. Forward is the foot's button.
 */
export function Trigger({ render, ref, ...props }: TriggerProps) {
  const disabled = React.use(StateContext) !== 'done';
  return useRender({
    render,
    ref,
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        type: 'button',
        className: 'ds-stepper-trigger',
        disabled,
        'data-disabled': disabled ? '' : undefined,
      } as object,
      props,
    ),
  });
}

export type DescriptionProps = useRender.ComponentProps<'span'>;

/** One line under the name of a step, in a vertical stepper. */
export function Description({ render, ref, ...props }: DescriptionProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-stepper-description' }, props),
  });
}
