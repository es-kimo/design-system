import { ListboxPreview as BaseListbox } from '@base-ui/react/listbox';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { styled } from '../../utils/styled';
import '../../styles/list.css';
import './listbox.css';

/**
 * A list to choose from that is always open: the list of a `Select`, put on the page or in a
 * sheet. Up to four choices are a `Radio`; a `Listbox` is for more, or for rows with a face or
 * a description.
 */
export const { Root } = BaseListbox;

export const Label = styled(BaseListbox.Label, 'ds-listbox-label');
export const List = styled(BaseListbox.List, 'ds-listbox-list');
export const Item = styled(BaseListbox.Item, 'ds-listbox-item');
export const ItemIndicator = styled(BaseListbox.ItemIndicator, 'ds-listbox-item-indicator');
export const Group = styled(BaseListbox.Group, 'ds-listbox-group');
export const GroupLabel = styled(BaseListbox.GroupLabel, 'ds-listbox-group-label');

export type ItemTextProps = useRender.ComponentProps<'span'>;

/** The name of the row. It takes the room between what comes first and the check at the end. */
export function ItemText({ render, ref, ...props }: ItemTextProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-listbox-item-text' }, props),
  });
}

export type ItemDescriptionProps = useRender.ComponentProps<'span'>;

/**
 * One line under the name, inside `ItemText`. A row that cannot be chosen is not hidden: this
 * line says why ("받을 계좌를 아직 안 적었어요").
 */
export function ItemDescription({ render, ref, ...props }: ItemDescriptionProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: mergeProps<'span'>({ className: 'ds-listbox-item-description' }, props),
  });
}

export type EmptyProps = useRender.ComponentProps<'div'>;

/** Nothing to choose from yet: said in words, in the place of `List`. */
export function Empty({ render, ref, ...props }: EmptyProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-listbox-empty' }, props),
  });
}
