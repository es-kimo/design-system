import { Menu as BaseMenu } from '@base-ui/react/menu';
import { useRender } from '@base-ui/react/use-render';
import { ChevronRightIcon } from '../../icons';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import '../../styles/list.css';
import '../../styles/surface.css';
import './menu.css';

export const {
  Root,
  Trigger,
  Portal,
  Group,
  RadioGroup,
  SubmenuRoot,
  FilterProvider,
  Handle,
  createHandle,
  useFilter,
} = BaseMenu;

export const Backdrop = styled(BaseMenu.Backdrop, 'ds-menu-backdrop');
export const Positioner = styled(BaseMenu.Positioner, 'ds-menu-positioner');
export const Popup = styled(BaseMenu.Popup, 'ds-menu-popup');
export const Viewport = styled(BaseMenu.Viewport, 'ds-menu-viewport');
export const Arrow = styled(BaseMenu.Arrow, 'ds-menu-arrow');
export const Input = styled(BaseMenu.Input, 'ds-menu-input');
export const Clear = styled(BaseMenu.Clear, 'ds-menu-clear');
export const Empty = styled(BaseMenu.Empty, 'ds-menu-empty');
export const List = styled(BaseMenu.List, 'ds-menu-list');

export interface ItemProps extends BaseMenu.Item.Props {
  /**
   * `danger` is for what cannot be undone. Keep it last, under a `Separator`.
   * @default 'neutral'
   */
  tone?: 'neutral' | 'danger';
}

/** Icons go in as children, before the text. */
export function Item({ tone = 'neutral', className, ...props }: ItemProps) {
  return <BaseMenu.Item data-tone={tone} {...props} className={cx('ds-menu-item', className)} />;
}

export type ShortcutProps = useRender.ComponentProps<'span'>;

/**
 * The keys that do the same thing ("⌘C"), at the end of an item. It only shows them: listening
 * for the keys is the usage's job. Leave it out on a narrow screen, where there is no keyboard.
 */
export function Shortcut({ render, ref, className, ...props }: ShortcutProps) {
  return useRender({
    render,
    ref,
    defaultTagName: 'span',
    props: {
      ...props,
      className: className ? `ds-menu-shortcut ${className}` : 'ds-menu-shortcut',
    },
  });
}

export const LinkItem = styled(BaseMenu.LinkItem, 'ds-menu-item');
export const CheckboxItem = styled(BaseMenu.CheckboxItem, 'ds-menu-item');
export const CheckboxItemIndicator = styled(
  BaseMenu.CheckboxItemIndicator,
  'ds-menu-item-indicator',
);
export const RadioItem = styled(BaseMenu.RadioItem, 'ds-menu-item ds-menu-radio-item');
export const RadioItemIndicator = styled(BaseMenu.RadioItemIndicator, 'ds-menu-item-indicator');
export const GroupLabel = styled(BaseMenu.GroupLabel, 'ds-menu-group-label');
export const Separator = styled(BaseMenu.Separator, 'ds-menu-separator');

export type SubmenuTriggerProps = BaseMenu.SubmenuTrigger.Props;

/** Ends in an arrow, the way a row that leads somewhere does. */
export function SubmenuTrigger({ className, children, ...props }: SubmenuTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger
      {...props}
      className={cx('ds-menu-item ds-menu-submenu-trigger', className)}
    >
      {children}
      <ChevronRightIcon />
    </BaseMenu.SubmenuTrigger>
  );
}
