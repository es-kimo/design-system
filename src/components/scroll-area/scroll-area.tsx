import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './scroll-area.css';

/**
 * A place that scrolls inside the page (the body of a sheet, a long menu, a table), never the page
 * itself. It carries `data-overflow-y-start` and its siblings while content is hidden past an
 * edge, so the usage can draw a line under a head: `.head:has(+ [data-overflow-y-start])`.
 */
export const Root = styled(BaseScrollArea.Root, 'ds-scroll-area');

export type ViewportProps = BaseScrollArea.Viewport.Props;

/**
 * The element that scrolls. It takes keyboard focus whenever there is something to scroll, so
 * name it (`aria-label`): a named viewport is announced as a group.
 */
export function Viewport({ className, ...props }: ViewportProps) {
  const named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined;
  return (
    <BaseScrollArea.Viewport
      role={named ? 'group' : undefined}
      {...props}
      className={cx('ds-scroll-area-viewport', className)}
    />
  );
}

export const Content = styled(BaseScrollArea.Content, 'ds-scroll-area-content');
export const Scrollbar = styled(BaseScrollArea.Scrollbar, 'ds-scroll-area-scrollbar');
export const Thumb = styled(BaseScrollArea.Thumb, 'ds-scroll-area-thumb');
export const Corner = styled(BaseScrollArea.Corner, 'ds-scroll-area-corner');
