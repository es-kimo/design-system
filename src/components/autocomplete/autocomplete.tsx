import { Autocomplete as BaseAutocomplete } from '@base-ui/react/autocomplete';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import '../combobox/combobox.css';
import '../../styles/inset-button.css';
import '../../styles/list.css';
import '../../styles/surface.css';
import '../../styles/text-control.css';
import './autocomplete.css';

/**
 * A list that helps with typing: pick from it, or write something it does not have. What is
 * typed is the value, so no row is ever "chosen". (To pick one of a fixed set, use `Combobox`.)
 */
export const { Root, Portal, Collection, Value, useFilter, useFilteredItems } = BaseAutocomplete;

export interface InputGroupProps extends BaseAutocomplete.InputGroup.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * The box, the same one as `Combobox`'s: it carries the border, the focus halo and the invalid
 * state for the input inside, and holds `Clear` (or a `Spinner` while looking) at its end.
 */
export function InputGroup({ size = 'md', className, ...props }: InputGroupProps) {
  return (
    <BaseAutocomplete.InputGroup
      data-size={size}
      {...props}
      className={cx('ds-combobox-input-group ds-autocomplete-input-group', className)}
    />
  );
}

/* The box, the popup and the rows are `Combobox`'s, so they take its classes. */
export const Input = styled(BaseAutocomplete.Input, 'ds-combobox-input');
export const Clear = styled(BaseAutocomplete.Clear, 'ds-combobox-clear');
export const Trigger = styled(BaseAutocomplete.Trigger, 'ds-combobox-trigger');
export const Icon = styled(BaseAutocomplete.Icon, 'ds-combobox-icon');
export const Backdrop = styled(BaseAutocomplete.Backdrop, 'ds-combobox-backdrop');
export const Positioner = styled(
  BaseAutocomplete.Positioner,
  'ds-combobox-positioner ds-autocomplete-positioner',
);
export const Popup = styled(BaseAutocomplete.Popup, 'ds-combobox-popup ds-autocomplete-popup');
export const Arrow = styled(BaseAutocomplete.Arrow, 'ds-combobox-arrow');
export const Status = styled(BaseAutocomplete.Status, 'ds-combobox-status');
/** Kept for the rare list that must say so. By default nothing matching closes the list quietly. */
export const Empty = styled(BaseAutocomplete.Empty, 'ds-combobox-empty');
export const List = styled(BaseAutocomplete.List, 'ds-combobox-list');
export const Row = styled(BaseAutocomplete.Row, 'ds-combobox-row');
/** An icon goes in as the first child. Mark the letters that matched with `<strong>`. */
export const Item = styled(BaseAutocomplete.Item, 'ds-combobox-item ds-autocomplete-item');
export const Group = styled(BaseAutocomplete.Group, 'ds-combobox-group');
export const GroupLabel = styled(BaseAutocomplete.GroupLabel, 'ds-combobox-group-label');
export const Separator = styled(BaseAutocomplete.Separator, 'ds-combobox-separator');
