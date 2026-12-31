import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import * as React from 'react';
import { cx } from '../../utils/class-name';
import { styled } from '../../utils/styled';
import './tabs.css';

export const Root = styled(BaseTabs.Root, 'ds-tabs');
export const Tab = styled(BaseTabs.Tab, 'ds-tabs-tab');
export const Indicator = styled(BaseTabs.Indicator, 'ds-tabs-indicator');
export const Panel = styled(BaseTabs.Panel, 'ds-tabs-panel');

export interface ListProps extends BaseTabs.List.Props {
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
}

/**
 * A list with more tabs than fit scrolls sideways, and Base UI only brings a tab into view when
 * the keyboard moves to it. Here the selected tab is brought into view however it was selected.
 */
export function List({ size = 'md', className, ref, ...props }: ListProps) {
  const listRef = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => listRef.current as HTMLDivElement);

  React.useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    reveal(list, 'instant');
    const observer = new MutationObserver(() => reveal(list, 'auto'));
    observer.observe(list, { subtree: true, attributes: true, attributeFilter: ['data-active'] });
    return () => observer.disconnect();
  }, []);

  return (
    <BaseTabs.List
      data-size={size}
      {...props}
      ref={listRef}
      className={cx('ds-tabs-list', className)}
    />
  );
}

/** Scrolls only the list, never the page, and only as far as it takes to show the whole tab. */
function reveal(list: HTMLElement, behavior: ScrollBehavior) {
  const tab = list.querySelector<HTMLElement>('[role="tab"][data-active]');
  if (!tab) return;
  const listRect = list.getBoundingClientRect();
  const tabRect = tab.getBoundingClientRect();
  const left =
    Math.min(0, tabRect.left - listRect.left) + Math.max(0, tabRect.right - listRect.right);
  const top =
    Math.min(0, tabRect.top - listRect.top) + Math.max(0, tabRect.bottom - listRect.bottom);
  if (left || top) list.scrollBy({ left, top, behavior });
}
