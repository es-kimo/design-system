import { Form as BaseForm } from '@base-ui/react/form';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cx } from '../../utils/class-name';
import { ValidationModeContext } from './context';
import './form.css';

// biome-ignore lint/suspicious/noExplicitAny: the same bound as Base UI's `Form`.
type Values = Record<string, any>;

export type RootProps<FormValues extends Values = Values> = BaseForm.Props<FormValues>;

/**
 * Fields sent together. A field is first checked when it is left (`validationMode="onBlur"`,
 * where Base UI waits for the submit), and a field that shows an error is checked again on every
 * change until it is right. Submitting checks every field and moves focus to the first one that
 * is wrong; `errors` from the server appear under their fields in the same place.
 */
export function Root<FormValues extends Values = Values>({
  validationMode = 'onBlur',
  className,
  ...props
}: RootProps<FormValues>) {
  return (
    <ValidationModeContext value={validationMode}>
      <BaseForm<FormValues>
        validationMode={validationMode}
        {...props}
        className={cx('ds-form', className)}
      />
    </ValidationModeContext>
  );
}

export type ActionsProps = useRender.ComponentProps<'div'>;

/** The buttons under the last field. Two of them split 1:2, and the filled one takes the wide side. */
export function Actions({ render, ref, ...props }: ActionsProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-form-actions' }, props),
  });
}
