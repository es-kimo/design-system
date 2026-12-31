import { mergeProps } from '@base-ui/react/merge-props';
import { NavigationMenu as BaseNav } from '@base-ui/react/navigation-menu';
import { useRender } from '@base-ui/react/use-render';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './nav.css';

export interface RootProps extends BaseNav.Root.Props {
  /** Names the landmark, e.g. "주 메뉴": a page usually has more than one `nav`. */
  'aria-label': string;
  /**
   * `horizontal` is the tab bar at the foot of a narrow screen, `vertical` the navigation at the
   * left of a wide one. Same items, same order: the usage picks one at its own breakpoint.
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical';
}

/** The way between the screens of a product: a flat list of links, one of them the current screen. */
export function Root({ orientation = 'horizontal', className, ...props }: RootProps) {
  return (
    <BaseNav.Root
      data-orientation={orientation}
      orientation={orientation}
      {...props}
      className={cx('ds-nav', className)}
    />
  );
}

export const List = styled(BaseNav.List, 'ds-nav-list');
export const Item = styled(BaseNav.Item, 'ds-nav-item');

export interface LinkProps extends BaseNav.Link.Props {
  /** Marks the screen being shown: `aria-current="page"`. Same as Base UI's `active`. */
  current?: boolean;
}

/**
 * Pass the icon first, then the name, then a `Badge` for a count if there is one. Swap the anchor
 * for a router's link with `render`.
 */
export function Link({ current, active = current, className, ...props }: LinkProps) {
  return <BaseNav.Link active={active} {...props} className={cx('ds-nav-link', className)} />;
}

export type TitleProps = useRender.ComponentProps<'div'>;

/** The name of the product, above the list of a vertical nav. */
export function Title({ render, ref, ...props }: TitleProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-nav-title' }, props),
  });
}

export type LabelProps = useRender.ComponentProps<'div'>;

/** Names a group of links. Give it an `id` and point the list at it with `aria-labelledby`. */
export function Label({ render, ref, ...props }: LabelProps) {
  return useRender({
    render,
    ref,
    props: mergeProps<'div'>({ className: 'ds-nav-label' }, props),
  });
}
