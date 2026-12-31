import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
import { styled } from '../../utils/styled';
import '../menu/menu.css';
import './context-menu.css';

export const { Root } = BaseContextMenu;

/**
 * The row or item the menu belongs to: a right click, Shift+F10 or a long press opens it there.
 * A shortcut, never the only way: the same items in the same order go in the row's ⋯ `Menu`.
 * While the menu is open it carries `data-popup-open`.
 */
export const Trigger = styled(BaseContextMenu.Trigger, 'ds-context-menu-trigger');
/** The menu itself is `Menu`'s: the same box, the same rows, the same classes. */
export const Positioner = styled(BaseContextMenu.Positioner, 'ds-menu-positioner');

export type {
  ItemProps,
  ShortcutProps,
  SubmenuTriggerProps,
} from '../menu/menu';
export {
  Arrow,
  Backdrop,
  CheckboxItem,
  CheckboxItemIndicator,
  Group,
  GroupLabel,
  Item,
  LinkItem,
  Popup,
  Portal,
  RadioGroup,
  RadioItem,
  RadioItemIndicator,
  Separator,
  Shortcut,
  SubmenuRoot,
  SubmenuTrigger,
} from '../menu/menu';
