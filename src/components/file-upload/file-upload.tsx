import { Field as BaseField } from '@base-ui/react/field';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import * as React from 'react';
import * as DsButton from '../button/button';
import './file-upload.css';

/** Why a file was turned away: its kind (`accept`), its weight (`maxSize`) or one too many (`maxFiles`). */
export type RejectionReason = 'type' | 'size' | 'count';

export interface Rejection {
  file: File;
  reason: RejectionReason;
}

interface Context {
  disabled: boolean;
  open(): void;
  take(files: readonly File[]): void;
}

const FileUploadContext = React.createContext<Context | null>(null);

function useFileUpload(part: string) {
  const context = React.use(FileUploadContext);
  if (!context) throw new Error(`FileUpload.${part} must be used inside FileUpload.Root`);
  return context;
}

/** `accept` as the file input reads it: extensions (".jpg"), kinds ("image/*") and exact types. */
function accepts(accept: string | undefined, file: File) {
  const rules = (accept ?? '')
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return rules.some((rule) => {
    if (rule.startsWith('.')) return name.endsWith(rule);
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

export interface RootProps {
  /** What may be picked, as on a file input: `"image/jpeg,image/png"`, `".pdf"`. */
  accept?: string;
  /**
   * More than one file at a time.
   * @default false
   */
  multiple?: boolean;
  /** How many files there may be in all. */
  maxFiles?: number;
  /** How many of them are already there: what is left is `maxFiles - count`. */
  count?: number;
  /** The weight of one file, in bytes. */
  maxSize?: number;
  /** @default false */
  disabled?: boolean;
  /** The files that passed. Sending them is the usage's job. */
  onFilesAccepted?: (files: File[]) => void;
  /** The files that did not, each with the reason. */
  onFilesRejected?: (rejections: Rejection[]) => void;
  children?: React.ReactNode;
}

/**
 * Holds the picking: the conditions, and the one file input that the `Dropzone` and the `Trigger`
 * open. It draws nothing but that input, which is never seen. Files that were chosen, dropped or
 * pasted are checked here and handed on; keeping and sending them belongs to the usage.
 */
export function Root({
  accept,
  multiple = false,
  maxFiles,
  count = 0,
  maxSize,
  disabled = false,
  onFilesAccepted,
  onFilesRejected,
  children,
}: RootProps) {
  const input = React.useRef<HTMLInputElement>(null);
  const take = (files: readonly File[]) => {
    if (disabled || files.length === 0) return;
    const room = Math.min(multiple ? Infinity : 1, (maxFiles ?? Infinity) - count);
    const accepted: File[] = [];
    const rejected: Rejection[] = [];
    for (const file of files) {
      if (!accepts(accept, file)) rejected.push({ file, reason: 'type' });
      else if (maxSize !== undefined && file.size > maxSize)
        rejected.push({ file, reason: 'size' });
      else if (accepted.length >= room) rejected.push({ file, reason: 'count' });
      else accepted.push(file);
    }
    if (accepted.length > 0) onFilesAccepted?.(accepted);
    if (rejected.length > 0) onFilesRejected?.(rejected);
  };
  const context: Context = { disabled, open: () => input.current?.click(), take };
  return (
    <FileUploadContext value={context}>
      {children}
      <input
        ref={input}
        type="file"
        hidden
        tabIndex={-1}
        aria-hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => {
          take(Array.from(event.currentTarget.files ?? []));
          // The same file can be picked again after it was removed.
          event.currentTarget.value = '';
        }}
      />
    </FileUploadContext>
  );
}

type FieldProps = React.ComponentProps<'button'> & Record<`data-${string}`, unknown>;

/**
 * A button that a `Field` treats as its control: the label names it and the description and the
 * error describe it. Its own text stays part of its name ("영수증 사진, 사진을 끌어다 놓거나 고르세요").
 */
function fieldButton(render: (field: FieldProps) => React.ReactElement) {
  const Control = BaseField.Control as React.ElementType;
  return (
    <Control
      render={({ value, defaultValue, onChange, ...field }: FieldProps) => {
        const labelledBy = field['aria-labelledby'];
        return render({
          ...field,
          'aria-labelledby': labelledBy && field.id ? `${labelledBy} ${field.id}` : labelledBy,
        });
      }}
    />
  );
}

export interface DropzoneState {
  /** Files are being held over the box: letting go drops them here. */
  dragging: boolean;
  disabled: boolean;
}

export interface DropzoneProps extends Omit<useRender.ComponentProps<'button'>, 'children'> {
  /** A function is told whether files are over the box, to say "여기에 놓으세요". */
  children?: React.ReactNode | ((state: DropzoneState) => React.ReactNode);
}

function carriesFiles(event: React.DragEvent) {
  return Array.from(event.dataTransfer.types).includes('Files');
}

/**
 * The whole box is the button: a press, Enter or Space opens the file picker. Dropping files on
 * it and pasting into it are extras on top of that. Say the conditions inside it (`Hint`).
 */
export function Dropzone({
  render,
  ref,
  children,
  disabled: disabledProp,
  ...props
}: DropzoneProps) {
  const { open, take, disabled: rootDisabled } = useFileUpload('Dropzone');
  const [dragging, setDragging] = React.useState(false);
  // Entering a child fires `dragleave` on the box right after `dragenter` on the child.
  const depth = React.useRef(0);
  return fieldButton((field) => {
    const disabled = Boolean(disabledProp || rootDisabled || field.disabled);
    const over = dragging && !disabled;
    const stop = () => {
      depth.current = 0;
      setDragging(false);
    };
    return (
      <FieldButton
        render={render}
        ref={ref}
        props={mergeProps<'button'>(
          {
            ...field,
            type: 'button',
            className: 'ds-file-upload-dropzone',
            disabled,
            'data-dragging': over ? '' : undefined,
            'data-disabled': disabled ? '' : undefined,
            onClick: open,
            onDragEnter(event) {
              if (disabled || !carriesFiles(event)) return;
              depth.current += 1;
              setDragging(true);
            },
            onDragOver(event) {
              // Without this the browser opens the file instead of dropping it here.
              if (!disabled && carriesFiles(event)) event.preventDefault();
            },
            onDragLeave(event) {
              if (disabled || !carriesFiles(event)) return;
              depth.current -= 1;
              if (depth.current <= 0) stop();
            },
            onDrop(event) {
              if (!carriesFiles(event)) return;
              event.preventDefault();
              stop();
              take(Array.from(event.dataTransfer.files));
            },
            onPaste(event) {
              take(Array.from(event.clipboardData.files));
            },
            children:
              typeof children === 'function' ? children({ dragging: over, disabled }) : children,
          } as React.ComponentProps<'button'>,
          props,
        )}
      />
    );
  });
}

interface FieldButtonProps {
  render: DropzoneProps['render'];
  ref: DropzoneProps['ref'];
  props: React.ComponentProps<'button'>;
}

function FieldButton({ render, ref, props }: FieldButtonProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'button',
    props: props as Record<string, unknown>,
  });
}

export type TriggerProps = useRender.ComponentProps<'button'>;

/**
 * Only opens the file picker: the one button a narrow screen has in place of the box (the photo
 * library and the camera are the system's to offer). Give it a `Button` through `render`.
 */
export function Trigger({ render, ref, disabled: disabledProp, ...props }: TriggerProps) {
  const { open, disabled: rootDisabled } = useFileUpload('Trigger');
  return fieldButton((field) => (
    <FieldButton
      render={render}
      ref={ref}
      props={mergeProps<'button'>(
        {
          ...field,
          type: 'button',
          className: 'ds-file-upload-trigger',
          disabled: Boolean(disabledProp || rootDisabled || field.disabled),
          onClick: open,
        },
        props,
      )}
    />
  ));
}

export type HintProps = useRender.ComponentProps<'span'>;

/** The conditions, said before anything is picked: "JPG, PNG · 한 장에 5MB까지 · 3장까지". */
export function Hint({ render, ref, ...props }: HintProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-file-upload-hint' }, props),
  });
}

export type ListProps = useRender.ComponentProps<'ul'>;

/** What was picked, one row each, under the box or the button. */
export function List({ render, ref, ...props }: ListProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'ul',
    props: mergeProps<'ul'>({ className: 'ds-file-upload-list' }, props),
  });
}

export interface ItemProps extends useRender.ComponentProps<'li'> {
  /**
   * Where this file is: on its way, there, or failed. The usage knows; the row only shows it.
   * @default 'done'
   */
  status?: 'uploading' | 'done' | 'error';
}

/**
 * One file: `ItemMedia`, `ItemName` and `ItemMeta`, then its buttons ("다시 올리기" on a failed
 * row, and `ItemRemove` last).
 */
export function Item({ render, ref, status = 'done', ...props }: ItemProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'li',
    props: mergeProps<'li'>(
      { className: 'ds-file-upload-item', 'data-status': status } as object,
      props,
    ),
  });
}

export type ItemMediaProps = useRender.ComponentProps<'span'>;

/** The place of the picture at the start of the row: an icon for the kind of file. */
export function ItemMedia({ render, ref, ...props }: ItemMediaProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      { className: 'ds-file-upload-item-media', 'aria-hidden': true },
      props,
    ),
  });
}

export type ItemNameProps = useRender.ComponentProps<'span'>;

export function ItemName({ render, ref, ...props }: ItemNameProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-file-upload-item-name' }, props),
  });
}

export type ItemMetaProps = useRender.ComponentProps<'span'>;

/**
 * Under the name: the size when done ("1.2MB"), a `Progress` and its number on the way, the
 * failure in words ("올리지 못했어요.").
 */
export function ItemMeta({ render, ref, ...props }: ItemMetaProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-file-upload-item-meta' }, props),
  });
}

export interface ItemRemoveProps extends DsButton.RootProps {
  /** Names the button, with the file it removes: "등산 입장권.jpg 지우기". */
  'aria-label': string;
}

/** The X at the end of the row. Taking the file out of the list is the usage's `onClick`. */
export function ItemRemove({ className, ...props }: ItemRemoveProps) {
  return (
    <DsButton.Root
      variant="ghost"
      tone="neutral"
      size="sm"
      {...props}
      className={(state) => {
        const extra = typeof className === 'function' ? className(state) : className;
        return extra ? `ds-file-upload-item-remove ${extra}` : 'ds-file-upload-item-remove';
      }}
    />
  );
}
