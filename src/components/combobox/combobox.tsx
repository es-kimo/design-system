import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import '../../styles/chip.css';
import '../../styles/inset-button.css';
import '../../styles/list.css';
import '../../styles/surface.css';
import '../../styles/text-control.css';
import './combobox.css';

export const { Root, Portal, Collection, useFilter, useFilteredItems, createItems } = BaseCombobox;

export interface InputGroupProps extends BaseCombobox.InputGroup.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * The box: it carries the border, the focus halo and the invalid state for the input inside,
 * and holds `Clear` and `Trigger` at its end. With `Chips` it grows with what has been picked.
 */
export function InputGroup({ size = 'md', className, ...props }: InputGroupProps) {
  return (
    <BaseCombobox.InputGroup
      data-size={size}
      {...props}
      className={cx('ds-combobox-input-group', className)}
    />
  );
}

export const Label = styled(BaseCombobox.Label, 'ds-combobox-label');
export const Input = styled(BaseCombobox.Input, 'ds-combobox-input');
export const Value = BaseCombobox.Value;
export const Clear = styled(BaseCombobox.Clear, 'ds-combobox-clear');
export const Trigger = styled(BaseCombobox.Trigger, 'ds-combobox-trigger');
export const Icon = styled(BaseCombobox.Icon, 'ds-combobox-icon');
export const Chips = styled(BaseCombobox.Chips, 'ds-combobox-chips');
export const Chip = styled(BaseCombobox.Chip, 'ds-combobox-chip');
export const ChipRemove = styled(BaseCombobox.ChipRemove, 'ds-combobox-chip-remove');
export const Backdrop = styled(BaseCombobox.Backdrop, 'ds-combobox-backdrop');
export const Positioner = styled(BaseCombobox.Positioner, 'ds-combobox-positioner');
export const Popup = styled(BaseCombobox.Popup, 'ds-combobox-popup');
export const Arrow = styled(BaseCombobox.Arrow, 'ds-combobox-arrow');
export const Status = styled(BaseCombobox.Status, 'ds-combobox-status');
export const Empty = styled(BaseCombobox.Empty, 'ds-combobox-empty');
export const List = styled(BaseCombobox.List, 'ds-combobox-list');
export const Row = styled(BaseCombobox.Row, 'ds-combobox-row');
export const Item = styled(BaseCombobox.Item, 'ds-combobox-item');
export const ItemIndicator = styled(BaseCombobox.ItemIndicator, 'ds-combobox-item-indicator');
export const Group = styled(BaseCombobox.Group, 'ds-combobox-group');
export const GroupLabel = styled(BaseCombobox.GroupLabel, 'ds-combobox-group-label');
export const Separator = styled(BaseCombobox.Separator, 'ds-combobox-separator');
