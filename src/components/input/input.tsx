import { Input as BaseInput } from '@base-ui/react/input';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';
import { cx } from '../../utils/class-name';
import '../../styles/inset-button.css';
import '../../styles/text-control.css';
import './input.css';

type Size = 'sm' | 'md' | 'lg';

function withClass(base: string, className: string | undefined) {
  return className ? `${base} ${className}` : base;
}

/** What a `Group` tells its input: the ids of the text beside it (a unit), read as its description. */
const GroupContext = React.createContext<{
  ids: readonly string[];
  setIds: React.Dispatch<React.SetStateAction<readonly string[]>>;
} | null>(null);

export interface RootProps extends Omit<BaseInput.Props, 'size'> {
  /** @default 'md' */
  size?: Size;
}

export function Root({ size = 'md', className, ...props }: RootProps) {
  const group = React.use(GroupContext);
  const describedBy =
    [props['aria-describedby'], ...(group?.ids ?? [])].filter(Boolean).join(' ') || undefined;
  return (
    <BaseInput
      data-size={size}
      {...props}
      aria-describedby={describedBy}
      className={cx('ds-input', className)}
    />
  );
}

export interface GroupProps extends useRender.ComponentProps<'div'> {
  /** @default 'md' */
  size?: Size;
}

/**
 * The box when something sits beside the text: it carries the border, the focus halo and the
 * invalid and disabled states of the `Root` inside. Pressing anywhere that is not a control of
 * its own (the icon, the unit, the padding) puts the caret in the input.
 */
export function Group({ render, size = 'md', className, onMouseDown, ...props }: GroupProps) {
  const [ids, setIds] = React.useState<readonly string[]>([]);
  const context = React.useMemo(() => ({ ids, setIds }), [ids]);
  const element = useRender({
    render,
    defaultTagName: 'div',
    props: {
      'data-size': size,
      ...props,
      className: withClass('ds-input-group', className),
      onMouseDown(event: React.MouseEvent<HTMLDivElement>) {
        onMouseDown?.(event);
        if (event.defaultPrevented || event.button !== 0) return;
        if ((event.target as Element).closest('input, button, a, select, textarea')) return;
        const input = event.currentTarget.querySelector<HTMLInputElement>(':scope > input');
        if (!input) return;
        // Keeps the press from taking focus away from an input that already has it.
        event.preventDefault();
        input.focus();
      },
    },
  });
  return <GroupContext value={context}>{element}</GroupContext>;
}

export type AdornmentProps = useRender.ComponentProps<'span'>;

/**
 * An icon is decoration. Text (a unit, "원") is not the name of the input, so it is handed to the
 * input as a description: "기본 금액, 24,000, 원".
 */
function useAdornment(part: string, { render, className, id: idProp, ...props }: AdornmentProps) {
  const group = React.use(GroupContext);
  const setIds = group?.setIds;
  const generatedId = React.useId();
  const id = idProp ?? generatedId;
  const ref = React.useRef<HTMLSpanElement>(null);
  const [hasText, setHasText] = React.useState(false);

  // Children may change from an icon to text and back, so this is asked after every render.
  React.useLayoutEffect(() => {
    setHasText(Boolean(ref.current?.textContent?.trim()));
  });

  React.useLayoutEffect(() => {
    if (!setIds || !hasText) return;
    setIds((ids) => [...ids, id]);
    return () => setIds((ids) => ids.filter((other) => other !== id));
  }, [setIds, hasText, id]);

  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: { id, ...props, className: withClass(part, className) },
  });
}

export type PrefixProps = AdornmentProps;

/** Before the text: what kind of input this is (a search glass). */
export function Prefix(props: PrefixProps) {
  return useAdornment('ds-input-prefix', props);
}

export type SuffixProps = AdornmentProps;

/** After the text: its unit ("원"). */
export function Suffix(props: SuffixProps) {
  return useAdornment('ds-input-suffix', props);
}

export interface ActionProps extends useRender.ComponentProps<'button'> {
  /** Names the button, e.g. "지우기": the icon inside says nothing to a screen reader. */
  'aria-label': string;
}

/** The one small button at the end of the box (clear). It does its own job and keeps the press. */
export function Action({ render, className, ...props }: ActionProps) {
  return useRender({
    render,
    defaultTagName: 'button',
    props: {
      type: 'button' as const,
      ...props,
      className: withClass('ds-input-action', className),
    },
  });
}
