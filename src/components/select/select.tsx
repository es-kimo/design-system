import { Select as BaseSelect } from '@base-ui/react/select';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import '../../styles/list.css';
import '../../styles/surface.css';
import '../../styles/text-control.css';
import './select.css';

export const { Root, Portal, FilterProvider, useFilter } = BaseSelect;

export interface TriggerProps extends BaseSelect.Trigger.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

export function Trigger({ size = 'md', className, ...props }: TriggerProps) {
  return (
    <BaseSelect.Trigger
      data-size={size}
      {...props}
      className={cx('ds-select-trigger', className)}
    />
  );
}

export const Label = styled(BaseSelect.Label, 'ds-select-label');
export const Value = styled(BaseSelect.Value, 'ds-select-value');
export const Icon = styled(BaseSelect.Icon, 'ds-select-icon');
export const Backdrop = styled(BaseSelect.Backdrop, 'ds-select-backdrop');
export const Positioner = styled(BaseSelect.Positioner, 'ds-select-positioner');
export const Popup = styled(BaseSelect.Popup, 'ds-select-popup');
export const Arrow = styled(BaseSelect.Arrow, 'ds-select-arrow');
export const Input = styled(BaseSelect.Input, 'ds-select-input');
export const Clear = styled(BaseSelect.Clear, 'ds-select-clear');
export const Empty = styled(BaseSelect.Empty, 'ds-select-empty');
export const List = styled(BaseSelect.List, 'ds-select-list');
export const Item = styled(BaseSelect.Item, 'ds-select-item');
export const ItemText = styled(BaseSelect.ItemText, 'ds-select-item-text');
export const ItemIndicator = styled(BaseSelect.ItemIndicator, 'ds-select-item-indicator');
export const Group = styled(BaseSelect.Group, 'ds-select-group');
export const GroupLabel = styled(BaseSelect.GroupLabel, 'ds-select-group-label');
export const Separator = styled(BaseSelect.Separator, 'ds-select-separator');
export const ScrollUpArrow = styled(BaseSelect.ScrollUpArrow, 'ds-select-scroll-arrow');
export const ScrollDownArrow = styled(BaseSelect.ScrollDownArrow, 'ds-select-scroll-arrow');
