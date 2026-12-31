import * as React from 'react';
import { Input as TextInput } from '../input';
import { formatTyped, parseTyped, type TypedDate, toDate } from './dates';

export type InputValueDetails = Pick<TypedDate, 'error' | 'digits'>;

export interface InputProps
  extends Omit<TextInput.RootProps, 'value' | 'defaultValue' | 'onValueChange' | 'type'> {
  /** The day as `YYYY-MM-DD`, the same value a calendar has. `null` while there is none. */
  value?: string | null;
  defaultValue?: string | null;
  /**
   * Called as the digits change. The value is `null` until they are a whole, real date, and
   * the details say why: `incomplete`, or `invalid` (13월, 2월 30일).
   */
  onValueChange?: (value: string | null, details: InputValueDetails) => void;
  /** For the day of the week. @default 'ko-KR' */
  locale?: string;
}

const digitsOf = (day: string | null | undefined) => (day ? day.replaceAll('-', '') : '');

/** Where the caret goes so that `count` digits stand before it. */
function caretAfter(text: string, count: number) {
  if (count <= 0) return 0;
  let seen = 0;
  for (let index = 0; index < text.length; index++) {
    if (/\d/.test(text[index]) && ++seen === count) {
      // After the last digit the caret also passes the dot that was put there for it.
      return seen === text.replace(/\D/g, '').length ? text.length : index + 1;
    }
  }
  return text.length;
}

/**
 * A date that is typed, for days too far to page to (a birthday). Eight digits get their dots
 * as they are typed ("2026. 12. 24."), and the day of the week once the input is left
 * ("2026. 12. 24. (목)"). It is an `Input.Root`: put it in an `Input.Group` with a button that
 * opens a calendar on the same value, and let a `Field` say what is wrong (`parseTyped` reads
 * the text its `validate` is given).
 */
export function Input({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  locale = 'ko-KR',
  onChange,
  onFocus,
  onBlur,
  ref,
  ...props
}: InputProps) {
  const [digits, setDigits] = React.useState(() => digitsOf(valueProp ?? defaultValue));
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const caret = React.useRef<number | null>(null);

  // A day chosen elsewhere (the calendar beside the input) replaces what was typed. While the
  // value is `null` the digits are kept: they are what is still being typed.
  const [seen, setSeen] = React.useState(valueProp);
  if (valueProp !== seen) {
    setSeen(valueProp);
    if (valueProp !== undefined && valueProp !== parseTyped(digits).value) {
      setDigits(digitsOf(valueProp));
    }
  }

  const typed = parseTyped(digits);
  const weekday = React.useMemo(
    () =>
      typed.value &&
      new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' }).format(
        toDate(typed.value),
      ),
    [locale, typed.value],
  );
  const text = !focused && weekday ? `${formatTyped(digits)} (${weekday})` : formatTyped(digits);

  // The dots moved the text under the caret: put it back among the same digits.
  React.useLayoutEffect(() => {
    if (caret.current === null) return;
    const at = caretAfter(text, caret.current);
    caret.current = null;
    inputRef.current?.setSelectionRange(at, at);
  });

  return (
    <TextInput.Root
      inputMode="numeric"
      autoComplete="off"
      {...props}
      ref={ref ? mergeRefs(ref, inputRef) : inputRef}
      type="text"
      value={text}
      onChange={(event) => {
        onChange?.(event);
        const input = event.currentTarget;
        const at = input.selectionStart ?? input.value.length;
        let next = input.value.replace(/\D/g, '').slice(0, 8);
        let before = input.value.slice(0, at).replace(/\D/g, '').length;
        // Backspace took only a dot or a space: take the digit before it too, or nothing moves.
        if (next === digits && input.value.length < text.length && before > 0) {
          next = next.slice(0, before - 1) + next.slice(before);
          before -= 1;
        }
        caret.current = Math.min(before, next.length);
        if (next === digits) return;
        setDigits(next);
        const { value, error } = parseTyped(next);
        onValueChange?.(value, { error, digits: next });
      }}
      onFocus={(event) => {
        onFocus?.(event);
        setFocused(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        setFocused(false);
      }}
    />
  );
}

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    }
  };
}
